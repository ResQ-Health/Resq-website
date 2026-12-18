import { Fragment } from "react";
import { rows, type MarketingView } from "./view";

export function HelpCentre({ view }: { view: MarketingView }) {
  return (
    <main id="top" className="pv bl hc">
      <section className="hc-hero">
        <div className="bl-blob b1" aria-hidden="true"></div>
        <div className="bl-blob b2" aria-hidden="true"></div>
        <div className="wrap hc-hg">
          <span className="eyebrow">HELP CENTRE</span>
          <h1 className="h1 bl-h1">
            How can we <span className="bl-hl">help?</span>
          </h1>
          <p className="lead bl-lead">
            Search the answers below, or reach the ResQ team directly.
          </p>
          <form className="bl-s" role="search" onSubmit={view.blSubmit}>
            <span className="bl-si">
              <svg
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
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
            </span>
            <input
              type="search"
              name="hq"
              placeholder="Search help, e.g. booking or referral"
              autoComplete="off"
              aria-label="Search help"
              value={view.hcQ}
              onChange={view.onHcQ}
            />
            {Boolean(view.hcHasQ) && (
              <>
                <button
                  type="button"
                  className="bl-x"
                  aria-label="Clear search"
                  onClick={view.hcClear}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </>
            )}
          </form>
        </div>
      </section>
      <section className="hc-con">
        <div className="wrap">
          <div className="hc-cards">
            <a className="hc-card" href="mailto:Hello@resqhealthcare.com">
              <span className="hc-ti" style={{ background: "#E6FAFA" }}>
                <svg
                  viewBox="0 0 48 48"
                  width="34"
                  height="34"
                  aria-hidden="true"
                >
                  <rect
                    x="7"
                    y="12"
                    width="34"
                    height="25"
                    rx="6"
                    fill="#fff"
                    stroke="#181962"
                    strokeWidth="2.4"
                  />
                  <path
                    d="M9 16l15 12 15-12"
                    fill="none"
                    stroke="#181962"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="38"
                    cy="13"
                    r="5"
                    fill="#F998FF"
                    stroke="#181962"
                    strokeWidth="2.2"
                  />
                </svg>
              </span>
              <span className="hc-ct">
                <b>Email us</b>
                <small>Hello@resqhealthcare.com</small>
              </span>
            </a>
            <a className="hc-card" href="tel:+2347068393906">
              <span className="hc-ti" style={{ background: "#FBEFFD" }}>
                <svg
                  viewBox="0 0 48 48"
                  width="34"
                  height="34"
                  aria-hidden="true"
                >
                  <path
                    d="M14 8h8l3 10-5 3a22 22 0 009 9l3-5 10 3v8a4 4 0 01-4 4C22 40 8 26 8 12a4 4 0 014-4z"
                    fill="#fff"
                    stroke="#181962"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M30 10a10 10 0 018 8M30 4a16 16 0 0114 14"
                    stroke="#742FC0"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
              <span className="hc-ct">
                <b>Call us</b>
                <small>+234 706 839 3906</small>
              </span>
            </a>
            <a className="hc-card" href="https://wa.me/2347068393906?text=Hello%2C%20I%20would%20like%20to%20book%20a%20diagnostic%20scan%20with%20ResQ." target="_blank" rel="noopener noreferrer">
              <span className="hc-ti" style={{ background: "#E8F5FB" }}>
                <svg
                  viewBox="0 0 48 48"
                  width="34"
                  height="34"
                  aria-hidden="true"
                >
                  <circle
                    cx="24"
                    cy="24"
                    r="16"
                    fill="#fff"
                    stroke="#181962"
                    strokeWidth="2.4"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r="6"
                    fill="#59EBE9"
                    stroke="#181962"
                    strokeWidth="2.4"
                  />
                  <path
                    d="M13 13l7 7M35 13l-7 7M13 35l7-7M35 35l-7-7"
                    fill="none"
                    stroke="#181962"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="hc-ct">
                <b>Help choosing a scan</b>
                <small>Not sure which service is right for you?</small>
              </span>
            </a>
          </div>
        </div>
      </section>
      <section className="hc-ask" id="hc-form">
        <div className="wrap">
          <div className="hc-askb">
            <div className="hc-ai">
              <h2>Send us a message</h2>
              <p>
                Tell us what you need and the ResQ team will take it from there.
              </p>
              <ul className="hc-ways">
                <li>
                  <b>Email</b>
                  <a href="mailto:Hello@resqhealthcare.com">
                    Hello@resqhealthcare.com
                  </a>
                </li>
                <li>
                  <b>Phone</b>
                  <a href="tel:+2347068393906">+234 706 839 3906</a>
                </li>
              </ul>
            </div>
            <form className="hc-form" noValidate onSubmit={view.hfSubmit}>
              <div className="hc-r2">
                <label className="hc-f">
                  <span>Name</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={view.hfN}
                    onChange={view.onHfN}
                    aria-required="true"
                  />
                </label>
                <label className="hc-f">
                  <span>
                    Phone number <i>optional</i>
                  </span>
                  <input
                    type="tel"
                    name="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={view.hfP}
                    onChange={view.onHfP}
                  />
                </label>
              </div>
              <label className="hc-f">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={view.hfE}
                  onChange={view.onHfE}
                  aria-required="true"
                />
              </label>
              <label className="hc-f">
                <span>What do you need help with?</span>
                <select
                  name="topic"
                  onChange={view.onHfT}
                  value={
                    rows(view.hfTopics).find((topic) => topic.sel)?.key ?? ""
                  }
                  aria-required="true"
                >
                  <option value="">Choose a topic</option>
                  {rows(view.hfTopics).map((o, index) => (
                    <Fragment key={index}>
                      <option value={o.key}>{o.label}</option>
                    </Fragment>
                  ))}
                </select>
              </label>
              <label className="hc-f">
                <span>Comment</span>
                <textarea
                  name="msg"
                  rows={4}
                  onChange={view.onHfM}
                  value={view.hfM}
                />
              </label>
              {Boolean(view.hfErr) && (
                <>
                  <p className="hc-err" role="alert">
                    {view.hfErr}
                  </p>
                </>
              )}
              <div className="hc-sub">
                <button
                  type="submit"
                  className="rq-btn rq-btn--primary"
                  onClick={view.hfSubmit}
                >
                  Send message
                </button>
                <span>
                  Opens your email app with your message ready to send.
                </span>
              </div>
              {Boolean(view.hfDone) && (
                <>
                  <p className="hc-ok" role="status">
                    Your email app should open now. If it does not, write to{" "}
                    <a href="mailto:Hello@resqhealthcare.com">
                      Hello@resqhealthcare.com
                    </a>
                    .
                  </p>
                </>
              )}
            </form>
          </div>
        </div>
      </section>
      <section className="hc-faq">
        <div className="wrap">
          <div className="hc-fh">
            <h2>Quick answers</h2>
            <div className="bl-tabs" role="group" aria-label="Help topics">
              {rows(view.hcTabs).map((o, index) => (
                <Fragment key={index}>
                  <button
                    type="button"
                    className={o.cls}
                    aria-pressed={o.on}
                    onClick={o.pick}
                  >
                    {o.label}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>
          <div className="rq-acc hc-acc">
            {rows(view.hcFaq).map((o, index) => (
              <Fragment key={index}>
                <details name="hc-faq">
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
              </Fragment>
            ))}
          </div>
          {Boolean(view.hcNone) && (
            <>
              <div className="bl-none">
                <div className="bl-none-i">
                  <svg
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
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-3.5-3.5" />
                  </svg>
                </div>
                <h2>No answer for that yet</h2>
                <p>
                  Email or call us and we will help. Or clear the search to see
                  every answer.
                </p>
                <button
                  type="button"
                  className="rq-btn rq-btn--secondary"
                  onClick={view.hcReset}
                >
                  Show all answers
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
