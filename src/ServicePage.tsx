import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import services from "./services.json";

import { currentLocationLabel, marketplaceServices, searchUrl } from "./marketplaceSearch";
import { fetchCatalogueProviders, findCatalogueCentres } from "./marketplaceCentres";

type Service = (typeof services)[keyof typeof services];

export function currentService() {
  const slug = window.location.pathname.replace(/\/$/, "").split("/").at(-1);
  return Object.values(services).find((item) => item.slug === slug);
}

export function ServicePage({ service }: { service: Service }) {
  const [selectedExam, setSelectedExam] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const hasExams = service.exams.length > 0;
  const exam = service.exams.find((item) => item.key === selectedExam);
  const marketplaceService = marketplaceServices[service.slug as keyof typeof marketplaceServices];
  const isLabTest = service.slug === "lab-tests";
  const examLabel = isLabTest ? "Sample type" : "Body part";
  const examError = submitted && hasExams && !exam;
  const locationError = submitted && !location.trim();
  const validationMessage = examError
    ? (isLabTest ? "Choose a sample type to continue." : "Choose a body part to continue.")
    : locationError ? "Enter a city or preferred area to continue." : "";
  const examOpts = service.exams;

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    if ((hasExams && !exam) || !location.trim()) {
      event.preventDefault();
      setSubmitted(true);
    }
  }
  const exams = service.exams.map((item) => ({
    ...item,
    gx: "gx-" + item.gx,
    on: item.key === selectedExam,
    cls: item.key === selectedExam ? "on" : "",
    pick: () => {
      setSelectedExam(item.key === selectedExam ? "" : item.key);
      setStatus("");
    },
  }));
  const facts = service.facts.map(([k, v]) => ({ k, v }));
  const steps = service.steps.map(([t, d], index) => ({ t, d, n: index + 1 }));
  const learn = service.learn.map(([q, a], index) => ({
    q,
    a,
    open: index === 0,
  }));
  const prep = service.prep.map(([t, d]) => ({ t, d }));
  const price = service.price.map(([t, d], index) => ({ t, d, n: index + 1 }));
  const faqs = service.faqs.map(([q, a]) => ({ q, a }));
  const locLabel = location.trim() || "All locations";
  const selLabel = [
    service.short,
    exam?.label ?? (hasExams ? "All body parts" : "All"),
  ].join(" · ");
  const [providers, setProviders] = useState<Awaited<ReturnType<typeof fetchCatalogueProviders>>>();
  const [providerError, setProviderError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchCatalogueProviders(controller.signal).then(setProviders).catch(() => {
      if (!controller.signal.aborted) setProviderError(true);
    });
    return () => controller.abort();
  }, []);

  const filterLocation = location === currentLocationLabel ? "" : location.trim();
  const cards = findCatalogueCentres(providers ?? [], service.slug, exam?.label ?? "", filterLocation).slice(0, 3);
  const resultsUrl = new URL(searchUrl);
  resultsUrl.searchParams.set("service", marketplaceService);
  if (exam) resultsUrl.searchParams.set("body", exam.label);
  if (filterLocation) resultsUrl.searchParams.set("location", filterLocation);

  function onSpExam(event: ChangeEvent<HTMLSelectElement>) {
    setSelectedExam(event.target.value);
    setStatus("");
  }

  function onLoc(event: ChangeEvent<HTMLInputElement>) {
    setLocation(event.target.value);
    setStatus("");
  }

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

  function focusLoc() {
    const input = document.querySelector<HTMLInputElement>("#sp-loc input");
    input?.scrollIntoView({ behavior: "smooth", block: "center" });
    input?.focus({ preventScroll: true });
  }

  return (
    <main id="top" className="sp">
      <section className="sp-hero">
        <div className="wrap">
          <nav className="sp-crumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Services</span>
            <span aria-hidden="true">/</span>
            <b aria-current="page">{service.name}</b>
          </nav>
          <div className="sp-h">
            <div className="sp-hc">
              <h1 className="h1">{service.name}</h1>
              <p className="lead">{service.lead}</p>
              <form
                className="sp-sf"
                id="sp-find"
                action={searchUrl}
                onSubmit={submitSearch}
                noValidate
              >
                <input type="hidden" name="service" value={marketplaceService} />
                {exam && <input type="hidden" name="body" value={exam.label} />}
                <p className="sp-sf-t">{service.findTitle}</p>
                <div className="sp-sf-g">
                  {hasExams && (
                    <label className="pick sp-sel">
                      <svg
                        className="rq-ic"
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="11" cy="11" r="6" />
                        <path d="M20 20l-4.5-4.5" />
                      </svg>
                      <span className="pt">
                        <span className="lbl">{examLabel}</span>
                        <select value={selectedExam} onChange={onSpExam} required aria-invalid={examError || undefined}>
                          <option value="">Choose a {examLabel.toLowerCase()}</option>
                          {examOpts.map((o, index) => (
                            <option key={index} value={o.key}>
                              {o.label}
                            </option>
                          ))}
                        </select>
                      </span>
                    </label>
                  )}
                  <label className="pick loc" id="sp-loc">
                    <svg
                      className="rq-ic"
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10z" />
                      <circle cx="12" cy="11" r="2" />
                    </svg>
                    <span className="pt">
                      <span className="lbl">Location</span>
                      <input
                        type="text"
                        placeholder="City or preferred area"
                        autoComplete="off"
                        enterKeyHint="search"
                        name={location === currentLocationLabel ? undefined : "location"}
                        value={location}
                        required
                        aria-invalid={locationError || undefined}
                        onChange={onLoc}
                      />
                    </span>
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
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="7" />
                        <circle cx="12" cy="12" r="2" />
                        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                      </svg>
                    </button>
                  </label>
                  <button
                    className="rq-btn rq-btn--primary"
                    type="submit"
                    style={{ boxShadow: "none" }}
                  >
                    {service.findBtn}
                  </button>
                </div>
                <p className={validationMessage ? "status finder-error" : "status"} role="status">
                  {validationMessage || status}
                </p>
                <p style={{ fontSize: "14px", margin: "8px 0 0" }}>
                  Search opens matching results in ResQ.
                </p>
              </form>
              <ul className="sp-facts">
                {facts.map((f, index) => (
                  <li key={index}>
                    <span>{f.k}</span>
                    <b>{f.v}</b>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`sp-ph ${service.tint}`}>
              <img
                className="sp-pat"
                src="/assets/img/resq-pattern.svg"
                alt=""
              />
              <div className="sp-frame">
                <img
                  className="sp-photo"
                  src={service.img}
                  alt={service.alt}
                  style={{ objectPosition: service.focus }}
                />
                <span className="sp-grade" aria-hidden="true"></span>
              </div>
              <div className="sp-sticker" aria-hidden="true">
                {service.art === "mri" && (
                  <svg viewBox="0 0 160 120" aria-hidden="true">
                    <rect
                      x="26"
                      y="12"
                      width="108"
                      height="86"
                      rx="28"
                      fill="#181962"
                    />
                    <circle cx="80" cy="55" r="27" fill="#E8F5FB" />
                    <circle
                      cx="80"
                      cy="55"
                      r="27"
                      fill="none"
                      stroke="#59EBE9"
                      strokeWidth="4"
                    />
                    <rect
                      x="14"
                      y="90"
                      width="132"
                      height="10"
                      rx="5"
                      fill="#24A0E3"
                    />
                    <rect
                      x="52"
                      y="76"
                      width="56"
                      height="12"
                      rx="6"
                      fill="#F998FF"
                    />
                  </svg>
                )}
                {service.art === "ct" && (
                  <svg viewBox="0 0 160 120" aria-hidden="true">
                    <circle cx="80" cy="56" r="46" fill="#1C79D7" />
                    <circle cx="80" cy="56" r="28" fill="#E8F5FB" />
                    <circle
                      cx="80"
                      cy="56"
                      r="37"
                      fill="none"
                      stroke="#59EBE9"
                      strokeWidth="4"
                      strokeDasharray="7 9"
                      strokeLinecap="round"
                    />
                    <rect
                      x="14"
                      y="96"
                      width="132"
                      height="10"
                      rx="5"
                      fill="#181962"
                    />
                  </svg>
                )}
                {service.art === "us" && (
                  <svg viewBox="0 0 160 120" aria-hidden="true">
                    <rect
                      x="62"
                      y="8"
                      width="38"
                      height="56"
                      rx="16"
                      fill="#181962"
                    />
                    <rect
                      x="71"
                      y="58"
                      width="20"
                      height="16"
                      rx="4"
                      fill="#24A0E3"
                    />
                    <path
                      d="M44 92Q81 62 118 92"
                      fill="none"
                      stroke="#59EBE9"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M28 106Q81 66 134 106"
                      fill="none"
                      stroke="#1C79D7"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
                {service.art === "xr" && (
                  <svg viewBox="0 0 160 120" aria-hidden="true">
                    <rect
                      x="26"
                      y="10"
                      width="108"
                      height="100"
                      rx="14"
                      fill="#181962"
                    />
                    <ellipse
                      cx="57"
                      cy="64"
                      rx="17"
                      ry="28"
                      fill="#E8F5FB"
                      opacity=".16"
                    />
                    <ellipse
                      cx="103"
                      cy="64"
                      rx="17"
                      ry="28"
                      fill="#E8F5FB"
                      opacity=".16"
                    />
                    <g
                      fill="none"
                      stroke="#fff"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M62 27Q80 20 98 27" />
                      <path d="M75 38Q54 38 45 56" />
                      <path d="M75 52Q50 52 42 72" />
                      <path d="M75 66Q52 66 46 87" />
                      <path d="M85 38Q106 38 115 56" />
                      <path d="M85 52Q110 52 118 72" />
                      <path d="M85 66Q108 66 114 87" />
                    </g>
                    <rect
                      x="75"
                      y="30"
                      width="10"
                      height="68"
                      rx="5"
                      fill="#fff"
                    />
                    <g stroke="#181962" strokeWidth="2.5">
                      <path d="M75 44h10M75 58h10M75 72h10M75 86h10" />
                    </g>
                    <circle cx="116" cy="26" r="5" fill="#59EBE9" />
                  </svg>
                )}
                {service.art === "lab" && (
                  <svg viewBox="0 0 160 120" aria-hidden="true">
                    <rect
                      x="32"
                      y="14"
                      width="26"
                      height="86"
                      rx="13"
                      fill="#fff"
                      stroke="#181962"
                      strokeWidth="4"
                    />
                    <rect
                      x="67"
                      y="14"
                      width="26"
                      height="86"
                      rx="13"
                      fill="#fff"
                      stroke="#181962"
                      strokeWidth="4"
                    />
                    <rect
                      x="102"
                      y="14"
                      width="26"
                      height="86"
                      rx="13"
                      fill="#fff"
                      stroke="#181962"
                      strokeWidth="4"
                    />
                    <path d="M36 64h18v22a9 9 0 01-18 0z" fill="#F998FF" />
                    <path d="M71 48h18v38a9 9 0 01-18 0z" fill="#24A0E3" />
                    <path d="M106 72h18v14a9 9 0 01-18 0z" fill="#59EBE9" />
                    <rect
                      x="22"
                      y="40"
                      width="116"
                      height="9"
                      rx="4.5"
                      fill="#181962"
                    />
                  </svg>
                )}
                {service.art === "hs" && (
                  <svg viewBox="0 0 160 120" aria-hidden="true">
                    <path
                      d="M80 104C22 68 30 20 62 24c10 1 16 9 18 15 2-6 8-14 18-15 32-4 40 44-18 80z"
                      fill="#F998FF"
                    />
                    <path
                      d="M34 62h26l9-20 14 42 10-26h28"
                      fill="none"
                      stroke="#181962"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
              <div className="sp-float">
                <i className="sp-dot" aria-hidden="true"></i>
                <div>
                  <b>Request sent</b>
                  <small>We tell you when the centre confirms.</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {hasExams && (
        <section className="sp-sec" id="sp-exams">
          <div className="wrap">
            <div className="sp-hd">
              <h2 className="rq-h2">{service.examQ}</h2>
              <p className="lead">{service.examSub}</p>
            </div>
            <div
              className="sp-ex-g"
              role="radiogroup"
              aria-label={service.examQ}
            >
              {exams.map((o, index) => (
                <button
                  key={index}
                  type="button"
                  role="radio"
                  aria-checked={o.on}
                  className={`sp-ex ${o.cls}`}
                  onClick={o.pick}
                >
                  <i className={`gx ${o.gx}`} aria-hidden="true"></i>
                  <b>{o.label}</b>
                  <small>{o.med}</small>
                  <span className="sp-ex-ok" aria-hidden="true">
                    <svg
                      className="rq-ic"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12.5l4.5 4.5L19 7" />
                    </svg>
                  </span>
                </button>
              ))}
            </div>
            <p className="sp-note">{service.examNote}</p>
          </div>
        </section>
      )}

      <section className="sp-sec sp-band" id="sp-centres">
        <div className="wrap">
          <div className="sp-hd row">
            <div>
              <h2 className="rq-h2">{service.centresH}</h2>
              <p className="lead">{service.centresP}</p>
            </div>
            <div className="sp-ctx">
              <span className="sp-chip">{selLabel}</span>
              <button
                type="button"
                className="sp-chip sp-chip-b"
                onClick={focusLoc}
              >
                <svg
                  className="rq-ic"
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
                  <path d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10z" />
                  <circle cx="12" cy="11" r="2" />
                </svg>
                {locLabel}
                <u>Change</u>
              </button>
            </div>
          </div>
          <div className="sp-cen-g">
            {cards.map((c) => {
              const providerUrl = new URL("/search/provider/" + encodeURIComponent(c.providerId), searchUrl);
              const bookingUrl = new URL(providerUrl);
              bookingUrl.searchParams.set("serviceId", c.serviceId);
              return (
              <article key={c.providerId} className="sp-cen">
                <h3>{c.title}</h3>
                <a className="sp-cen-c" href={providerUrl.href}>
                  {c.centre}
                </a>
                <p className="sp-cen-a">{c.address}</p>
                <div className="sp-cen-pr">
                  <a
                    className="rq-btn rq-btn--primary"
                    href={bookingUrl.href}
                    style={{ boxShadow: "none" }}
                  >
                    Book now
                  </a>
                </div>
              </article>
            ); })}
            {!cards.length && <p className="sp-note" role="status">
              {providerError ? "We couldn?t load centres. You can still search the marketplace."
                : providers ? "No centres match your selection." : "Loading centres?"}
            </p>}
          </div>
          <div className="sp-cen-f">
            <a className="rq-btn rq-btn--primary" href={resultsUrl.href}>
              {service.viewAll}
            </a>
          </div>
        </div>
      </section>

      <section className="sp-sec" id="sp-learn">
        <div className="wrap sp-two">
          <div className="sp-hd">
            <h2 className="rq-h2">Understanding your {service.short}</h2>
            <p className="lead">{service.learnLead}</p>
            <ol className="sp-flow">
              {steps.map((o, index) => (
                <li key={index}>
                  <span className="sp-n">{o.n}</span>
                  <div>
                    <b>{o.t}</b>
                    <p>{o.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rq-acc sp-acc">
            {learn.map((o, index) => (
              <details key={index} open={o.open}>
                <summary>
                  {o.q}
                  <svg
                    className="rq-ic"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p>{o.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sp-sec sp-tint" id="sp-prep">
        <div className="wrap">
          <div className="sp-hd">
            <h2 className="rq-h2">{service.prepH}</h2>
            <p className="lead">{service.prepLead}</p>
          </div>
          <ul className="sp-prep">
            {prep.map((o, index) => (
              <li key={index}>
                <span className="sp-tick" aria-hidden="true">
                  <svg
                    className="rq-ic"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
                <div>
                  <b>{o.t}</b>
                  <p>{o.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="sp-safe">
            <svg
              className="rq-ic"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <span>
              The centre does its own safety screening before your appointment.
              Follow their instructions if they differ from the general points
              here.
            </span>
          </p>
        </div>
      </section>

      <section className="sp-sec" id="sp-price">
        <div className="wrap">
          <div className="sp-hd">
            <h2 className="rq-h2">{service.priceH}</h2>
            <p className="lead">{service.priceLead}</p>
          </div>
          <div className="sp-pr">
            {price.map((o, index) => (
              <div key={index}>
                <span className="sp-n">{o.n}</span>
                <b>{o.t}</b>
                <p>{o.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sp-sec sp-tint" id="sp-faq">
        <div className="wrap sp-two">
          <div className="sp-hd">
            <h2 className="rq-h2">Questions people ask.</h2>
            <div className="sp-help">
              <h3>Not sure which service you need?</h3>
              <p>
                Your doctor decides which scan or test you need. If you have a
                request form, we can help you find the examination it names.
              </p>
              <a className="rq-btn rq-btn--primary" href="/?finder=help#search">
                Get Help
              </a>
            </div>
          </div>
          <div className="rq-acc sp-acc">
            {faqs.map((o, index) => (
              <details key={index}>
                <summary>
                  {o.q}
                  <svg
                    className="rq-ic"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p>{o.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sp-sec" id="sp-related">
        <div className="wrap">
          <div className="sp-hd">
            <h2 className="rq-h2">Other diagnostic services.</h2>
          </div>
          <div className="sp-rel-g">
            {service.art !== "mri" && (
              <a className="sp-rel t-sky" href="/services/mri">
                <div className="sp-rel-a">
                  <img src="/assets/img/mri.jpg" alt="" loading="lazy" />
                </div>
                <div>
                  <h3>MRI scans</h3>
                  <p>Detailed images of organs and soft tissue</p>
                </div>
                <span className="sp-rel-go">
                  <svg
                    className="rq-ic"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
            )}
            {service.art !== "ct" && (
              <a className="sp-rel t-mist" href="/services/ct-scan">
                <div className="sp-rel-a">
                  <img src="/assets/img/ct.jpg" alt="" loading="lazy" />
                </div>
                <div>
                  <h3>CT scans</h3>
                  <p>Cross-sectional images using X-rays</p>
                </div>
                <span className="sp-rel-go">
                  <svg
                    className="rq-ic"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
            )}
            {service.art !== "us" && (
              <a className="sp-rel t-blush" href="/services/ultrasound">
                <div className="sp-rel-a">
                  <img src="/assets/img/ultrasound.jpg" alt="" loading="lazy" />
                </div>
                <div>
                  <h3>Ultrasound</h3>
                  <p>Imaging using sound waves</p>
                </div>
                <span className="sp-rel-go">
                  <svg
                    className="rq-ic"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
            )}
            {service.art !== "xr" && (
              <a className="sp-rel t-aqua" href="/services/x-ray">
                <div className="sp-rel-a">
                  <img src="/assets/img/xray.jpg" alt="" loading="lazy" />
                </div>
                <div>
                  <h3>X-rays</h3>
                  <p>Images of bones and the chest</p>
                </div>
                <span className="sp-rel-go">
                  <svg
                    className="rq-ic"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
            )}
            {service.art !== "lab" && (
              <a className="sp-rel t-sky" href="/services/lab-tests">
                <div className="sp-rel-a">
                  <img src="/assets/img/lab.jpg" alt="" loading="lazy" />
                </div>
                <div>
                  <h3>Lab tests</h3>
                  <p>Blood, urine and other samples</p>
                </div>
                <span className="sp-rel-go">
                  <svg
                    className="rq-ic"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
            )}
            {service.art !== "hs" && (
              <a className="sp-rel t-blush" href="/services/health-screenings">
                <div className="sp-rel-a">
                  <img src="/assets/img/screening.jpg" alt="" loading="lazy" />
                </div>
                <div>
                  <h3>Health screenings</h3>
                  <p>Check-ups offered by participating centres</p>
                </div>
                <span className="sp-rel-go">
                  <svg
                    className="rq-ic"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
            )}
          </div>
        </div>
      </section>

      <section
        className="sp-end"
        style={{ padding: "0 0 clamp(56px,9vw,96px)" }}
      >
        <div className="wrap">
          <div className="cta">
            <img className="pat" src="/assets/img/resq-pattern.svg" alt="" />
            <div className="cta-t">
              <h2>Ready to find your {service.short}?</h2>
              <a className="rq-btn rq-btn--primary" href="#sp-find">
                {service.findBtn}
              </a>
            </div>
            <div className="notes cta-n">
              <div className="note n1 c1">
                <span className="av" style={{ background: "var(--sky)" }}>
                  <img
                    src="/assets/img/resq-mark.svg"
                    alt=""
                    width="30"
                    height="30"
                  />
                </span>
                <div className="nt">
                  <b>ResQ Health</b>
                  <span>Request sent. Waiting for the centre.</span>
                </div>
                <div className="nm">
                  <time>9:41 am</time>
                  <i className="dot"></i>
                </div>
              </div>
              <div className="note n2 c2">
                <span className="av" style={{ background: "var(--aqua)" }}>
                  H
                </span>
                <div className="nt">
                  <b>Harbour Point</b>
                  <span>Your request was approved.</span>
                </div>
                <div className="nm">
                  <time>10:12 am</time>
                  <i className="dot"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="sp-sbw">
        <div className="sp-sb" role="region" aria-label="Your selection">
          <div className="sp-sb-t">
            <small>Your search</small>
            <b>
              {selLabel} <span className="sp-l">· {locLabel}</span>
            </b>
          </div>
          <a className="rq-btn rq-btn--primary" href="#sp-centres">
            View centres
          </a>
        </div>
      </div>
    </main>
  );
}
