import { useEffect, useId, useRef, useState } from "react";
import { searchUrl } from "./marketplaceSearch";
import "./Header.css";

const scans = [
  ["MRI scans", "/services/mri", "Detailed images of organs and soft tissue"],
  ["CT scans", "/services/ct-scan", "Cross-sectional images using X-rays"],
  ["Ultrasound", "/services/ultrasound", "Imaging using sound waves"],
  ["Echocardiograms", searchUrl + "?service=Ultrasound&body=Heart", "Ultrasound images of the heart"],
  ["Mammograms", searchUrl + "?service=Mammogram", "X-ray imaging of the breast"],
  ["Prostate scans", searchUrl + "?q=prostate", "Imaging of the prostate gland"],
];

const tests = [
  ["Lab tests", "/services/lab-tests", "Blood, urine and other samples"],
  [
    "Health screenings",
    "/services/health-screenings",
    "Check-ups offered by participating centres",
  ],
];

const business = [
  [
    "For Clinicians",
    "/for-clinicians",
    "RefByResQ. Refer and follow patients.",
  ],
  [
    "For Providers",
    "/for-providers",
    "Rego. List services and manage bookings.",
  ],
];

const finder = [
  ["Get Help", "/#search", "Not sure which service you need?"],
  ["Find a Service", searchUrl, "Search the full catalogue"],
];

function MenuLinks({
  items,
  cards = false,
}: {
  items: string[][];
  cards?: boolean;
}) {
  return items.map(([label, href, description]) => (
    <a className={cards ? "mg-c" : "ddi"} key={label} href={href}>
      <span className={cards ? "mg-ct" : "ddx"}>
        <b>{label}</b>
        <small>{description}</small>
      </span>
    </a>
  ));
}

function Chevron() {
  return (
    <svg
      className="chev"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

type Panel = "services" | "business" | null;

export function Header({
  initialMobileOpen = false,
}: {
  initialMobileOpen?: boolean;
}) {
  const [mobileOpen, setMobileOpen] = useState(initialMobileOpen);
  const [desktopPanel, setDesktopPanel] = useState<Panel>(null);
  const [mobilePanel, setMobilePanel] = useState<Panel>(null);
  const [serviceGroup, setServiceGroup] = useState<"scan" | "test">("scan");
  const header = useRef<HTMLElement>(null);
  const id = useId();

  useEffect(() => {
    function dismiss(event: Event) {
      if (
        (event instanceof KeyboardEvent && event.key === "Escape") ||
        (event.type === "pointerdown" &&
          event.target instanceof Node &&
          !header.current?.contains(event.target))
      ) {
        setDesktopPanel(null);
        setMobileOpen(false);
        setMobilePanel(null);
      }
    }
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, []);

  return (
    <header
      className="nav react-nav"
      ref={header}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
          setDesktopPanel(null);
          setMobileOpen(false);
          setMobilePanel(null);
        }
      }}
    >
      <div className="wrap">
        <div className="nav-in">
          <a className="nav-logo" href="/" aria-label="ResQ Health home">
            <img src="/assets/img/resq-logo.svg" alt="ResQ Health" />
          </a>
          <nav className="nav-links" aria-label="Main">
            <div className="dd mega">
              <button
                type="button"
                aria-expanded={desktopPanel === "services"}
                onClick={() => {
                  setServiceGroup("scan");
                  setDesktopPanel(
                    desktopPanel === "services" ? null : "services",
                  );
                }}
              >
                Services <Chevron />
              </button>
              <div
                className={`dd-panel mega-p${desktopPanel === "services" ? " open" : ""}`}
              >
                <div className="mg2">
                  <div
                    className="mg-rail"
                    role="group"
                    aria-label="Service groups"
                  >
                    <button
                      type="button"
                      className={`mg-tab${serviceGroup === "scan" ? " on" : ""}`}
                      aria-pressed={serviceGroup === "scan"}
                      onClick={() => setServiceGroup("scan")}
                    >
                      <span className="mg-tt">
                        <b>I need a scan</b>
                        <small>MRI, CT, heart, breast and more</small>
                      </span>
                    </button>
                    <button
                      type="button"
                      className={`mg-tab${serviceGroup === "test" ? " on" : ""}`}
                      aria-pressed={serviceGroup === "test"}
                      onClick={() => setServiceGroup("test")}
                    >
                      <span className="mg-tt">
                        <b>I need a test</b>
                        <small>Lab tests and health screening</small>
                      </span>
                    </button>
                  </div>
                  <div className="mg-body">
                    <div className="mg-grid">
                      <MenuLinks
                        cards
                        items={serviceGroup === "scan" ? scans : tests}
                      />
                    </div>
                    <MenuLinks items={finder} />
                  </div>
                </div>
              </div>
            </div>
            <a href="/about">About</a>
            <a href="/blog">Blog</a>
            <div className="dd">
              <button
                type="button"
                aria-expanded={desktopPanel === "business"}
                onClick={() =>
                  setDesktopPanel(
                    desktopPanel === "business" ? null : "business",
                  )
                }
              >
                For Business <Chevron />
              </button>
              <div
                className={`dd-panel biz-p${desktopPanel === "business" ? " open" : ""}`}
              >
                <div className="mg-grid biz-g">
                  <MenuLinks cards items={business} />
                </div>
              </div>
            </div>
          </nav>
          <div className="nav-end">
            <a className="nav-login" href="/sign-in/">
              Log in
            </a>
            <a
              className="rq-btn rq-btn--primary"
              href="/sign-in/"
              style={{ boxShadow: "none" }}
            >
              Get started
            </a>
            <button
              type="button"
              className="nav-menu"
              aria-label="Menu"
              aria-expanded={mobileOpen}
              aria-controls={id}
              onClick={() => {
                setMobileOpen(!mobileOpen);
                setMobilePanel(null);
                setDesktopPanel(null);
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path
                  d={
                    mobileOpen
                      ? "m6 6 12 12M6 18 18 6"
                      : "M4 7h16M4 12h16M4 17h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <nav
        className={`mnav${mobileOpen ? " open" : ""}`}
        id={id}
        aria-label="Mobile"
      >
        <div className="wrap mn-in">
          <button
            type="button"
            className="m-acc"
            aria-expanded={mobilePanel === "services"}
            onClick={() =>
              setMobilePanel(mobilePanel === "services" ? null : "services")
            }
          >
            Services <Chevron />
          </button>
          <div className={`m-sub${mobilePanel === "services" ? " open" : ""}`}>
            <p className="mg-h">I need a scan</p>
            <MenuLinks items={scans} />
            <p className="mg-h">I need a test or check-up</p>
            <MenuLinks items={tests} />
            <MenuLinks items={finder} />
          </div>
          <a className="m-l" href="/about">
            About
          </a>
          <a className="m-l" href="/blog">
            Blog
          </a>
          <button
            type="button"
            className="m-acc"
            aria-expanded={mobilePanel === "business"}
            onClick={() =>
              setMobilePanel(mobilePanel === "business" ? null : "business")
            }
          >
            For Business <Chevron />
          </button>
          <div className={`m-sub${mobilePanel === "business" ? " open" : ""}`}>
            <MenuLinks items={business} />
          </div>
          <a className="m-l" href="/help-centre">
            Help Centre
          </a>
          <div className="mn-end">
            <a className="rq-btn rq-btn--secondary" href="/sign-in/">
              Log in
            </a>
            <a className="rq-btn rq-btn--primary" href="/sign-in/">
              Get started
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
