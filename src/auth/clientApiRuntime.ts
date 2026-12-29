import type { ChangeEvent, FormEvent } from 'react';
import { initializeApp } from 'firebase/app';
import { browserPopupRedirectResolver, GoogleAuthProvider, initializeAuth, signInWithPopup } from 'firebase/auth';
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

const API_BASE = (import.meta.env.VITE_CLIENT_API_BASE_URL || '/api/client').replace(/\/+$/, '');
const RAW_APP_URL = (import.meta.env.VITE_CLIENT_APP_URL || 'https://resq-patient.vercel.app').replace(/\/+$/, '');
const CLIENT_APP_URL = /^https?:\/\//i.test(RAW_APP_URL)
  ? RAW_APP_URL
  : 'https://resq-patient.vercel.app';
const RAW_PROVIDER_APP_URL = (
  import.meta.env.VITE_PROVIDER_APP_URL || 'https://www.resqhealth.africa'
).replace(/\/+$/, '');
const PROVIDER_APP_URL = /^https?:\/\//i.test(RAW_PROVIDER_APP_URL)
  ? RAW_PROVIDER_APP_URL
  : 'https://www.resqhealth.africa';

const googleConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim(),
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim(),
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim(),
};

let googleAuth: ReturnType<typeof initializeAuth> | undefined;

type ClientPortalRole = 'patient' | 'provider';
type Screen = 'entry' | 'email' | 'code' | 'password' | 'forgot' | 'newpass' | 'setup' | 'notice';

interface FlowState {
  kind: 'email' | 'phone';
  dest: string;
  display: string;
  purpose: 'auth' | 'reset';
  resendAt: number;
  resends: number;
  setupToken?: string;
  resetToken?: string;
}

