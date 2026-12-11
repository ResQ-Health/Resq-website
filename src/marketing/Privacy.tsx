import { Fragment } from "react";
import { rows, type MarketingView } from "./view";

export function Privacy({ view }: { view: MarketingView }) {
  return (
    <main id="top" className="pv bl lg">
      <section className="lg-hero">
        <div className="bl-blob b1" aria-hidden="true"></div>
        <div className="bl-blob b2" aria-hidden="true"></div>
        <div className="wrap lg-hg">
          <span className="eyebrow">LEGAL</span>
          <h1 className="h1 bl-h1">Privacy Policy</h1>
          <p className="lead bl-lead">
            MedResQ Healthcare, trading as ResQ Health Africa
          </p>
          <div className="lg-meta">
            <span className="lg-pill">Effective 6 December 2026</span>
            <a className="lg-sw" href="/terms" onClick={view.nav}>
              Read the Terms of Service
            </a>
          </div>
        </div>
      </section>
      <section className="lg-wrap">
        <div className="wrap lg-g">
          <aside className="lg-toc" aria-label="On this page">
            <p className="lg-th">On this page</p>
            <nav>
              {rows(view.lgToc).map((o, index) => (
                <Fragment key={index}>
                  <a href={o.href} onClick={o.go}>
                    <i>{o.n}</i>
                    <span>{o.t}</span>
                  </a>
                </Fragment>
              ))}
            </nav>
          </aside>
          <details className="lg-tm">
            <summary>
              On this page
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
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <nav>
              {rows(view.lgToc).map((o, index) => (
                <Fragment key={index}>
                  <a href={o.href} onClick={o.go}>
                    <i>{o.n}</i>
                    <span>{o.t}</span>
                  </a>
                </Fragment>
              ))}
            </nav>
          </details>
          <article className="lg-art">
            <div className="lg-lead">
              <p>
                Your health information deserves particular care. This Privacy
                Policy explains how MedResQ Healthcare, operating as ResQ Health
                Africa ("ResQ", "we", "us" or "our"), collects, uses, shares,
                protects and retains personal information when people use our
                public website and connected ResQ, RefByResQ and Rego platforms.
                It also explains the choices and rights available to patients,
                family members and caregivers, clinicians, providers and other
                users.
              </p>
              <p>
                ResQ helps people discover and book diagnostic services,
                clinicians create and manage referrals, and participating
                facilities manage relevant appointments and service-delivery
                workflows. This may involve information about health, diagnostic
                procedures, referrals and reports. We treat such information as
                sensitive and seek to use only what is necessary for the
                relevant service.
              </p>
            </div>
            <section className="lg-s" id="lg-privacy-1">
              <h2>
                <span className="lg-n">1</span>
                <span>Who is responsible for your information?</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">1.1.</span>
                <span className="lg-pt">
                  <strong>
                    MedResQ Healthcare, trading as ResQ Health Africa
                  </strong>
                  , operates the Platform at{" "}
                  <strong>https://www.resqhealth.africa</strong> and determines
                  the purposes and means of processing personal information for
                  its own platform operations, such as account administration,
                  marketplace search, booking coordination, referral routing,
                  service support, security and communications. In these
                  contexts, ResQ ordinarily acts as a{" "}
                  <strong>data controller</strong> under the Nigeria Data
                  Protection Act, 2023 ("NDPA").
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">1.2.</span>
                <span className="lg-pt">
                  Participating diagnostic centres and clinicians have
                  independent professional duties and may be{" "}
                  <strong>separate data controllers</strong> for the clinical
                  services they provide, the referrals they originate, their
                  medical records, professional decisions, consent forms,
                  results and legally required recordkeeping. Depending on the
                  specific workflow and agreements, ResQ may also process
                  certain information <strong>on a provider's behalf</strong> as
                  a data processor, or work with a provider under another lawful
                  controller arrangement. The allocation of responsibilities
                  depends on the actual processing activity, not merely which
                  application displays the information.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">1.3.</span>
                <span className="lg-pt">
                  Where another organisation independently controls the clinical
                  information it collects, its own privacy notice may also
                  apply. We expect participating professionals and providers to
                  protect confidentiality and use patient data only for
                  authorised care and operational purposes.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">1.4.</span>
                <span className="lg-pt">
                  You can contact ResQ about privacy through the official Help
                  Centre or Contact Us channel on the website. Where a dedicated
                  data protection officer or privacy contact has been
                  designated, its verified details should be available through
                  the same official channel. We may require reasonable identity
                  verification before disclosing sensitive information in
                  response to a request.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-2">
              <h2>
                <span className="lg-n">2</span>
                <span>Who this Policy covers</span>
              </h2>
              <p>
                This Policy applies to (a) website visitors and people searching
                for diagnostic services; (b) registered and guest patients; (c)
                parents, guardians, relatives and other people arranging
                appointments; (d) referring doctors and other authorised
                clinicians using RefByResQ; (e) diagnostic providers, their
                staff and approved Rego users; and (f) people who contact
                support, submit feedback or communicate with ResQ.
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-3">
              <h2>
                <span className="lg-n">3</span>
                <span>Personal information we may collect</span>
              </h2>
              <p>
                We collect information relevant to the function you use. Not
                every category below is collected from every person.
              </p>
              <p>
                <strong>Identity and contact details.</strong> Names, date of
                birth where needed for the service, telephone number, email
                address, relevant address, account or booking identifiers, and
                details of a person authorised to manage the booking.
              </p>
              <p>
                <strong>Account and access information.</strong> Login
                credentials or authentication records, verification and
                security-event data, user role and permissions, account
                preferences and account activity. Passwords and security secrets
                should be protected using appropriate controls rather than
                stored or transmitted in unnecessary readable form.
              </p>
              <p>
                <strong>Diagnostic and health-related information.</strong>{" "}
                Requested examination or laboratory investigation, modality,
                body part, contrast requirements, referral notes, relevant
                medical history or safety information submitted for a particular
                service, clinician instructions, service and appointment status,
                and medical documents or reports where the supported workflow
                requires them.
              </p>
              <p>
                <strong>Booking and service data.</strong> Selected facility,
                service, location, preferred dates and times, appointment
                status, attendance or no-show status, rescheduling and
                cancellation history, price quotation, service fulfilment and
                relevant support correspondence.
              </p>
              <p>
                <strong>Payments and transaction information.</strong> Payment
                amount and currency, transaction reference, payment method
                category, transaction status, refunds, disputes and receipt
                information. Sensitive card or banking credentials should be
                handled only through appropriate payment and financial-service
                workflows and limited to what the relevant party needs.
              </p>
              <p>
                <strong>Clinician and provider credentials.</strong> Where
                applicable, professional registration details, place of
                practice, affiliation, verification materials, facility
                identifiers, business information, service catalogue, opening
                hours, and authorised staff details.
              </p>
              <p>
                <strong>Provider banking and business data.</strong> Settlement
                or bank account details submitted through Rego where needed for
                lawful provider payment arrangements; payment history and
                related commercial records.
              </p>
              <p>
                <strong>Technical and usage data.</strong> IP address, device
                and browser information, approximate location inferred from
                normal network activity, diagnostic logs, error reports,
                cookies, preferences and interactions necessary for service
                operation, security and lawful analytics.
              </p>
              <p>
                <strong>Location data.</strong> The city, area or facility
                location you enter and, where you affirmatively allow it,
                device-location information used to help identify nearby
                centres. You can search by a manually entered location without
                giving ResQ access to precise device location.
              </p>
              <p>
                <strong>Support and feedback.</strong> Messages, complaints,
                reviews, uploaded evidence and communications needed to respond,
                manage bookings and address quality or security concerns.
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-4">
              <h2>
                <span className="lg-n">4</span>
                <span>Where we obtain information</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">4.1.</span>
                <span className="lg-pt">
                  We receive information directly from users when they search,
                  register, book, refer, upload documents, set up a provider
                  account, pay or contact support.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">4.2.</span>
                <span className="lg-pt">
                  Information may also be provided by the clinician who refers a
                  patient; by a diagnostic provider responding to a booking,
                  updating appointment status or issuing a report; by an
                  authorised caregiver acting for a patient; or by a payment,
                  identity-verification, communications or other partner
                  supporting a requested transaction.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">4.3.</span>
                <span className="lg-pt">
                  Where information concerns someone other than the person
                  submitting it, the submitter must have the lawful permission
                  or authority needed. ResQ may take additional steps to verify
                  the person and the relationship before allowing sensitive
                  information to be released.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-5">
              <h2>
                <span className="lg-n">5</span>
                <span>Why we use information and our lawful bases</span>
              </h2>
              <p>
                The lawful basis depends on the purpose and type of information.
                Examples include:
              </p>
              <p>
                <strong>Service discovery and responding to requests:</strong>{" "}
                To show relevant diagnostic services and locations, answer
                questions and assist with enquiries. We may rely on steps
                requested before a contract, performance of a contract or
                legitimate interests where lawful and balanced against your
                rights.
              </p>
              <p>
                <strong>Registration and account administration:</strong> To
                establish appropriate patient, clinician or provider access,
                maintain security, prevent misuse and fulfil contractual
                obligations. We may rely on contract, legal obligation and
                proportionate legitimate interests as applicable.
              </p>
              <p>
                <strong>Referrals and bookings:</strong> To link the correct
                patient, examination, clinician and provider; arrange or
                coordinate appointments; send operational communications; and
                maintain accurate transaction records. Depending on the
                activity, contract, lawful consent, legal obligation and
                applicable healthcare-related processing conditions may apply.
              </p>
              <p>
                <strong>Sensitive health information:</strong> Health data is
                subject to additional protections under{" "}
                <strong>section 30 of the NDPA</strong>. We rely only on a
                condition permitted by law, such as specific, valid consent
                where required, or a relevant statutory condition for medical
                care carried out by or under the responsibility of professionals
                owing a duty of confidentiality, where that condition genuinely
                applies. We do not treat general acceptance of these Terms as
                blanket permission for unrelated processing of health
                information.
              </p>
              <p>
                <strong>Payments and financial records:</strong> To complete a
                transaction, investigate payment problems, make provider
                settlements where applicable and comply with tax, accounting,
                anti-fraud or other legal requirements. The relevant bases may
                include contract, legal obligation and legitimate interests.
              </p>
              <p>
                <strong>Safety, security and fraud prevention:</strong> To
                protect accounts, investigate misuse, safeguard patient
                information, keep audit records and respond to incidents. We
                rely on legal obligation, legitimate interests or another
                applicable lawful basis, using proportionate safeguards.
              </p>
              <p>
                <strong>Service communications:</strong> To send confirmations,
                referral notifications, payment receipts, appointment reminders
                and report-ready notifications that are necessary to the
                service, through an appropriate supported channel.
              </p>
              <p>
                <strong>Service improvement and analytics:</strong> To
                understand performance and improve the Platform using minimal,
                aggregated or de-identified information where practicable. Where
                non-essential cookies or similar tracking tools are used, we
                request the consent required under applicable rules.
              </p>
              <p>
                <strong>Marketing:</strong> To send optional promotions or
                newsletters where permitted and with the required consent or
                other lawful basis. You can opt out of direct marketing at any
                time.
              </p>
              <p>
                We assess the necessary purpose, lawful basis, data minimisation
                and relevant confidentiality protections before processing
                sensitive personal information.
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-6">
              <h2>
                <span className="lg-n">6</span>
                <span>How referral information moves through ResQ</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">6.1.</span>
                <span className="lg-pt">
                  When a clinician creates a referral using RefByResQ, the data
                  may include the patient's identity and contact details, the
                  requested examination, body part, contrast instruction,
                  clinical notes or other necessary referral material. The
                  referral can be linked to the patient and the relevant
                  provider through secure workflows.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">6.2.</span>
                <span className="lg-pt">
                  Depending on the configured journey, the clinician may select
                  the facility, or the patient may select a participating
                  provider after receiving the referral. A referral does not
                  automatically mean the patient has consented to every onward
                  disclosure; information should be shared only as required for
                  the authorised referral and booking.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">6.3.</span>
                <span className="lg-pt">
                  Referral links are not public records. We use appropriate
                  checks to reduce the risk of a referral being claimed, viewed
                  or altered by the wrong person. Users should avoid forwarding
                  private referral identifiers to people who do not need them.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-7">
              <h2>
                <span className="lg-n">7</span>
                <span>Patients, caregivers and booking for someone else</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">7.1.</span>
                <span className="lg-pt">
                  ResQ supports people arranging care for someone else. We
                  distinguish the <strong>patient receiving healthcare</strong>{" "}
                  from the <strong>booking contact</strong> who may handle
                  logistics, payment and appointment communications.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">7.2.</span>
                <span className="lg-pt">
                  We may disclose scheduling details to an authorised booking
                  contact when needed, but the booking role alone does not
                  establish a right to review another adult's complete medical
                  report or underlying health history. Clinical records and
                  reports are made available only to the patient or to
                  recipients with appropriate consent or legal authority.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">7.3.</span>
                <span className="lg-pt">
                  A parent, legal guardian or other authorised representative
                  may provide information and exercise certain rights where
                  applicable law permits. We take particular care with
                  information about children and people unable to provide valid
                  consent themselves.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">7.4.</span>
                <span className="lg-pt">
                  Users should provide accurate authorisation details. We may
                  withhold sensitive information or ask for further verification
                  if a claimed relationship or access request cannot be
                  established.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-8">
              <h2>
                <span className="lg-n">8</span>
                <span>Providers, clinical records and medical reports</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">8.1.</span>
                <span className="lg-pt">
                  Participating facilities may receive patient and booking
                  information reasonably necessary to assess, schedule and
                  perform a requested diagnostic service. They are responsible
                  for respecting professional confidentiality and maintaining
                  lawful clinical records.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">8.2.</span>
                <span className="lg-pt">
                  Providers may update attendance, service-delivery and
                  report-processing statuses in Rego. A provider may upload or
                  make a report available through the Platform only where
                  permitted, accurately linked to the relevant patient and
                  approved for release through the appropriate clinical
                  workflow.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">8.3.</span>
                <span className="lg-pt">
                  A medical report should be accessible only to properly
                  authorised users. ResQ does not permit booking contacts,
                  unauthorised provider personnel or unrelated clinicians to
                  obtain unrestricted access merely because they know an
                  appointment reference.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">8.4.</span>
                <span className="lg-pt">
                  A patient seeking to correct clinical findings should contact
                  the responsible healthcare professional. ResQ can assist with
                  locating or correcting administrative mistakes but must not
                  independently rewrite a clinical report or professional
                  opinion.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-9">
              <h2>
                <span className="lg-n">9</span>
                <span>When we share information</span>
              </h2>
              <p>
                We share only information relevant to a lawful purpose and the
                person's role. Recipients may include:
              </p>
              <p>
                <strong>Diagnostic providers:</strong> To evaluate and fulfil
                bookings, confirm appointments, provide preparation instructions
                and deliver reports where authorised.
              </p>
              <p>
                <strong>Referring clinicians:</strong> To create or follow a
                permitted referral and, where authorised, receive appropriate
                service-progress or report information.
              </p>
              <p>
                <strong>Patients and authorised representatives:</strong> To
                manage bookings and access permitted appointment or report
                information.
              </p>
              <p>
                <strong>Payment and financial service partners:</strong> To
                process payments, verify relevant provider bank accounts, issue
                refunds, settle payments and investigate disputes.
              </p>
              <p>
                <strong>Technology and operational service providers:</strong>{" "}
                Such as secure hosting, communications, identity verification,
                customer support, monitoring and analytics vendors acting for
                authorised purposes under appropriate safeguards and contractual
                obligations.
              </p>
              <p>
                <strong>
                  Professional advisers, regulators and authorities:
                </strong>{" "}
                Where disclosure is required by law, a valid legal process,
                protection of rights, lawful investigation or an appropriate
                public-health or safety obligation.
              </p>
              <p>
                <strong>Business successors:</strong> In a lawful merger,
                acquisition or business reorganisation, subject to appropriate
                confidentiality and data-protection safeguards.
              </p>
              <p>
                We do not regard a provider's legitimate access for an
                appointment as permission to use patient health information for
                unrelated advertising, data brokering or other incompatible
                purposes.
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-10">
              <h2>
                <span className="lg-n">10</span>
                <span>Payment and provider settlement information</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">10.1.</span>
                <span className="lg-pt">
                  When a transaction is processed, ResQ may receive the amount,
                  reference, status and other details needed to confirm payment,
                  issue records and handle disputes. Payment providers may
                  independently process account or card information under their
                  own notices and legal duties.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">10.2.</span>
                <span className="lg-pt">
                  When a provider supplies bank details through Rego, the
                  information is used for verification and payout-related
                  administration where such features are supported. Authorised
                  payment or banking partners may receive what is necessary for
                  those tasks.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">10.3.</span>
                <span className="lg-pt">
                  We limit access to financial information based on the relevant
                  payment or business role and retain records as required for
                  legal, accounting, fraud-prevention and dispute-resolution
                  purposes.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-11">
              <h2>
                <span className="lg-n">11</span>
                <span>Appointment communications and messaging</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">11.1.</span>
                <span className="lg-pt">
                  We may communicate essential service information, including
                  booking requests, confirmation, payment instructions,
                  appointment changes and report availability, through the
                  supported email, SMS, in-platform or other messaging channels
                  associated with the transaction.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">11.2.</span>
                <span className="lg-pt">
                  Where messaging occurs through an external channel, its
                  operator may process message metadata under its own terms. We
                  seek to minimise sensitive medical detail in notifications,
                  particularly on channels where a device, inbox or phone number
                  may be shared.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">11.3.</span>
                <span className="lg-pt">
                  A report-ready notification is not necessarily the report
                  itself. Access to sensitive report content may require a
                  secure login, verified link or other authorisation.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">11.4.</span>
                <span className="lg-pt">
                  You may opt out of marketing without losing essential
                  operational communications required for a booking or
                  account-security purpose.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-12">
              <h2>
                <span className="lg-n">12</span>
                <span>Cookies, analytics and similar technologies</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">12.1.</span>
                <span className="lg-pt">
                  Necessary cookies or similar technologies may be used for
                  security, session continuity, authentication, accessibility
                  and other core functions, subject to applicable law.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">12.2.</span>
                <span className="lg-pt">
                  <strong>
                    Non-essential analytics, advertising or preference-tracking
                    tools will be subject to the affirmative choice required by
                    law.
                  </strong>{" "}
                  Where used, we provide a clear and accessible cookie choice
                  and a method to withdraw consent. Refusing non-essential
                  cookies should not prevent the use of essential service
                  functions.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">12.3.</span>
                <span className="lg-pt">
                  The Nigeria Data Protection Act General Application and
                  Implementation Directive (GAID) 2025 addresses cookies and
                  other tracking tools. We do not treat continued browsing or
                  inactivity as automatic consent to non-essential tracking.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">12.4.</span>
                <span className="lg-pt">
                  Users may also manage browser-level cookie settings, but those
                  controls do not replace any consent mechanism that ResQ must
                  provide.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-13">
              <h2>
                <span className="lg-n">13</span>
                <span>Location information</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">13.1.</span>
                <span className="lg-pt">
                  You may search using a location you type, such as a city or
                  area. This helps match facilities to the location relevant to
                  the patient, which may be different from the booking contact's
                  own location.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">13.2.</span>
                <span className="lg-pt">
                  Precise device location is requested only when the user
                  chooses to permit it and where the feature is supported.
                  Permission can be changed in device or browser settings. We do
                  not require precise device location merely to browse the
                  service catalogue.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-14">
              <h2>
                <span className="lg-n">14</span>
                <span>
                  Children's information and other vulnerable patients
                </span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">14.1.</span>
                <span className="lg-pt">
                  Certain diagnostic services may involve children or persons
                  lacking legal capacity. A lawful parent, guardian or
                  authorised representative may assist with booking and
                  information handling, subject to applicable law and the
                  responsibilities of the treating provider.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">14.2.</span>
                <span className="lg-pt">
                  We take special care with the lawful basis, consent or other
                  authority, access controls and disclosure of a child's or
                  vulnerable patient's information. A general account
                  relationship does not override mandatory confidentiality or
                  patient-protection duties.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-15">
              <h2>
                <span className="lg-n">15</span>
                <span>International transfers and third-party technology</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">15.1.</span>
                <span className="lg-pt">
                  Some approved technology or operational service providers may
                  process information outside Nigeria. We assess cross-border
                  transfers under the NDPA and applicable directives and use an
                  appropriate lawful transfer basis, safeguards and contractual
                  controls where required.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">15.2.</span>
                <span className="lg-pt">
                  We consider the nature and sensitivity of health information
                  before allowing a transfer. A destination country's laws may
                  differ from Nigeria's, but a transfer should not remove the
                  protections and individual rights required under applicable
                  Nigerian law.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">15.3.</span>
                <span className="lg-pt">
                  Where international transfer information must be provided for
                  a specific processing arrangement, we will make that
                  information available through the relevant privacy notice or
                  contact process.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-16">
              <h2>
                <span className="lg-n">16</span>
                <span>Retention and deletion</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">16.1.</span>
                <span className="lg-pt">
                  We retain personal information only for as long as reasonably
                  necessary for the relevant purpose, including fulfilment of an
                  appointment or referral, secure access to records, legal and
                  professional recordkeeping, financial reconciliation,
                  complaints, security investigations and the establishment or
                  defence of legal claims.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">16.2.</span>
                <span className="lg-pt">
                  Different categories have different retention considerations:
                  (a) temporary search and session data are kept only as needed
                  for their purpose; (b) booking and referral records may need
                  to remain available for legitimate service and legal
                  obligations; (c) clinical records and reports may be subject
                  to healthcare-specific duties applicable to the responsible
                  provider; (d) payment records may be subject to accounting,
                  regulatory and dispute periods; and (e) security logs may be
                  retained for appropriate risk management.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">16.3.</span>
                <span className="lg-pt">
                  When retention is no longer justified, we delete, anonymise or
                  otherwise securely dispose of information as appropriate. A
                  valid deletion request does not override records that must
                  lawfully be retained, but the person should be told the
                  applicable reason for continued retention where required.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">16.4.</span>
                <span className="lg-pt">
                  ResQ and an independent clinical provider may retain different
                  records for different lawful purposes. Removing an account
                  from ResQ does not automatically erase a provider's legally
                  required clinical records.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-17">
              <h2>
                <span className="lg-n">17</span>
                <span>How we protect information</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">17.1.</span>
                <span className="lg-pt">
                  We use and seek to maintain technical and organisational
                  safeguards proportionate to the risks of processing personal
                  information, including access controls, confidentiality
                  practices, secure authentication, limited permissions,
                  security monitoring, appropriate vendor due diligence and
                  incident response procedures.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">17.2.</span>
                <span className="lg-pt">
                  We apply additional attention to patient data and report
                  access, including separating booking logistics from clinical
                  permissions where appropriate. Security controls are reviewed
                  and improved in response to identified risks.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">17.3.</span>
                <span className="lg-pt">
                  No digital system can be guaranteed completely secure. If you
                  believe your account, referral link or sensitive information
                  has been exposed, notify ResQ promptly through the official
                  support channel.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-18">
              <h2>
                <span className="lg-n">18</span>
                <span>Personal data incidents</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">18.1.</span>
                <span className="lg-pt">
                  We investigate suspected unauthorised access, loss or misuse
                  of personal information and take reasonable steps to contain
                  and remediate incidents.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">18.2.</span>
                <span className="lg-pt">
                  Where a personal data breach meets statutory notification
                  thresholds, we will notify the Nigeria Data Protection
                  Commission and affected persons in accordance with the NDPA
                  and applicable directives, including the relevant notification
                  deadlines and content requirements.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">18.3.</span>
                <span className="lg-pt">
                  Where an independent diagnostic provider is responsible for a
                  clinical record incident, it may have direct legal
                  responsibilities; ResQ will cooperate where its systems or
                  processing are involved.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-19">
              <h2>
                <span className="lg-n">19</span>
                <span>Your privacy rights</span>
              </h2>
              <p>
                Subject to applicable legal conditions and exceptions, you may
                have the right to:
              </p>
              <p>
                (a) know whether and why we process your personal information
                and request access to relevant information;
              </p>
              <p>
                (b) request correction of inaccurate, incomplete or outdated
                information;
              </p>
              <p>
                (c) request erasure or restriction of processing where legally
                applicable;
              </p>
              <p>
                (d) withdraw consent where consent is the lawful basis for a
                processing activity, without affecting prior lawful processing;
              </p>
              <p>
                (e) object to processing based on legitimate interests in
                appropriate circumstances and object at any time to processing
                for direct marketing;
              </p>
              <p>
                (f) obtain a portable copy of eligible information where
                required by law;
              </p>
              <p>
                (g) challenge certain significant decisions based solely on
                automated processing and request the safeguards or human
                intervention required by law; and
              </p>
              <p>
                (h) lodge a complaint with the{" "}
                <strong>Nigeria Data Protection Commission</strong> or seek an
                appropriate legal remedy.
              </p>
              <p>
                You may exercise these rights by contacting ResQ through the
                privacy/support contact route described below. We may ask for
                information necessary to verify identity or legal authority
                before acting on a request involving sensitive personal data. We
                will respond within the time required by applicable law and
                explain any lawful reason why a request cannot be fulfilled in
                full.
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-20">
              <h2>
                <span className="lg-n">20</span>
                <span>Automated processing and recommendations</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">20.1.</span>
                <span className="lg-pt">
                  Search tools may suggest service names, recognised synonyms,
                  matching providers or other discovery options. These functions
                  help users navigate the catalogue; they are not autonomous
                  medical diagnosis or treatment decisions.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">20.2.</span>
                <span className="lg-pt">
                  We do not intend to use solely automated decisions with
                  legally or similarly significant effects about individuals
                  without a lawful basis and the safeguards required by the
                  NDPA. Where an automated decision is used in such a context,
                  affected individuals may have rights to information, review
                  and human intervention.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-21">
              <h2>
                <span className="lg-n">21</span>
                <span>Marketing, preferences and choices</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">21.1.</span>
                <span className="lg-pt">
                  Optional newsletters, campaigns or promotions are separate
                  from essential booking communications. You may opt out using
                  the unsubscribe facility or the relevant support route.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">21.2.</span>
                <span className="lg-pt">
                  Where consent is required for particular processing, we will
                  seek a specific and informed choice. Withdrawing consent does
                  not necessarily require us to delete records we are obliged to
                  retain or stop processing that lawfully relies on a different
                  basis.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">21.3.</span>
                <span className="lg-pt">
                  You can search manually by location, decline optional
                  device-location access and, where applicable, reject
                  non-essential cookies while still accessing core public
                  functions.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-22">
              <h2>
                <span className="lg-n">22</span>
                <span>Privacy complaints and how to reach us</span>
              </h2>
              <p>
                <strong>Data controller / Platform operator:</strong> MedResQ
                Healthcare, trading as ResQ Health Africa
              </p>
              <p>
                <strong>Official website:</strong>
                <a
                  href="https://www.resqhealth.africa"
                  target="_blank"
                  rel="noopener"
                >
                  https://www.resqhealth.africa
                </a>
              </p>
              <p>
                <strong>Privacy and data-subject requests:</strong> Use the
                official Contact Us or Help Centre channel published on the
                website and identify the request as a privacy or data-protection
                matter.
              </p>
              <p>
                <strong>Regulator:</strong> Nigeria Data Protection Commission
                (NDPC),{" "}
                <a href="https://ndpc.gov.ng" target="_blank" rel="noopener">
                  https://ndpc.gov.ng
                </a>
              </p>
              <p>
                We encourage you to bring a concern to us so we can investigate,
                but you are not required to exhaust an internal complaints
                process before exercising any right to approach the Commission
                or a court where the law permits.
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-23">
              <h2>
                <span className="lg-n">23</span>
                <span>Changes to this Policy</span>
              </h2>
              <p>
                We may update this Policy as the Platform, legal requirements,
                service providers or data practices change. The updated
                effective date will appear at the top of the published policy.
                If a change materially affects how personal information is
                processed, we will provide any further notice or seek any
                renewed consent that applicable law requires.
              </p>
            </section>
            <section className="lg-s" id="lg-privacy-24">
              <h2>
                <span className="lg-n">24</span>
                <span>Applicable legal framework</span>
              </h2>
              <p>
                This Policy is intended to be interpreted consistently with the{" "}
                <strong>Nigeria Data Protection Act, 2023</strong>, the{" "}
                <strong>
                  Nigeria Data Protection Act General Application and
                  Implementation Directive (GAID) 2025
                </strong>
                , applicable healthcare confidentiality duties under the{" "}
                <strong>National Health Act, 2014</strong>, and other relevant
                Nigerian law. It does not reduce privacy rights or legal duties
                that cannot lawfully be waived.
              </p>
            </section>
            <div className="lg-end">
              <div>
                <h2>Questions about this Policy?</h2>
                <p>Our Help Centre has the ways to reach the ResQ team.</p>
              </div>
              <a
                className="rq-btn rq-btn--primary"
                href="/help-centre"
                onClick={view.nav}
              >
                Go to Help Centre
              </a>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
