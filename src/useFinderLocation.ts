import { useEffect, useRef, useState } from "react";

async function detectCity() {
  const { coords } = await new Promise<GeolocationPosition>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 8000, maximumAge: 60000 });
  });
  const url = new URL("https://api.bigdatacloud.net/data/reverse-geocode-client");
  url.searchParams.set("latitude", coords.latitude.toFixed(3));
  url.searchParams.set("longitude", coords.longitude.toFixed(3));
  url.searchParams.set("localityLanguage", "en");
  const response = await fetch(url, { signal: AbortSignal.timeout(8000), credentials: "omit", referrerPolicy: "no-referrer" });
  if (!response.ok) throw new Error("Location lookup failed");
  const place: { city?: string; locality?: string } = await response.json();
  const city = place.city?.trim() || place.locality?.trim();
  if (!city) throw new Error("Location name unavailable");
  return city;
}

export function useFinderLocation(setStatus: (message: string) => void, autoFill = true) {
  const [location, updateLocation] = useState("");
  const request = useRef(0);

  function setLocation(value: string) {
    request.current++;
    updateLocation(value);
    setStatus("");
  }

  useEffect(() => {
    let active = true;
    if (autoFill && navigator.permissions && navigator.geolocation) {
      void navigator.permissions.query({ name: "geolocation" }).then(async ({ state }) => {
        if (!active || request.current !== 0 || state !== "granted") return;
        const id = ++request.current;
        const city = await detectCity();
        if (active && request.current === id) updateLocation(city);
      }).catch(() => {});
    }
    return () => {
      active = false;
      if (request.current) request.current++;
    };
  }, [autoFill]);

  async function locate() {
    const id = ++request.current;
    setStatus("Finding your city?");
    try {
      const city = await detectCity();
      if (id !== request.current) return;
      updateLocation(city);
      setStatus("");
    } catch {
      if (id === request.current) setStatus("We couldn't find your city. Type a city or area instead.");
    }
  }

  return { location, setLocation, locate };
}