interface NoticeState {
  kind: 'locked' | 'pwlocked' | 'resends' | 'regexpired' | 'forbidden' | 'handoff' | 'generic';
  until?: number;
  repeat?: boolean;
  message?: string;
  url?: string;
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
): Promise<{
  status: number;
  ok: boolean;
  data: T & {
    success?: boolean;
    message?: string;
    error?: string;
    token?: string;
    data?: Record<string, any>;
  };
}> {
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

export function startClientAuth(
  role: ClientPortalRole,
  onRender: (view: AuthView) => void
): () => void {
  const isProvider = role === 'provider';
  const backendRole = isProvider ? 'DiagnosticProvider' : 'Patient';
  const targetRole = isProvider ? 'provider' : 'patient';
  const targetPath = isProvider ? '/sign-in/provider' : '/sign-in';
  const portalAppUrl = isProvider ? PROVIDER_APP_URL : CLIENT_APP_URL;
  const photo = isProvider ? '/assets/img/lab.jpg' : '/assets/img/mri-patient.jpg';

  let disposed = false;
  let pending = false;
  let lastScreen: Screen | null = null;
  let booted = false;
  let submittingCode = false;
  let handingOff = false;
  let handoffTimer: number | null = null;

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

  function prefillProviderSetup() {
    if (!isProvider || !state.flow) return;
    const f = state.flow;
    const put = (id: string, value: string) => {
      const node = el(id);
      if (node && value && !node.value) node.value = value;
    };
    if (f.kind === 'phone') put('wphone', f.dest);
    if (f.kind === 'email') put('wemail', f.dest);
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
      setup: isProvider ? 'org' : 'fn',
    };
    const targetId = focusMap[state.screen];
    const target = (targetId && document.getElementById(targetId)) || document.getElementById(`h-${state.screen}`);
    if (target) {
      try {
        target.focus({ preventScroll: true });
      } catch {
        // Ignore focus failures
      }
    }
    try {
      window.scrollTo(0, 0);
    } catch {
      // Ignore scroll failures
    }
    if (state.screen === 'setup') prefillProviderSetup();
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
    if (handingOff) return;
    handingOff = true;
    try {
      const { ok, data } = await apiPost<{ data?: { code?: string }; code?: string }>(
        '/v1/auth/handoff/create',
        {
          target_role: targetRole,
          ...(isProvider ? { redirect_to: '/provider/dashboard' } : {}),
        },
        token
      );
      const handoffCode = data?.data?.code || data?.code;
      if (!ok || !handoffCode) {
        handingOff = false;
        go('notice', {
          notice: {
            kind: 'generic',
            message: data.message || 'Could not complete sign-in handoff. Please try again.',
          },
        });
        return;
      }
      const dest = `${portalAppUrl}${targetPath}?handoff=${encodeURIComponent(handoffCode)}`;
      if (handoffTimer !== null) window.clearTimeout(handoffTimer);
      handoffTimer = window.setTimeout(() => {
        if (disposed) return;
        handingOff = false;
        go('notice', {
          notice: {
            kind: 'handoff',
            url: dest,
          },
        });
      }, 2500);
      window.location.assign(dest);
    } catch {
      handingOff = false;
      go('notice', {
        notice: {
          kind: 'generic',
          message: 'Network error while connecting to ResQ. Please try again.',
        },
      });
    }
  }

  async function continueWithGoogle() {
    if (state.busy) return;
    if (isProvider) {
      window.location.assign(`${portalAppUrl}${targetPath}?auth=google`);
      return;
    }

    if (!googleConfig.apiKey || !googleConfig.authDomain || !googleConfig.projectId) {
      fail({}, 'Google sign-in is unavailable right now. Try signing in with your phone or email.');
      return;
    }

    setState({ busy: 'google', banner: '', fix: '' });
    try {
      googleAuth ??= initializeAuth(initializeApp(googleConfig, 'website-google-sign-in'), {
        popupRedirectResolver: browserPopupRedirectResolver,
      });
      const { user } = await signInWithPopup(googleAuth, new GoogleAuthProvider());
      const { ok, data } = await apiPost('/v1/auth/oauth/login', {
        provider: 'google',
        idToken: await user.getIdToken(),
      });
      const token = data.data?.token;
      if (disposed) return;
      if (!ok || !token) {
        fail({}, data.message || 'Google sign-in could not be completed. Please try again.');
        return;
      }
      await redirectWithHandoff(token);
    } catch (error) {
      const code = (error as { code?: string } | null)?.code;
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setState({ busy: '' });
        return;
      }
      fail({}, code === 'auth/popup-blocked'
        ? 'Allow pop-ups for this website and try Google sign-in again.'
        : 'Google sign-in is unavailable right now. Try signing in with your phone or email.');
    }
  }

  async function sendOtp(channel: 'email' | 'phone', dest: string, display: string, purpose: 'auth' | 'reset') {
    const busyKey = purpose === 'reset' ? 'forgot' : channel;
    const fieldKey = purpose === 'reset' ? 'ident' : channel;
    setState({ busy: busyKey });

    try {
      const { status, ok, data } = await apiPost<{ resendAt?: number; until?: number }>(
        '/v1/auth/otp/send',
        { channel, destination: dest, purpose, role: backendRole }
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
        fail({ [fieldKey]: data.message || 'Could not send verification code.' });
        return;
      }

      go('code', {
        flow: {
          kind: channel,
          dest,
          display,
          purpose,
          resendAt: data.resendAt || Date.now() + 30_000,
          resends: 0,
        },
        notice: null,
        remember: false,
      });
    } catch {
      fail({ [fieldKey]: 'Unable to reach the server. Please check your connection and try again.' });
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
    await sendOtp('phone', check.dest, check.display, 'auth');
  }

  async function onEmail(e: FormEvent) {
    e.preventDefault();
    if (state.busy) return;
    const check = validateEmail(val('email'));
    if (check.err || !check.value || !check.display) {
      setState({ err: { email: check.err || 'Enter a valid email address.' }, fix: check.fix || '' });
      return;
    }
    await sendOtp('email', check.value, check.display, 'auth');
  }

  async function onCode(e: FormEvent) {
    e.preventDefault();
    if (state.busy || submittingCode || handingOff) return;
    const flow = state.flow;
    if (!flow) {
      go('entry');
      return;
    }

    const raw = val('code').replace(/\D/g, '');
    if (!raw) return fail({ code: 'Enter the 6-digit code.' });
    if (raw.length !== 6) return fail({ code: 'The code has 6 digits. Check it and try again.' });

    submittingCode = true;
    setState({ busy: 'code' });
    try {
      const { status, ok, data } = await apiPost<{
        needsSetup?: boolean;
        setupToken?: string;
        resetToken?: string;
        left?: number;
        until?: number;
        repeat?: boolean;
      }>('/v1/auth/otp/verify', {
        channel: flow.kind,
        destination: flow.dest,
        code: raw,
        purpose: flow.purpose,
        role: backendRole,
      });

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

      const token = data.token || data.data?.token;
      if (token) {
        await redirectWithHandoff(token);
        return;
      }

      fail({ code: 'Verification succeeded, but no session token was returned.' });
    } catch {
      fail({ code: 'Unable to reach the server. Please try again.' });
    } finally {
      submittingCode = false;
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
      const { status, ok, data } = await apiPost<{ resendAt?: number; until?: number }>(
        '/v1/auth/otp/send',
        {
          channel: flow.kind,
          destination: flow.dest,
          purpose: flow.purpose,
          role: backendRole,
          isResend: true,
        }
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
          setState({ busy: '', flow: { ...flow, resendAt: data.until }, now: Date.now() });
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
    if (rawIdent.includes('@')) {
      const em = validateEmail(rawIdent);
      if (em.err || !em.value) {
        fail({ ident: em.err || 'Enter a valid email address.' });
        return;
      }
      identifier = em.value;
    } else {
      const ph = validatePhone(inferDial(rawIdent), rawIdent);
      if (ph.err || !ph.dest) {
        fail({ ident: ph.err || 'Enter a valid phone number.' });
        return;
      }
      identifier = ph.dest;
    }

    setState({ busy: 'pw' });
    try {
      const { status, ok, data } = await apiPost<{ left?: number; until?: number }>(
        '/v1/auth/portal-login',
        { identifier, password: pw, role: backendRole }
      );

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
        const warning =
          typeof data.left === 'number' && data.left <= 2
            ? `You have ${data.left} ${data.left === 1 ? 'try' : 'tries'} left before we pause password sign-in.`
            : '';
        fail({ pw: data.message || 'That phone number, email or password is not right.' }, warning);
        return;
      }

      const token = data.token || data.data?.token;
      if (token) {
        await redirectWithHandoff(token);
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
    if (!rawIdent) {
      fail({ ident: 'Enter your phone number or email.' });
      return;
    }

    if (rawIdent.includes('@')) {
      const em = validateEmail(rawIdent);
      if (em.err || !em.value || !em.display) {
        fail({ ident: em.err || 'Enter a valid email address.' });
        return;
      }
      await sendOtp('email', em.value, em.display, 'reset');
      return;
    }

    const ph = validatePhone(inferDial(rawIdent), rawIdent);
    if (ph.err || !ph.dest || !ph.display) {
      fail({ ident: ph.err || 'Enter a valid phone number.' });
      return;
    }
    await sendOtp('phone', ph.dest, ph.display, 'reset');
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
    const rule = passwordRule(p, flow.kind === 'email' ? flow.dest : undefined);
    if (rule) err.pw = rule;
    if (!p2) err.pw2 = 'Enter the password again.';
    else if (p !== p2) err.pw2 = 'The passwords do not match.';
    if (Object.keys(err).length) {
      fail(err);
      return;
    }

    setState({ busy: 'np' });
    try {
      const { ok, data } = await apiPost('/v1/auth/otp/reset-password', {
        resetToken: flow.resetToken,
        newPassword: p,
      });
      const token = data.token || data.data?.token;
      if (!ok || !token) {
        fail({ pw: data.message || 'Could not save new password.' });
        return;
      }
      await redirectWithHandoff(token);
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
    let payload: Record<string, unknown> = { setupToken: flow.setupToken };

    if (isProvider) {
      const org = validateName(val('org'), 'your organisation name', 2, 80);
      if (org.err) err.org = org.err;

      const addr = val('addr').replace(/\s+/g, ' ').trim();
      if (!addr) err.addr = 'Enter the address.';
      else if (addr.length < 8) err.addr = 'That address looks too short. Add the street and area.';
      else if (addr.length > 160) err.addr = 'That address is too long.';

      const rawWp = val('wphone').trim();
      const wp = validatePhone(inferDial(rawWp), rawWp);
      if (wp.err) err.wphone = wp.err;

      const we = validateEmail(val('wemail'));
      if (we.err) err.wemail = we.err;

      if (!state.agree) err.agree = 'Tick the box to agree before you continue.';
      if (Object.keys(err).length) {
        fail(err, 'Fix the highlighted fields to continue.');
        return;
      }

      payload = {
        ...payload,
        orgName: org.value,
        address: addr,
        workPhone: wp.dest,
        workEmail: we.value,
      };
    } else {
      const fn = validateName(val('fn'), 'your first name');
      if (fn.err) err.fn = fn.err;
      const ln = validateName(val('ln'), 'your last name');
      if (ln.err) err.ln = ln.err;

      let email = flow.kind === 'email' ? flow.dest : '';
      if (flow.kind === 'phone') {
        const rawEmail = val('semail').trim();
        if (!rawEmail) {
          err.semail = 'Enter your email address for booking confirmations.';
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

      if (!state.agree) err.agree = 'Tick the box to agree before you continue.';
      if (Object.keys(err).length) {
        fail(err, 'Fix the highlighted fields to continue.');
        return;
      }

      payload = {
        ...payload,
        firstName: fn.value,
        lastName: ln.value,
        email,
        phoneNumber,
      };
    }

    setState({ busy: 'setup' });
    try {
      const { status, ok, data } = await apiPost('/v1/auth/otp/complete-setup', payload);
      if (status === 401 || data.error === 'regexpired') {
        go('notice', { notice: { kind: 'regexpired' } });
        return;
      }
      if (data.error === 'phoneTaken') {
        fail({ [isProvider ? 'wphone' : 'sphone']: data.message || 'That number is already on another account.' });
        return;
      }
      if (data.error === 'emailTaken') {
        fail({ [isProvider ? 'wemail' : 'semail']: data.message || 'That email is already on another account.' });
        return;
      }
      const token = data.token || data.data?.token;
      if (!ok || !token) {
        fail({}, data.message || 'Could not finish creating your account.');
        return;
      }

      await redirectWithHandoff(token);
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
        body: `${left > 0 ? `Too many wrong passwords. Try again in ${fmtClock(left)}. ` : 'The pause is over. '}You can sign in with a code instead.`,
        p: 'Sign in with a code',
        pa: () => go('entry', { flow: null, notice: null }),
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
        title: isProvider ? 'Provider portal only' : 'Patient portal only',
        body: n.message || 'Please use the sign-in page for your account type.',
        p: 'Back to start',
        pa: () => go('entry', { flow: null, notice: null }),
        pd: false,
        s: '',
        sa: () => {},
      };
    }
    if (n.kind === 'handoff' && n.url) {
      return {
        title: 'Sign-in confirmed',
        body: isProvider
          ? 'Continue to your Provider dashboard to finish signing in.'
          : 'Continue to your ResQ patient portal to finish signing in.',
        p: 'Continue to ResQ',
        pa: () => {
          if (n.url) window.location.assign(n.url);
        },
        pd: false,
        s: 'Back to start',
        sa: () => go('entry', { flow: null, notice: null }),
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
    const isEmailFlow = f?.kind === 'email';
    const notice = noticeProps();
    const fields = [
      'gm',
      'phone',
      'email',
      'code',
      'ident',
      'pw',
      'pw2',
      'bk',
      'fn',
      'ln',
      'semail',
      'sphone',
      'org',
      'addr',
      'wphone',
      'wemail',
      'agree',
    ];
    const fieldProps: Record<string, unknown> = {};
    for (const key of fields) {
      fieldProps[`fc_${key}`] = state.err[key] ? 'bad' : '';
      fieldProps[`er_${key}`] = state.err[key] || '';
      fieldProps[`cl_${key}`] = clear(key);
    }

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
      notSetup: state.screen !== 'setup',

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
            rule: p.length >= 8 ? passwordRule(p, f?.kind === 'email' ? f.dest : undefined) : '',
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
            rule: p.length >= 8 ? passwordRule(p, f?.kind === 'email' ? f.dest : undefined) : '',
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
      goGoogle: continueWithGoogle,
      goPassword: () => go('password'),
      goForgot: () => go('forgot'),
      goBackup: () => {},
      goSecond: () => {},
      change: () => {
        if (f?.purpose === 'reset') go('forgot');
        else if (f?.kind === 'email') go('email');
        else go('entry');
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
          ? 'If there is a ResQ account for '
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
      setupEmailKind: f?.kind === 'email',
      setupGoogle: false,
      lockedPhone: f?.kind === 'phone' ? f.dest : '',
      lockedEmail: f?.kind === 'email' ? f.dest : '',
      emailLocked: f?.kind === 'email',
      emailOpen: f?.kind === 'phone',

      nTitle: notice.title,
      nBody: notice.body,
      nP: notice.p,
      nPa: notice.pa,
      nPd: notice.pd,
      nS: notice.s,
      hasNS: Boolean(notice.s),
      nSa: notice.sa,

      photo,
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
    if (handoffTimer !== null) window.clearTimeout(handoffTimer);
  };
}
