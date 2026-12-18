import { Fragment, useEffect, useState, type CSSProperties, type FormEvent } from "react";

import { currentLocationLabel, marketplaceServices, searchUrl, serviceSearchUrl } from "./marketplaceSearch";
const services = [
  "MRI",
  "CT scan",
  "Ultrasound",
  "X-ray",
  "Lab test",
  "Health screening",
];
const bodyParts = [
  "Head and brain",
  "Neck",
  "Spine",
  "Chest",
  "Abdomen",
  "Pelvis",
  "Shoulder",
  "Knee",
  "Hand and wrist",
  "Foot and ankle",
];
const needsBodyPart = (service: string) =>
  service !== "Lab test" && service !== "Health screening";

function Picker({
  name,
  label,
  placeholder,
  value,
  options,
  onChange,
  disabled = false,
  invalid = false,
}: {
  name: string;
  label: string;
  placeholder: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  disabled?: boolean;
  invalid?: boolean;
}) {
  return (
    <label className={`pick hero-picker${disabled ? " off" : ""}`}>
      <span className="pt">
        <span className="lbl">{label}</span>
        <select
          name={name}
          value={value}
          disabled={disabled}
          required={!disabled}
          aria-invalid={invalid || undefined}
          onChange={(event) => onChange(event.target.value)}
          className={`val${value ? "" : " ph"}`}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </span>
    </label>
  );
}

export function ServiceFinder() {
  const [tab, setTab] = useState<"find" | "help">(() =>
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("finder") === "help"
      ? "help"
      : "find",
  );
  const [service, setService] = useState("");
  const [bodyPart, setBodyPart] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const missingField = !service
    ? "service"
    : needsBodyPart(service) && !bodyPart
      ? "bodyPart"
      : !location.trim()
        ? "location"
        : null;
  const errors = {
    service: "Choose a service type to continue.",
    bodyPart: "Choose a body part to continue.",
    location: "Enter a city or preferred area to continue.",
  };
  const validationMessage = submitted && missingField ? errors[missingField] : "";

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    if (tab !== "find" || missingField) {
      event.preventDefault();
      if (tab === "find") setSubmitted(true);
    }
  }

  function selectService(value: string) {
    setService(value);
    if (!needsBodyPart(value)) setBodyPart("");
  }

  useEffect(() => {
    function onHandoffSelection(event: Event) {
      const { tab, service } = (
        event as CustomEvent<{ tab: "find" | "help"; service: string }>
      ).detail;
      setTab(tab);
      selectService(service);
      setStatus("");
    }
    document.addEventListener("resq:finder-selection", onHandoffSelection);
    return () =>
      document.removeEventListener("resq:finder-selection", onHandoffSelection);
  }, []);

  function useLocation() {
    if (!navigator.geolocation) {
      setStatus(
        "Location isn't available on this device. Type a city or area instead.",
      );
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocation(currentLocationLabel);
        setStatus("");
      },
      () =>
        setStatus(
          "We couldn't get your location. Type a city or area instead.",
        ),
      { timeout: 8000 },
    );
  }

  return (
    <form
      action={searchUrl}
      onSubmit={submitSearch}
      noValidate
      className="finder in"
      style={{ "--d": "850ms" } as CSSProperties}
      id="search"
    >
      <div className="tabs" role="group" aria-label="How do you want to start?">
        <button
          type="button"
          className={`tab${tab === "find" ? " on" : ""}`}
          aria-pressed={tab === "find"}
          onClick={() => {
            setTab("find");
            setStatus("");
          }}
        >
          <b>Find a Service</b>
          <small>I know what I need</small>
        </button>
        <button
          type="button"
          className={`tab${tab === "help" ? " on" : ""}`}
          aria-pressed={tab === "help"}
          onClick={() => {
            setTab("help");
            setStatus("");
          }}
        >
          <b>Get Help</b>
          <small>Not sure where to start</small>
        </button>
      </div>
      <div className="fpanel">
        {tab === "find" ? (
          <div className="fields">
            <div className="sug-wrap">
              <Picker
                name="service"
                label="Service type"
                placeholder="Choose a service"
                value={service}
                options={services}
                onChange={selectService}
                invalid={submitted && missingField === "service"}
              />
            </div>
            <div className="sug-wrap">
              <Picker
                name="body"
                label="Body part"
                placeholder={
                  needsBodyPart(service) ? "Choose a body part" : "Not needed"
                }
                value={bodyPart}
                options={bodyParts}
                onChange={setBodyPart}
                disabled={!needsBodyPart(service)}
                invalid={submitted && missingField === "bodyPart"}
              />
            </div>
            <div className="locrow">
              <div className="pick loc">
                <svg
                  className="rq-ic"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10Z" />
                  <circle cx="12" cy="11" r="2" />
                </svg>
                <label className="pt">
                  <span className="lbl">Location</span>
                  <input
                    type="text"
                    placeholder="City or preferred area"
                    autoComplete="off"
                    name={location === currentLocationLabel ? undefined : "location"}
                    value={location}
                    required
                    aria-invalid={(submitted && missingField === "location") || undefined}
                    onChange={(event) => setLocation(event.target.value)}
                  />
                </label>
                <button
                  type="button"
                  className="loc-btn"
                  aria-label="Use my location"
                  onClick={useLocation}
                >
                  <svg
                    className="rq-ic"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="7" />
                    <circle cx="12" cy="12" r="2" />
                    <path d="M12 2v3m0 14v3M2 12h3m14 0h3" />
                  </svg>
                </button>
              </div>
            </div>
            <button
              className="rq-btn rq-btn--primary go-btn"
              type="submit"
              style={{ boxShadow: "none" }}
            >
              <span className="sr">Find a Service</span>
              <svg
                className="rq-ic"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="6" />
                <path d="m16 16 4 4" />
              </svg>
            </button>
          </div>
        ) : (
          <div className="helpbox">
            <p>
              Unfamiliar scan name, or arranging care for a loved one? We'll
              help you find the next step.
            </p>
            <div className="acts">
              <a
                className="rq-btn rq-btn--primary"
                href="/help-centre/"
                style={{ boxShadow: "none" }}
              >
                Get Help
              </a>
              <a className="rq-btn rq-btn--secondary" href="#guides">
                Diagnostic guides
              </a>
            </div>
          </div>
        )}
        <p className={validationMessage ? "status finder-error" : "status"} role="status">
          {tab === "find" ? validationMessage || status : ""}
        </p>
      </div>
      <div className="pop">
        Popular{" "}
        {[
          ["MRI", marketplaceServices.mri],
          ["CT Scan", marketplaceServices["ct-scan"]],
          ["Ultrasound", marketplaceServices.ultrasound],
          ["X-ray", marketplaceServices["x-ray"]],
          ["Lab Tests", marketplaceServices["lab-tests"]],
        ].map(([label, service]) => (
          <a className="rq-pill" href={serviceSearchUrl(service)} key={label}>
            {label}
          </a>
        ))}
      </div>
      <p style={{ fontSize: 14, margin: "8px 0 0" }}>
        Search opens matching results in ResQ.
      </p>
    </form>
  );
}

