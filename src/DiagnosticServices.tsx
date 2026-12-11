const services = [
  {
    tone: "t-sky",
    href: "/services/mri",
    title: "MRI scans",
    description: "Soft tissue, joints, brain.",
    examples: "Brain · Spine · Knee",
    art: (
      <svg viewBox="0 0 160 120" aria-hidden="true">
        <rect x="26" y="12" width="108" height="86" rx="28" fill="#181962" />
        <circle cx="80" cy="55" r="27" fill="#E8F5FB" />
        <circle
          cx="80"
          cy="55"
          r="27"
          fill="none"
          stroke="#59EBE9"
          strokeWidth="4"
        />
        <rect x="14" y="90" width="132" height="10" rx="5" fill="#24A0E3" />
        <rect x="52" y="76" width="56" height="12" rx="6" fill="#F998FF" />
      </svg>
    ),
  },
  {
    tone: "t-mist",
    href: "/services/ct-scan",
    title: "CT scans",
    description: "A closer look inside.",
    examples: "Head · Chest · Abdomen",
    art: (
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
        <rect x="14" y="96" width="132" height="10" rx="5" fill="#181962" />
      </svg>
    ),
  },
  {
    tone: "t-blush",
    href: "/services/ultrasound",
    title: "Ultrasound",
    description: "Sound waves, clear images.",
    examples: "Abdomen · Pelvis",
    art: (
      <svg viewBox="0 0 160 120" aria-hidden="true">
        <rect x="62" y="8" width="38" height="56" rx="16" fill="#181962" />
        <rect x="71" y="58" width="20" height="16" rx="4" fill="#24A0E3" />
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
    ),
  },
  {
    tone: "t-aqua",
    href: "/services/x-ray",
    title: "X-rays",
    description: "Bones and chest, fast.",
    examples: "Chest · Spine · Joints",
    art: (
      <svg viewBox="0 0 160 120" aria-hidden="true">
        <rect x="26" y="10" width="108" height="100" rx="14" fill="#181962" />
        <ellipse cx="57" cy="64" rx="17" ry="28" fill="#E8F5FB" opacity=".16" />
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
        <rect x="75" y="30" width="10" height="68" rx="5" fill="#fff" />
        <g stroke="#181962" strokeWidth="2.5">
          <path d="M75 44h10M75 58h10M75 72h10M75 86h10" />
        </g>
        <circle cx="116" cy="26" r="5" fill="#59EBE9" />
      </svg>
    ),
  },
  {
    tone: "t-sky",
    href: "/services/lab-tests",
    title: "Lab tests",
    description: "Blood, urine and more.",
    examples: "Blood · Urine",
    art: (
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
        <rect x="22" y="40" width="116" height="9" rx="4.5" fill="#181962" />
      </svg>
    ),
  },
  {
    tone: "t-blush",
    href: "/services/health-screenings",
    title: "Health screenings",
    description: "Routine checks.",
    examples: "Routine checks",
    art: (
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
    ),
  },
];

export function DiagnosticServices() {
  return (
    <section className="svc" id="services" aria-labelledby="services-heading">
      <div className="svc-pin">
        <div className="wrap">
          <div className="stack c rv">
            <h2 className="rq-h2" id="services-heading">
              Explore diagnostic services.
            </h2>
          </div>
        </div>
        <div
          className="rail"
          tabIndex={0}
          role="region"
          aria-label="Diagnostic services, scroll sideways"
        >
          <div className="track">
            {services.map(
              ({ tone, href, title, description, examples, art }) => (
                <a className={`svc-card ${tone}`} href={href} key={href}>
                  <div className="art">{art}</div>
                  <div className="txt">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <p className="cx">{examples}</p>
                  </div>
                  <span className="go">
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
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                    <span className="sr">Explore {title}</span>
                  </span>
                </a>
              ),
            )}
          </div>
        </div>
        <div className="wrap">
          <div className="svc-prog" aria-hidden="true">
            <i />
          </div>
          <p className="swipe">Swipe to see more</p>
        </div>
      </div>
    </section>
  );
}
