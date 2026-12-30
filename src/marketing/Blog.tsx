import { searchUrl } from "../marketplaceSearch";
import { Fragment, type CSSProperties } from "react";
import { rows, type MarketingView } from "./view";

export function Blog({ view }: { view: MarketingView }) {
  return (
    <main id="top" className="pv bl">
      <section className="bl-hero">
        <div className="bl-blob b1" aria-hidden="true"></div>
        <div className="bl-blob b2" aria-hidden="true"></div>
        <div className="wrap bl-hg">
          <span className="eyebrow">THE RESQ JOURNAL</span>
          <h1 className="h1 bl-h1">
            Calm reads for <span className="bl-hl">your next scan.</span>
          </h1>
          <p className="lead bl-lead">
            Plain-language guides on booking, preparing for and making sense of
            diagnostic care.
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
              name="q"
              placeholder="Search articles, e.g. CT scan or booking"
              autoComplete="off"
              aria-label="Search articles"
              value={view.blQ}
              onChange={view.onBlQ}
            />
            {Boolean(view.blHasQ) && (
              <>
                <button
                  type="button"
                  className="bl-x"
                  aria-label="Clear search"
                  onClick={view.blClear}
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
          <div className="bl-sg">
            <span>Try</span>
            {rows(view.blSugs).map((o, index) => (
              <Fragment key={index}>
                <button type="button" onClick={o.pick}>
                  {o.label}
                </button>
              </Fragment>
            ))}
          </div>
        </div>
      </section>
      <section className="bl-bar">
        <div className="wrap bl-bw">
          <div className="bl-tabs" role="group" aria-label="Topics">
            {rows(view.blTopics).map((o, index) => (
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
          <div className="bl-so">
            <span className="bl-ct" aria-live="polite">
              {view.blCount}
            </span>
            <div className="bl-seg" role="group" aria-label="Sort">
              {rows(view.blSorts).map((o, index) => (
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
        </div>
      </section>
      <section className="bl-list">
        <div className="wrap">
          {Boolean(view.blHasFeat) && (
            <>
              <div className="bl-feat">
                <span className="bl-fl-t">Latest</span>
                <a
                  className="bl-c feat"
                  href={view.blFeat.url}
                  target="_blank"
                  rel="noopener"
                  style={{ "--i": view.blFeat.i } as CSSProperties}
                >
                  <span className="bl-cv">
                    {Boolean(view.blFeat.a1) && (
                      <>
                        <svg
                          className="bl-art"
                          viewBox="0 0 400 260"
                          preserveAspectRatio="xMidYMid slice"
                          aria-hidden="true"
                        >
                          <rect width="400" height="260" fill="#FBEFFD" />
                          <circle
                            cx="330"
                            cy="40"
                            r="90"
                            fill="#F998FF"
                            opacity=".35"
                          />
                          <circle cx="40" cy="250" r="100" fill="#E8F5FB" />
                          <g className="bl-fl">
                            <rect
                              x="96"
                              y="52"
                              width="84"
                              height="150"
                              rx="18"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <rect
                              x="108"
                              y="70"
                              width="60"
                              height="10"
                              rx="5"
                              fill="#E3E6F0"
                            />
                            <rect
                              x="108"
                              y="90"
                              width="44"
                              height="10"
                              rx="5"
                              fill="#E3E6F0"
                            />
                            <circle
                              cx="138"
                              cy="160"
                              r="20"
                              fill="#F998FF"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <path
                              d="M130 160h16"
                              fill="none"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <g
                            className="bl-w"
                            fill="none"
                            stroke="#742FC0"
                            strokeWidth="3"
                            strokeLinecap="round"
                          >
                            <path d="M196 100q14 18 0 36" />
                            <path d="M212 88q24 30 0 60" opacity=".6" />
                            <path d="M228 76q34 42 0 84" opacity=".3" />
                          </g>
                          <g className="bl-fl2">
                            <path
                              d="M270 70h66M270 200h66M278 70c0 40 26 40 26 65 0-25 26-25 26-65M278 200c0-40 26-40 26-65 0 25 26 25 26 65"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M288 190c4-20 16-22 16-30 0 8 12 10 16 30z"
                              fill="#59EBE9"
                            />
                          </g>
                        </svg>
                      </>
                    )}
                    {Boolean(view.blFeat.a2) && (
                      <>
                        <svg
                          className="bl-art"
                          viewBox="0 0 400 260"
                          preserveAspectRatio="xMidYMid slice"
                          aria-hidden="true"
                        >
                          <rect width="400" height="260" fill="#E6FAFA" />
                          <circle
                            cx="60"
                            cy="40"
                            r="80"
                            fill="#59EBE9"
                            opacity=".35"
                          />
                          <circle cx="350" cy="240" r="110" fill="#E8F5FB" />
                          <g className="bl-fl">
                            <rect
                              x="120"
                              y="28"
                              width="116"
                              height="196"
                              rx="22"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <rect
                              x="134"
                              y="50"
                              width="88"
                              height="40"
                              rx="12"
                              fill="#E8F5FB"
                              stroke="#181962"
                              strokeWidth="2.5"
                            />
                            <circle cx="152" cy="70" r="9" fill="#24A0E3" />
                            <rect
                              x="168"
                              y="62"
                              width="42"
                              height="7"
                              rx="3.5"
                              fill="#181962"
                            />
                            <rect
                              x="168"
                              y="75"
                              width="28"
                              height="6"
                              rx="3"
                              fill="#E3E6F0"
                            />
                            <rect
                              x="134"
                              y="100"
                              width="88"
                              height="40"
                              rx="12"
                              fill="#FBEFFD"
                              stroke="#181962"
                              strokeWidth="2.5"
                            />
                            <circle cx="152" cy="120" r="9" fill="#F998FF" />
                            <rect
                              x="168"
                              y="112"
                              width="42"
                              height="7"
                              rx="3.5"
                              fill="#181962"
                            />
                            <rect
                              x="168"
                              y="125"
                              width="28"
                              height="6"
                              rx="3"
                              fill="#E3E6F0"
                            />
                            <rect
                              x="134"
                              y="170"
                              width="88"
                              height="34"
                              rx="17"
                              fill="#742FC0"
                            />
                            <path
                              d="M166 187l8 8 16-16"
                              fill="none"
                              stroke="#fff"
                              strokeWidth="3.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <g className="bl-fl2">
                            <circle
                              cx="292"
                              cy="92"
                              r="34"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <circle
                              cx="292"
                              cy="92"
                              r="14"
                              fill="#59EBE9"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                          </g>
                          <g
                            className="bl-w"
                            fill="none"
                            stroke="#181962"
                            strokeWidth="3"
                            strokeLinecap="round"
                          >
                            <path d="M260 160l24 20 40-44" />
                          </g>
                        </svg>
                      </>
                    )}
                    {Boolean(view.blFeat.a3) && (
                      <>
                        <svg
                          className="bl-art"
                          viewBox="0 0 400 260"
                          preserveAspectRatio="xMidYMid slice"
                          aria-hidden="true"
                        >
                          <rect width="400" height="260" fill="#E8F5FB" />
                          <circle
                            cx="350"
                            cy="50"
                            r="90"
                            fill="#24A0E3"
                            opacity=".18"
                          />
                          <circle
                            cx="50"
                            cy="230"
                            r="90"
                            fill="#F998FF"
                            opacity=".35"
                          />
                          <g className="bl-fl">
                            <rect
                              x="84"
                              y="54"
                              width="150"
                              height="140"
                              rx="18"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <path
                              d="M84 96h150"
                              fill="none"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M120 40v28M198 40v28"
                              fill="none"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <g fill="#E3E6F0">
                              <rect
                                x="104"
                                y="112"
                                width="20"
                                height="16"
                                rx="5"
                              />
                              <rect
                                x="134"
                                y="112"
                                width="20"
                                height="16"
                                rx="5"
                              />
                              <rect
                                x="164"
                                y="112"
                                width="20"
                                height="16"
                                rx="5"
                              />
                              <rect
                                x="194"
                                y="112"
                                width="20"
                                height="16"
                                rx="5"
                              />
                              <rect
                                x="104"
                                y="140"
                                width="20"
                                height="16"
                                rx="5"
                              />
                              <rect
                                x="164"
                                y="140"
                                width="20"
                                height="16"
                                rx="5"
                              />
                              <rect
                                x="104"
                                y="166"
                                width="20"
                                height="16"
                                rx="5"
                              />
                              <rect
                                x="134"
                                y="166"
                                width="20"
                                height="16"
                                rx="5"
                              />
                            </g>
                            <rect
                              x="134"
                              y="140"
                              width="20"
                              height="16"
                              rx="5"
                              fill="#59EBE9"
                            />
                            <rect
                              x="194"
                              y="140"
                              width="20"
                              height="16"
                              rx="5"
                              fill="#F998FF"
                            />
                          </g>
                          <g className="bl-fl2">
                            <circle
                              cx="292"
                              cy="150"
                              r="46"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <circle cx="292" cy="150" r="36" fill="#FBEFFD" />
                            <path
                              d="M292 126v26l16 10"
                              fill="none"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M280 96h24"
                              fill="none"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                        </svg>
                      </>
                    )}
                    {Boolean(view.blFeat.a4) && (
                      <>
                        <svg
                          className="bl-art"
                          viewBox="0 0 400 260"
                          preserveAspectRatio="xMidYMid slice"
                          aria-hidden="true"
                        >
                          <rect width="400" height="260" fill="#F3EBFB" />
                          <circle
                            cx="70"
                            cy="60"
                            r="90"
                            fill="#B44FD5"
                            opacity=".18"
                          />
                          <circle
                            cx="350"
                            cy="230"
                            r="100"
                            fill="#59EBE9"
                            opacity=".3"
                          />
                          <g className="bl-fl">
                            <circle
                              cx="190"
                              cy="120"
                              r="78"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <circle
                              cx="190"
                              cy="120"
                              r="46"
                              fill="#E6FAFA"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <circle
                              cx="190"
                              cy="120"
                              r="16"
                              fill="#F998FF"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <path
                              d="M96 204h188"
                              fill="none"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <g
                            className="bl-w"
                            fill="none"
                            stroke="#742FC0"
                            strokeWidth="3"
                            strokeLinecap="round"
                          >
                            <path d="M290 90h40M290 120h56M290 150h30" />
                          </g>
                        </svg>
                      </>
                    )}
                    {Boolean(view.blFeat.a5) && (
                      <>
                        <svg
                          className="bl-art"
                          viewBox="0 0 400 260"
                          preserveAspectRatio="xMidYMid slice"
                          aria-hidden="true"
                        >
                          <rect width="400" height="260" fill="#FFEFF9" />
                          <circle
                            cx="330"
                            cy="50"
                            r="90"
                            fill="#F998FF"
                            opacity=".35"
                          />
                          <circle cx="50" cy="230" r="100" fill="#E8F5FB" />
                          <g className="bl-fl">
                            <path
                              d="M170 190C110 150 100 118 108 96a32 32 0 0162-10 32 32 0 0162 10c8 22-2 54-62 94z"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M138 126h22l10-20 14 36 10-16h20"
                              fill="none"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <g className="bl-fl2">
                            <path
                              d="M286 150c-24-16-28-28-25-37a13 13 0 0125-4 13 13 0 0125 4c3 9-1 21-25 37z"
                              fill="#F998FF"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinejoin="round"
                            />
                          </g>
                        </svg>
                      </>
                    )}
                    {Boolean(view.blFeat.a6) && (
                      <>
                        <svg
                          className="bl-art"
                          viewBox="0 0 400 260"
                          preserveAspectRatio="xMidYMid slice"
                          aria-hidden="true"
                        >
                          <rect width="400" height="260" fill="#E6FAFA" />
                          <circle
                            cx="60"
                            cy="50"
                            r="90"
                            fill="#59EBE9"
                            opacity=".35"
                          />
                          <circle
                            cx="340"
                            cy="230"
                            r="100"
                            fill="#F998FF"
                            opacity=".3"
                          />
                          <g className="bl-fl">
                            <path
                              d="M200 214c-44-48-62-74-62-102a62 62 0 01124 0c0 28-18 54-62 102z"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinejoin="round"
                            />
                            <circle
                              cx="200"
                              cy="112"
                              r="28"
                              fill="#742FC0"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <path
                              d="M200 98v28M186 112h28"
                              stroke="#fff"
                              strokeWidth="4"
                              strokeLinecap="round"
                            />
                          </g>
                          <g
                            className="bl-w"
                            fill="none"
                            stroke="#181962"
                            strokeWidth="3"
                            strokeLinecap="round"
                          >
                            <ellipse cx="200" cy="226" rx="46" ry="9" />
                            <ellipse
                              cx="200"
                              cy="226"
                              rx="76"
                              ry="15"
                              opacity=".4"
                            />
                          </g>
                        </svg>
                      </>
                    )}
                  </span>
                  <span className="bl-cb">
                    <span className="bl-meta">
                      <span className="bl-tp">{view.blFeat.topic}</span>
                      {Boolean(view.blFeat.hasDate) && (
                        <>
                          <time dateTime={view.blFeat.date}>
                            {view.blFeat.label}
                          </time>
                        </>
                      )}
                    </span>
                    <h3 className="bl-t">{view.blFeat.title}</h3>
                    {Boolean(view.blFeat.hasEx) && (
                      <>
                        <p className="bl-ex">{view.blFeat.ex}</p>
                      </>
                    )}
                    <span className="bl-ft">
                      <span className="bl-by">
                        <i>R</i>By ResQ Health
                      </span>
                      <span className="bl-rd">
                        Read on Medium{" "}
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M7 17L17 7M9 7h8v8" />
                        </svg>
                      </span>
                    </span>
                  </span>
                </a>
              </div>
            </>
          )}
          <div className="bl-grid">
            {rows(view.blCards).map((o, index) => (
              <Fragment key={index}>
                <a
                  className="bl-c"
                  href={o.url}
                  target="_blank"
                  rel="noopener"
                  style={{ "--i": o.i } as CSSProperties}
                >
                  <span className="bl-cv">
                    {Boolean(o.a1) && (
                      <>
                        <svg
                          className="bl-art"
                          viewBox="0 0 400 260"
                          preserveAspectRatio="xMidYMid slice"
                          aria-hidden="true"
                        >
                          <rect width="400" height="260" fill="#FBEFFD" />
                          <circle
                            cx="330"
                            cy="40"
                            r="90"
                            fill="#F998FF"
                            opacity=".35"
                          />
                          <circle cx="40" cy="250" r="100" fill="#E8F5FB" />
                          <g className="bl-fl">
                            <rect
                              x="96"
                              y="52"
                              width="84"
                              height="150"
                              rx="18"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <rect
                              x="108"
                              y="70"
                              width="60"
                              height="10"
                              rx="5"
                              fill="#E3E6F0"
                            />
                            <rect
                              x="108"
                              y="90"
                              width="44"
                              height="10"
                              rx="5"
                              fill="#E3E6F0"
                            />
                            <circle
                              cx="138"
                              cy="160"
                              r="20"
                              fill="#F998FF"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <path
                              d="M130 160h16"
                              fill="none"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <g
                            className="bl-w"
                            fill="none"
                            stroke="#742FC0"
                            strokeWidth="3"
                            strokeLinecap="round"
                          >
                            <path d="M196 100q14 18 0 36" />
                            <path d="M212 88q24 30 0 60" opacity=".6" />
                            <path d="M228 76q34 42 0 84" opacity=".3" />
                          </g>
                          <g className="bl-fl2">
                            <path
                              d="M270 70h66M270 200h66M278 70c0 40 26 40 26 65 0-25 26-25 26-65M278 200c0-40 26-40 26-65 0 25 26 25 26 65"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M288 190c4-20 16-22 16-30 0 8 12 10 16 30z"
                              fill="#59EBE9"
                            />
                          </g>
                        </svg>
                      </>
                    )}
                    {Boolean(o.a2) && (
                      <>
                        <svg
                          className="bl-art"
                          viewBox="0 0 400 260"
                          preserveAspectRatio="xMidYMid slice"
                          aria-hidden="true"
                        >
                          <rect width="400" height="260" fill="#E6FAFA" />
                          <circle
                            cx="60"
                            cy="40"
                            r="80"
                            fill="#59EBE9"
                            opacity=".35"
                          />
                          <circle cx="350" cy="240" r="110" fill="#E8F5FB" />
                          <g className="bl-fl">
                            <rect
                              x="120"
                              y="28"
                              width="116"
                              height="196"
                              rx="22"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <rect
                              x="134"
                              y="50"
                              width="88"
                              height="40"
                              rx="12"
                              fill="#E8F5FB"
                              stroke="#181962"
                              strokeWidth="2.5"
                            />
                            <circle cx="152" cy="70" r="9" fill="#24A0E3" />
                            <rect
                              x="168"
                              y="62"
                              width="42"
                              height="7"
                              rx="3.5"
                              fill="#181962"
                            />
                            <rect
                              x="168"
                              y="75"
                              width="28"
                              height="6"
                              rx="3"
                              fill="#E3E6F0"
                            />
                            <rect
                              x="134"
                              y="100"
                              width="88"
                              height="40"
                              rx="12"
                              fill="#FBEFFD"
                              stroke="#181962"
                              strokeWidth="2.5"
                            />
                            <circle cx="152" cy="120" r="9" fill="#F998FF" />
                            <rect
                              x="168"
                              y="112"
                              width="42"
                              height="7"
                              rx="3.5"
                              fill="#181962"
                            />
                            <rect
                              x="168"
                              y="125"
                              width="28"
                              height="6"
                              rx="3"
                              fill="#E3E6F0"
                            />
                            <rect
                              x="134"
                              y="170"
                              width="88"
                              height="34"
                              rx="17"
                              fill="#742FC0"
                            />
                            <path
                              d="M166 187l8 8 16-16"
                              fill="none"
                              stroke="#fff"
                              strokeWidth="3.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <g className="bl-fl2">
                            <circle
                              cx="292"
                              cy="92"
                              r="34"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <circle
                              cx="292"
                              cy="92"
                              r="14"
                              fill="#59EBE9"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                          </g>
                          <g
                            className="bl-w"
                            fill="none"
                            stroke="#181962"
                            strokeWidth="3"
                            strokeLinecap="round"
                          >
                            <path d="M260 160l24 20 40-44" />
                          </g>
                        </svg>
                      </>
                    )}
                    {Boolean(o.a3) && (
                      <>
                        <svg
                          className="bl-art"
                          viewBox="0 0 400 260"
                          preserveAspectRatio="xMidYMid slice"
                          aria-hidden="true"
                        >
                          <rect width="400" height="260" fill="#E8F5FB" />
                          <circle
                            cx="350"
                            cy="50"
                            r="90"
                            fill="#24A0E3"
                            opacity=".18"
                          />
                          <circle
                            cx="50"
                            cy="230"
                            r="90"
                            fill="#F998FF"
                            opacity=".35"
                          />
                          <g className="bl-fl">
                            <rect
                              x="84"
                              y="54"
                              width="150"
                              height="140"
                              rx="18"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <path
                              d="M84 96h150"
                              fill="none"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M120 40v28M198 40v28"
                              fill="none"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <g fill="#E3E6F0">
                              <rect
                                x="104"
                                y="112"
                                width="20"
                                height="16"
                                rx="5"
                              />
                              <rect
                                x="134"
                                y="112"
                                width="20"
                                height="16"
                                rx="5"
                              />
                              <rect
                                x="164"
                                y="112"
                                width="20"
                                height="16"
                                rx="5"
                              />
                              <rect
                                x="194"
                                y="112"
                                width="20"
                                height="16"
                                rx="5"
                              />
                              <rect
                                x="104"
                                y="140"
                                width="20"
                                height="16"
                                rx="5"
                              />
                              <rect
                                x="164"
                                y="140"
                                width="20"
                                height="16"
                                rx="5"
                              />
                              <rect
                                x="104"
                                y="166"
                                width="20"
                                height="16"
                                rx="5"
                              />
                              <rect
                                x="134"
                                y="166"
                                width="20"
                                height="16"
                                rx="5"
                              />
                            </g>
                            <rect
                              x="134"
                              y="140"
                              width="20"
                              height="16"
                              rx="5"
                              fill="#59EBE9"
                            />
                            <rect
                              x="194"
                              y="140"
                              width="20"
                              height="16"
                              rx="5"
                              fill="#F998FF"
                            />
                          </g>
                          <g className="bl-fl2">
                            <circle
                              cx="292"
                              cy="150"
                              r="46"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <circle cx="292" cy="150" r="36" fill="#FBEFFD" />
                            <path
                              d="M292 126v26l16 10"
                              fill="none"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M280 96h24"
                              fill="none"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                        </svg>
                      </>
                    )}
                    {Boolean(o.a4) && (
                      <>
                        <svg
                          className="bl-art"
                          viewBox="0 0 400 260"
                          preserveAspectRatio="xMidYMid slice"
                          aria-hidden="true"
                        >
                          <rect width="400" height="260" fill="#F3EBFB" />
                          <circle
                            cx="70"
                            cy="60"
                            r="90"
                            fill="#B44FD5"
                            opacity=".18"
                          />
                          <circle
                            cx="350"
                            cy="230"
                            r="100"
                            fill="#59EBE9"
                            opacity=".3"
                          />
                          <g className="bl-fl">
                            <circle
                              cx="190"
                              cy="120"
                              r="78"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <circle
                              cx="190"
                              cy="120"
                              r="46"
                              fill="#E6FAFA"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <circle
                              cx="190"
                              cy="120"
                              r="16"
                              fill="#F998FF"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <path
                              d="M96 204h188"
                              fill="none"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <g
                            className="bl-w"
                            fill="none"
                            stroke="#742FC0"
                            strokeWidth="3"
                            strokeLinecap="round"
                          >
                            <path d="M290 90h40M290 120h56M290 150h30" />
                          </g>
                        </svg>
                      </>
                    )}
                    {Boolean(o.a5) && (
                      <>
                        <svg
                          className="bl-art"
                          viewBox="0 0 400 260"
                          preserveAspectRatio="xMidYMid slice"
                          aria-hidden="true"
                        >
                          <rect width="400" height="260" fill="#FFEFF9" />
                          <circle
                            cx="330"
                            cy="50"
                            r="90"
                            fill="#F998FF"
                            opacity=".35"
                          />
                          <circle cx="50" cy="230" r="100" fill="#E8F5FB" />
                          <g className="bl-fl">
                            <path
                              d="M170 190C110 150 100 118 108 96a32 32 0 0162-10 32 32 0 0162 10c8 22-2 54-62 94z"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M138 126h22l10-20 14 36 10-16h20"
                              fill="none"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <g className="bl-fl2">
                            <path
                              d="M286 150c-24-16-28-28-25-37a13 13 0 0125-4 13 13 0 0125 4c3 9-1 21-25 37z"
                              fill="#F998FF"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinejoin="round"
                            />
                          </g>
                        </svg>
                      </>
                    )}
                    {Boolean(o.a6) && (
                      <>
                        <svg
                          className="bl-art"
                          viewBox="0 0 400 260"
                          preserveAspectRatio="xMidYMid slice"
                          aria-hidden="true"
                        >
                          <rect width="400" height="260" fill="#E6FAFA" />
                          <circle
                            cx="60"
                            cy="50"
                            r="90"
                            fill="#59EBE9"
                            opacity=".35"
                          />
                          <circle
                            cx="340"
                            cy="230"
                            r="100"
                            fill="#F998FF"
                            opacity=".3"
                          />
                          <g className="bl-fl">
                            <path
                              d="M200 214c-44-48-62-74-62-102a62 62 0 01124 0c0 28-18 54-62 102z"
                              fill="#fff"
                              stroke="#181962"
                              strokeWidth="3"
                              strokeLinejoin="round"
                            />
                            <circle
                              cx="200"
                              cy="112"
                              r="28"
                              fill="#742FC0"
                              stroke="#181962"
                              strokeWidth="3"
                            />
                            <path
                              d="M200 98v28M186 112h28"
                              stroke="#fff"
                              strokeWidth="4"
                              strokeLinecap="round"
                            />
                          </g>
                          <g
                            className="bl-w"
                            fill="none"
                            stroke="#181962"
                            strokeWidth="3"
                            strokeLinecap="round"
                          >
                            <ellipse cx="200" cy="226" rx="46" ry="9" />
                            <ellipse
                              cx="200"
                              cy="226"
                              rx="76"
                              ry="15"
                              opacity=".4"
                            />
                          </g>
                        </svg>
                      </>
                    )}
                  </span>
                  <span className="bl-cb">
                    <span className="bl-meta">
                      <span className="bl-tp">{o.topic}</span>
                      {Boolean(o.hasDate) && (
                        <>
                          <time dateTime={o.date}>{o.label}</time>
                        </>
                      )}
                    </span>
                    <h3 className="bl-t">{o.title}</h3>
                    {Boolean(o.hasEx) && (
                      <>
                        <p className="bl-ex">{o.ex}</p>
                      </>
                    )}
                    <span className="bl-ft">
                      <span className="bl-by">
                        <i>R</i>By ResQ Health
                      </span>
                      <span className="bl-rd">
                        Read on Medium{" "}
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M7 17L17 7M9 7h8v8" />
                        </svg>
                      </span>
                    </span>
                  </span>
                </a>
              </Fragment>
            ))}
          </div>
          {Boolean(view.blNone) && (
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
                <h2>Nothing matches that yet</h2>
                <p>
                  Try a shorter word, or clear the search to see every article.
                </p>
                <button
                  type="button"
                  className="rq-btn rq-btn--secondary"
                  onClick={view.blReset}
                >
                  Show all articles
                </button>
              </div>
            </>
          )}
        </div>
      </section>
      <section className="bl-more">
        <div className="wrap">
          <div className="bl-mb">
            <div>
              <h2>More from us on Medium</h2>
              <p>
                Every article we publish lives on our Medium page. New ones will
                land here as we move them across.
              </p>
            </div>
            <div className="bl-mba">
              <a
                className="rq-btn rq-btn--secondary"
                href="https://medium.com/@medresqhealthcare"
                target="_blank"
                rel="noopener"
              >
                Visit our Medium
              </a>
              <a
                className="rq-btn rq-btn--primary"
                href={searchUrl}
              >
                Find a service
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
