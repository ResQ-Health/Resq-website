const RAW_APP_URL = (import.meta.env.VITE_CLINICIAN_APP_URL || 'https://ref.resqhealth.africa').replace(/\/+$/, '');
export const CLINICIAN_APP_URL = /^https?:\/\//i.test(RAW_APP_URL)
  ? RAW_APP_URL
  : 'https://ref.resqhealth.africa';

export const clinicianSignInUrl = CLINICIAN_APP_URL + "/sign-in";
