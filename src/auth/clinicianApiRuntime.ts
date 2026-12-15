import type { ChangeEvent, FormEvent } from 'react';
import type { AuthView } from './view';
import {
  el,
  fmtClock,
  inferDial,
  passwordRule,
  val,
  validateEmail,
  validateName,
  validatePhone,
} from './authValidation';

const API_BASE = (
  import.meta.env.VITE_CLINICIAN_API_BASE_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  '/api/clinician'
).replace(/\/+$/, '');
const RAW_APP_URL = (import.meta.env.VITE_CLINICIAN_APP_URL || 'https://ref.resqhealth.africa').replace(/\/+$/, '');
const CLINICIAN_APP_URL = /^https?:\/\//i.test(RAW_APP_URL)
  ? RAW_APP_URL
  : 'https://ref.resqhealth.africa';

type Screen =
  | 'entry'
  | 'email'
  | 'code'
  | 'password'
  | 'forgot'
  | 'newpass'
  | 'setup'
  | 'notice';

interface FlowState {
  kind: 'email' | 'phone';
  dest: string;
  display: string;
  purpose: 'auth' | 'reset' | 'verify-unverified-login';
  resendAt: number;
  resends: number;
  setupToken?: string;
  resetToken?: string;
}

interface NoticeState {
  kind: 'locked' | 'pwlocked' | 'resends' | 'regexpired' | 'forbidden' | 'generic';
  until?: number;
  repeat?: boolean;
  message?: string;
}

interface RuntimeState {
  screen: Screen;
  err: Record<string, string>;
  fix: string;
  banner: string;
  bannerKind: 'err' | 'ok';
  busy: string;
  flow: FlowState | null;
  remember: boolean;
  showPw: boolean;
  agree: boolean;
  pwOk: { len: boolean; match: boolean; rule: string };
  notice: NoticeState | null;
  now: number;
}

async function apiPost<T = Record<string, any>>(
  path: string,
  body: Record<string, unknown>,
  token?: string
): Promise<{ status: number; ok: boolean; data: T & { success?: boolean; message?: string; error?: string } }> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, ok: res.ok, data };
}

