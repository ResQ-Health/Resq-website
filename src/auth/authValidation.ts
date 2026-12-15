const TYPOS: Record<string, string> = {
  'gmial.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmail.con': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahoo.co': 'yahoo.com',
  'hotmial.com': 'hotmail.com',
  'hotmail.con': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'outlook.con': 'outlook.com',
};

const DISPOSABLE = new Set([
  'mailinator.com',
  'tempmail.com',
  '10minutemail.com',
  'guerrillamail.com',
  'yopmail.com',
  'trashmail.com',
  'sharklasers.com',
  'getnada.com',
]);

const CTRY: Record<string, { n: string; len: number }> = {
  '+233': { n: 'Ghanaian', len: 9 },
  '+27': { n: 'South African', len: 9 },
  '+44': { n: 'UK', len: 10 },
};

const NG_MOBILE = /^[789]\d{9}$/;

export function el(id: string): HTMLInputElement | HTMLSelectElement | null {
  return document.getElementById(id) as HTMLInputElement | HTMLSelectElement | null;
}

export function val(id: string): string {
  return el(id)?.value ?? '';
}

export function maskEmail(email: string): string {
  const [local, dom] = email.split('@');
  if (!dom) return email;
  return `${local.charAt(0)}•••@${dom}`;
}

export function maskPhone(dial: string, digits: string): string {
  return `${dial} ••• •••• ${digits.slice(-3)}`;
}

export function inferDial(raw: string): string {
  const s = String(raw ?? '').trim();
  for (const code of ['+234', '+233', '+27', '+44']) {
    if (s.startsWith(code)) return code;
  }
  return '+234';
}

export function validateEmail(
  raw: string
): { ok?: true; value?: string; display?: string; err?: string; fix?: string } {
  const s = String(raw ?? '').trim().toLowerCase();
  if (!s) return { err: 'Enter your email address.' };
  if (s.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) || /\.\./.test(s)) {
    return { err: 'Enter a valid email address, like name@example.com.' };
  }
  const [local, dom] = s.split('@');
  if (TYPOS[dom]) {
    const fixed = `${local}@${TYPOS[dom]}`;
    return { err: `Did you mean ${fixed}?`, fix: fixed };
  }
  if (DISPOSABLE.has(dom)) {
    return { err: 'Use a permanent email address. Temporary inboxes are not supported.' };
  }
  return { ok: true, value: s, display: maskEmail(s) };
}

export function validatePhone(
  dial: string,
  raw: string
): { ok?: true; dest?: string; display?: string; err?: string } {
  const s = String(raw ?? '').trim();
  if (!s) return { err: 'Enter your phone number.' };
  if (/[A-Za-z]/.test(s)) return { err: 'Use digits only. Letters are not allowed in a phone number.' };
  let d = s.replace(/[\s\-().]/g, '');
  const plus = d.startsWith('+');
  d = d.replace(/^\+/, '');
  if (/\D/.test(d)) return { err: 'That number has characters we cannot use. Use digits only.' };
  const dd = dial.replace('+', '');
  if (plus) {
    if (!d.startsWith(dd)) {
      return { err: 'That number starts with a different country code. Choose the right country.' };
    }
    d = d.slice(dd.length);
  } else if (dial === '+234' && d.startsWith('234') && d.length === 13) {
    d = d.slice(3);
  }
  d = d.replace(/^0+/, '');
  if (!d) return { err: 'Enter your phone number.' };
  if (dial === '+234') {
    if (d.length < 10) return { err: 'That number is too short. Nigerian numbers have 10 digits after the 0.' };
    if (d.length > 10) return { err: 'That number is too long. Check for an extra digit.' };
    if (!NG_MOBILE.test(d)) return { err: 'Nigerian mobile numbers start with 070, 080, 081, 090 or 091.' };
  } else if (CTRY[dial]) {
    const cy = CTRY[dial];
    if (d.length < cy.len) return { err: `That number is too short. ${cy.n} numbers have ${cy.len} digits after the 0.` };
    if (d.length > cy.len) return { err: 'That number is too long. Check for an extra digit.' };
  } else if (d.length < 6 || d.length > 12) {
    return { err: 'Check your phone number and try again.' };
  }
  return { ok: true, dest: `${dial}${d}`, display: maskPhone(dial, d) };
}

export function validateName(
  raw: string,
  label: string,
  min = 2,
  max = 40
): { ok?: true; value?: string; err?: string } {
  const s = String(raw ?? '').replace(/\s+/g, ' ').trim();
  if (!s) return { err: `Enter ${label}.` };
  if (s.length < min) return { err: `That looks too short. Enter ${label} in full.` };
  if (s.length > max) return { err: `That is too long. Use ${max} characters or fewer.` };
  if (!/^[\p{L}][\p{L}\p{M}'’.\- ]*$/u.test(s)) {
    return { err: 'Use letters, spaces, hyphens and apostrophes only.' };
  }
  return { ok: true, value: s };
}

export function passwordRule(pw: string, email?: string): string {
  if (!pw) return 'Enter a new password.';
  if (pw.length < 8) return 'Use at least 8 characters.';
  if (pw.length > 128) return 'That password is too long. Use 128 characters or fewer.';
  if (email && pw.toLowerCase() === email.toLowerCase()) {
    return 'Do not use your email address as your password.';
  }
  if (/^(.)\1+$/.test(pw)) return 'Choose something less repetitive.';
  if (['password', 'password1', '12345678', 'qwertyuiop', '11111111'].includes(pw.toLowerCase())) {
    return 'That password is too common. Choose another.';
  }
  return '';
}

export function fmtClock(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? '0' : ''}${rem}`;
}
