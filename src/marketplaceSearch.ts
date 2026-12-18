const clientOrigin = import.meta.env.VITE_RESQ_CLIENT_URL?.trim()
  || (import.meta.env.DEV ? "http://localhost:5174" : "https://resq-client.vercel.app");

export const searchUrl = new URL("/search", clientOrigin).href;
export const currentLocationLabel = "My current location";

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
