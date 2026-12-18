import { Fragment, type CSSProperties } from "react";
import { rows, type MarketingView } from "./view";

export function Providers({ view }: { view: MarketingView }) {
  return (
    <main id="top" className="pv">
      <section className="pv-hero">
        <div className="wrap pv-hg">
          <div className="pv-hc">
            <span className="eyebrow">ResQ for diagnostic providers</span>
            <h1 className="h1 pv-h1">
              Get discovered. <span className="pv-hl">Get booked.</span> Grow
              with Rego.
            </h1>
            <p className="lead">
              Make your diagnostic services easier to find, connect with
              patients and clinician referrals, and manage bookings,
              appointments and payments from one place.
            </p>
            <div className="pv-cta-r">
              <a className="rq-btn rq-btn--primary" href="/sign-in/provider">
                List your facility
              </a>
              <a
                className="rq-btn rq-btn--secondary"
                href="#pv-how"
                onClick={view.pvTo}
              >
                See how Rego works
              </a>
            </div>
            <ul className="pv-proof">
              <li>No monthly software subscription</li>
              <li>Your services, prices and hours</li>
              <li>One workspace for bookings</li>
            </ul>
          </div>
          <div
            className="pv-stage"
            role="img"
            aria-label="Illustration with sample data: a Spine MRI listing on ResQ becomes a booking request in Rego, which the centre accepts and then sees as a scheduled appointment."
          >
            <div className="pv-stage-in" aria-hidden="true">
              <img
                className="pv-pat"
                src="/assets/img/resq-pattern.svg"
                alt=""
              />
              <article className="pv-card">
                <p className="pv-k">On ResQ</p>
                <h3>Spine MRI</h3>
                <p className="pv-cen">Phoebe Medical Center</p>
                <p className="pv-ad">24 Adeola Odeku Street, VI, Lagos</p>
                <div className="pv-pr">
                  <b>&#8358; 15,000</b>
                  <span className="pv-fb">Book now</span>
                </div>
              </article>
              <div className="pv-lk">
                <span className="pv-pill">Booking request received</span>
              </div>
              <div className="rg pv-b">
                <div className="rg-h">
                  <span className="rg-tag">Rego</span>
                  <b className="rg-t">Booking Requests</b>
                  <span className="rg-bdg pv-bdg">1</span>
                </div>
                <div className="pv-rq">
                  <div className="rg-q">
                    <span className="rg-av">CO</span>
                    <div className="rg-n">
                      <b>Chioma Okafor</b>
                      <small>Spine MRI &middot; Tue 9:00 am</small>
                    </div>
                    <span className="st st-paid">Paid</span>
                    <div className="rg-act">
                      <span className="rg-bt rg-ok">
                        <svg
                          className="rq-ic"
                          width="14"
                          height="14"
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
                        Accept
                      </span>
                      <span className="rg-bt rg-no">Decline</span>
                    </div>
                  </div>
                  <div className="pv-toast">
                    <svg
                      className="rq-ic"
                      width="14"
                      height="14"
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
                    <span>Request accepted</span>
                  </div>
                </div>
                <p className="rg-sub">Appointments</p>
                <ul className="rg-list pv-ap">
                  <li className="rg-r">
                    <span className="rg-av">TA</span>
                    <div className="rg-n">
                      <b>Tunde Adeyemi</b>
                      <small>Brain MRI &middot; Mon 11:30 am</small>
                    </div>
                    <span className="st st-sch">Scheduled</span>
                  </li>
                  <li className="rg-r">
                    <span className="rg-av">HB</span>
                    <div className="rg-n">
                      <b>Halima Bello</b>
                      <small>MRA - Chest &middot; Mon 11:15 am</small>
                    </div>
                    <span className="st st-prog">In Progress</span>
                  </li>
                  <li className="rg-r">
                    <span className="rg-av">SB</span>
                    <div className="rg-n">
                      <b>Segun Bakare</b>
                      <small>Full Body CT Scan &middot; Mon 9:30 am</small>
                    </div>
                    <span className="st st-rep">Report Processing</span>
                  </li>
                  <li className="rg-r pv-new">
                    <span className="rg-av">CO</span>
                    <div className="rg-n">
                      <b>Chioma Okafor</b>
                      <small>Spine MRI &middot; Tue 9:00 am</small>
                    </div>
                    <span className="st st-sch">Scheduled</span>
                  </li>
                </ul>
              </div>
              {/* <p className="pv-samp">Sample data</p> */}
            </div>
          </div>
        </div>
      </section>

      <section className="pv-logos" aria-labelledby="pv-lg-t">
        <div className="wrap">
          <p className="pv-lg-t" id="pv-lg-t">
            Diagnostic centres already on ResQ
          </p>
          <ul className="pv-lg">
            <li>
              <img
                src="/assets/img/logo-clinix.png"
                alt="Clinix Healthcare logo"
                loading="lazy"
              />
            </li>
            <li>
              <img
                src="/assets/img/logo-foremost.png"
                alt="Foremost Radiology Consultants logo"
                loading="lazy"
              />
            </li>
            <li>
              <img
                src="/assets/img/logo-insight-plus.png"
                alt="Insight Plus Healthcare logo"
                loading="lazy"
              />
            </li>
            <li>
              <img
                src="/assets/img/logo-echo-lab.png"
                alt="Echo Lab Radiology and Laboratory Services logo"
                loading="lazy"
              />
            </li>
          </ul>
        </div>
      </section>
      <section className="pv-sec" id="pv-demand">
        <div className="wrap">
          <div className="sp-hd">
            <h2 className="rq-h2">
              Put your diagnostic services where people are looking.
            </h2>
            <p className="lead">
              Patients search ResQ for scans and diagnostic services. Clinicians
              use RefByResQ to refer patients. Rego connects your centre to
              relevant booking opportunities and gives you one place to manage
              them.
            </p>
          </div>
          <div className="pv-flow">
            <div className="pv-src">
              <article className="pv-s">
                <span className="pv-s-ic">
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
                </span>
                <div>
                  <h3>Patients can find your services.</h3>
                  <p>
                    List the examinations you offer, so patients searching by
                    service and location can find your centre and explore
                    booking options.
                  </p>
                  <p className="pv-chips">
                    <span>Spine MRI</span>
                    <span>Lagos</span>
                  </p>
                </div>
              </article>
              <article className="pv-s">
                <span className="pv-s-ic">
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
                </span>
                <div>
                  <h3>Stay connected to referrals.</h3>
                  <p>
                    Connect with patients referred by participating clinicians
                    through RefByResQ, with the request arriving in the same
                    place.
                  </p>
                  <p className="pv-chips">
                    <span>Brain MRI</span>
                    <span>Referral</span>
                  </p>
                </div>
              </article>
            </div>
            <div className="pv-conn" aria-hidden="true">
              <svg viewBox="0 0 120 200" preserveAspectRatio="none">
                <path d="M0 50C60 50 60 100 120 100" />
                <path d="M0 150C60 150 60 100 120 100" />
              </svg>
            </div>
            <div className="rg pv-in2" aria-hidden="true">
              <div className="rg-h">
                <span className="rg-tag">Rego</span>
                <b className="rg-t">Booking Requests</b>
                <span className="rg-bdg">2</span>
              </div>
              <ul className="rg-list">
                <li className="rg-r">
                  <span className="rg-av">CO</span>
                  <div className="rg-n">
                    <b>Chioma Okafor</b>
                    <small>Spine MRI &middot; Tue 9:00 am</small>
                  </div>
                  <span className="st st-new">New</span>
                </li>
                <li className="rg-r">
                  <span className="rg-av">IA</span>
                  <div className="rg-n">
                    <b>Ibrahim Abubakar</b>
                    <small>Brain MRI &middot; Wed 10:30 am</small>
                  </div>
                  <span className="st st-new">New</span>
                </li>
              </ul>
              {/* <p className="pv-samp in">Sample data</p> */}
            </div>
          </div>
        </div>
      </section>
      <section className="pv-sec pv-tint" id="pv-journey">
        <div className="wrap">
          <div className="sp-hd">
            <h2 className="rq-h2">
              From the first booking to the final update, keep things moving.
            </h2>
            <p className="lead">
              Review requests, manage appointments and follow the diagnostic
              journey in Rego, without losing sight of the work behind it.
            </p>
          </div>
          <div className="pv-jg">
            <div
              className="pv-jl"
              role="tablist"
              aria-label="Booking journey"
              onKeyDown={view.pvJKey}
            >
              {rows(view.pvSteps).map((o, index) => (
                <Fragment key={index}>
                  <button
                    type="button"
                    role="tab"
                    id={o.id}
                    aria-selected={o.on}
                    aria-controls="pv-jp"
                    tabIndex={o.ti}
                    className={`pv-st ${o.cls}`}
                    onClick={o.pick}
                  >
                    <i>{o.n}</i>
                    <span className="pv-st-t">
                      <b>{o.t}</b>
                      <small>{o.d}</small>
                    </span>
                  </button>
                </Fragment>
              ))}
            </div>
            <div className="pv-jr">
              <div className="pv-jh">
                <span className="pv-svp">Spine MRI</span>
                <span className="pv-jc">{view.pvJcap}</span>
              </div>
              <div
                className="pv-pane"
                id="pv-jp"
                role="tabpanel"
                aria-live="polite"
              >
                {Boolean(view.pvJ1) && (
                  <>
                    <div className="pv-in">
                      <article className="pv-card pv-w">
                        <p className="pv-k">On ResQ</p>
                        <h3>Spine MRI</h3>
                        <p className="pv-cen">Phoebe Medical Center</p>
                        <p className="pv-ad">
                          24 Adeola Odeku Street, VI, Lagos
                        </p>
                        <div className="pv-pr">
                          <b>&#8358; 15,000</b>
                          <span className="pv-fb">Book now</span>
                        </div>
                      </article>
                      <p className="pv-note">
                        A patient searches for Spine MRI in Lagos. Your centre
                        appears because you listed the service.
                      </p>
                    </div>
                  </>
                )}
                {Boolean(view.pvJ2) && (
                  <>
                    <div className="pv-in">
                      <div className="rg">
                        <div className="rg-h">
                          <span className="rg-tag">Rego</span>
                          <b className="rg-t">Booking Requests</b>
                          <span className="rg-bdg">1</span>
                        </div>
                        <p className="rg-sub plain">
                          1 requested appointment waiting for action
                        </p>
                        <div className="pv-rq2">
                          <div className="rg-q pv-q2">
                            <span className="rg-av">CO</span>
                            <div className="rg-n">
                              <b>Chioma Okafor</b>
                              <small>Spine MRI &middot; Tue 9:00 am</small>
                            </div>
                            <span className="st st-paid">Paid</span>
                            <div className="rg-act">
                              <span className="rg-bt rg-ok">
                                <svg
                                  className="rq-ic"
                                  width="14"
                                  height="14"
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
                                Accept
                              </span>
                              <span className="rg-bt rg-no">Decline</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="pv-note">
                        The request arrives with the service, the time and the
                        payment status.
                      </p>
                    </div>
                  </>
                )}
                {Boolean(view.pvJ3) && (
                  <>
                    <div className="pv-in">
                      <div className="rg">
                        <div className="rg-h">
                          <span className="rg-tag">Rego</span>
                          <b className="rg-t">Settings &middot; Booking Page</b>
                        </div>
                        <div className="pv-set">
                          <div className="pv-set-r">
                            <div>
                              <b>Cancellation Policy</b>
                              <small>
                                How soon before an appointment can customers
                                reschedule or cancel?
                              </small>
                            </div>
                            <span className="pv-sel">24 Hours</span>
                          </div>
                          <div className="pv-set-r">
                            <div>
                              <b>Auto-Confirm Appointments</b>
                              <small>
                                New appointment requests are confirmed without
                                manual approval.
                              </small>
                            </div>
                            <label className="pv-tg2">
                              <input
                                type="checkbox"
                                className="pv-sw"
                                checked={view.pvA}
                                onChange={view.pvTogA}
                                aria-label="Auto-Confirm Appointments"
                              />
                            </label>
                          </div>
                          <div className="pv-set-r">
                            <div>
                              <b>Request-to-Book Feature</b>
                              <small>
                                Patients send a request without paying first.
                                You review it, then payment is prompted.
                              </small>
                            </div>
                            <label className="pv-tg2">
                              <input
                                type="checkbox"
                                className="pv-sw"
                                checked={view.pvQ}
                                onChange={view.pvTogQ}
                                aria-label="Request-to-Book Feature"
                              />
                            </label>
                          </div>
                        </div>
                        <div className="pv-res">
                          {Boolean(view.pvAutoOn) && (
                            <>
                              <ul className="rg-list">
                                <li className="rg-r">
                                  <span className="rg-av">CO</span>
                                  <div className="rg-n">
                                    <b>Chioma Okafor</b>
                                    <small>
                                      Spine MRI &middot; Tue 9:00 am
                                    </small>
                                  </div>
                                  <span className="st st-sch">Scheduled</span>
                                </li>
                              </ul>
                            </>
                          )}
                          {Boolean(view.pvAutoOff) && (
                            <>
                              <div className="rg-q pv-q2">
                                <span className="rg-av">CO</span>
                                <div className="rg-n">
                                  <b>Chioma Okafor</b>
                                  <small>Spine MRI &middot; Tue 9:00 am</small>
                                </div>
                                <span className="st st-paid">Paid</span>
                                <div className="rg-act">
                                  <span className="rg-bt rg-ok dim">
                                    <svg
                                      className="rq-ic"
                                      width="14"
                                      height="14"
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
                                    Accept
                                  </span>
                                  <span className="rg-bt rg-no">Decline</span>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                        <p className="pv-out">
                          <b>{view.pvOut}</b>
                        </p>
                      </div>
                      <p className="pv-note">
                        Try the switches. Your policy decides what happens to
                        the next request.
                      </p>
                    </div>
                  </>
                )}
                {Boolean(view.pvJ4) && (
                  <>
                    <div className="pv-in">
                      <div className="rg">
                        <div className="rg-h">
                          <span className="rg-tag">Rego</span>
                          <b className="rg-t">Calendar &middot; Appointments</b>
                        </div>
                        <ul className="rg-list">
                          <li className="rg-r hi">
                            <span className="rg-av">HB</span>
                            <div className="rg-n">
                              <b>Halima Bello</b>
                              <small>MRA - Chest &middot; Mon 11:15 am</small>
                            </div>
                            <span className="st st-prog">In Progress</span>
                          </li>
                          <li className="rg-r">
                            <span className="rg-av">TA</span>
                            <div className="rg-n">
                              <b>Tunde Adeyemi</b>
                              <small>Brain MRI &middot; Mon 11:30 am</small>
                            </div>
                            <span className="st st-sch">Scheduled</span>
                          </li>
                          <li className="rg-r">
                            <span className="rg-av">CO</span>
                            <div className="rg-n">
                              <b>Chioma Okafor</b>
                              <small>Spine MRI &middot; Tue 9:00 am</small>
                            </div>
                            <span className="st st-sch">Scheduled</span>
                          </li>
                        </ul>
                      </div>
                      <p className="pv-note">
                        Your team sees the day in one list and moves each
                        appointment along.
                      </p>
                    </div>
                  </>
                )}
                {Boolean(view.pvJ5) && (
                  <>
                    <div className="pv-in">
                      <div className="rg">
                        <div className="rg-h">
                          <span className="rg-tag">Rego</span>
                          <b className="rg-t">Calendar &middot; Appointments</b>
                        </div>
                        <ul className="rg-list">
                          <li className="rg-r hi">
                            <span className="rg-av">SB</span>
                            <div className="rg-n">
                              <b>Segun Bakare</b>
                              <small>
                                Full Body CT Scan &middot; Mon 9:30 am
                              </small>
                            </div>
                            <span className="st st-rep">Report Processing</span>
                          </li>
                          <li className="rg-r">
                            <span className="rg-av">HB</span>
                            <div className="rg-n">
                              <b>Halima Bello</b>
                              <small>MRA - Chest &middot; Mon 11:15 am</small>
                            </div>
                            <span className="st st-prog">In Progress</span>
                          </li>
                          <li className="rg-r">
                            <span className="rg-av">TA</span>
                            <div className="rg-n">
                              <b>Tunde Adeyemi</b>
                              <small>Brain MRI &middot; Mon 11:30 am</small>
                            </div>
                            <span className="st st-sch">Scheduled</span>
                          </li>
                        </ul>
                      </div>
                      <p className="pv-note">
                        Report progress sits on the appointment, from processing
                        through to follow-up.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          <div className="pv-lane">
            <span className="pv-lane-k">Alongside every step</span>
            <div className="pv-lane-b">
              <b>Payments</b>
              <span>
                History, status and bank details stay in view in Rego, whenever
                the payment happens.
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="pv-sec" id="pv-how">
        <div className="wrap">
          <div className="sp-hd">
            <h2 className="rq-h2">
              One workspace for the work behind every appointment.
            </h2>
            <p className="lead">
              From listing services and setting business hours to managing
              appointments and reviewing payments, Rego keeps the pieces
              connected.
            </p>
          </div>
          <div
            className="pv-tabs"
            role="tablist"
            aria-label="Rego workspace"
            onKeyDown={view.pvTKey}
          >
            {rows(view.pvTabs).map((o, index) => (
              <Fragment key={index}>
                <button
                  type="button"
                  role="tab"
                  id={o.id}
                  aria-selected={o.on}
                  aria-controls="pv-tp"
                  tabIndex={o.ti}
                  className={`pv-tb ${o.cls}`}
                  onClick={o.pick}
                >
                  {o.label}
                </button>
              </Fragment>
            ))}
          </div>
          <div className="pv-tp" id="pv-tp" role="tabpanel">
            <div className="pv-tc">
              <h3>{view.pvTabH}</h3>
              <p>{view.pvTabP}</p>
              <ul className="pv-bl">
                {rows(view.pvTabB).map((b, index) => (
                  <Fragment key={index}>
                    <li>
                      <span className="pv-tk">
                        <svg
                          className="rq-ic"
                          width="14"
                          height="14"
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
                      <span>{b.t}</span>
                    </li>
                  </Fragment>
                ))}
              </ul>
            </div>
            <div className="pv-tv">
              {Boolean(view.pvTsvc) && (
                <>
                  <div className="pv-pair pv-in">
                    <div className="rg">
                      <div className="rg-h">
                        <span className="rg-tag">Rego</span>
                        <b className="rg-t">New Service</b>
                      </div>
                      <div className="rg-b">
                        <div className="pv-f2">
                          <div className="pv-fl">
                            <small>Scan Type</small>
                            <span>MRI</span>
                          </div>
                          <div className="pv-fl">
                            <small>Body Part</small>
                            <span>Spine</span>
                          </div>
                        </div>
                        <div className="pv-fl">
                          <small>Description</small>
                          <span className="ph">
                            Describe your service to booking page visitors
                          </span>
                        </div>
                        <div className="pv-f2">
                          <div className="pv-fl">
                            <small>Duration</small>
                            <span>45 mins</span>
                          </div>
                          <div className="pv-fl">
                            <small>Cost</small>
                            <span>&#8358; 15,000</span>
                          </div>
                        </div>
                        <p className="rg-lab">Business hours</p>
                        <ul className="pv-days">
                          {rows(view.pvDays).map((d, index) => (
                            <Fragment key={index}>
                              <li>
                                <label className="pv-tg">
                                  <input
                                    type="checkbox"
                                    className="pv-sw"
                                    checked={d.on}
                                    onChange={d.tog}
                                    aria-label={d.aria}
                                  />
                                  <b>{d.name}</b>
                                </label>
                                <span className={`pv-tm ${d.cls}`}>{d.tm}</span>
                              </li>
                            </Fragment>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="pv-ar" aria-hidden="true">
                      <span>Appears on your centre page</span>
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
                    </div>
                    <div className="rg rs">
                      <div className="rg-h">
                        <span className="rg-tag rs">ResQ</span>
                        <b className="rg-t">Phoebe Medical Center</b>
                      </div>
                      <div className="rg-b">
                        <p className="rg-lab first">Services</p>
                        <ul className="pv-sv">
                          <li>
                            <span>Spine MRI</span>
                            <b>&#8358;15,000</b>
                            <i className="pv-bk">Book</i>
                          </li>
                          <li>
                            <span>Echocardiogram</span>
                            <b>&#8358;15,000</b>
                            <i className="pv-bk">Book</i>
                          </li>
                          <li>
                            <span>Ultrasound</span>
                            <b>&#8358;15,000</b>
                            <i className="pv-bk">Book</i>
                          </li>
                        </ul>
                        <p className="rg-lab">Opening hours</p>
                        <ul className="pv-oh">
                          {rows(view.pvDays).map((d, index) => (
                            <Fragment key={index}>
                              <li>
                                <span>{d.name}</span>
                                <b className={d.cls}>{d.hrs}</b>
                              </li>
                            </Fragment>
                          ))}
                        </ul>
                      </div>
                    </div>
                    {/* <p className="pv-samp left">
                      Sample data. Switch a day on or off to see it change.
                    </p> */}
                  </div>
                </>
              )}
              {Boolean(view.pvTappt) && (
                <>
                  <div className="pv-pair pv-in">
                    <div className="rg">
                      <div className="rg-h">
                        <span className="rg-tag">Rego</span>
                        <b className="rg-t">Calendar</b>
                        <span className="rg-sg">
                          <i className="on">Appointments</i>
                        </span>
                      </div>
                      <ul className="rg-list">
                        <li className="rg-r">
                          <span className="rg-av">TA</span>
                          <div className="rg-n">
                            <b>Tunde Adeyemi</b>
                            <small>Brain MRI &middot; Mon 11:30 am</small>
                          </div>
                          <span className="st st-sch">Scheduled</span>
                        </li>
                        <li className="rg-r">
                          <span className="rg-av">HB</span>
                          <div className="rg-n">
                            <b>Halima Bello</b>
                            <small>MRA - Chest &middot; Mon 11:15 am</small>
                          </div>
                          <span className="st st-prog">In Progress</span>
                        </li>
                        <li className="rg-r">
                          <span className="rg-av">SB</span>
                          <div className="rg-n">
                            <b>Segun Bakare</b>
                            <small>
                              Full Body CT Scan &middot; Mon 9:30 am
                            </small>
                          </div>
                          <span className="st st-rep">Report Processing</span>
                        </li>
                        <li className="rg-r">
                          <span className="rg-av">CO</span>
                          <div className="rg-n">
                            <b>Chioma Okafor</b>
                            <small>Spine MRI &middot; Tue 9:00 am</small>
                          </div>
                          <span className="st st-sch">Scheduled</span>
                        </li>
                      </ul>
                      <p className="rg-foot">
                        1 booking request waiting in Booking Requests
                      </p>
                    </div>
                    <div className="pv-ar" aria-hidden="true">
                      <span>Patients choose from your times</span>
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
                    </div>
                    <div className="rg rs">
                      <div className="rg-h">
                        <span className="rg-tag rs">ResQ</span>
                        <b className="rg-t">Choose a time</b>
                      </div>
                      <div className="rg-b">
                        <div className="pv-cal-h">
                          <b>December 2026</b>
                        </div>
                        <div className="pv-cal">
                          <span className="dw">Mo</span>
                          <span className="dw">Tu</span>
                          <span className="dw">We</span>
                          <span className="dw">Th</span>
                          <span className="dw">Fr</span>
                          <span className="dw">Sa</span>
                          <span className="dw">Su</span>
                          {rows(view.pvCal).map((c, index) => (
                            <Fragment key={index}>
                              <button
                                type="button"
                                className={`pv-dc ${c.cls}`}
                                disabled={c.dis}
                                aria-pressed={c.on}
                                onClick={c.pick}
                              >
                                {c.n}
                              </button>
                            </Fragment>
                          ))}
                        </div>
                        <p className="rg-lab">{view.pvDateLbl}</p>
                        <div className="pv-slots">
                          {rows(view.pvSlots).map((t, index) => (
                            <Fragment key={index}>
                              <button
                                type="button"
                                className={`pv-sl ${t.cls}`}
                                aria-pressed={t.on}
                                onClick={t.pick}
                              >
                                {t.t}
                              </button>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                    </div>
                    {/* <p className="pv-samp left">
                      Sample data. Days you close are not offered.
                    </p> */}
                  </div>
                </>
              )}
              {Boolean(view.pvTpay) && (
                <>
                  <div className="pv-pair one pv-in">
                    <div className="rg">
                      <div className="rg-h">
                        <span className="rg-tag">Rego</span>
                        <b className="rg-t">Payments</b>
                      </div>
                      <div className="rg-b">
                        <p className="rg-lab first">Set up your bank details</p>
                        <div className="pv-f2 bk">
                          <div className="pv-fl">
                            <small>Bank</small>
                            <span className="ph">Select bank</span>
                          </div>
                          <div className="pv-fl">
                            <small>Account number</small>
                            <span className="ph">10 digits</span>
                          </div>
                        </div>
                        <span className="rg-bt dark">
                          Verify Account Details
                        </span>
                        <p className="rg-lab">Payment History</p>
                        <ul className="rg-list pay">
                          <li className="rg-r">
                            <div className="rg-n">
                              <b>
                                &#8358;8,000{" "}
                                <span className="st st-ok">Success</span>
                              </b>
                              <small>
                                Full blood count (FBC) &middot; Transfer
                              </small>
                            </div>
                            <small className="rg-w">Dec 3, 3:50 PM</small>
                          </li>
                          <li className="rg-r">
                            <div className="rg-n">
                              <b>
                                &#8358;5,000{" "}
                                <span className="st st-ok">Success</span>
                              </b>
                              <small>X-ray &middot; USSD</small>
                            </div>
                            <small className="rg-w">Dec 4, 12:50 AM</small>
                          </li>
                          <li className="rg-r">
                            <div className="rg-n">
                              <b>
                                &#8358;12,750{" "}
                                <span className="st st-ok">Success</span>
                              </b>
                              <small>Echocardiogram &middot; Card</small>
                            </div>
                            <small className="rg-w">Dec 4, 2:50 PM</small>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* <p className="pv-samp left">
                      Sample data. Bank details are never shown on this page.
                    </p> */}
                  </div>
                </>
              )}
              {Boolean(view.pvTovw) && (
                <>
                  <div className="pv-pair one pv-in">
                    <div className="rg">
                      <div className="rg-h">
                        <span className="rg-tag">Rego</span>
                        <b className="rg-t">Overview</b>
                      </div>
                      <div className="rg-b">
                        <div className="pv-kp">
                          <div>
                            <small>Total Appointments</small>
                            <b>18</b>
                          </div>
                          <div>
                            <small>Completed</small>
                            <b>15</b>
                          </div>
                          <div>
                            <small>Upcoming</small>
                            <b>03</b>
                          </div>
                          <div>
                            <small>Cancelled</small>
                            <b>00</b>
                          </div>
                        </div>
                        <p className="rg-lab">Revenue by service</p>
                        <ul className="pv-br">
                          <li>
                            <span>MRI Scan</span>
                            <div className="pv-bar">
                              <i
                                style={
                                  {
                                    "--w": "92%",
                                    "--c": "var(--indigo)",
                                  } as CSSProperties
                                }
                              ></i>
                            </div>
                          </li>
                          <li>
                            <span>Full Blood Count (CBC)</span>
                            <div className="pv-bar">
                              <i
                                style={
                                  {
                                    "--w": "74%",
                                    "--c": "var(--azure)",
                                  } as CSSProperties
                                }
                              ></i>
                            </div>
                          </li>
                          <li>
                            <span>Hepatitis B and C</span>
                            <div className="pv-bar">
                              <i
                                style={
                                  {
                                    "--w": "58%",
                                    "--c": "var(--aqua)",
                                  } as CSSProperties
                                }
                              ></i>
                            </div>
                          </li>
                          <li>
                            <span>Echocardiogram</span>
                            <div className="pv-bar">
                              <i
                                style={
                                  {
                                    "--w": "40%",
                                    "--c": "var(--orchid)",
                                  } as CSSProperties
                                }
                              ></i>
                            </div>
                          </li>
                          <li>
                            <span>Malaria Test</span>
                            <div className="pv-bar">
                              <i
                                style={
                                  {
                                    "--w": "26%",
                                    "--c": "var(--pink)",
                                  } as CSSProperties
                                }
                              ></i>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* <p className="pv-samp left">
                      Sample data and relative bars, not real figures.
                    </p> */}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="pv-sec pv-tint" id="pv-start">
        <div className="wrap pv-sg">
          <div className="pv-sc">
            <div className="sp-hd">
              <h2 className="rq-h2">
                Bring your centre onto ResQ, without the complicated setup.
              </h2>
              <p className="lead">
                Create your provider account, add the information patients need
                to find you, and prepare your services for booking. Your team
                then manages the requests that come through Rego.
              </p>
            </div>
            <ol className="sp-flow pv-fl4">
              <li>
                <span className="sp-n">1</span>
                <div>
                  <b>Create your provider account</b>
                  <p>Start from the Rego sign-up page.</p>
                </div>
              </li>
              <li>
                <span className="sp-n">2</span>
                <div>
                  <b>Add your centre details</b>
                  <p>Tell patients who you are and where to find you.</p>
                </div>
              </li>
              <li>
                <span className="sp-n">3</span>
                <div>
                  <b>List services, prices and hours</b>
                  <p>Set up what you offer and when you are open.</p>
                </div>
              </li>
              <li>
                <span className="sp-n">4</span>
                <div>
                  <b>Start managing booking requests</b>
                  <p>Confirm requests yourself, or turn on auto-confirm.</p>
                </div>
              </li>
            </ol>
            <div className="pv-cta-r">
              <a className="rq-btn rq-btn--primary" href="/sign-in/provider">
                List your facility
              </a>
            </div>
            <p className="pv-fine">
              No monthly software subscription to start using Rego. Any
              applicable transaction, settlement or service charges are made
              clear before you join.
            </p>
          </div>
          <div className="pv-fit">
            <p className="pv-fit-t">
              Built around diagnostic businesses like yours.
            </p>
            <div className="pv-ph2">
              <figure>
                <img
                  src="/assets/img/mri.jpg"
                  alt="An MRI scanner and patient table in a bright scan room"
                  loading="lazy"
                />
                <figcaption>Imaging centres</figcaption>
              </figure>
              <figure>
                <img
                  src="/assets/img/lab.jpg"
                  alt="A laboratory scientist holding up a sample"
                  loading="lazy"
                />
                <figcaption>Medical laboratories</figcaption>
              </figure>
            </div>
            <ul className="pv-tags">
              <li>Imaging centres</li>
              <li>Medical laboratories</li>
              <li>Diagnostic units in hospitals</li>
              <li>Multi-service facilities</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="pv-sec" id="pv-faq">
        <div className="wrap sp-two">
          <div className="sp-hd">
            <h2 className="rq-h2">The important questions, answered.</h2>
            <div className="sp-help">
              <h3>Still have a question?</h3>
              <p>
                Talk to the ResQ team before you decide. We are happy to walk
                you through Rego.
              </p>
              <a
                className="rq-btn rq-btn--primary"
                href="mailto:Hello@resqhealthcare.com"
              >
                Contact support
              </a>
            </div>
          </div>
          <div className="rq-acc sp-acc">
            {rows(view.pvFaq).map((o, index) => (
              <Fragment key={index}>
                <details name="pv-faq">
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
        </div>
      </section>

      <section className="pv-end">
        <div className="wrap">
          <div className="pv-cta">
            <img className="pat" src="/assets/img/resq-pattern.svg" alt="" />
            <div className="pv-cta-t">
              <h2>
                Make it easier for patients to find your services. Easier for
                your team to manage them.
              </h2>
              <p>
                Join the ResQ network and bring your diagnostic services,
                bookings and business activity together through Rego.
              </p>
              <div className="pv-cta-r">
                <a className="rq-btn rq-btn--primary" href="/sign-in/provider">
                  List your facility
                </a>
                <a className="pv-lnk" href="/sign-in/provider">
                  Already using Rego? Log in
                </a>
              </div>
              <p className="pv-mc">
                Create your centre account with your phone number. It takes a
                minute.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