export function startClinicianAuth(onRender: (view: AuthView) => void): () => void {
  let disposed = false;
  let pending = false;
  let lastScreen: Screen | null = null;
  let booted = false;

  let state: RuntimeState = {
    screen: 'entry',
    err: {},
    fix: '',
    banner: '',
    bannerKind: 'err',
    busy: '',
    flow: null,
    remember: false,
    showPw: false,
    agree: false,
    pwOk: { len: false, match: false, rule: '' },
    notice: null,
    now: Date.now(),
  };

  function setState(patch: Partial<RuntimeState>) {
    if (disposed) return;
    state = { ...state, ...patch };
    if (!pending) {
      pending = true;
      Promise.resolve().then(render);
    }
  }

  function focusAfterScreenChange() {
    if (lastScreen === state.screen) return;
    lastScreen = state.screen;
    const focusMap: Partial<Record<Screen, string>> = {
      entry: 'phone',
      email: 'email',
      code: 'code',
      password: 'ident',
      forgot: 'ident',
      newpass: 'pw',
      setup: 'fn',
    };
    const targetId = focusMap[state.screen];
    const target = (targetId && document.getElementById(targetId)) || document.getElementById(`h-${state.screen}`);
    if (target) {
      try {
        target.focus({ preventScroll: true });
      } catch {
        // Ignore focus errors in non-interactive containers
      }
    }
    try {
      window.scrollTo(0, 0);
    } catch {
      // Ignore scroll errors
    }
  }

  function go(screen: Screen, extra: Partial<RuntimeState> = {}) {
    setState({ screen, err: {}, fix: '', banner: '', busy: '', ...extra });
  }

  function fail(err: Record<string, string>, banner = '') {
    setState({ err, banner, bannerKind: 'err', busy: '' });
    setTimeout(() => {
      const k = Object.keys(err)[0];
      const node = k ? document.getElementById(k) : null;
      node?.focus?.();
    }, 30);
  }

  function clear(name: string) {
    return () => {
      if (state.err[name] || state.banner || state.fix) {
        const nextErr = { ...state.err };
        delete nextErr[name];
        setState({ err: nextErr, banner: '', fix: '' });
      }
    };
  }

  async function redirectWithHandoff(token: string) {
    try {
      const { ok, data } = await apiPost<{ code?: string }>('/auth/handoff-code', {}, token);
      if (!ok || !data.code) {
        go('notice', {
          notice: {
            kind: 'generic',
            message: data.message || 'Could not complete sign-in handoff. Please try again.',
          },
        });
        return;
      }
      window.location.assign(`${CLINICIAN_APP_URL}/auth/handoff?code=${encodeURIComponent(data.code)}`);
    } catch {
      go('notice', {
        notice: {
          kind: 'generic',
          message: 'Network error while connecting to the clinician portal. Please try again.',
        },
      });
    }
  }

  async function onPhone(e: FormEvent) {
    e.preventDefault();
    if (state.busy) return;
    const check = validatePhone(val('cc') || '+234', val('phone'));
    if (check.err || !check.dest || !check.display) {
      fail({ phone: check.err || 'Enter your phone number.' });
      return;
    }

    setState({ busy: 'phone' });
    try {
      const { status, ok, data } = await apiPost<{ resendAt?: number; until?: number }>(
        '/auth/phone-otp/send',
        { phoneNumber: check.dest, purpose: 'auth' }
      );
      if (status === 403) {
        go('notice', { notice: { kind: 'forbidden', message: data.message } });
        return;
      }
      if (status === 429 && data.error === 'locked') {
        go('notice', { notice: { kind: 'locked', until: data.until } });
        return;
      }
      if (!ok) {
        fail({ phone: data.message || 'Could not send verification code.' });
        return;
      }

      go('code', {
        flow: {
          kind: 'phone',
          dest: check.dest,
          display: check.display,
          purpose: 'auth',
          resendAt: data.resendAt || Date.now() + 30_000,
          resends: 0,
        },
        notice: null,
        remember: false,
      });
    } catch {
      fail({ phone: 'Unable to reach the server. Please check your connection and try again.' });
    }
  }

  async function onEmail(e: FormEvent) {
    e.preventDefault();
    if (state.busy) return;
    const check = validateEmail(val('email'));
    if (check.err || !check.value || !check.display) {
      setState({ err: { email: check.err || 'Enter a valid email.' }, fix: check.fix || '' });
      return;
    }

    setState({ busy: 'email' });
    try {
      const { status, ok, data } = await apiPost<{ resendAt?: number; until?: number }>(
        '/auth/email-otp/send',
        { email: check.value, purpose: 'auth' }
      );
      if (status === 403) {
        go('notice', { notice: { kind: 'forbidden', message: data.message } });
        return;
      }
      if (status === 429 && data.error === 'locked') {
        go('notice', { notice: { kind: 'locked', until: data.until } });
        return;
      }
      if (!ok) {
        fail({ email: data.message || 'Could not send verification code.' });
        return;
      }

      go('code', {
        flow: {
          kind: 'email',
          dest: check.value,
          display: check.display,
          purpose: 'auth',
          resendAt: data.resendAt || Date.now() + 30_000,
          resends: 0,
        },
        notice: null,
        remember: false,
      });
    } catch {
      fail({ email: 'Unable to reach the server. Please check your connection and try again.' });
    }
  }

  async function onCode(e: FormEvent) {
    e.preventDefault();
    if (state.busy) return;
    const flow = state.flow;
    if (!flow) {
      go('entry');
      return;
    }
    const raw = val('code').replace(/\D/g, '');
    if (!raw) return fail({ code: 'Enter the 6-digit code.' });
    if (raw.length !== 6) return fail({ code: 'The code has 6 digits. Check it and try again.' });

    setState({ busy: 'code' });
    try {
      const endpoint =
        flow.purpose === 'verify-unverified-login'
          ? '/auth/verify-code'
          : flow.kind === 'phone'
            ? '/auth/phone-otp/verify'
            : '/auth/email-otp/verify';
      const payload =
        flow.purpose === 'verify-unverified-login'
          ? { email: flow.dest, code: raw }
          : flow.kind === 'phone'
            ? { phoneNumber: flow.dest, code: raw, purpose: flow.purpose }
            : { email: flow.dest, code: raw, purpose: flow.purpose };

      const { status, ok, data } = await apiPost<{
        token?: string;
        needsSetup?: boolean;
        setupToken?: string;
        resetToken?: string;
        left?: number;
        until?: number;
        repeat?: boolean;
      }>(endpoint, payload);

      if (status === 403) {
        go('notice', { notice: { kind: 'forbidden', message: data.message } });
        return;
      }
      if (status === 429 && data.error === 'locked') {
        go('notice', { notice: { kind: 'locked', until: data.until, repeat: data.repeat } });
        return;
      }
      if (!ok) {
        const box = el('code');
        if (box) box.value = '';
        if (data.error === 'expired') {
          fail({ code: 'That code has expired. Send a new code.' });
          return;
        }
        if (typeof data.left === 'number') {
          fail({
            code: `That code is not right. ${data.left} ${data.left === 1 ? 'try' : 'tries'} left.`,
          });
          return;
        }
        fail({ code: data.message || 'That code is not right. Check it and try again.' });
        return;
      }

      if (flow.purpose === 'reset') {
        if (data.needsSetup && data.setupToken) {
          go('setup', { flow: { ...flow, purpose: 'auth', setupToken: data.setupToken } });
          return;
        }
        go('newpass', { flow: { ...flow, resetToken: data.resetToken } });
        return;
      }

      if (data.needsSetup && data.setupToken) {
        go('setup', { flow: { ...flow, setupToken: data.setupToken } });
        return;
      }

      if (data.token) {
        await redirectWithHandoff(data.token);
        return;
      }

      fail({ code: 'Verification succeeded, but no session token was returned.' });
    } catch {
      fail({ code: 'Unable to reach the server. Please try again.' });
    }
  }

  async function onResend() {
    const flow = state.flow;
    if (!flow || state.busy) return;
    if (flow.resendAt > Date.now()) {
      setState({ now: Date.now() });
      return;
    }

    setState({ busy: 'resend' });
    try {
      const purpose = flow.purpose === 'reset' ? 'reset' : 'auth';
      const { status, ok, data } = await apiPost<{ resendAt?: number; until?: number }>(
        flow.kind === 'phone' ? '/auth/phone-otp/send' : '/auth/resend-code',
        flow.kind === 'phone'
          ? { phoneNumber: flow.dest, purpose, isResend: true }
          : { email: flow.dest, purpose }
      );
      if (status === 429) {
        if (data.error === 'locked') {
          go('notice', { notice: { kind: 'locked', until: data.until } });
          return;
        }
        if (data.error === 'resends') {
          go('notice', { notice: { kind: 'resends' } });
          return;
        }
        if (data.error === 'cooldown' && data.until) {
          setState({
            busy: '',
            flow: { ...flow, resendAt: data.until },
            now: Date.now(),
          });
          return;
        }
      }
      if (!ok) {
        setState({ busy: '', banner: data.message || 'Could not send a new code.', bannerKind: 'err' });
        return;
      }

      const box = el('code');
      if (box) {
        box.value = '';
        box.focus();
      }
      setState({
        busy: '',
        flow: {
          ...flow,
          resendAt: data.resendAt || Date.now() + 30_000,
          resends: flow.resends + 1,
        },
        banner: 'A new code is on its way. Use the newest one.',
        bannerKind: 'ok',
        err: {},
        now: Date.now(),
      });
    } catch {
      setState({ busy: '', banner: 'Unable to resend code right now.', bannerKind: 'err' });
    }
  }

  async function onPassword(e: FormEvent) {
    e.preventDefault();
    if (state.busy) return;
    const rawIdent = val('ident').trim();
    const pw = val('pw');
    const err: Record<string, string> = {};
    if (!rawIdent) err.ident = 'Enter your phone number or email.';
    if (!pw) err.pw = 'Enter your password.';
    if (Object.keys(err).length) {
      fail(err);
      return;
    }

    let identifier = rawIdent;
    let displayIdent = rawIdent;
    const isEmail = rawIdent.includes('@');
    if (isEmail) {
      const emailCheck = validateEmail(rawIdent);
      if (emailCheck.err || !emailCheck.value || !emailCheck.display) {
        fail({ ident: emailCheck.err || 'Enter a valid email address.' });
        return;
      }
      identifier = emailCheck.value;
      displayIdent = emailCheck.display;
    } else {
      const ph = validatePhone(inferDial(rawIdent), rawIdent);
      if (ph.err || !ph.dest) {
        fail({ ident: ph.err || 'Enter a valid phone number.' });
        return;
      }
      identifier = ph.dest;
      displayIdent = ph.display || ph.dest;
    }

    setState({ busy: 'pw' });
    try {
      const { status, ok, data } = await apiPost<{
        requiresVerification?: boolean;
        token?: string;
        left?: number;
        until?: number;
      }>('/auth/login', isEmail ? { email: identifier, identifier, password: pw } : { identifier, password: pw });

      if (status === 403) {
        go('notice', { notice: { kind: 'forbidden', message: data.message } });
        return;
      }
      if (status === 429 && data.error === 'pwlocked') {
        go('notice', { notice: { kind: 'pwlocked', until: data.until } });
        return;
      }
      if (!ok) {
        const pwBox = el('pw');
        if (pwBox) pwBox.value = '';
        const warningBanner =
          typeof data.left === 'number' && data.left <= 2
            ? `You have ${data.left} ${data.left === 1 ? 'try' : 'tries'} left before we pause password sign-in.`
            : '';
        fail({ pw: data.message || 'That phone number, email or password is not right.' }, warningBanner);
        return;
      }

      if (data.requiresVerification && isEmail) {
        go('code', {
          flow: {
            kind: 'email',
            dest: identifier,
            display: displayIdent,
            purpose: 'verify-unverified-login',
            resendAt: Date.now() + 30_000,
            resends: 0,
          },
          banner: 'We sent a 6-digit code to verify your email.',
          bannerKind: 'ok',
        });
        return;
      }

      if (data.token) {
        await redirectWithHandoff(data.token);
        return;
      }

      fail({ pw: 'Sign-in succeeded, but no session token was returned.' });
    } catch {
      fail({ pw: 'Unable to reach the server. Please try again.' });
    }
  }

  async function onForgot(e: FormEvent) {
    e.preventDefault();
    if (state.busy) return;
    const rawIdent = val('ident').trim();
    if (!rawIdent) return fail({ ident: 'Enter your phone number or email.' });

    const isEmail = rawIdent.includes('@');
    let nextFlow: { kind: 'email' | 'phone'; dest: string; display: string } | null = null;
    if (isEmail) {
      const check = validateEmail(rawIdent);
      if (check.err || !check.value || !check.display) {
        return fail({ ident: check.err || 'Enter the email address on your account.' });
      }
      nextFlow = { kind: 'email', dest: check.value, display: check.display };
    } else {
      const ph = validatePhone(inferDial(rawIdent), rawIdent);
      if (ph.err || !ph.dest || !ph.display) {
        return fail({ ident: ph.err || 'Enter a valid phone number.' });
      }
      nextFlow = { kind: 'phone', dest: ph.dest, display: ph.display };
    }

    setState({ busy: 'forgot' });
    try {
      const { status, ok, data } = await apiPost<{ resendAt?: number; until?: number }>(
        nextFlow.kind === 'phone' ? '/auth/phone-otp/send' : '/auth/email-otp/send',
        nextFlow.kind === 'phone'
          ? { phoneNumber: nextFlow.dest, purpose: 'reset' }
          : { email: nextFlow.dest, purpose: 'reset' }
      );
      if (status === 403) {
        go('notice', { notice: { kind: 'forbidden', message: data.message } });
        return;
      }
      if (status === 429 && data.error === 'locked') {
        go('notice', { notice: { kind: 'locked', until: data.until } });
        return;
      }
      if (!ok) {
        fail({ ident: data.message || 'Could not send reset code.' });
        return;
      }

      go('code', {
        flow: {
          kind: nextFlow.kind,
          dest: nextFlow.dest,
          display: nextFlow.display,
          purpose: 'reset',
          resendAt: data.resendAt || Date.now() + 30_000,
          resends: 0,
        },
      });
    } catch {
      fail({ ident: 'Unable to reach the server. Please try again.' });
    }
  }

  async function onNewPass(e: FormEvent) {
    e.preventDefault();
    if (state.busy) return;
    const flow = state.flow;
    if (!flow?.resetToken) {
      go('notice', { notice: { kind: 'regexpired' } });
      return;
    }

    const p = val('pw');
    const p2 = val('pw2');
    const err: Record<string, string> = {};
    const rule = passwordRule(p, flow.dest);
    if (rule) err.pw = rule;
    if (!p2) err.pw2 = 'Enter the password again.';
    else if (p !== p2) err.pw2 = 'The passwords do not match.';
    if (Object.keys(err).length) {
      fail(err);
      return;
    }

    setState({ busy: 'np' });
    try {
      const { ok, data } = await apiPost<{ token?: string }>('/auth/reset-password', {
        resetToken: flow.resetToken,
        newPassword: p,
      });
      if (!ok || !data.token) {
        fail({ pw: data.message || 'Could not save new password.' });
        return;
      }
      await redirectWithHandoff(data.token);
    } catch {
      fail({ pw: 'Unable to reach the server. Please try again.' });
    }
  }

  async function onSetup(e: FormEvent) {
    e.preventDefault();
    if (state.busy) return;
    const flow = state.flow;
    if (!flow?.setupToken) {
      go('notice', { notice: { kind: 'regexpired' } });
      return;
    }

    const err: Record<string, string> = {};
    const fn = validateName(val('fn'), 'your first name');
    if (fn.err) err.fn = fn.err;
    const ln = validateName(val('ln'), 'your last name');
    if (ln.err) err.ln = ln.err;

    let email = flow.kind === 'email' ? flow.dest : '';
    if (flow.kind === 'phone') {
      const rawEmail = val('semail').trim();
      if (!rawEmail) {
        err.semail = 'Enter your email address.';
      } else {
        const em = validateEmail(rawEmail);
        if (em.err) {
          err.semail = em.err;
          if (em.fix) setState({ fix: em.fix });
        } else if (em.value) {
          email = em.value;
        }
      }
    }

    let phoneNumber = flow.kind === 'phone' ? flow.dest : '';
    if (flow.kind === 'email') {
      const rawPhone = val('sphone').trim();
      if (rawPhone) {
        const pr = validatePhone(inferDial(rawPhone), rawPhone);
        if (pr.err) err.sphone = pr.err;
        else if (pr.dest) phoneNumber = pr.dest;
      }
    }

    const lic = val('lic').trim().toUpperCase();
    const body = val('body').replace(/\s+/g, ' ').trim();
    if (lic && !/^[A-Z0-9][A-Z0-9/\- ]{3,23}$/.test(lic)) {
      err.lic = 'Use 4 to 24 letters, numbers, dashes or slashes.';
    } else if (lic && !body) {
      err.body = 'Add the issuing body for this licence number.';
    } else if (!lic && body) {
      err.lic = 'Add the licence number, or clear the issuing body.';
    } else if (body.length > 60) {
      err.body = 'That is too long. Use 60 characters or fewer.';
    }

    if (!state.agree) {
      err.agree = 'Tick the box to agree before you continue.';
    }

    if (Object.keys(err).length) {
      fail(err, 'Fix the highlighted fields to continue.');
      return;
    }

    setState({ busy: 'setup' });
    try {
      const { status, ok, data } = await apiPost<{ token?: string }>('/auth/complete-setup', {
        setupToken: flow.setupToken,
        firstName: fn.value,
        lastName: ln.value,
        email,
        phoneNumber,
        licenseNumber: lic,
        issuingBody: body,
      });

      if (status === 401 || data.error === 'regexpired') {
        go('notice', { notice: { kind: 'regexpired' } });
        return;
      }
      if (data.error === 'emailTaken') {
        fail({ semail: data.message || 'That email address is already on another account.' });
        return;
      }
      if (data.error === 'phoneTaken') {
        fail({ sphone: data.message || 'That phone number is already on another account.' });
        return;
      }
      if (status === 403) {
        go('notice', { notice: { kind: 'forbidden', message: data.message } });
        return;
      }
      if (!ok || !data.token) {
        fail({}, data.message || 'Could not finish creating your account.');
        return;
      }

      await redirectWithHandoff(data.token);
    } catch {
      fail({}, 'Unable to reach the server. Please try again.');
    }
  }

  function noticeProps() {
    const n = state.notice ?? { kind: 'generic' as const };
    const left = n.until ? n.until - state.now : 0;

    if (n.kind === 'locked') {
      return {
        title: 'Too many wrong codes',
        body:
          left > 0
            ? `For your safety we paused code entry. You can try again in ${fmtClock(left)}.`
            : 'The pause is over. You can try again now.',
        p: left > 0 ? `Try again in ${fmtClock(left)}` : 'Try again',
        pa: () => go('entry', { flow: null, notice: null }),
        pd: left > 0,
        s: 'Sign in with a password',
        sa: () => go('password', { notice: null }),
      };
    }
    if (n.kind === 'pwlocked') {
      return {
        title: 'Password sign-in paused',
        body: `${left > 0 ? `Too many wrong passwords. Try again in ${fmtClock(left)}. ` : 'The pause is over. '}You can sign in with an email code instead.`,
        p: 'Sign in with email code',
        pa: () => go('email', { notice: null }),
        pd: false,
        s: 'Reset my password',
        sa: () => go('forgot', { notice: null }),
      };
    }
    if (n.kind === 'resends') {
      return {
        title: 'No more codes for now',
        body: 'You have used all your resends for this session. Use the last code we sent, or sign in with a password.',
        p: 'Back to start',
        pa: () => go('entry', { flow: null, notice: null }),
        pd: false,
        s: 'Sign in with a password',
        sa: () => go('password', { notice: null }),
      };
    }
    if (n.kind === 'regexpired') {
      return {
        title: 'Your verification timed out',
        body: 'For your security we ask you to verify again. It only takes a moment.',
        p: 'Start again',
        pa: () => go('entry', { flow: null, notice: null }),
        pd: false,
        s: '',
        sa: () => {},
      };
    }
    if (n.kind === 'forbidden') {
      return {
        title: 'Clinician portal only',
        body: n.message || 'This sign-in page is exclusively for Clinicians.',
        p: 'Back to start',
        pa: () => go('entry', { flow: null, notice: null }),
        pd: false,
        s: '',
        sa: () => {},
      };
    }
    return {
      title: 'Something went wrong',
      body: n.message || 'Please go back and try again.',
      p: 'Back to start',
      pa: () => go('entry', { flow: null, notice: null }),
      pd: false,
      s: '',
      sa: () => {},
    };
  }

  function render() {
    pending = false;
    if (disposed) return;

    const f = state.flow;
    const wait = f ? f.resendAt - state.now : 0;
    const notice = noticeProps();
    const fields = ['gm', 'phone', 'email', 'code', 'ident', 'pw', 'pw2', 'bk', 'fn', 'ln', 'semail', 'sphone', 'lic', 'body', 'agree'];
    const fieldProps: Record<string, unknown> = {};
    for (const key of fields) {
      fieldProps[`fc_${key}`] = state.err[key] ? 'bad' : '';
      fieldProps[`er_${key}`] = state.err[key] || '';
      fieldProps[`cl_${key}`] = clear(key);
    }

    const isEmailFlow = f?.kind !== 'phone';
    const view: AuthView = {
      ...fieldProps,
      notApp: true,
      inApp: false,
      s_entry: state.screen === 'entry',
      s_email: state.screen === 'email',
      s_google: false,
      s_addphone: false,
      s_code: state.screen === 'code',
      s_second: false,
      s_backup: false,
      s_password: state.screen === 'password',
      s_forgot: state.screen === 'forgot',
      s_newpass: state.screen === 'newpass',
      s_setup: state.screen === 'setup',
      s_notice: state.screen === 'notice',

      cl_code: () => {
        const box = el('code');
        if (box) {
          const digits = box.value.replace(/\D/g, '').slice(0, 6);
          if (box.value !== digits) box.value = digits;
        }
        clear('code')();
      },
      cl_pw: () => {
        const p = val('pw');
        const p2 = val('pw2');
        setState({
          pwOk: {
            len: p.length >= 8,
            match: Boolean(p) && p === p2,
            rule: p.length >= 8 ? passwordRule(p, f?.dest) : '',
          },
          err: {},
          banner: '',
        });
      },
      cl_pw2: () => {
        const p = val('pw');
        const p2 = val('pw2');
        setState({
          pwOk: {
            len: p.length >= 8,
            match: Boolean(p) && p === p2,
            rule: p.length >= 8 ? passwordRule(p, f?.dest) : '',
          },
          err: {},
          banner: '',
        });
      },

      hasBanner: Boolean(state.banner),
      banner: state.banner,
      bannerCls: state.bannerKind === 'ok' ? 'ok-b' : 'err-b',
      hasFix: Boolean(state.fix),
      fix: state.fix,
      useFix: () => {
        const target = el('email') || el('semail');
        if (target) target.value = state.fix;
        setState({ fix: '', err: {} });
      },

      hasResume: false,
      resumeDest: '',
      resume: () => {},
      discard: () => {},

      busyPhone: state.busy === 'phone',
      idlePhone: state.busy !== 'phone',
      busyEmail: state.busy === 'email',
      idleEmail: state.busy !== 'email',
      busyGoogle: state.busy === 'google',
      idleGoogle: state.busy !== 'google',
      busyCode: state.busy === 'code',
      idleCode: state.busy !== 'code',
      busyPw: state.busy === 'pw',
      idlePw: state.busy !== 'pw',
      busyForgot: state.busy === 'forgot',
      idleForgot: state.busy !== 'forgot',
      busyNp: state.busy === 'np',
      idleNp: state.busy !== 'np',
      busyBk: false,
      idleBk: true,
      busySetup: state.busy === 'setup',
      idleSetup: state.busy !== 'setup',
      isBusy: Boolean(state.busy),
      notBusy: !state.busy,

      onPhone,
      onAddPhone: (e: FormEvent) => e.preventDefault(),
      onEmail,
      onGoogle: (e: FormEvent) => e.preventDefault(),
      onCode,
      onResend,
      onPassword,
      onForgot,
      onNewPass,
      onBackup: (e: FormEvent) => e.preventDefault(),
      onSetup,

      goEntry: (e?: Event) => {
        e?.preventDefault?.();
        go('entry', { flow: null, notice: null });
      },
      goEmail: () => go('email'),
      goGoogle: () => {
        setState({ busy: 'google' });
        window.location.assign(`${CLINICIAN_APP_URL}/?auth=google`);
      },
      goPassword: () => go('password'),
      goForgot: () => go('forgot'),
      goBackup: () => {},
      goSecond: () => {},
      change: () => {
        if (f?.purpose === 'reset') go('forgot');
        else if (f?.kind === 'phone') go('entry');
        else go('email');
      },

      togglePw: () => setState({ showPw: !state.showPw }),
      pwType: state.showPw ? 'text' : 'password',
      pwLabel: state.showPw ? 'Hide' : 'Show',
      pwLen: state.pwOk.len ? 'ok' : '',
      pwMatch: state.pwOk.match ? 'ok' : '',
      pwRule: state.pwOk.rule,
      hasPwRule: Boolean(state.pwOk.rule),

      showRemember: false,
      remember: state.remember,
      setRemember: (e: ChangeEvent<HTMLInputElement>) => setState({ remember: e.target.checked }),
      agree: state.agree,
      onAgree: (e: ChangeEvent<HTMLInputElement>) => {
        const nextErr = { ...state.err };
        delete nextErr.agree;
        setState({ agree: e.target.checked, err: nextErr });
      },

      dest: f?.display || '',
      isEmailFlow,
      notEmailFlow: !isEmailFlow,
      codeLede:
        f?.purpose === 'reset'
          ? 'If there is a ResQ clinician account for '
          : 'We sent a 6-digit code to ',
      codeTail:
        f?.purpose === 'reset'
          ? `, we sent it a 6-digit code ${isEmailFlow ? 'by email' : 'by SMS'}. It is valid for 10 minutes.`
          : ` ${isEmailFlow ? 'by email' : 'by SMS'}. It is valid for 10 minutes.`,
      secondLede: '',
      waiting: wait > 0,
      waitText: `You can send a new code in ${fmtClock(wait)}`,
      canResend: wait <= 0 && (f?.resends ?? 0) < 3,
      noMore: wait <= 0 && (f?.resends ?? 0) >= 3,
      showAlt: f?.purpose === 'auth',
      changeLabel: isEmailFlow ? 'Change email address' : 'Change number',

      setupPhoneKind: f?.kind === 'phone',
      setupEmailKind: f?.kind !== 'phone',
      setupGoogle: false,
      lockedPhone: f?.kind === 'phone' ? f.dest : '',
      lockedEmail: f?.kind !== 'phone' ? (f?.dest || '') : '',
      emailLocked: f?.kind !== 'phone',
      emailOpen: f?.kind === 'phone',

      nTitle: notice.title,
      nBody: notice.body,
      nP: notice.p,
      nPa: notice.pa,
      nPd: notice.pd,
      nS: notice.s,
      hasNS: Boolean(notice.s),
      nSa: notice.sa,

      photo: '/assets/img/screening.jpg',
    };

    onRender(view);
    if (booted || window.innerWidth > 560) {
      focusAfterScreenChange();
    }
    booted = true;
  }

  const timer = window.setInterval(() => {
    if (state.screen === 'code' || state.screen === 'notice') {
      setState({ now: Date.now() });
    }
  }, 1000);

  render();

  return () => {
    disposed = true;
    window.clearInterval(timer);
  };
}
