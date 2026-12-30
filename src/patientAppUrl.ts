const RAW_APP_URL = (import.meta.env.VITE_CLIENT_APP_URL || 'https://resq-patient.vercel.app').replace(/\/+$/, '');
export const patientAppUrl = /^https?:\/\//i.test(RAW_APP_URL)
  ? RAW_APP_URL
  : 'https://resq-patient.vercel.app';
