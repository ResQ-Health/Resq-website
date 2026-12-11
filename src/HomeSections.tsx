import type { CSSProperties } from "react";

function CareJourney() {
  return (
    <section
      className="sec"
      id="journey"
      style={{ paddingTop: "clamp(24px,4vw,48px)" }}
    >
      <div className="wrap">
        <div className="stack c rv">
          <h2 className="rq-h2">From search to report.</h2>
          <p className="lead">
            One request, followed from first search to your report.
          </p>
        </div>
        <ol className="jr">
          <li className="jr-rail" aria-hidden="true">
            <svg
              className="jr-svg g"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path
                d="M50,0 C50,5.0 43,5.0 43,10 C43,20.0 57,20.0 57,30 C57,40.0 43,40.0 43,50 C43,60.0 57,60.0 57,70 C57,80.0 43,80.0 43,90 C43,95.0 50,95.0 50,100"
                vectorEffect="non-scaling-stroke"
              ></path>
            </svg>
            <svg
              className="jr-svg i"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path
                d="M50,0 C50,5.0 43,5.0 43,10 C43,20.0 57,20.0 57,30 C57,40.0 43,40.0 43,50 C43,60.0 57,60.0 57,70 C57,80.0 43,80.0 43,90 C43,95.0 50,95.0 50,100"
                vectorEffect="non-scaling-stroke"
              ></path>
            </svg>
            <div className="jr-pw">
              <span className="jr-pill">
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
                  <circle cx="12" cy="8" r="4"></circle>
                  <path d="M4 21c0-4 4-6 8-6s8 2 8 6"></path>
                </svg>
                <em>You</em>
              </span>
            </div>
          </li>
          <li className="jr-s">
            <div className="jr-t">
              <h3>Find your scan</h3>
              <p>
                Search by service, body part and place. Your exam stays exactly
                as you chose it.
              </p>
            </div>
            <span className="jr-n" aria-hidden="true">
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
                <circle cx="11" cy="11" r="6"></circle>
                <path d="M20 20l-4.5-4.5"></path>
              </svg>
            </span>
            <div className="jr-v">
              <div className="jv">
                <div className="jf">
                  <span className="jf-i">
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
                      <circle cx="11" cy="11" r="6"></circle>
                      <path d="M20 20l-4.5-4.5"></path>
                    </svg>
                  </span>
                  <span className="tok r1">Ultrasound · Abdomen</span>
                </div>
                <div className="jchips r2">
                  <span>
                    <small>Service</small>Ultrasound
                  </span>
                  <span>
                    <small>Body part</small>Abdomen
                  </span>
                  <span>
                    <small>Location</small>Lagos
                  </span>
                </div>
              </div>
            </div>
          </li>
          <li className="jr-s">
            <div className="jr-t">
              <h3>Compare diagnostic centres</h3>
              <p>
                See the centres that offer your service, with their locations
                and options side by side.
              </p>
            </div>
            <span className="jr-n" aria-hidden="true">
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
                <path d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10z"></path>
                <circle cx="12" cy="11" r="2"></circle>
              </svg>
            </span>
            <div className="jr-v">
              <div className="jv">
                <div className="jh">Centres matching your search</div>
                <div className="jc sel r1">
                  <div>
                    <b>Harbour Point Diagnostics</b>
                    <small>Lagos · Ultrasound</small>
                  </div>
                  <span className="jc-s">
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
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                  </span>
                </div>
                <div className="jc ghost r2" aria-hidden="true">
                  <div>
                    <i className="bar w60"></i>
                    <i className="bar w40"></i>
                  </div>
                </div>
                <div className="jc ghost r3" aria-hidden="true">
                  <div>
                    <i className="bar w50"></i>
                    <i className="bar w30"></i>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li className="jr-s">
            <div className="jr-t">
              <h3>Book for you, or someone you love</h3>
              <p>
                Choose who the appointment is for, pick a day and send your
                request. No account needed.
              </p>
            </div>
            <span className="jr-n" aria-hidden="true">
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
                <rect x="4" y="5" width="16" height="15" rx="2"></rect>
                <path d="M4 10h16M9 3v4M15 3v4M9 15l2 2 4-4"></path>
              </svg>
            </span>
            <div className="jr-v">
              <div className="jv">
                <div className="jh">Who is this for?</div>
                <div className="seg2 r1">
                  <span className="s1">For me</span>
                  <span className="s2">For a loved one</span>
                </div>
                <div className="days r2">
                  <span>
                    <small>Mon</small>7
                  </span>
                  <span className="on">
                    <small>Tue</small>8
                  </span>
                  <span>
                    <small>Wed</small>9
                  </span>
                  <span>
                    <small>Thu</small>10
                  </span>
                </div>
                <div className="fake-btn r3">
                  Send request{" "}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6"></path>
                  </svg>
                </div>
              </div>
            </div>
          </li>
          <li className="jr-s">
            <div className="jr-t">
              <h3>Attend your appointment</h3>
              <p>
                Your centre confirms the details. Date, place and any
                preparation notes stay in one spot.
              </p>
            </div>
            <span className="jr-n" aria-hidden="true">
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
                <rect x="5" y="3" width="14" height="18" rx="2"></rect>
                <path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"></path>
              </svg>
            </span>
            <div className="jr-v">
              <div className="jv">
                <div className="jrow r1">
                  <b>Request approved</b>
                  <span className="rq-chip rq-chip--done">Approved</span>
                </div>
                <div className="jappt r2">
                  <small>Harbour Point Diagnostics</small>
                  <b>Tue 8 · 10:30 am</b>
                </div>
                <ul className="jticks r3">
                  <li>
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none" }}
                    >
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M8 12.5l2.7 2.7L16 9.5"></path>
                    </svg>
                    Bring your request or referral if you have one
                  </li>
                  <li>
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none" }}
                    >
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M8 12.5l2.7 2.7L16 9.5"></path>
                    </svg>
                    Arrive a few minutes early
                  </li>
                </ul>
              </div>
            </div>
          </li>
          <li className="jr-s">
            <div className="jr-t">
              <h3>Follow up and get your report</h3>
              <p>
                Track each stage, and view your report when the centre releases
                it.
              </p>
            </div>
            <span className="jr-n" aria-hidden="true">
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
                <path d="M6 3h8l4 4v14H6z"></path>
                <path d="M14 3v4h4M9 14l2 2 4-4"></path>
              </svg>
            </span>
            <div className="jr-v">
              <div className="jv">
                <div className="trow r1">
                  <span className="tk ok">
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
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                  </span>
                  <b>Booking approval</b>
                  <span
                    className="rq-chip rq-chip--done"
                    style={{ marginLeft: "auto" }}
                  >
                    Approved
                  </span>
                </div>
                <div className="trow r2">
                  <span className="tk ok">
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
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                  </span>
                  <b>Service delivery</b>
                  <span
                    className="rq-chip rq-chip--done"
                    style={{ marginLeft: "auto" }}
                  >
                    Completed
                  </span>
                </div>
                <div className="jrep r3">
                  <span className="jrep-i">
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
                      <path d="M6 3h8l4 4v14H6z"></path>
                      <path d="M14 3v4h4M9 14l2 2 4-4"></path>
                    </svg>
                  </span>
                  <div>
                    <b>Your report is ready to view</b>
                    <small>Released by the centre</small>
                  </div>
                  <span className="jrep-b">View</span>
                </div>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}

function WhatsAppReminders() {
  return (
    <section className="sec" id="reminders" style={{ paddingTop: "0" }}>
      <div className="wrap">
        <div className="wx rv">
          <img className="wx-pat" src="/assets/img/resq-pattern.svg" alt="" />
          <div className="wx-t">
            <h2 className="rq-h2">Reminders where you already are.</h2>
            <p>Appointment reminders from ResQ Health, straight to WhatsApp.</p>
            <ul className="wx-l">
              <li>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none" }}
                >
                  <circle cx="12" cy="12" r="9"></circle>
                  <path d="M8 12.5l2.7 2.7L16 9.5"></path>
                </svg>
                A reminder before every appointment
              </li>
              <li>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none" }}
                >
                  <circle cx="12" cy="12" r="9"></circle>
                  <path d="M8 12.5l2.7 2.7L16 9.5"></path>
                </svg>
                Confirm or reschedule in one tap
              </li>
              <li>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none" }}
                >
                  <circle cx="12" cy="12" r="9"></circle>
                  <path d="M8 12.5l2.7 2.7L16 9.5"></path>
                </svg>
                Know the moment your report is ready
              </li>
            </ul>
          </div>
          <div className="wx-p">
            <div
              className="phn"
              role="img"
              aria-label="A WhatsApp chat with ResQ Health: an appointment reminder with Confirm and Reschedule, and a message that the report is ready to view."
            >
              <div className="phn-s">
                <span>9:41</span>
                <i></i>
                <span>5G</span>
              </div>
              <div className="wa-h">
                <span className="bk">
                  <svg
                    className="rq-ic"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 5l-7 7 7 7"></path>
                  </svg>
                </span>
                <img
                  src="/assets/img/resq-mark.svg"
                  alt=""
                  width="42"
                  height="42"
                />
                <div>
                  <b>
                    ResQ Health <em>✓</em>
                  </b>
                  <small>Business account</small>
                </div>
                <span className="ic">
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
                    <path d="M23 7l-7 5 7 5V7z"></path>
                    <rect x="1" y="5" width="15" height="14" rx="2"></rect>
                  </svg>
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
                    <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"></path>
                  </svg>
                </span>
              </div>
              <div className="wa-b">
                <div
                  className="wa-m in"
                  style={{ "--i": "0" } as CSSProperties}
                >
                  <p>
                    Hi Ada, your ultrasound is tomorrow at 10:30 am at{" "}
                    <b>Harbour Point Diagnostics</b>, Lagos. Please arrive 15
                    minutes early.
                  </p>
                  <span className="wa-t">4:00 pm</span>
                </div>
                <div className="wa-q" style={{ "--i": "1" } as CSSProperties}>
                  <span>Confirm</span>
                  <span>Reschedule</span>
                </div>
                <div
                  className="wa-m out"
                  style={{ "--i": "2" } as CSSProperties}
                >
                  <p>Confirm</p>
                  <span className="wa-t">
                    4:02 pm <i>✓✓</i>
                  </span>
                </div>
                <div
                  className="wa-m in"
                  style={{ "--i": "3" } as CSSProperties}
                >
                  <p>Your report is ready to view.</p>
                  <div className="wa-btn">View report</div>
                  <span className="wa-t">2:14 pm</span>
                </div>
              </div>
              <div className="wa-in">
                <span>Message</span>
                <i>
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
                    <path d="M12 5v14M5 12h14"></path>
                  </svg>
                </i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BusinessAudience() {
  return (
    <section className="sec" id="business" style={{ paddingTop: "0" }}>
      <div
        className="wrap"
        style={{ display: "grid", gap: "clamp(28px,4vw,44px)" }}
      >
        <div className="stack c rv">
          <h2 className="rq-h2">Made for everyone in the journey.</h2>
          <p className="lead">
            Whether you are arranging care for yourself, someone you love, or
            helping patients reach diagnostics professionally, there is a place
            for you on ResQ Health.
          </p>
        </div>
        <div className="am-row rv">
          <article className="am t-sky">
            <div className="am-t">
              <h3>For yourself</h3>
              <p>
                Find a diagnostic service, compare centres and book without
                creating an account.
              </p>
              <a
                className="rq-btn rq-btn--primary"
                href="https://resq-client.vercel.app/search"
                style={{ boxShadow: "none" }}
              >
                Find a Service
              </a>
            </div>
            <div className="am-v">
              <div className="jf">
                <span className="jf-i">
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
                    <circle cx="11" cy="11" r="6"></circle>
                    <path d="M20 20l-4.5-4.5"></path>
                  </svg>
                </span>
                <span className="tok">Ultrasound · Abdomen</span>
              </div>
              <div className="jc sel">
                <div>
                  <b>Harbour Point Diagnostics</b>
                  <small>Lagos · Ultrasound</small>
                </div>
              </div>
            </div>
          </article>
          <article className="am t-blush">
            <div className="am-t">
              <h3>For someone you care about</h3>
              <p>
                Help a loved one get the care they need, with the patient and
                booking details handled clearly.
              </p>
              <a
                className="rq-btn rq-btn--primary"
                href="https://resq-client.vercel.app/search"
                style={{ boxShadow: "none" }}
              >
                Book for a loved one
              </a>
            </div>
            <div className="am-v">
              <div className="seg2">
                <span>For me</span>
                <span className="on">For a loved one</span>
              </div>
              <div className="line">
                <small>Patient</small>
                <b className="ph">Full name</b>
              </div>
              <div className="line">
                <small>Send updates to</small>
                <b>Me</b>
              </div>
            </div>
          </article>
        </div>
        <div className="pro rv">
          <span className="pro-l">Working in healthcare?</span>
          <a href="/for-clinicians">
            <span className="pro-i">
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
                <path d="M12 3v18M3 12h18"></path>
                <rect x="5" y="5" width="14" height="14" rx="3"></rect>
              </svg>
            </span>
            <span>
              <b>Clinicians</b>
              <small>
                Refer patients and follow them through with RefByResQ
              </small>
            </span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6"></path>
            </svg>
          </a>
          <a href="/for-providers">
            <span className="pro-i">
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
                <rect x="5" y="3" width="14" height="18" rx="2"></rect>
                <path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"></path>
              </svg>
            </span>
            <span>
              <b>Providers</b>
              <small>Get discovered and manage requests with Rego</small>
            </span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6"></path>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

function DiagnosticGuides() {
  return (
    <section className="sec" id="guides" style={{ paddingTop: "0" }}>
      <div
        className="wrap"
        style={{ display: "grid", gap: "clamp(28px,4vw,44px)" }}
      >
        <div className="stack c rv">
          <h2 className="rq-h2">A little clarity before your appointment.</h2>
          <p className="lead">
            Unfamiliar scan? Medical terms you don't understand? Get
            straightforward information to help you prepare and know what to
            expect.
          </p>
        </div>
        <div className="gg rv">
          <a className="gf" href="#guides">
            <div className="gf-t">
              <span className="gt">Featured guide · MRI</span>
              <h3>Your first MRI? Here's what to expect.</h3>
              <p>
                A simple guide to the examination, common preparation questions
                and what happens on the day.
              </p>
              <span className="al">
                Explore the MRI guide{" "}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </span>
            </div>
            <ol className="gf-v">
              <li>
                <b>Before your visit</b>
                <small>Questions to ask your centre</small>
              </li>
              <li>
                <b>On the day</b>
                <small>What to expect when you arrive</small>
              </li>
              <li>
                <b>After your scan</b>
                <small>How your report reaches you</small>
              </li>
            </ol>
          </a>
          <ul className="gl">
            <li>
              <a href="#guides">
                <span className="gl-i">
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
                    <circle cx="12" cy="12" r="9"></circle>
                    <path d="M9.5 9.5a2.5 2.5 0 114 2c-.8.6-1.5 1-1.5 2M12 17h.01"></path>
                  </svg>
                </span>
                <span className="gl-x">
                  <small>Medical terms</small>
                  <b>What does "with contrast" mean?</b>
                </span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </a>
            </li>
            <li>
              <a href="#guides">
                <span className="gl-i">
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
                    <path d="M6 3h8l4 4v14H6z"></path>
                    <path d="M14 3v4h4M9 13h6M9 17h6"></path>
                  </svg>
                </span>
                <span className="gl-x">
                  <small>Referrals</small>
                  <b>Understanding your referral</b>
                </span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </a>
            </li>
            <li>
              <a href="#guides">
                <span className="gl-i">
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
                    <rect x="6" y="4" width="12" height="17" rx="2"></rect>
                    <path d="M9 4h6v3H9zM9 14l2 2 4-4"></path>
                  </svg>
                </span>
                <span className="gl-x">
                  <small>Preparation</small>
                  <b>Before your appointment</b>
                </span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </a>
            </li>
          </ul>
        </div>
        <p className="gnote">
          General information to help you prepare. It does not replace advice
          from your doctor or your centre.
        </p>
      </div>
    </section>
  );
}

function FrequentlyAskedQuestions() {
  return (
    <section className="sec" id="faq" style={{ paddingTop: "0" }}>
      <div className="wrap faqc">
        <div className="stack c rv">
          <h2 className="rq-h2">Quick answers.</h2>
        </div>
        <div className="rq-acc rv">
          <details open>
            <summary>
              What happens after I send a request?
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
                <path d="M12 5v14M5 12h14"></path>
              </svg>
            </summary>
            <p>The centre reviews it. We tell you once it is confirmed.</p>
          </details>
          <details>
            <summary>
              Is ResQ Health for emergencies?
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
                <path d="M12 5v14M5 12h14"></path>
              </svg>
            </summary>
            <p>No. In an emergency, call your local emergency number.</p>
          </details>
          <details>
            <summary>
              Can I book for a loved one?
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
                <path d="M12 5v14M5 12h14"></path>
              </svg>
            </summary>
            <p>Yes. Add the patient's details when you book.</p>
          </details>
          <details>
            <summary>
              Not sure which scan I need?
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
                <path d="M12 5v14M5 12h14"></path>
              </svg>
            </summary>
            <p>Your doctor can tell you. Or tap Get Help.</p>
          </details>
          <details>
            <summary>
              Do I need an account to search?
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
                <path d="M12 5v14M5 12h14"></path>
              </svg>
            </summary>
            <p>No. Search and compare freely.</p>
          </details>
        </div>
      </div>
    </section>
  );
}

function SearchCallToAction() {
  return (
    <section style={{ padding: "0 0 clamp(56px,9vw,96px)" }}>
      <div className="wrap">
        <div className="cta rv">
          <img className="pat" src="/assets/img/resq-pattern.svg" alt="" />
          <div className="cta-t">
            <h2>Ready to find your service?</h2>
            <a
              className="rq-btn rq-btn--primary"
              href="https://resq-client.vercel.app/search"
            >
              Find a Service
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
  );
}

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="fcols">
          <div className="fbrand">
            <img
              src="/assets/img/resq-logo-white.svg"
              alt="ResQ Health"
              height="34"
            />
            <p>Your caring guide for diagnostic care.</p>
            <small>
              ResQ Health is not an emergency service. In an emergency, call
              your local emergency number.
            </small>
          </div>
          <div>
            <h4>Services</h4>
            <a href="/services/mri">MRI scans</a>
            <a href="/services/ct-scan">CT scans</a>
            <a href="/services/ultrasound">Ultrasound</a>
            <a href="/services/x-ray">X-rays</a>
            <a href="/services/lab-tests">Lab tests</a>
            <a href="/services/health-screenings">Health screenings</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="/about">About</a>
            <a href="/blog">Blog</a>
            <a href="/help-centre">Help Centre</a>
          </div>
          <div>
            <h4>For Business</h4>
            <a href="/for-providers">For Providers</a>
            <a href="/for-clinicians">For Clinicians</a>
          </div>
          <div>
            <h4>Legal</h4>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
          </div>
        </div>
      </div>
      <div className="wrap fbot">
        <span>© 2026 ResQ Health. All rights reserved.</span>
      </div>
    </footer>
  );
}

export function HomeSections() {
  return (
    <>
      <CareJourney />
      <WhatsAppReminders />
      <BusinessAudience />
      <DiagnosticGuides />
      <FrequentlyAskedQuestions />
      <SearchCallToAction />
    </>
  );
}
