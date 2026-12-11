import { type CSSProperties } from "react";
import { type MarketingView } from "./view";

export function About({ view }: { view: MarketingView }) {
  return (
    <main id="top" className="pv ab">
      <section className="ab-hero" onPointerMove={view.abMove}>
        <div className="ab-dots" aria-hidden="true"></div>
        <div className="bl-blob b1" aria-hidden="true"></div>
        <div className="bl-blob b2" aria-hidden="true"></div>
        <svg
          className="ab-rings"
          viewBox="0 0 600 600"
          fill="none"
          aria-hidden="true"
        >
          <circle
            className="ab-r1"
            cx="300"
            cy="300"
            r="290"
            stroke="#181962"
            strokeWidth="1.5"
          />
          <circle
            className="ab-r2"
            cx="300"
            cy="300"
            r="225"
            stroke="#181962"
            strokeWidth="1.5"
            strokeDasharray="3 9"
          />
          <circle
            className="ab-r3"
            cx="300"
            cy="300"
            r="160"
            stroke="#181962"
            strokeWidth="1.5"
          />
          <circle cx="300" cy="300" r="96" fill="#59EBE9" fillOpacity=".38" />
          <path
            className="ab-ecg"
            pathLength="700"
            d="M70 300h120l30-74 44 150 40-112 26 36h200"
            stroke="#181962"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="wrap ab-hw">
          <span
            className="eyebrow ab-u"
            style={{ "--d": "0ms" } as CSSProperties}
          >
            ABOUT RESQ
          </span>
          <h1
            className="ab-h1 ab-u"
            style={{ "--d": "120ms" } as CSSProperties}
          >
            Getting healthcare shouldn't be{" "}
            <span className="ab-mk">the hard part.</span>
          </h1>
          <p
            className="ab-lede ab-u"
            style={{ "--d": "300ms" } as CSSProperties}
          >
            Behind every scan, appointment and medical referral is a person
            looking for answers. We believe finding the care you need should
            feel simpler, clearer and more connected.
          </p>
        </div>
        <div className="ab-scan" aria-hidden="true">
          <div className="ab-sgrid"></div>
          <svg
            className="ab-rings"
            viewBox="0 0 600 600"
            fill="none"
            aria-hidden="true"
          >
            <circle
              className="ab-r1"
              cx="300"
              cy="300"
              r="290"
              stroke="#59EBE9"
              strokeWidth="1.5"
            />
            <circle
              className="ab-r2"
              cx="300"
              cy="300"
              r="225"
              stroke="#59EBE9"
              strokeWidth="1.5"
              strokeDasharray="3 9"
            />
            <circle
              className="ab-r3"
              cx="300"
              cy="300"
              r="160"
              stroke="#59EBE9"
              strokeWidth="1.5"
            />
            <circle cx="300" cy="300" r="96" fill="#59EBE9" fillOpacity=".22" />
            <path
              className="ab-ecg"
              pathLength="700"
              d="M70 300h120l30-74 44 150 40-112 26 36h200"
              stroke="#59EBE9"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="wrap ab-hw">
            <span className="eyebrow">SCAN VIEW</span>
            <div className="ab-h1">
              Getting healthcare should be{" "}
              <span className="ab-sm">the simple part.</span>
            </div>
            <p className="ab-lede">
              Discover scans and lab services, compare, book, and follow the
              journey all the way through to results.
            </p>
          </div>
          <span className="ab-an a1">
            <b>01</b>Discover
          </span>
          <span className="ab-an a2">
            <b>02</b>Compare
          </span>
          <span className="ab-an a3">
            <b>03</b>Book
          </span>
          <span className="ab-an a4">
            <b>04</b>Results
          </span>
        </div>
        <div className="ab-lens" aria-hidden="true">
          <span className="ab-lt">SCAN VIEW</span>
        </div>
        <p className="ab-hint">
          <span className="ab-hm">Move your cursor to scan this page</span>
          <span className="ab-ht">Drag to scan this page</span>
        </p>
      </section>
      <div className="ab-mqw">
        <div className="ab-mq ab-m1" aria-hidden="true">
          <div className="ab-mqt">
            <span>X-ray</span>
            <i aria-hidden="true"></i>
            <span>Ultrasound</span>
            <i aria-hidden="true"></i>
            <span>MRI</span>
            <i aria-hidden="true"></i>
            <span>CT scan</span>
            <i aria-hidden="true"></i>
            <span>Mammogram</span>
            <i aria-hidden="true"></i>
            <span>Lab tests</span>
            <i aria-hidden="true"></i>
            <span>ECG</span>
            <i aria-hidden="true"></i>
            <span>X-ray</span>
            <i aria-hidden="true"></i>
            <span>Ultrasound</span>
            <i aria-hidden="true"></i>
            <span>MRI</span>
            <i aria-hidden="true"></i>
            <span>CT scan</span>
            <i aria-hidden="true"></i>
            <span>Mammogram</span>
            <i aria-hidden="true"></i>
            <span>Lab tests</span>
            <i aria-hidden="true"></i>
            <span>ECG</span>
            <i aria-hidden="true"></i>
            <span>X-ray</span>
            <i aria-hidden="true"></i>
            <span>Ultrasound</span>
            <i aria-hidden="true"></i>
            <span>MRI</span>
            <i aria-hidden="true"></i>
            <span>CT scan</span>
            <i aria-hidden="true"></i>
            <span>Mammogram</span>
            <i aria-hidden="true"></i>
            <span>Lab tests</span>
            <i aria-hidden="true"></i>
            <span>ECG</span>
            <i aria-hidden="true"></i>
            <span>X-ray</span>
            <i aria-hidden="true"></i>
            <span>Ultrasound</span>
            <i aria-hidden="true"></i>
            <span>MRI</span>
            <i aria-hidden="true"></i>
            <span>CT scan</span>
            <i aria-hidden="true"></i>
            <span>Mammogram</span>
            <i aria-hidden="true"></i>
            <span>Lab tests</span>
            <i aria-hidden="true"></i>
            <span>ECG</span>
            <i aria-hidden="true"></i>
          </div>
        </div>
        <div className="ab-mq ab-m2" aria-hidden="true">
          <div className="ab-mqt">
            <span>Knowledge</span>
            <i aria-hidden="true"></i>
            <span>Access</span>
            <i aria-hidden="true"></i>
            <span>Support</span>
            <i aria-hidden="true"></i>
            <span>Clarity</span>
            <i aria-hidden="true"></i>
            <span>Choice</span>
            <i aria-hidden="true"></i>
            <span>Care</span>
            <i aria-hidden="true"></i>
            <span>Connection</span>
            <i aria-hidden="true"></i>
            <span>Knowledge</span>
            <i aria-hidden="true"></i>
            <span>Access</span>
            <i aria-hidden="true"></i>
            <span>Support</span>
            <i aria-hidden="true"></i>
            <span>Clarity</span>
            <i aria-hidden="true"></i>
            <span>Choice</span>
            <i aria-hidden="true"></i>
            <span>Care</span>
            <i aria-hidden="true"></i>
            <span>Connection</span>
            <i aria-hidden="true"></i>
            <span>Knowledge</span>
            <i aria-hidden="true"></i>
            <span>Access</span>
            <i aria-hidden="true"></i>
            <span>Support</span>
            <i aria-hidden="true"></i>
            <span>Clarity</span>
            <i aria-hidden="true"></i>
            <span>Choice</span>
            <i aria-hidden="true"></i>
            <span>Care</span>
            <i aria-hidden="true"></i>
            <span>Connection</span>
            <i aria-hidden="true"></i>
            <span>Knowledge</span>
            <i aria-hidden="true"></i>
            <span>Access</span>
            <i aria-hidden="true"></i>
            <span>Support</span>
            <i aria-hidden="true"></i>
            <span>Clarity</span>
            <i aria-hidden="true"></i>
            <span>Choice</span>
            <i aria-hidden="true"></i>
            <span>Care</span>
            <i aria-hidden="true"></i>
            <span>Connection</span>
            <i aria-hidden="true"></i>
          </div>
        </div>
      </div>
      <section className="ab-sec" id="ab-story">
        <div className="wrap ab-story">
          <div className="ab-side">
            <span className="eyebrow">OUR STORY</span>
            <h2 className="ab-h2">
              We believe people deserve a clearer path to care.
            </h2>
            <svg
              className="ab-mini"
              viewBox="0 0 160 40"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 22h44l8-14 14 30 12-24 8 8h72"
                stroke="#59EBE9"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="ab-prose">
            <p className="ab-rv">
              <span className="ab-w" style={{ "--i": "0" } as CSSProperties}>
                Finding
              </span>{" "}
              <span className="ab-w" style={{ "--i": "1" } as CSSProperties}>
                out
              </span>{" "}
              <span className="ab-w" style={{ "--i": "2" } as CSSProperties}>
                you
              </span>{" "}
              <span className="ab-w" style={{ "--i": "3" } as CSSProperties}>
                need
              </span>{" "}
              <span className="ab-w" style={{ "--i": "4" } as CSSProperties}>
                a
              </span>{" "}
              <span className="ab-w" style={{ "--i": "5" } as CSSProperties}>
                medical
              </span>{" "}
              <span className="ab-w" style={{ "--i": "6" } as CSSProperties}>
                examination
              </span>{" "}
              <span className="ab-w" style={{ "--i": "7" } as CSSProperties}>
                is
              </span>{" "}
              <span className="ab-w" style={{ "--i": "8" } as CSSProperties}>
                one
              </span>{" "}
              <span className="ab-w" style={{ "--i": "9" } as CSSProperties}>
                thing.
              </span>{" "}
              <span className="ab-w" style={{ "--i": "10" } as CSSProperties}>
                Figuring
              </span>{" "}
              <span className="ab-w" style={{ "--i": "11" } as CSSProperties}>
                out
              </span>{" "}
              <span className="ab-w" style={{ "--i": "12" } as CSSProperties}>
                where
              </span>{" "}
              <span className="ab-w" style={{ "--i": "13" } as CSSProperties}>
                to
              </span>{" "}
              <span className="ab-w" style={{ "--i": "14" } as CSSProperties}>
                go,
              </span>{" "}
              <span className="ab-w" style={{ "--i": "15" } as CSSProperties}>
                how
              </span>{" "}
              <span className="ab-w" style={{ "--i": "16" } as CSSProperties}>
                much
              </span>{" "}
              <span className="ab-w" style={{ "--i": "17" } as CSSProperties}>
                it
              </span>{" "}
              <span className="ab-w" style={{ "--i": "18" } as CSSProperties}>
                will
              </span>{" "}
              <span className="ab-w" style={{ "--i": "19" } as CSSProperties}>
                cost,
              </span>{" "}
              <span className="ab-w" style={{ "--i": "20" } as CSSProperties}>
                how
              </span>{" "}
              <span className="ab-w" style={{ "--i": "21" } as CSSProperties}>
                to
              </span>{" "}
              <span className="ab-w" style={{ "--i": "22" } as CSSProperties}>
                book
              </span>{" "}
              <span className="ab-w" style={{ "--i": "23" } as CSSProperties}>
                and
              </span>{" "}
              <span className="ab-w" style={{ "--i": "24" } as CSSProperties}>
                what
              </span>{" "}
              <span className="ab-w" style={{ "--i": "25" } as CSSProperties}>
                happens
              </span>{" "}
              <span className="ab-w" style={{ "--i": "26" } as CSSProperties}>
                afterwards
              </span>{" "}
              <span className="ab-w" style={{ "--i": "27" } as CSSProperties}>
                can
              </span>{" "}
              <span className="ab-w" style={{ "--i": "28" } as CSSProperties}>
                be
              </span>{" "}
              <span className="ab-w" style={{ "--i": "29" } as CSSProperties}>
                another
              </span>{" "}
              <span className="ab-w" style={{ "--i": "30" } as CSSProperties}>
                challenge
              </span>{" "}
              <span className="ab-w" style={{ "--i": "31" } as CSSProperties}>
                entirely.
              </span>{" "}
            </p>
            <p>
              And sometimes, it's not even your own appointment you're
              arranging. It's for a parent, a child, a partner or someone who
              depends on you.
            </p>
            <p className="ab-big">We believe the process should be easier.</p>
            <p>
              That's the thinking behind ResQ: bringing people, healthcare
              professionals and diagnostic providers into a more connected
              experience, where information is easier to find, decisions are
              clearer and accessing care feels less complicated.
            </p>
            <p>
              We're starting by making diagnostic healthcare easier to navigate,
              from discovering scans and laboratory services to arranging
              appointments and following the journey through to results.
            </p>
            <p className="ab-pull">
              Because when someone needs healthcare, they should be able to
              spend less energy figuring out the process and more energy
              focusing on what matters.
            </p>
          </div>
        </div>
      </section>
      <section className="ab-dark" id="ab-mission" onPointerMove={view.abMove}>
        <div className="ab-glow" aria-hidden="true"></div>
        <svg
          className="ab-bgr"
          viewBox="0 0 600 600"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="300"
            cy="300"
            r="290"
            stroke="#fff"
            strokeOpacity=".14"
            strokeWidth="1.5"
          />
          <circle
            cx="300"
            cy="300"
            r="220"
            stroke="#59EBE9"
            strokeOpacity=".35"
            strokeWidth="1.5"
            strokeDasharray="3 9"
          />
          <circle
            cx="300"
            cy="300"
            r="150"
            stroke="#fff"
            strokeOpacity=".14"
            strokeWidth="1.5"
          />
          <circle
            cx="300"
            cy="300"
            r="80"
            stroke="#F998FF"
            strokeOpacity=".45"
            strokeWidth="1.5"
          />
        </svg>
        <div className="wrap">
          <div className="ab-mv">
            <div className="ab-mvr">
              <span className="eyebrow">OUR MISSION</span>
              <p className="ab-st">
                To empower people with the{" "}
                <mark className="ab-hl">knowledge, access and support</mark>{" "}
                they need to navigate healthcare with confidence.
              </p>
            </div>
            <div className="ab-mvr">
              <span className="eyebrow">OUR VISION</span>
              <p className="ab-st">
                A future where accessing healthcare is{" "}
                <mark className="ab-hl pk">simpler, more connected</mark> and
                within reach for people across Africa.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="ab-sec" id="ab-drives">
        <div className="wrap">
          <div className="ab-hd">
            <span className="eyebrow">WHAT DRIVES US</span>
            <h2 className="ab-h2">Four ideas we build around.</h2>
          </div>
          <ol className="ab-pr">
            <li className="p1" style={{ "--k": "0" } as CSSProperties}>
              <span className="ab-ghost" aria-hidden="true">
                01
              </span>
              <span className="ab-ico">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="6" />
                  <path d="M20 20l-4.5-4.5" />
                </svg>
              </span>
              <h3>Clarity</h3>
              <p>
                Healthcare information should be understandable, and people
                should know what they're agreeing to, booking or paying for.
              </p>
            </li>
            <li className="p2" style={{ "--k": "1" } as CSSProperties}>
              <span className="ab-ghost" aria-hidden="true">
                02
              </span>
              <span className="ab-ico">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20v-8M12 12L6 6M12 12l6-6M6 6v4M6 6h4M18 6v4M18 6h-4" />
                </svg>
              </span>
              <h3>Choice</h3>
              <p>
                People deserve meaningful options when deciding where and how to
                access diagnostic services.
              </p>
            </li>
            <li className="p3" style={{ "--k": "2" } as CSSProperties}>
              <span className="ab-ghost" aria-hidden="true">
                03
              </span>
              <span className="ab-ico">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
                </svg>
              </span>
              <h3>Care</h3>
              <p>
                Behind every appointment is a real person, sometimes dealing
                with uncertainty, worry or responsibility for someone else.
              </p>
            </li>
            <li className="p4" style={{ "--k": "3" } as CSSProperties}>
              <span className="ab-ghost" aria-hidden="true">
                04
              </span>
              <span className="ab-ico">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="6" cy="12" r="2.5" />
                  <circle cx="18" cy="6" r="2.5" />
                  <circle cx="18" cy="18" r="2.5" />
                  <path d="M8.2 11l7.6-4M8.2 13l7.6 4" />
                </svg>
              </span>
              <h3>Connection</h3>
              <p>
                A better healthcare experience depends on patients, clinicians
                and providers being able to work together more easily.
              </p>
            </li>
          </ol>
        </div>
      </section>
      <section className="ab-sec ab-people" id="ab-people">
        <div className="wrap">
          <div className="ab-hd">
            <span className="eyebrow">PEOPLE OF RESQ</span>
            <h2 className="ab-h2">Meet the people behind ResQ.</h2>
            <p className="ab-lede">
              We're a team bringing together perspectives from healthcare,
              technology and the wider patient experience, working to make
              accessing care simpler and more connected.
            </p>
          </div>
          <div className="ab-col">
            <div className="ab-t t1 c-sky">
              <svg viewBox="0 0 160 100" aria-hidden="true">
                <path
                  d="M4 54h40l10-26 18 52 14-40 10 14h60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="ab-chip">Healthcare</span>
            </div>
            <div className="ab-t t2 c-aqua">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path
                  d="M40 14h20v26h26v20H60v26H40V60H14V40h26z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div className="ab-t t3 c-ind">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle
                  cx="50"
                  cy="50"
                  r="30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <circle cx="50" cy="50" r="8" fill="currentColor" />
              </svg>
              <span className="ab-chip">Technology</span>
            </div>
            <div className="ab-t t4 c-blush">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path
                  d="M10 80a40 40 0 0 1 80 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M26 80a24 24 0 0 1 48 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="ab-t t5 c-mist">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle
                  cx="50"
                  cy="50"
                  r="30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <circle cx="50" cy="50" r="8" fill="currentColor" />
              </svg>
            </div>
            <div className="ab-t t6 c-vio">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path
                  d="M40 14h20v26h26v20H60v26H40V60H14V40h26z"
                  fill="currentColor"
                />
              </svg>
              <span className="ab-chip">Patient experience</span>
            </div>
            <div className="ab-t t7 c-sky">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path
                  d="M10 80a40 40 0 0 1 80 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M26 80a24 24 0 0 1 48 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="ab-t t8 c-aqua">
              <svg viewBox="0 0 160 100" aria-hidden="true">
                <path
                  d="M4 54h40l10-26 18 52 14-40 10 14h60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>
      <section className="ab-sec" id="ab-action">
        <div className="wrap">
          <div className="ab-act">
            <div className="ab-big5">
              <span className="ab-pulse" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
              </span>
              <span className="ab-num" role="img" aria-label="500"></span>
              <span className="ab-numl">
                women offered free breast cancer screening
              </span>
              <div className="ab-dotf" aria-hidden="true"></div>
            </div>
            <div className="ab-actt">
              <span className="eyebrow">RESQ IN ACTION</span>
              <h2 className="ab-h2">Early detection, made accessible.</h2>
              <p>
                In November 2024, ResQ Health launched a free breast cancer
                screening initiative as part of its community work, offering
                mammograms to women across different communities.
              </p>
              <a
                className="ab-l"
                href="https://www.vanguardngr.com/2024/11/resq-provides-free-mammograms-to-nigerian-women/"
                target="_blank"
                rel="noopener"
              >
                Read the report in Vanguard
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="ab-sec" id="ab-work" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="ab-hd">
            <span className="eyebrow">WHAT WE'RE BUILDING TODAY</span>
            <h2 className="ab-h2">One connected experience, three ways in.</h2>
          </div>
          <div className="ab-wk">
            <div>
              <span className="ab-ico sm ab-c1">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="6" />
                  <path d="M20 20l-4.5-4.5M11 8.5v5M8.5 11h5" />
                </svg>
              </span>
              <h3>For patients</h3>
              <p>
                Find diagnostic services, compare centres and book, for yourself
                or the people you love.
              </p>
              <a className="ab-l" href="/" onClick={view.nav}>
                Explore ResQ
              </a>
            </div>
            <div>
              <span className="ab-ico sm ab-c2">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="5" y="4" width="14" height="17" rx="3" />
                  <path d="M9 4V3h6v1M12 10v6M9 13h6" />
                </svg>
              </span>
              <h3>For clinicians</h3>
              <p>
                Refer patients with RefByResQ and follow each one from referral
                to result.
              </p>
              <a className="ab-l" href="/for-clinicians" onClick={view.nav}>
                See RefByResQ
              </a>
            </div>
            <div>
              <span className="ab-ico sm ab-c3">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="5" y="3" width="14" height="18" rx="2" />
                  <path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4" />
                </svg>
              </span>
              <h3>For providers</h3>
              <p>
                List your services and manage bookings in one place with Rego.
              </p>
              <a className="ab-l" href="/for-providers" onClick={view.nav}>
                See Rego
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="ab-sec" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="pv-cta ab-cta">
            <svg
              className="ab-bgr ab-bc"
              viewBox="0 0 600 600"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="300"
                cy="300"
                r="290"
                stroke="#fff"
                strokeOpacity=".14"
                strokeWidth="1.5"
              />
              <circle
                cx="300"
                cy="300"
                r="220"
                stroke="#59EBE9"
                strokeOpacity=".35"
                strokeWidth="1.5"
                strokeDasharray="3 9"
              />
              <circle
                cx="300"
                cy="300"
                r="150"
                stroke="#fff"
                strokeOpacity=".14"
                strokeWidth="1.5"
              />
              <circle
                cx="300"
                cy="300"
                r="80"
                stroke="#F998FF"
                strokeOpacity=".45"
                strokeWidth="1.5"
              />
            </svg>
            <div className="pv-cta-t">
              <span className="eyebrow">LOOKING AHEAD</span>
              <h2>
                We're building towards a better healthcare experience. One
                clearer step at a time.
              </h2>
              <p>
                Whether you're looking for diagnostic care, supporting a patient
                or helping deliver healthcare services, there's a place for you
                in the ResQ journey.
              </p>
              <div className="pv-cta-r">
                <a
                  className="rq-btn rq-btn--primary"
                  href="/"
                  onClick={view.nav}
                >
                  Explore ResQ
                </a>
                <a
                  className="rq-btn rq-btn--secondary"
                  href="/for-providers"
                  onClick={view.nav}
                >
                  For Business
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
