// The handoff's browser-only authentication demo, shared by all three roles.
const photos = {
  patient: '/assets/img/mri-patient.jpg',
  provider: '/assets/img/lab.jpg',
  doctor: '/assets/img/screening.jpg',
};

export function startDemoAuth(ROLE, onRender) {
  const CFG = { seeds: [], photo: photos[ROLE] };
  let comp;
  let pending = false;
  let booted = false;
  let disposed = false;

  function DCLogic() {}
  DCLogic.prototype.setState = function (patch) {
    if (disposed) return;
    const update = typeof patch === 'function' ? patch(this.state) : patch;
    this.state = Object.assign({}, this.state, update);
    if (!pending) {
      pending = true;
      Promise.resolve().then(render);
    }
  };

  function render() {
    pending = false;
    if (disposed) return;
    onRender(comp.renderVals());
    if (booted || window.innerWidth > 560) comp.componentDidUpdate();
    booted = true;
  }

  /* ResQ auth service (local stand-in for the server). Every rule lives here, never in screen code. */
  var MIN = 60000, HOUR = 3600000, DAY = 86400000;
  var POL = { validMin: 60, cooldownSec: 30, maxResends: 3, maxAttempts: 5, hourlyCap: 10, lockFirstMin: 5, lockRepeatMin: 15, pwTries: 5, pwLockMin: 15, backupTries: 5, trustDays: 30, regResumeMin: 30 };
  var DEMO = '123456';
  var NG = /^[789]\d{9}$/;
  var TYPOS = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gnail.com': 'gmail.com', 'gmail.con': 'gmail.com', 'yaho.com': 'yahoo.com', 'yahoo.co': 'yahoo.com', 'hotmial.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'outlok.com': 'outlook.com', 'outlook.con': 'outlook.com' };
  var DISPOSABLE = ['mailinator.com', 'tempmail.com', '10minutemail.com', 'guerrillamail.com', 'yopmail.com', 'trashmail.com', 'sharklasers.com', 'getnada.com'];
  var STORE = { get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} } };
  var DB = null, KEY = 'resq.auth.v1', SEEDS = [];
  function initCore(role, seeds) { KEY = 'resq.auth.' + role + '.v2'; SEEDS = seeds; DB = null; }
  function db() {
    if (DB) return DB;
    var s = STORE.get(KEY);
    if (s) { try { DB = JSON.parse(s); } catch (e) { DB = null; } }
    if (!DB) DB = { accounts: JSON.parse(JSON.stringify(SEEDS)), otp: {}, trust: {}, pwTries: {}, bkTries: {}, reg: null, session: null, dev: 'd' + Math.random().toString(36).slice(2, 9) };
    return DB;
  }
  function save() { STORE.set(KEY, JSON.stringify(db())); }
  function resetDemo() { DB = null; STORE.set(KEY, ''); db(); save(); }
  function mask(dial, d) { return dial + ' ••• •••• ' + d.slice(-3); }
  function maskEmail(e) { var a = e.split('@'); return a[0].charAt(0) + '•••@' + a[1]; }
  /* ---- phone and email ---- */
  var CTRY = { '+233': { n: 'Ghanaian', len: 9 }, '+27': { n: 'South African', len: 9 }, '+44': { n: 'UK', len: 10 } };
  function inferDial(raw) {
    var s = String(raw == null ? '' : raw).trim();
    var codes = ['+234', '+233', '+27', '+44'];
    for (var i = 0; i < codes.length; i++) if (s.indexOf(codes[i]) === 0) return codes[i];
    return '+234';
  }
  function phoneNorm(dial, raw) {
    var s = String(raw == null ? '' : raw).trim();
    if (!s) return { err: 'Enter your phone number.' };
    if (/[A-Za-z]/.test(s)) return { err: 'Use digits only. Letters are not allowed in a phone number.' };
    var d = s.replace(/[\s\-().]/g, ''), plus = d.charAt(0) === '+';
    d = d.replace(/^\+/, '');
    if (/\D/.test(d)) return { err: 'That number has characters we cannot use. Use digits only.' };
    var dd = dial.replace('+', '');
    if (plus) { if (d.indexOf(dd) !== 0) return { err: 'That number starts with a different country code. Choose the right country.' }; d = d.slice(dd.length); }
    else if (dial === '+234' && d.indexOf('234') === 0 && d.length === 13) d = d.slice(3);
    d = d.replace(/^0+/, '');
    if (!d) return { err: 'Enter your phone number.' };
    if (dial === '+234') {
      if (d.length < 10) return { err: 'That number is too short. Nigerian numbers have 10 digits after the 0.' };
      if (d.length > 10) return { err: 'That number is too long. Check for an extra digit.' };
      if (!NG.test(d)) return { err: 'Nigerian mobile numbers start with 070, 080, 081, 090 or 091.' };
    } else if (CTRY[dial]) {
      var cy = CTRY[dial];
      if (d.length < cy.len) return { err: 'That number is too short. ' + cy.n + ' numbers have ' + cy.len + ' digits after the 0.' };
      if (d.length > cy.len) return { err: 'That number is too long. Check for an extra digit.' };
    } else {
      if (d.length < 6) return { err: 'That number is too short. Check it and try again.' };
      if (d.length > 12) return { err: 'That number is too long. Check for an extra digit.' };
    }
    return { ok: true, dest: dial + d, display: mask(dial, d) };
  }
  function emailNorm(raw) {
    var s = String(raw == null ? '' : raw).trim().toLowerCase();
    if (!s) return { err: 'Enter your email address.' };
    if (s.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) || /\.\./.test(s)) return { err: 'Enter a valid email address, like name@example.com.' };
    var p = s.split('@'), dom = p[1];
    if (TYPOS[dom]) return { err: 'Did you mean ' + p[0] + '@' + TYPOS[dom] + '?', fix: p[0] + '@' + TYPOS[dom] };
    if (DISPOSABLE.indexOf(dom) >= 0) return { err: 'Use a permanent email address. Temporary inboxes are not supported.' };
    return { ok: true, value: s, display: maskEmail(s) };
  }
  function nameCheck(raw, label, min, max) {
    var s = String(raw == null ? '' : raw).replace(/\s+/g, ' ').trim();
    if (!s) return { err: 'Enter ' + label + '.' };
    if (s.length < (min || 2)) return { err: 'That looks too short. Enter ' + label + ' in full.' };
    if (s.length > (max || 40)) return { err: 'That is too long. Use ' + (max || 40) + ' characters or fewer.' };
    if (!/^[\p{L}][\p{L}\p{M}'’.\- ]*$/u.test(s)) return { err: 'Use letters, spaces, hyphens and apostrophes only.' };
    return { ok: true, value: s };
  }
  /* ---- accounts ---- */
  function findPhone(p) { return db().accounts.filter(function (a) { return a.phone === p; })[0] || null; }
  function findEmail(e) { return db().accounts.filter(function (a) { return a.email && a.email === e; })[0] || null; }
  function findGoogle(e) { return db().accounts.filter(function (a) { return a.googleEmail === e; })[0] || null; }
  function findId(id) { return db().accounts.filter(function (a) { return a.id === id; })[0] || null; }
  function findDest(dest) { return dest.indexOf('@') > 0 ? findEmail(dest) : findPhone(dest); }
  /* ---- one-time codes (limits keyed to the destination) ---- */
  function otpRec(dest) { var o = db().otp; return o[dest] || (o[dest] = { sends: [], attempts: 0, code: null, expiresAt: 0, resendAt: 0, lockUntil: 0, locks: [], resends: 0 }); }
  function otpSend(dest, resend) {
    var r = otpRec(dest), now = Date.now();
    if (r.lockUntil > now) return { error: 'locked', until: r.lockUntil };
    if (resend && r.resendAt > now) return { error: 'cooldown', until: r.resendAt };
    if (resend && r.resends >= POL.maxResends) return { error: 'resends' };
    r.sends = r.sends.filter(function (t) { return now - t < HOUR; });
    if (r.sends.length >= POL.hourlyCap) return { error: 'cap', until: r.sends[0] + HOUR };
    r.sends.push(now); r.code = DEMO; r.expiresAt = now + POL.validMin * MIN; r.resendAt = now + POL.cooldownSec * 1000;
    r.resends = resend ? r.resends + 1 : 0;
    if (!resend) r.attempts = 0; /* tries survive a resend: a new code is not a fresh budget of guesses */
    save(); return { ok: true, resendAt: r.resendAt, resends: r.resends };
  }
  function otpVerify(dest, raw) {
    var r = otpRec(dest), now = Date.now(), code = String(raw || '').replace(/\D/g, '');
    if (r.lockUntil > now) return { error: 'locked', until: r.lockUntil };
    if (!r.code || now > r.expiresAt) { save(); return { error: 'expired' }; }
    if (code === r.code) { r.code = null; r.attempts = 0; r.expiresAt = 0; save(); return { ok: true }; }
    r.attempts++;
    if (r.attempts >= POL.maxAttempts) {
      r.locks = (r.locks || []).filter(function (t) { return now - t < HOUR; });
      var m = r.locks.length ? POL.lockRepeatMin : POL.lockFirstMin;
      r.locks.push(now); r.lockUntil = now + m * MIN; r.attempts = 0; r.code = null; save();
      return { error: 'locked', until: r.lockUntil, repeat: m === POL.lockRepeatMin };
    }
    save(); return { error: 'wrong', left: POL.maxAttempts - r.attempts };
  }
  function otpState(dest) { var r = otpRec(dest); return { resendAt: r.resendAt, lockUntil: r.lockUntil, resends: r.resends, expiresAt: r.expiresAt }; }
  /* ---- password and backup-code tries ---- */
  function tryRec(map, id) { var d = db()[map]; return d[id] || (d[id] = { n: 0, lockUntil: 0 }); }
  function passwordCheck(acct, pw, key) {
    var t = tryRec('pwTries', key), now = Date.now();
    if (t.lockUntil > now) return { error: 'locked', until: t.lockUntil };
    if (acct && acct.pw && acct.pw === pw && acct.status !== 'x') { t.n = 0; save(); return { ok: true }; }
    t.n++;
    if (t.n >= POL.pwTries) { t.n = 0; t.lockUntil = now + POL.pwLockMin * MIN; save(); return { error: 'locked', until: t.lockUntil }; }
    save(); return { error: 'wrong', left: POL.pwTries - t.n };
  }
  function backupCheck(acct, raw) {
    var t = tryRec('bkTries', acct.id), now = Date.now(), c = String(raw || '').replace(/\D/g, '');
    if (t.lockUntil > now) return { error: 'locked', until: t.lockUntil };
    var list = (acct.security && acct.security.backup) || [], i = -1;
    for (var k = 0; k < list.length; k++) if (list[k].replace(/\D/g, '') === c && c.length === 8) i = k;
    if (i >= 0) { list.splice(i, 1); t.n = 0; save(); return { ok: true, left: list.length }; }
    t.n++;
    if (t.n >= POL.backupTries) { t.n = 0; t.lockUntil = now + HOUR; save(); return { error: 'locked', until: t.lockUntil }; }
    save(); return { error: 'wrong', left: POL.backupTries - t.n };
  }
  function passwordRule(pw, acct, dest) {
    if (!pw) return 'Enter a new password.';
    if (pw.length < 8) return 'Use at least 8 characters.';
    if (pw.length > 128) return 'That password is too long. Use 128 characters or fewer.';
    var digits = pw.replace(/\D/g, '');
    var pd = digits.replace(/^0+/, ''), nat = acct && acct.phone ? acct.phone.replace(/\D/g, '').replace(/^234/, '') : '';
    if (nat && pd.length >= 8 && (nat.indexOf(pd) >= 0 || pd.indexOf(nat) >= 0)) return 'Do not use your phone number as your password.';
    if (acct && acct.email && pw.toLowerCase() === acct.email) return 'Do not use your email address as your password.';
    if (/^(.)\1+$/.test(pw)) return 'Choose something less repetitive.';
    if (['password', 'password1', '12345678', 'qwertyuiop', '11111111'].indexOf(pw.toLowerCase()) >= 0) return 'That password is too common. Choose another.';
    return '';
  }
  /* ---- trust, sessions, registration ---- */
  function isTrusted(id) { var t = db().trust[id + '|' + db().dev]; return !!t && t > Date.now(); }
  function trustDevice(id) { db().trust[id + '|' + db().dev] = Date.now() + POL.trustDays * DAY; save(); }
  function startSession(id, remember) { db().session = { id: id, at: Date.now() }; if (remember) trustDevice(id); save(); }
  function endSession() { db().session = null; save(); }
  function secondFactor(acct, first) {
    if (!acct || !acct.security || !acct.security.twoStep) return null;
    if (first === 'google') return null;
    var hasP = !!acct.phone, hasE = !!acct.email && acct.emailVerified;
    if (first === 'email') return hasP ? { kind: 'phone', dest: acct.phone, display: mask('+234', acct.phone.slice(4)) } : null;
    return hasE ? { kind: 'email', dest: acct.email, display: maskEmail(acct.email) } : (hasP && first !== 'phone' ? { kind: 'phone', dest: acct.phone, display: mask('+234', acct.phone.slice(4)) } : null);
  }
  function openReg(p) { db().reg = Object.assign({ at: Date.now(), dev: db().dev }, p); save(); return db().reg; }
  function regFresh() { var g = db().reg; return g && g.dev === db().dev && Date.now() - g.at < POL.regResumeMin * MIN ? g : null; }
  function closeReg() { db().reg = null; save(); }
  function createAccount(g, v) {
    var d = db();
    if (!g || Date.now() - g.at > POL.regResumeMin * MIN * 2) return { error: 'expired' };
    if (g.kind === 'phone' && findPhone(g.dest) && !g.allowDup) return { error: 'exists' };
    if (g.kind === 'email' && findEmail(g.dest)) return { error: 'exists' };
    if (g.kind === 'google' && findGoogle(g.email)) return { error: 'exists' };
    if (g.kind !== 'phone' && v.phone && findPhone(v.phone)) return { error: 'phoneTaken' };
    var em = v.email || (g.kind === 'email' ? g.dest : g.email) || '';
    var other = em ? findEmail(em) : null;
    if (other) return { error: 'emailTaken' };
    var a = { id: 'u' + Math.random().toString(36).slice(2, 8), status: 'active', createdAt: Date.now(), phone: g.kind === 'phone' ? g.dest : (v.phone || ''), email: em, emailVerified: g.kind === 'email', googleEmail: g.kind === 'google' ? g.email : '', pw: '', security: { twoStep: false, backup: [] },
      first: v.first || '', last: v.last || '', org: v.org || '', licence: v.licence || null, org_info: v.org_info || null };
    d.accounts.push(a); d.reg = null; startSession(a.id, false); save();
    return { ok: true, account: a };
  }
  function setPassword(id, pw) { var a = findId(id); if (a) { a.pw = pw; save(); } }
  function fmtClock(ms) { var s = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s / 60); s = s % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
  function fmtWait(ms) { var m = Math.max(1, Math.ceil(ms / MIN)); return m >= 60 ? 'about an hour' : m + (m === 1 ? ' minute' : ' minutes'); }

  var SCREENS = ['entry', 'email', 'google', 'addphone', 'code', 'password', 'forgot', 'newpass', 'second', 'backup', 'setup', 'notice', 'welcome'];
  var FIELDS = ['gm', 'phone', 'email', 'code', 'ident', 'pw', 'pw2', 'bk', 'fn', 'ln', 'gm', 'semail', 'sphone', 'lic', 'body', 'agree', 'org', 'addr', 'wphone', 'wemail', 'cname', 'crole', 'days', 'hours', 'logo'];
  var $ = function (id) { return document.getElementById(id); };
  var val = function (id) { var e = $(id); return e ? e.value : ''; };
  function makeState() {
    initCore(ROLE, CFG.seeds);
    var reg = regFresh();
    return { screen: db().session && findId(db().session.id) ? 'welcome' : 'entry', err: {}, fix: '', banner: '', bannerKind: 'err', busy: '', flow: null, remember: false, showPw: false, slide: 0, paused: false,
      now: Date.now(), vp: 'auto', vpOpen: false, resume: reg && reg.role === ROLE ? reg : null, notice: null, days: { Mon: 1, Tue: 1, Wed: 1, Thu: 1, Fri: 1, Sat: 0, Sun: 0 }, agree: false, pwOk: { len: false, match: false, rule: '' }, logoName: '', sid: db().session ? db().session.id : null, fresh: false };
  }
  class Component extends DCLogic {
    state = makeState();
    componentDidMount() {
      this._tick = setInterval(() => {
        var s = this.state.screen, t = this.state.notice;
        if (['code', 'second', 'notice'].indexOf(s) >= 0) this.setState({ now: Date.now() });
      }, 1000);
    }
    componentWillUnmount() { clearInterval(this._tick); clearTimeout(this._busy); }
    componentDidUpdate() {
      if (this._last !== this.state.screen) {
        this._last = this.state.screen;
        var s = this.state.screen, id = { entry: 'phone', email: 'email', addphone: 'phone', code: 'code', second: 'code', backup: 'bk', password: 'ident', forgot: 'ident', newpass: 'pw', setup: 'fn', google: 'gm' }[s];
        var el = id && $(id) ; if (!el) el = $('h-' + s);
        if (el) { try { el.focus({ preventScroll: true }); } catch (e) {} }
        try { window.scrollTo(0, 0); } catch (e) {}
        if (s === 'setup') this.prefillSetup();
      }
    }
    prefillSetup() {
      var g = regFresh(); if (!g) return; var put = function (id, v) { var el = $(id); if (el && v && !el.value) el.value = v; };
      put('fn', g.given); put('ln', g.family);
      if (ROLE === 'provider') { put('wphone', g.kind === 'phone' ? g.dest : ''); put('wemail', g.kind === 'google' ? g.email : (g.kind === 'email' ? g.dest : '')); }
    }
    /* ---- helpers ---- */
    go(screen, extra) { this.setState(Object.assign({ screen: screen, err: {}, fix: '', banner: '', busy: '' }, extra || {})); }
    fail(map, banner) { this.setState({ err: map, banner: banner || '', bannerKind: 'err', busy: '' }); setTimeout(() => { var k = Object.keys(map)[0], el = k && $(k); if (el && el.focus) el.focus(); }, 30); }
    later(fn, ms) { clearTimeout(this._busy); this._busy = setTimeout(fn, ms || 550); }
    clear(name) { return () => { if (this.state.err[name] || this.state.banner || this.state.fix) { var e = Object.assign({}, this.state.err); delete e[name]; this.setState({ err: e, banner: '', fix: '' }); } }; }
    /* ---- entry: phone ---- */
    submitPhone(addphone) {
      return (e) => {
        e.preventDefault(); if (this.state.busy) return;
        var r = phoneNorm(val('cc') || '+234', val('phone'));
        if (r.err) return this.fail({ phone: r.err });
        if (addphone) {
          var g = this.state.flow, ex = findPhone(r.dest);
          if (ex && ex.googleEmail !== g.email) return this.go('notice', { notice: { kind: 'linkconflict' } });
          this.setState({ busy: 'phone' }); return this.later(() => this.sendFirst({ kind: 'google', dest: r.dest, display: r.display, email: g.email, purpose: 'addphone' }));
        }
        this.setState({ busy: 'phone', resume: null });
        this.later(() => this.sendFirst({ kind: 'phone', dest: r.dest, display: r.display, purpose: 'auth' }));
      };
    }
    submitEmail() {
      return (e) => {
        e.preventDefault(); if (this.state.busy) return;
        var r = emailNorm(val('email'));
        if (r.err) { this.setState({ err: { email: r.err }, fix: r.fix || '' }); return; }
        this.setState({ busy: 'email', resume: null });
        this.later(() => this.sendFirst({ kind: 'email', dest: r.value, display: r.display, purpose: 'auth' }));
      };
    }
    sendFirst(flow) {
      var r = otpSend(flow.dest, false);
      if (r.error) return this.blocked(r, flow);
      this.go('code', { flow: flow, notice: null, remember: false });
    }
    blocked(r, flow) {
      if (r.error === 'locked') return this.go('notice', { flow: flow, notice: { kind: 'locked', until: r.until } });
      if (r.error === 'cap') return this.go('notice', { flow: flow, notice: { kind: 'cap', until: r.until } });
      if (r.error === 'resends') return this.go('notice', { flow: flow, notice: { kind: 'resends' } });
      this.go('notice', { notice: { kind: 'generic' } });
    }
    useFix() { var f = this.state.fix, el = $('email') || $('semail'); if (el) el.value = f; this.setState({ fix: '', err: {} }); }
    /* ---- code ---- */
    submitCode(e) {
      e.preventDefault(); if (this.state.busy) return;
      var f = this.state.flow; if (!f) return this.go('entry');
      var raw = val('code').replace(/\D/g, '');
      if (!raw) return this.fail({ code: 'Enter the 6-digit code.' });
      if (raw.length !== 6) return this.fail({ code: 'The code has 6 digits. Check it and try again.' });
      this.setState({ busy: 'code' });
      this.later(() => {
        var r = otpVerify(f.dest, raw);
        if (r.error === 'locked') return this.go('notice', { notice: { kind: 'locked', until: r.until } });
        if (r.error === 'expired') { var el = $('code'); if (el) el.value = ''; return this.fail({ code: 'That code has expired. Send a new code.' }); }
        if (r.error === 'wrong') { var el2 = $('code'); if (el2) el2.value = ''; return this.fail({ code: 'That code is not right. ' + r.left + (r.left === 1 ? ' try' : ' tries') + ' left.' }); }
        this.afterVerified(f);
      });
    }
    onCodeInput() { return () => { var el = $('code'); if (el) { var d = el.value.replace(/\D/g, '').slice(0, 6); if (el.value !== d) el.value = d; } this.clear('code')(); }; }
    resend() {
      var f = this.state.flow; if (!f || this.state.busy) return;
      var r = otpSend(f.dest, true);
      if (r.error === 'cooldown') return this.setState({ now: Date.now() });
      if (r.error) return this.blocked(r, f);
      var el = $('code'); if (el) { el.value = ''; el.focus(); }
      this.setState({ banner: 'A new code is on its way. Use the newest one.', bannerKind: 'ok', err: {}, now: Date.now() });
    }
    afterVerified(f) {
      if (f.purpose === 'second') return this.finishSignIn(findId(f.accountId), f.remember);
      if (f.purpose === 'reset') {
        var a = findDest(f.dest);
        if (!a) { openReg({ kind: f.kind, dest: f.dest, display: f.display, role: ROLE }); return this.go('setup', { flow: f }); }
        return this.go('newpass', { flow: Object.assign({}, f, { accountId: a.id }) });
      }
      if (f.purpose === 'addphone') {
        var ex = findPhone(f.dest);
        if (ex) { if (ex.googleEmail === f.email) return this.finishSignIn(ex, this.state.remember, 'google'); return this.go('notice', { notice: { kind: 'linkconflict' } }); }
        openReg({ kind: 'google', dest: f.dest, display: f.display, email: f.email, role: ROLE }); return this.go('setup', { flow: f });
      }
      var acct = findDest(f.dest);
      if (acct) return this.startSignIn(acct, f.kind, this.state.remember);
      openReg({ kind: f.kind, dest: f.dest, display: f.display, role: ROLE }); this.go('setup', { flow: f });
    }
    startSignIn(acct, first, remember) {
      if (acct.status === 'suspended') return this.go('notice', { notice: { kind: 'suspended' } });
      var second = isTrusted(acct.id) ? null : secondFactor(acct, first);
      if (second) {
        var r = otpSend(second.dest, false);
        if (r.error) return this.blocked(r, second);
        return this.go('second', { flow: { kind: second.kind, dest: second.dest, display: second.display, purpose: 'second', accountId: acct.id, remember: remember, first: first } });
      }
      this.finishSignIn(acct, remember, first);
    }
    finishSignIn(acct, remember, first) {
      if (!acct) return this.go('entry');
      if (acct.status === 'suspended') return this.go('notice', { notice: { kind: 'suspended' } });
      startSession(acct.id, remember || (this.state.flow && this.state.flow.remember));
      this.go('welcome', { sid: acct.id, fresh: false, flow: null, resume: null });
    }
    /* ---- password ---- */
    submitPassword(e) {
      e.preventDefault(); if (this.state.busy) return;
      var id = val('ident').trim(), pw = val('pw'), err = {};
      if (!id) err.ident = 'Enter your phone number or email.';
      if (!pw) err.pw = 'Enter your password.';
      if (Object.keys(err).length) return this.fail(err);
      var acct = null, key = id.toLowerCase();
      if (id.indexOf('@') > 0) { var em = emailNorm(id); if (em.ok) acct = findEmail(em.value); key = em.value || key; }
      else { var ph = phoneNorm(inferDial(id), id); if (ph.ok) { acct = findPhone(ph.dest); key = ph.dest; } }
      this.setState({ busy: 'pw' });
      this.later(() => {
        var r = passwordCheck(acct, pw, key);
        if (r.error === 'locked') return this.go('notice', { notice: { kind: 'pwlocked', until: r.until } });
        if (r.error === 'wrong') { var el = $('pw'); if (el) el.value = ''; return this.fail({ pw: 'That phone number, email or password is not right.' }, r.left <= 2 ? 'You have ' + r.left + (r.left === 1 ? ' try' : ' tries') + ' left before we pause password sign-in.' : ''); }
        this.startSignIn(acct, 'password', false);
      }, 600);
    }
    submitForgot(e) {
      e.preventDefault(); if (this.state.busy) return;
      var id = val('ident').trim(); if (!id) return this.fail({ ident: 'Enter your phone number or email.' });
      var flow;
      if (id.indexOf('@') > 0) { var em = emailNorm(id); if (em.err) return this.fail({ ident: em.err }); flow = { kind: 'email', dest: em.value, display: em.display, purpose: 'reset' }; }
      else { var ph = phoneNorm(inferDial(id), id); if (ph.err) return this.fail({ ident: ph.err }); flow = { kind: 'phone', dest: ph.dest, display: ph.display, purpose: 'reset' }; }
      this.setState({ busy: 'forgot' }); this.later(() => this.sendFirst(flow));
    }
    onPwInput() { return () => { var p = val('pw'), p2 = val('pw2'), a = this.state.flow && this.state.flow.accountId ? findId(this.state.flow.accountId) : null; this.setState({ pwOk: { len: p.length >= 8, match: !!p && p === p2, rule: p.length >= 8 ? passwordRule(p, a) : '' }, err: {}, banner: '' }); }; }
    submitNewPass(e) {
      e.preventDefault(); if (this.state.busy) return;
      var f = this.state.flow, a = findId(f.accountId), p = val('pw'), p2 = val('pw2'), err = {};
      var rule = passwordRule(p, a); if (rule) err.pw = rule;
      if (!p2) err.pw2 = 'Enter the password again.'; else if (p !== p2) err.pw2 = 'The passwords do not match.';
      if (Object.keys(err).length) return this.fail(err);
      this.setState({ busy: 'np' });
      this.later(() => { setPassword(a.id, p); this.finishSignIn(a, false, 'password'); });
    }
    togglePw() { this.setState({ showPw: !this.state.showPw }); }
    /* ---- second step and backup ---- */
    useBackup() { this.go('backup'); }
    submitBackup(e) {
      e.preventDefault(); if (this.state.busy) return;
      var f = this.state.flow, a = findId(f.accountId), raw = val('bk').replace(/\D/g, '');
      if (!raw) return this.fail({ bk: 'Enter one of your 8-digit backup codes.' });
      if (raw.length !== 8) return this.fail({ bk: 'A backup code has 8 digits, like 1234-5678.' });
      this.setState({ busy: 'bk' });
      this.later(() => {
        var r = backupCheck(a, raw);
        if (r.error === 'locked') return this.go('notice', { notice: { kind: 'locked', until: r.until, backup: true } });
        if (r.error === 'wrong') { var el = $('bk'); if (el) el.value = ''; return this.fail({ bk: 'That backup code is not right. ' + r.left + (r.left === 1 ? ' try' : ' tries') + ' left.' }); }
        this.finishSignIn(a, f.remember);
      });
    }
    /* ---- google ---- */
    startGoogle() { this.go('google'); }
    submitGoogle(e) {
      e.preventDefault(); if (this.state.busy) return;
      var r = emailNorm(val('gm')); if (r.err) return this.fail({ gm: r.err });
      var email = r.value; this.setState({ busy: 'google' });
      this.later(() => {
        var ex = findGoogle(email);
        if (ex) return this.startSignIn(ex, 'google', false);
        var local = email.split('@')[0].replace(/[._\-]+/g, ' ').replace(/[0-9]+/g, '').trim();
        var parts = local.split(/\s+/).filter(Boolean).map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); });
        var given = parts[0] || '', family = parts.slice(1).join(' ');
        openReg({ kind: 'google', dest: '', display: email, email: email, given: given, family: family, role: ROLE });
        this.go('setup', { flow: { kind: 'google', email: email, given: given, family: family }, prefill: true });
      }, 700);
    }
    /* ---- setup ---- */
    toggleDay(d) { return () => { var n = Object.assign({}, this.state.days); n[d] = n[d] ? 0 : 1; this.setState({ days: n, err: Object.assign({}, this.state.err, { days: '' }) }); }; }
    onAgree() { return (e) => { this.setState({ agree: e.target.checked, err: Object.assign({}, this.state.err, { agree: '' }) }); }; }
    onLogo() { return (e) => {
      var f = e.target.files && e.target.files[0]; var err = Object.assign({}, this.state.err); delete err.logo;
      if (f) { if (!/^image\/(png|jpe?g|webp|svg\+xml)$/.test(f.type)) { err.logo = 'Choose a PNG, JPG, WebP or SVG image.'; e.target.value = ''; this.setState({ err: err, logoName: '' }); return; }
        if (f.size > 2 * 1024 * 1024) { err.logo = 'That image is over 2 MB. Choose a smaller one.'; e.target.value = ''; this.setState({ err: err, logoName: '' }); return; } }
      this.setState({ err: err, logoName: f ? f.name : '' }); }; }
    submitSetup(e) {
      e.preventDefault(); if (this.state.busy) return;
      var g = regFresh(); if (!g) { return this.go('notice', { notice: { kind: 'regexpired' } }); }
      var err = {}, v = {}, isEmailKind = g.kind === 'email';
      if (ROLE === 'provider') {
        var o = nameCheck(val('org'), 'your organisation name', 2, 80); if (o.err) err.org = o.err; else v.org = o.value;
        var ad = val('addr').replace(/\s+/g, ' ').trim(); if (!ad) err.addr = 'Enter the address.'; else if (ad.length < 8) err.addr = 'That address looks too short. Add the street and area.'; else if (ad.length > 160) err.addr = 'That address is too long.';
        var wp = phoneNorm(inferDial(val('wphone')), val('wphone')); if (wp.err) err.wphone = wp.err; else v.phone = wp.dest;
        var we = emailNorm(val('wemail')); if (we.err) { err.wemail = we.err; } else v.email = we.value;
        v.org_info = { address: ad };
      } else {
        var fn = nameCheck(val('fn'), 'your first name'); if (fn.err) err.fn = fn.err; else v.first = fn.value;
        var ln = nameCheck(val('ln'), 'your last name'); if (ln.err) err.ln = ln.err; else v.last = ln.value;
        var em = val('semail').trim();
        if (!isEmailKind && em) { var r = emailNorm(em); if (r.err) { err.semail = r.err; if (r.fix) this.setState({ fix: r.fix }); } else v.email = r.value; }
        if (g.kind === 'google') v.email = g.email;
        if (isEmailKind || g.kind === 'google') { var sp = val('sphone').trim(); if (sp) { var pr = phoneNorm(inferDial(sp), sp); if (pr.err) err.sphone = pr.err; else v.phone = pr.dest; } }
        if (ROLE === 'doctor') {
          var ln2 = val('lic').trim().toUpperCase(), bd = val('body').replace(/\s+/g, ' ').trim();
          if (ln2 && !/^[A-Z0-9][A-Z0-9\/\- ]{3,23}$/.test(ln2)) err.lic = 'Use 4 to 24 letters, numbers, dashes or slashes.';
          else if (ln2 && !bd) err.body = 'Add the issuing body for this licence number.';
          else if (!ln2 && bd) err.lic = 'Add the licence number, or clear the issuing body.';
          else if (bd.length > 60) err.body = 'That is too long. Use 60 characters or fewer.';
          v.licence = ln2 ? { number: ln2, body: bd, status: 'Submitted' } : { number: '', body: bd, status: 'Not added' };
        }
      }
      if (!this.state.agree) err.agree = 'Tick the box to agree before you continue.';
      if (Object.keys(err).length) return this.fail(err, 'Fix the highlighted fields to continue.');
      this.setState({ busy: 'setup' });
      this.later(() => {
        var r2 = createAccount(g, v);
        if (r2.error === 'expired') return this.go('notice', { notice: { kind: 'regexpired' } });
        if (r2.error === 'exists') return this.go('notice', { notice: { kind: 'exists' } });
        if (r2.error === 'phoneTaken') return this.fail({ sphone: 'That number is already on another ResQ account. Use a different one, or sign in with it instead.' });
        if (r2.error === 'emailTaken') return this.fail({ semail: 'That email is already on another ResQ account. Use a different one, or sign in instead.' });
        this.go('welcome', { sid: r2.account.id, fresh: true, flow: null, resume: null, agree: false });
      }, 800);
    }
    /* ---- resume, notices, sign out ---- */
    resumeSetup() { var g = regFresh(); if (!g) return this.setState({ resume: null }); this.go('setup', { flow: { kind: g.kind, dest: g.dest, display: g.display, email: g.email, given: g.given, family: g.family }, resume: null, prefill: true }); }
    discardResume() { closeReg(); this.setState({ resume: null }); }
    signOut() { endSession(); this.go('entry', { sid: null, flow: null, fresh: false }); }
    toEntry() { this.go('entry', { flow: null, notice: null }); }
    changeContact() { var f = this.state.flow; this.go(f && f.kind === 'email' ? 'email' : (f && f.purpose === 'addphone' ? 'addphone' : (f && f.purpose === 'reset' ? 'forgot' : 'entry')), {}); }
    /* ---- notice content ---- */
    noticeView(now) {
      var n = this.state.notice || { kind: 'generic' }, f = this.state.flow, k = n.kind, left = n.until ? n.until - now : 0;
      var N = { title: 'Something went wrong', body: 'Please go back and try again.', p: 'Back to start', pa: () => this.toEntry(), s: '', sa: null, pd: false };
      if (k === 'locked') { N = { title: n.backup ? 'Too many wrong backup codes' : 'Too many wrong codes', body: left > 0 ? 'For your safety we paused code entry. You can try again in ' + fmtClock(left) + '.' + (n.repeat ? ' Because this happened more than once in an hour, the pause is longer.' : '') : 'The pause is over. You can try again now.', p: left > 0 ? 'Try again in ' + fmtClock(left) : 'Try again', pa: () => this.toEntry(), pd: left > 0, s: 'Sign in with a password', sa: () => this.go('password') }; }
      if (k === 'cap') N = { title: 'Too many codes requested', body: 'We have sent the most codes we can for this number in an hour. Try again in ' + fmtWait(left > 0 ? left : 1) + ', or sign in another way.', p: 'Back to start', pa: () => this.toEntry(), s: 'Sign in with a password', sa: () => this.go('password') };
      if (k === 'resends') N = { title: 'No more codes for now', body: 'You have used all your resends for this number. Use the last code we sent, or start again with a different way to sign in.', p: 'Back to start', pa: () => this.toEntry(), s: 'Sign in with a password', sa: () => this.go('password') };
      if (k === 'pwlocked') N = { title: 'Password sign-in paused', body: (left > 0 ? 'Too many wrong passwords. Try again in ' + fmtClock(left) + '. ' : 'The pause is over. ') + 'You can sign in with a code instead.', p: 'Sign in with a code', pa: () => this.toEntry(), s: 'Reset my password', sa: () => this.go('forgot') };
      if (k === 'suspended') N = { title: 'This account is paused', body: 'You cannot sign in right now. Visit the Help Centre to find out how to get help.', p: 'Back to start', pa: () => this.toEntry(), s: '', sa: null };
      if (k === 'linkconflict') N = { title: 'That number is already on an account', body: 'Sign in with that number instead. You can connect Google to it afterwards.', p: 'Sign in with my number', pa: () => this.toEntry(), s: '', sa: null };
      if (k === 'regexpired') N = { title: 'Your verification timed out', body: 'For your security we ask you to verify again. It only takes a moment.', p: 'Start again', pa: () => { closeReg(); this.toEntry(); }, s: '', sa: null };
      if (k === 'exists') N = { title: 'This number already has an account', body: 'Someone finished sign-up with this number while you were setting up. Sign in instead.', p: 'Sign in', pa: () => { closeReg(); this.toEntry(); }, s: '', sa: null };
      return N;
    }
    renderVals() {
      var st = this.state, now = Date.now(), s = st.screen, f = st.flow, cur = SCREENS, v = {};
      var acct = st.sid ? findId(st.sid) : null, g = regFresh();
      cur.forEach(function (n) { v['s_' + n] = s === n; });
      v.inApp = s === 'welcome'; v.notApp = s !== 'welcome';
      FIELDS.forEach((n) => { v['fc_' + n] = st.err[n] ? 'bad' : ''; v['er_' + n] = st.err[n] || ''; v['cl_' + n] = this.clear(n); });
      v.cl_code = this.onCodeInput(); v.cl_pw = this.onPwInput(); v.cl_pw2 = this.onPwInput();
      v.hasBanner = !!st.banner; v.banner = st.banner; v.bannerCls = st.bannerKind === 'ok' ? 'ok-b' : 'err-b';
      v.hasFix = !!st.fix; v.fix = st.fix; v.useFix = () => this.useFix();
      v.busyPhone = st.busy === 'phone'; v.busyEmail = st.busy === 'email'; v.busyCode = st.busy === 'code'; v.busyPw = st.busy === 'pw'; v.busyForgot = st.busy === 'forgot'; v.busyNp = st.busy === 'np'; v.busyBk = st.busy === 'bk'; v.busySetup = st.busy === 'setup'; v.busyGoogle = st.busy === 'google';
      v.idlePhone = !v.busyPhone; v.idleEmail = !v.busyEmail; v.idleCode = !v.busyCode; v.idlePw = !v.busyPw; v.idleForgot = !v.busyForgot; v.idleNp = !v.busyNp; v.idleBk = !v.busyBk; v.idleSetup = !v.busySetup; v.idleGoogle = !v.busyGoogle; v.onGoogle = (e) => this.submitGoogle(e);
      v.isBusy = !!st.busy; v.notBusy = !st.busy;
      v.onPhone = this.submitPhone(false); v.onAddPhone = this.submitPhone(true); v.onEmail = this.submitEmail(); v.onCode = (e) => this.submitCode(e); v.onResend = () => this.resend();
      v.onPassword = (e) => this.submitPassword(e); v.onForgot = (e) => this.submitForgot(e); v.onNewPass = (e) => this.submitNewPass(e); v.onBackup = (e) => this.submitBackup(e); v.onSetup = (e) => this.submitSetup(e);
      v.goEntry = (e) => { e.preventDefault(); this.toEntry(); }; v.goEmail = () => this.go('email'); v.goGoogle = () => this.startGoogle(); v.goPassword = () => this.go('password'); v.goForgot = () => this.go('forgot');
      v.goBackup = () => this.useBackup(); v.goSecond = () => this.go('second');
      v.change = () => this.changeContact(); v.togglePw = () => this.togglePw(); v.pwType = st.showPw ? 'text' : 'password'; v.pwLabel = st.showPw ? 'Hide' : 'Show';
      v.setRemember = (e) => this.setState({ remember: e.target.checked, flow: f ? Object.assign({}, f, { remember: e.target.checked }) : f }); v.remember = st.remember;
      v.onAgree = this.onAgree(); v.agree = st.agree; v.onLogo = this.onLogo(); v.logoName = st.logoName; v.hasLogo = !!st.logoName;
      /* code screen */
      var os = f && f.dest ? otpState(f.dest) : { resendAt: 0, resends: 0 }, wait = os.resendAt - now;
      var email = f && f.kind === 'email', purpose = f ? f.purpose : '';
      v.dest = f ? f.display : ''; v.via = email ? 'by email' : 'by SMS and WhatsApp';
      v.codeLede = purpose === 'reset' ? 'If there is a ResQ account for ' : 'We sent a 6-digit code to ';
      v.codeTail = purpose === 'reset' ? ', we sent it a 6-digit code ' + v.via + '. It is valid for 1 hour.' : ' ' + v.via + '. It is valid for 1 hour.';
      v.secondLede = 'To keep your account safe, we sent a 6-digit code to ';
      v.canResend = wait <= 0 && os.resends < POL.maxResends; v.waiting = wait > 0; v.waitText = 'You can send a new code in ' + fmtClock(wait);
      v.noMore = wait <= 0 && os.resends >= POL.maxResends; v.resendsLeft = POL.maxResends - os.resends; v.showRemember = purpose === 'auth' || purpose === 'addphone' || purpose === 'second';
      v.showAlt = purpose === 'auth' || purpose === 'addphone'; v.changeLabel = email ? 'Change email address' : 'Change number';
      v.stepNum = s === 'setup' ? 3 : (s === 'code' ? 2 : 1); v.st1 = v.stepNum >= 1 ? 'on' : ''; v.st2 = v.stepNum >= 2 ? 'on' : ''; v.st3 = v.stepNum >= 3 ? 'on' : '';
      v.showSteps = false;
      /* resume card */
      v.hasResume = !!st.resume && !!g; v.resumeDest = g ? g.display : ''; v.resume = () => this.resumeSetup(); v.discard = () => this.discardResume();
      /* setup */
      v.setupEmailKind = !!g && (g.kind === 'email' || g.kind === 'google'); v.setupPhoneKind = !!g && g.kind === 'phone'; v.setupGoogle = !!g && g.kind === 'google';
      v.lockedPhone = g && g.kind === 'phone' ? g.dest : ''; v.lockedEmail = g ? (g.kind === 'email' ? g.dest : g.kind === 'google' ? g.email : '') : '';
      v.emailLocked = !!g && g.kind !== 'phone'; v.emailOpen = !g || g.kind === 'phone';
      v.dayList = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => ({ d: d, cls: st.days[d] ? 'on' : '', on: !!st.days[d], tog: this.toggleDay(d) }));
      v.pwLen = st.pwOk.len ? 'ok' : ''; v.pwMatch = st.pwOk.match ? 'ok' : ''; v.pwRule = st.pwOk.rule; v.hasPwRule = !!st.pwOk.rule;
      /* notice */
      var N = this.noticeView(now); v.nTitle = N.title; v.nBody = N.body; v.nP = N.p; v.nPa = N.pa; v.nPd = N.pd; v.nS = N.s; v.hasNS = !!N.s; v.nSa = N.sa || (() => {});
      /* carousel */
      v.photo = CFG.photo || ''; v.notSetup = !v.s_setup;
      /* welcome */
      var nm = acct ? (acct.org || acct.first) : ''; v.welcomeName = nm; v.welcomeSub = st.fresh ? 'Your ResQ account is ready.' : 'You are signed in.'; v.signOut = () => this.signOut();
      v.acctRole = ROLE === 'provider' ? 'Diagnostic centre' : (ROLE === 'doctor' ? 'Doctor' : 'Patient');
      v.acctId = acct ? (acct.phone || acct.email) : '';
      v.acctEmail = acct && acct.email ? acct.email : 'Not added'; v.acctPhone = acct && acct.phone ? acct.phone : 'Not added';
      var L = acct && acct.licence ? acct.licence : null;
      v.isDoctor = ROLE === 'doctor'; v.licStatus = L ? L.status : 'Not added'; v.licNudge = !L || L.status === 'Not added' ? 'Add your licence to complete referrals. You can do everything else now.' : (L.status === 'Submitted' ? 'ResQ is confirming your licence. You can complete referrals once it is confirmed.' : ''); v.hasLicNudge = !!v.licNudge && ROLE === 'doctor';
      v.isProvider = ROLE === 'provider'; v.provNudge = 'Your centre account is ready. Add your services to start receiving bookings.';
      v.noPw = !!acct && !acct.pw; v.twoStep = !!(acct && acct.security && acct.security.twoStep);
      v.isEmailFlow = !!(f && f.kind === 'email'); v.notEmailFlow = !v.isEmailFlow;
      var PRE = [['auto','Auto','Fit window','au',''],['wide','Wide','1920 × 1080','tv','1920px'],['desktop','Desktop','1440 × 900','pc','1440px'],['tablet','Tablet','820 × 1180','ph','820px'],['lg','Large mobile','430 × 932','ph','430px'],['sm','Small mobile','375 × 667','ph','375px']]; var cur = PRE.filter(function (p) { return p[0] === st.vp; })[0] || PRE[0];
      v.vpItems = PRE.map((p) => ({ name: p[1], dims: p[2], cls: 'k-' + p[3] + (p[0] === st.vp ? ' act' : ''), pick: () => this.setState({ vp: p[0], vpOpen: false }) })); v.signOutKeep = () => { endSession(); this.setState({ screen: 'entry', sid: null, flow: null, fresh: false }); }; v.vpNow = cur[2]; v.vpW = cur[4] || '100%'; v.wrapCls = st.vp === 'auto' ? '' : 'on'; v.vpOpen = st.vpOpen; v.vpCls = st.vpOpen ? 'open' : ''; v.toggleVp = () => this.setState({ vpOpen: !st.vpOpen }); v.resetVp = () => this.setState({ vp: 'auto', vpOpen: false });

      return v;
    }
  }

  comp = new Component();
  render();
  comp.componentDidMount();

  return function dispose() {
    disposed = true;
    comp.componentWillUnmount();
  };
}