function AnimatedWords({ text, start = 0 }: { text: string; start?: number }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span className="w">
        <span style={{ "--i": index + start } as CSSProperties}>{word}</span>
      </span>
    </Fragment>
  ));
}

export function HomeHero() {
  return (
    <section className="hero-sec">
      <div className="hero-bg" aria-hidden="true">
        <img src="/assets/img/resq-pattern.svg" alt="" />
      </div>
      <div className="wrap hero">
        <div className="hero-copy">
          <span
            className="eyebrow in"
            style={{ "--d": "0ms" } as CSSProperties}
          >
            Your caring guide for diagnostic care
          </span>
          <h1 className="h1">
            <AnimatedWords text="Find the diagnostic care you need." />{" "}
            <span className="rq-mark">
              <AnimatedWords
                text="We'll help you take the next step."
                start={6}
              />
            </span>
          </h1>
          <p className="lead in" style={{ "--d": "700ms" } as CSSProperties}>
            Book MRI, CT, ultrasound, X-ray and lab services at centres near
            you. Compare locations, prices and options, for yourself or the
            people you love.
          </p>
          <ServiceFinder />
        </div>
        <div className="stage" aria-label="A ResQ Health booking, step by step">
          <div className="dev">
            <div className="dev-h">
              <img
                src="/assets/img/resq-mark.svg"
                alt=""
                width="24"
                height="24"
              />
              <b>Your booking request</b>
            </div>
            <div className="res">
              <div>
                <b>Harbour Point Diagnostics</b>
                <small>Lagos · Ultrasound</small>
              </div>
            </div>
            <div className="trow2">
              <span>Booking approval</span>
              <span className="rq-chip rq-chip--progress">Pending</span>
            </div>
            <div className="trow2">
              <span>Service delivery</span>
              <span className="rq-chip rq-chip--neutral">Not started</span>
            </div>
            <p className="dev-p">
              Sent to the centre. We'll tell you when it's confirmed.
            </p>
          </div>
          <div className="notes">
            {[
              [
                "sky",
                "ResQ Health",
                "Request sent. Waiting for the centre.",
                "9:41 am",
              ],
              [
                "aqua",
                "Harbour Point",
                "Your request was approved.",
                "10:12 am",
              ],
              [
                "blush",
                "ResQ Health",
                "Your report is ready to view.",
                "2:14 pm",
              ],
            ].map(([colour, title, message, time], index) => (
              <div className={`note n${index + 1}`} key={time}>
                <span className="av" style={{ background: `var(--${colour})` }}>
                  {index === 1 ? (
                    "H"
                  ) : (
                    <img
                      src="/assets/img/resq-mark.svg"
                      alt=""
                      width="30"
                      height="30"
                    />
                  )}
                </span>
                <div className="nt">
                  <b>{title}</b>
                  <span>{message}</span>
                </div>
                <div className="nm">
                  <time>{time}</time>
                  <i className="dot" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
