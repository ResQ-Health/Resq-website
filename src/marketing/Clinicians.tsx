import { clinicianSignInUrl } from "../auth/clinicianAppUrl";
import { Fragment } from "react";
import { rows, type MarketingView } from "./view";

export function Clinicians({ view }: { view: MarketingView }) {
  return (
    <main id="top" className="pv cl">
      <section className="pv-hero">
        <div className="wrap pv-hg">
          <div className="pv-hc">
            <span className="eyebrow">RESQ FOR DOCTORS &amp; CLINICIANS</span>
            <h1 className="h1 pv-h1">
              Refer patients for diagnostics.{" "}
              <span className="pv-hl">Without the usual back-and-forth.</span>
            </h1>
            <p className="lead">
              Create diagnostic referrals, give patients a clear route to
              participating centres, and follow their journey from referral to
              appointment and available results, all through RefByResQ.
            </p>
            <div className="pv-cta-r">
              <a className="rq-btn rq-btn--primary" href={clinicianSignInUrl}>
                Create a referral
              </a>
              <a
                className="rq-btn rq-btn--secondary"
                href="#cl-how"
                onClick={view.clTo}
              >
                See how it works
              </a>
            </div>
            <ul className="pv-proof">
              <li>Designed for clinicians</li>
              <li>Patient-centred referrals</li>
              <li>Free to sign up</li>
            </ul>
          </div>
          <div
            className="pv-stage"
            role="img"
            aria-label="Illustration with sample data: a doctor sends a CT Scan referral for the abdomen and pelvis, with contrast. The patient then receives a card to choose a diagnostic centre. The referral is sent, not yet booked."
          >
            <div className="pv-stage-in cl-stage" aria-hidden="true">
              <img
                className="pv-pat"
                src="/assets/img/resq-pattern.svg"
                alt=""
              />
              <div className="rg cl-fm">
                <div className="rg-h">
                  <span className="rg-tag">RefByResQ</span>
                  <b className="rg-t">New referral</b>
                  <span className="cl-step">Step 2 of 3</span>
                </div>
                <div className="rg-b">
                  <div className="pv-fl">
                    <small>Scan Type</small>
                    <span>CT Scan (Computed Tomography)</span>
                  </div>
                  <div className="pv-f2">
                    <div className="pv-fl">
                      <small>Body Part</small>
                      <span>Abdomen &amp; Pelvis</span>
                    </div>
                    <div className="pv-fl">
                      <small>Contrast</small>
                      <span>With Contrast</span>
                    </div>
                  </div>
                  <span className="rg-bt dark cl-send">Send referral</span>
                </div>
              </div>
              <div className="pv-lk">
                <span className="pv-pill cl-pill">
                  Referral sent. Not booked yet.
                </span>
              </div>
              <div className="rg rs pv-b cl-pc">
                <div className="rg-h">
                  <span className="rg-tag rs">ResQ</span>
                  <b className="rg-t">Your referral</b>
                </div>
                <div className="rg-b">
                  <p className="cl-pf">Dr. Amara Bello referred you for</p>
                  <p className="pv-chips">
                    <span>CT Scan</span>
                    <span>Abdomen &amp; Pelvis</span>
                    <span>With contrast</span>
                  </p>
                  <p className="cl-pn">
                    Next: choose a diagnostic centre and a time.
                  </p>
                  <span className="pv-fb">Choose a centre</span>
                </div>
              </div>
              {/* <p className="pv-samp">Sample data</p> */}
            </div>
          </div>
        </div>
      </section>
      <section className="pv-sec pv-tint" id="cl-how">
        <div className="wrap">
          <div className="sp-hd">
            <h2 className="rq-h2">
              You make the referral. We make the next steps easier to navigate.
            </h2>
            <p className="lead">
              Keep the clinical request clear while giving your patient a
              straightforward way to arrange the diagnostic service. Choose a
              route to follow it through.
            </p>
          </div>
          <div className="cl-brw">
            <span className="cl-brl" id="cl-brl">
              Who picks the centre?
            </span>
            <div className="cl-seg" role="group" aria-labelledby="cl-brl">
              {rows(view.clBr).map((o, index) => (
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
          <div className="pv-jg">
            <div
              className="pv-jl"
              role="tablist"
              aria-label="Referral journey"
              onKeyDown={view.clJKey}
            >
              {rows(view.clSteps).map((o, index) => (
                <Fragment key={index}>
                  <button
                    type="button"
                    role="tab"
                    id={o.id}
                    aria-selected={o.on}
                    aria-controls="cl-jp"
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
                <span className="pv-svp">{view.clSpec}</span>
                <span className="pv-jc">{view.clJcap}</span>
              </div>
              <div
                className="pv-pane"
                id="cl-jp"
                role="tabpanel"
                aria-live="polite"
              >
                {Boolean(view.clJ1) && (
                  <>
                    <div className="pv-in">
                      <div className="rg">
                        <div className="rg-h">
                          <span className="rg-tag">RefByResQ</span>
                          <b className="rg-t">Scan Details</b>
                          <span className="cl-step">Step 2 of 3</span>
                        </div>
                        <div className="rg-b">
                          <div className="pv-fl">
                            <small>Scan Type</small>
                            <span>CT Scan (Computed Tomography)</span>
                          </div>
                          <div className="pv-fl">
                            <small>Body Part</small>
                            <span>Abdomen &amp; Pelvis</span>
                          </div>
                          <div className="pv-fl">
                            <small>Contrast Selection</small>
                            <div
                              className="cl-seg cl-con"
                              role="group"
                              aria-label="Contrast selection"
                            >
                              {rows(view.clCon).map((o, index) => (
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
                          <div className="pv-fl">
                            <small>Clinical Note</small>
                            <span className="ph cl-ta">
                              Optional note for the diagnostic centre
                            </span>
                          </div>
                          <div className="cl-up">
                            Upload a supporting file
                            <small>PDF, JPG or PNG, up to 10 MB</small>
                          </div>
                        </div>
                      </div>
                      {/* <p className="pv-note">
                        The exact service, body part and contrast selection
                        travel with the referral. Nothing is swapped for a
                        different examination.
                      </p> */}
                    </div>
                  </>
                )}
                {Boolean(view.clJ2) && (
                  <>
                    <div className="pv-in">
                      <div className="rg">
                        <div className="rg-h">
                          <span className="rg-tag">RefByResQ</span>
                          <b className="rg-t">Scan Location &amp; Routing</b>
                          <span className="cl-step">Step 3 of 3</span>
                        </div>
                        <div className="rg-b">
                          <p className="rg-lab first">
                            Where should the patient have the scan?
                          </p>
                          <div className="cl-ops">
                            {rows(view.clBr).map((o, index) => (
                              <Fragment key={index}>
                                <button
                                  type="button"
                                  className={`cl-op ${o.cls}`}
                                  aria-pressed={o.on}
                                  onClick={o.pick}
                                >
                                  <span
                                    className="cl-rd"
                                    aria-hidden="true"
                                  ></span>
                                  <span className="cl-opt">
                                    <b>{o.label}</b>
                                    <em>{o.tag}</em>
                                    <small>{o.d1}</small>
                                    <small>{o.d2}</small>
                                  </span>
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="pv-note">
                        Two routes, one referral. The route you pick decides who
                        chooses the centre, and the rest of the journey follows
                        it.
                      </p>
                    </div>
                  </>
                )}
                {Boolean(view.clJ3) && (
                  <>
                    <div className="pv-in">
                      <div className="rg">
                        <div className="rg-h">
                          <span className="rg-tag">RefByResQ</span>
                          <b className="rg-t">
                            Referring Clinician Authorisation
                          </b>
                        </div>
                        <div className="rg-b cl-au">
                          <div className="cl-id">
                            <span className="rg-av lg">AB</span>
                            <div>
                              <b>Dr. Amara Bello</b>
                              <small>General practitioner &middot; Lagos</small>
                            </div>
                          </div>
                          <div className="cl-reg">
                            <small>Regulatory accreditation</small>
                            <p>
                              <b>
                                MDCN no. &bull;&bull;&bull;&bull;&bull;&bull;
                              </b>
                            </p>
                          </div>
                          <p className="cl-att">
                            &ldquo;I certify, under professional standards, that
                            I am a registered medical practitioner and that the
                            requested examination is medically justified by
                            clinical evaluation.&rdquo;
                          </p>
                          <div className="cl-sig">
                            <span className="cl-sg">Dr. Amara Bello</span>
                            <small>Digitally signed on ResQ</small>
                          </div>
                          <div className="cl-req">
                            <span className="cl-pdf">PDF</span>
                            <div>
                              <b>Clinical_Requisition_Order.pdf</b>
                              <small>
                                1 page &middot; Digitally sealed &middot; Bound
                                to referral
                              </small>
                            </div>
                            <span className="rg-bt">View</span>
                          </div>
                        </div>
                      </div>
                      <p className="pv-note">
                        Every referral carries your professional details and a
                        digital signature. The requisition order is generated
                        and attached to the referral.
                      </p>
                    </div>
                  </>
                )}
                {Boolean(view.clJ4) && (
                  <>
                    <div className="pv-in">
                      {Boolean(view.clDoc) && (
                        <>
                          <div>
                            <div className="rg">
                              <div className="rg-h">
                                <span className="rg-tag">RefByResQ</span>
                                <b className="rg-t">
                                  Select a diagnostic centre
                                </b>
                              </div>
                              <p className="rg-sub plain">
                                Order: Ngozi Eze &middot; CT Scan &middot;
                                Abdomen &amp; Pelvis
                              </p>
                              <div className="cl-cs">
                                <article className="cl-cc on">
                                  <div className="cl-ch">
                                    <span className="cl-cm">HP</span>
                                    <div>
                                      <b>Harbour Point Diagnostics</b>
                                      <small>Lekki, Lagos</small>
                                    </div>
                                    <span className="st st-prog">
                                      4 slots available
                                    </span>
                                  </div>
                                  <p className="rg-lab">Choose a time</p>
                                  <div className="pv-slots">
                                    {rows(view.clSlots).map((t, index) => (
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
                                  <p className="cl-sel">{view.clSlotLbl}</p>
                                  <span className="rg-bt dark">
                                    Select &amp; Book
                                  </span>
                                </article>
                                <article className="cl-cc">
                                  <div className="cl-ch">
                                    <span className="cl-cm b">MI</span>
                                    <div>
                                      <b>Mainland Imaging Centre</b>
                                      <small>Yaba, Lagos</small>
                                    </div>
                                    <span className="st st-sch">
                                      6 slots available
                                    </span>
                                  </div>
                                </article>
                              </div>
                            </div>
                            <p className="pv-note">
                              You pick the centre and a time from the slots
                              shown. The booking then follows the centre's
                              confirmation settings, so a chosen time is not yet
                              a confirmed appointment.
                            </p>
                          </div>
                        </>
                      )}
                      {Boolean(view.clPat) && (
                        <>
                          <div>
                            <div className="rg rs">
                              <div className="rg-h">
                                <span className="rg-tag rs">ResQ</span>
                                <b className="rg-t">Your referral</b>
                              </div>
                              <div className="rg-b">
                                <p className="cl-pf">
                                  Dr. Amara Bello referred you for
                                </p>
                                <p className="pv-chips">
                                  <span>CT Scan</span>
                                  <span>Abdomen &amp; Pelvis</span>
                                  <span>With contrast</span>
                                </p>
                                <div className="cl-lnk">
                                  <small>Secure link sent by</small>
                                  <b>SMS and email</b>
                                </div>
                                <p className="rg-lab">Choose a centre</p>
                                <div className="pv-fl">
                                  <span className="ph">Search centres</span>
                                </div>
                                <div className="cl-ch">
                                  <span className="cl-cm">HP</span>
                                  <div>
                                    <b>Harbour Point Diagnostics</b>
                                    <small>Lekki, Lagos</small>
                                  </div>
                                  <span className="rg-bt">
                                    Select &amp; Book
                                  </span>
                                </div>
                              </div>
                            </div>
                            <p className="pv-note">
                              Your patient receives the link by SMS and email,
                              then chooses a centre and time. Until they do, the
                              referral stays as sent, not booked.
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </>
                )}
                {Boolean(view.clJ5) && (
                  <>
                    <div className="pv-in">
                      <div className="rg">
                        <div className="rg-h">
                          <span className="rg-tag">RefByResQ</span>
                          <b className="rg-t">Referrals</b>
                        </div>
                        <ul className="rg-list">
                          <li className="rg-r hi">
                            <span className="rg-av">NE</span>
                            <div className="rg-n">
                              <b>Ngozi Eze</b>
                              <small>
                                CT Scan &middot; Abdomen &amp; Pelvis &middot;
                                REF-0001
                              </small>
                            </div>
                            <span className="st st-prog">
                              Booking in Progress
                            </span>
                          </li>
                        </ul>
                        <ol className="cl-lad">
                          <li className="done">
                            <i>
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
                            </i>
                            <div>
                              <b>Referral sent</b>
                              <small>
                                Your patient and the centre have the request.
                              </small>
                            </div>
                          </li>
                          <li className="now">
                            <i></i>
                            <div>
                              <b>Booking in Progress</b>
                              <small>
                                The patient is choosing, or the centre is
                                reviewing.
                              </small>
                            </div>
                          </li>
                          <li>
                            <i></i>
                            <div>
                              <b>Confirmed</b>
                              <small>
                                The centre confirms automatically or after
                                review.
                              </small>
                            </div>
                          </li>
                          <li>
                            <i></i>
                            <div>
                              <b>Scan completed</b>
                              <small>The centre delivers the service.</small>
                            </div>
                          </li>
                          <li>
                            <i></i>
                            <div>
                              <b>Report sent</b>
                              <small>
                                Sent to you and your patient when the centre has
                                it ready.
                              </small>
                            </div>
                          </li>
                        </ol>
                      </div>
                      <p className="pv-note">
                        A referral is not a booking, and a booking is not a
                        confirmed appointment.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="pv-sec" id="cl-product">
        <div className="wrap">
          <div className="sp-hd">
            <h2 className="rq-h2">Every referral, clearer from the start.</h2>
            <p className="lead">
              Create, review and follow diagnostic referrals from one familiar
              workspace. {/* These are RefByResQ screens rebuilt with sample data. */}
            </p>
          </div>
          <div
            className="pv-tabs"
            role="tablist"
            aria-label="RefByResQ workspace"
            onKeyDown={view.clTKey}
          >
            {rows(view.clTabs).map((o, index) => (
              <Fragment key={index}>
                <button
                  type="button"
                  role="tab"
                  id={o.id}
                  aria-selected={o.on}
                  aria-controls="cl-tp"
                  tabIndex={o.ti}
                  className={`pv-tb ${o.cls}`}
                  onClick={o.pick}
                >
                  {o.label}
                </button>
              </Fragment>
            ))}
          </div>
          <div className="pv-tp" id="cl-tp" role="tabpanel">
            <div className="pv-tc">
              <h3>{view.clTabH}</h3>
              <p>{view.clTabP}</p>
              <ul className="pv-bl">
                {rows(view.clTabB).map((b, index) => (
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
              {Boolean(view.clTnew) && (
                <>
                  <div className="pv-pair one pv-in">
                    <div className="rg">
                      <div className="rg-h">
                        <span className="rg-tag">RefByResQ</span>
                        <b className="rg-t">Scan Details</b>
                        <span className="cl-step">Step 2 of 3</span>
                      </div>
                      <div className="rg-b">
                        <div className="pv-f2">
                          <div className="pv-fl">
                            <small>Scan Type</small>
                            <span>CT Scan</span>
                          </div>
                          <div className="pv-fl">
                            <small>Body Part</small>
                            <span>Abdomen &amp; Pelvis</span>
                          </div>
                        </div>
                        <div className="pv-fl">
                          <small>Contrast Selection</small>
                          <div
                            className="cl-seg cl-con"
                            role="group"
                            aria-label="Contrast selection"
                          >
                            {rows(view.clCon).map((o, index) => (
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
                        <div className="pv-fl">
                          <small>Clinical Note</small>
                          <span className="ph cl-ta">
                            Optional note for the diagnostic centre
                          </span>
                        </div>
                        <div className="cl-up">
                          Upload a supporting file
                          <small>PDF, JPG or PNG, up to 10 MB</small>
                        </div>
                        <p className="cl-out">
                          <small>Sent with the referral</small>
                          <b>{view.clSpec}</b>
                        </p>
                      </div>
                    </div>
                    {/* <p className="pv-samp left">
                      Sample data. Change the contrast to see it carried
                      through.
                    </p> */}
                  </div>
                </>
              )}
              {Boolean(view.clTcentre) && (
                <>
                  <div className="pv-pair one pv-in">
                    <div className="rg">
                      <div className="rg-h">
                        <span className="rg-tag">RefByResQ</span>
                        <b className="rg-t">Select a diagnostic centre</b>
                      </div>
                      <p className="rg-sub plain">
                        Order: Ngozi Eze &middot; CT Scan &middot; Abdomen &amp;
                        Pelvis
                      </p>
                      <div className="cl-cs">
                        <article className="cl-cc on">
                          <div className="cl-ch">
                            <span className="cl-cm">HP</span>
                            <div>
                              <b>Harbour Point Diagnostics</b>
                              <small>Lekki, Lagos</small>
                            </div>
                            <span className="st st-prog">
                              4 slots available
                            </span>
                          </div>
                          <p className="rg-lab">Choose a time</p>
                          <div className="pv-slots">
                            {rows(view.clSlots).map((t, index) => (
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
                          <p className="cl-sel">{view.clSlotLbl}</p>
                          <span className="rg-bt dark">Select &amp; Book</span>
                        </article>
                        <article className="cl-cc">
                          <div className="cl-ch">
                            <span className="cl-cm b">MI</span>
                            <div>
                              <b>Mainland Imaging Centre</b>
                              <small>Yaba, Lagos</small>
                            </div>
                            <span className="st st-sch">6 slots available</span>
                          </div>
                        </article>
                      </div>
                    </div>
                    {/* <p className="pv-samp left">
                      Sample data. Pick a time to see it update.
                    </p> */}
                  </div>
                </>
              )}
              {Boolean(view.clTsent) && (
                <>
                  <div className="pv-pair one pv-in">
                    <div className="rg">
                      <div className="rg-h">
                        <span className="rg-tag">RefByResQ</span>
                        <b className="rg-t">Referral submitted</b>
                        <span className="st st-prog">Booking in Progress</span>
                      </div>
                      <div className="rg-b">
                        <div className="cl-ok">
                          <span className="cl-okc">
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
                          <div>
                            <b>Clinical requisition sent</b>
                            <small>
                              The referral is created and routed. The
                              appointment is not confirmed yet.
                            </small>
                          </div>
                        </div>
                        <div className="cl-3">
                          <div>
                            <small>Patient</small>
                            <b>Ngozi Eze</b>
                            <span>Contact details held in the referral</span>
                          </div>
                          <div>
                            <small>Ordered examination</small>
                            <b>CT Scan &middot; Abdomen &amp; Pelvis</b>
                            <span>With contrast</span>
                          </div>
                          <div>
                            <small>Facility and appointment</small>
                            <b>Harbour Point Diagnostics</b>
                            <span>Mon 14 Dec, 8:30 am</span>
                          </div>
                        </div>
                        <p className="rg-lab">Referral reference</p>
                        <p className="cl-ref">REF-0001</p>
                        <ul className="cl-cl">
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
                            Order sent to the diagnostic centre
                          </li>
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
                            SMS and email sent to the patient
                          </li>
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
                            Requisition PDF generated
                          </li>
                        </ul>
                        <div className="cl-bts">
                          <span className="rg-bt dark">
                            View requisition PDF
                          </span>
                          <span className="rg-bt">Return to referrals</span>
                        </div>
                      </div>
                    </div>
                    {/* <p className="pv-samp left">Sample data.</p> */}
                  </div>
                </>
              )}
              {Boolean(view.clTcal) && (
                <>
                  <div className="pv-pair one pv-in">
                    <div className="rg">
                      <div className="rg-h">
                        <span className="rg-tag">RefByResQ</span>
                        <b className="rg-t">
                          Diagnostic &amp; Referral Calendar
                        </b>
                      </div>
                      <div
                        className="cl-flt"
                        role="group"
                        aria-label="Filter by status"
                      >
                        {rows(view.clFilt).map((o, index) => (
                          <Fragment key={index}>
                            <button
                              type="button"
                              className={`cl-fc ${o.cls}`}
                              aria-pressed={o.on}
                              onClick={o.pick}
                            >
                              {o.label}
                              <i>{o.n}</i>
                            </button>
                          </Fragment>
                        ))}
                      </div>
                      <ul className="rg-list">
                        {rows(view.clRows).map((r, index) => (
                          <Fragment key={index}>
                            <li className="rg-r">
                              <span className="rg-av">{r.av}</span>
                              <div className="rg-n">
                                <b>{r.name}</b>
                                <small>{r.sub}</small>
                              </div>
                              <span className={`st ${r.cls}`}>{r.st}</span>
                            </li>
                          </Fragment>
                        ))}
                      </ul>
                      <p className="rg-foot">
                        Showing {view.clShown} of 5 referrals
                      </p>
                    </div>
                    {/* <p className="pv-samp left">
                      Sample data. Use the filters to change the list.
                    </p> */}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="pv-sec pv-tint" id="cl-patient">
        <div className="wrap cl-pg">
          <div className="cl-pgc">
            <div className="sp-hd">
              <h2 className="rq-h2">A clearer next step for your patient.</h2>
              <p className="lead">
                A referral should tell your patient what to do next, not leave
                them wondering which centre to contact or how to arrange a scan.
              </p>
            </div>
            <ul className="pv-bl cl-pbl">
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
                <span>
                  The examination you chose comes with the referral, so they are
                  not asked to explain it again.
                </span>
              </li>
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
                <span>
                  A secure link by SMS and email shows directions, preparation
                  instructions and scan status.
                </span>
              </li>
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
                <span>
                  If you let them choose, they compare participating centres by
                  budget, location and schedule.
                </span>
              </li>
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
                <span>
                  They can book for themselves or someone they care for, as a
                  guest on ResQ.
                </span>
              </li>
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
                <span>
                  ResQ support is there if they cannot find an option or need
                  help booking.
                </span>
              </li>
            </ul>
          </div>
          <div className="cl-phw">
            <figure className="cl-photo tall">
              <img
                src="/assets/img/mri-patient.jpg"
                alt="A patient resting on an MRI table, ready for a scan"
                loading="lazy"
              />
            </figure>
            <div
              className="cl-phone"
              role="img"
              aria-label="Illustration with sample data: the patient side of a referral, showing the examination, the stages of the journey and a participating centre."
            >
              <div className="cl-pt-h">
                <span className="rg-tag rs">ResQ</span>
                <b>Your referral</b>
              </div>
              <p className="cl-pf">Referred by Dr. Amara Bello</p>
              <p className="pv-chips">
                <span>CT Scan</span>
                <span>Abdomen &amp; Pelvis</span>
                <span>With contrast</span>
              </p>
              <ol className="cl-trk">
                <li className="done">
                  <i>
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
                  </i>
                  Referral received
                </li>
                <li className="now">
                  <i></i>Choose a centre and time
                </li>
                <li>
                  <i></i>Appointment confirmed
                </li>
                <li>
                  <i></i>Scan and report
                </li>
              </ol>
              <div className="cl-ch">
                <span className="cl-cm">HP</span>
                <div>
                  <b>Harbour Point Diagnostics</b>
                  <small>Lekki, Lagos</small>
                </div>
              </div>
              <span className="pv-fb cl-wide">Select &amp; Book</span>
            </div>
            {/* <p className="pv-samp left">Sample data</p> */}
          </div>
        </div>
      </section>
      <section className="pv-sec" id="cl-start">
        <div className="wrap pv-sg">
          <div className="pv-sc">
            <div className="sp-hd">
              <h2 className="rq-h2">Start referring in a few clear steps.</h2>
              <p className="lead">
                Create your clinician account, add your professional details and
                send your first referral. Your role is set as a clinician from
                the start.
              </p>
            </div>
            <ol className="sp-flow pv-fl4">
              <li>
                <span className="sp-n">1</span>
                <div>
                  <b>Create your clinician account</b>
                  <p>
                    Start from the clinician sign-up. It is free to sign up.
                  </p>
                </div>
              </li>
              <li>
                <span className="sp-n">2</span>
                <div>
                  <b>Add your professional details</b>
                  <p>
                    Your name, specialty, practice and MDCN registration number.
                  </p>
                </div>
              </li>
              <li>
                <span className="sp-n">3</span>
                <div>
                  <b>Create your first referral</b>
                  <p>Choose the examination, add the patient and send it.</p>
                </div>
              </li>
            </ol>
            <div className="pv-cta-r">
              <a className="rq-btn rq-btn--primary" href={clinicianSignInUrl}>
                Create a referral
              </a>
            </div>
            <p className="pv-fine">
              Sign in or create your doctor account with your phone number.
            </p>
          </div>
          <div className="pv-fit">
            <figure className="cl-photo wide">
              <img
                src="/assets/img/screening.jpg"
                alt="A doctor talking with a patient in a consulting room"
                loading="lazy"
              />
            </figure>
            <p className="pv-fit-t">Your details stay with every referral.</p>
            <div className="rg">
              <div className="rg-h">
                <span className="rg-tag">RefByResQ</span>
                <b className="rg-t">Clinician profile</b>
              </div>
              <div className="rg-b cl-au">
                <div className="cl-id">
                  <span className="rg-av lg">AB</span>
                  <div>
                    <b>Dr. Amara Bello</b>
                    <small>General practitioner &middot; Lagos</small>
                  </div>
                </div>
                <div className="cl-reg">
                  <small>Regulatory accreditation</small>
                  <p>
                    <b>MDCN no. &bull;&bull;&bull;&bull;&bull;&bull;</b>
                  </p>
                </div>
                <div className="cl-sig">
                  <span className="cl-sg">Dr. Amara Bello</span>
                  <small>Digitally signed on ResQ</small>
                </div>
              </div>
            </div>
            {/* <p className="pv-samp left">Sample profile and sample data.</p> */}
          </div>
        </div>
      </section>
      <section className="pv-sec pv-tint" id="cl-faq">
        <div className="wrap sp-two">
          <div className="sp-hd">
            <h2 className="rq-h2">The important questions, answered.</h2>
            <div className="sp-help">
              <h3>Still have a question?</h3>
              <p>
                Talk to the ResQ team before you decide. We are happy to walk
                you through RefByResQ.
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
            {rows(view.clFaq).map((o, index) => (
              <Fragment key={index}>
                <details name="cl-faq">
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
          <div className="pv-cta cl-cta">
            <img className="pat" src="/assets/img/resq-pattern.svg" alt="" />
            <img
              className="cl-ctaimg"
              src="/assets/img/ct.jpg"
              alt=""
              loading="lazy"
            />
            <div className="pv-cta-t">
              <h2>
                Give your patients a clearer way to complete their diagnostics.
              </h2>
              <p>
                Create the referral, help them reach a suitable centre and stay
                informed about the next steps, without adding unnecessary work
                to your day.
              </p>
              <div className="pv-cta-r">
                <a className="rq-btn rq-btn--primary" href={clinicianSignInUrl}>
                  Create a referral
                </a>
              </div>
              <p className="pv-mc">
                Sign in or create your doctor account with your phone number.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
