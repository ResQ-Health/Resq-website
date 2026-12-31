import { patientAppUrl } from "./patientAppUrl";

export const searchUrl = new URL("/search", patientAppUrl).href;

export const marketplaceServices = {
  mri: "MRI",
  "ct-scan": "CT scan",
  ultrasound: "Ultrasound",
  "x-ray": "X-ray",
  "lab-tests": "Lab test",
  "health-screenings": "Health screening",
} as const;

export function serviceSearchUrl(service: string) {
  const url = new URL(searchUrl);
  url.searchParams.set("service", service);
  return url.href;
}
