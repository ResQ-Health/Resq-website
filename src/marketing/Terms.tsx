import { Fragment } from "react";
import { rows, type MarketingView } from "./view";

export function Terms({ view }: { view: MarketingView }) {
  return (
    <main id="top" className="pv bl lg">
      <section className="lg-hero">
        <div className="bl-blob b1" aria-hidden="true"></div>
        <div className="bl-blob b2" aria-hidden="true"></div>
        <div className="wrap lg-hg">
          <span className="eyebrow">LEGAL</span>
          <h1 className="h1 bl-h1">Terms of Service</h1>
          <p className="lead bl-lead">
            MedResQ Healthcare, trading as ResQ Health Africa
          </p>
          <div className="lg-meta">
            <span className="lg-pill">Effective 6 December 2026</span>
            <a className="lg-sw" href="/privacy" onClick={view.nav}>
              Read the Privacy Policy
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
                These Terms of Service ("Terms") explain the rules for using the
                ResQ Health Africa website and the connected ResQ, RefByResQ and
                Rego platforms (together, the "Platform"). They cover visitors,
                patients, people arranging appointments for others, clinicians,
                and diagnostic service providers. Please read them carefully
                before using the Platform or making a booking.
              </p>
              <p>
                The Platform helps people discover diagnostic services, find
                participating centres, create or receive referrals, request or
                arrange appointments, and follow parts of the diagnostic service
                journey. The medical examination itself is ordinarily delivered
                by an independent healthcare provider, not by the Platform.
              </p>
            </div>
            <section className="lg-s" id="lg-terms-1">
              <h2>
                <span className="lg-n">1</span>
                <span>Who we are and the scope of these Terms</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">1.1.</span>
                <span className="lg-pt">
                  The Platform is operated under the trading name{" "}
                  <strong>ResQ Health Africa</strong> by{" "}
                  <strong>MedResQ Healthcare</strong> ("ResQ", "we", "our" or
                  "us"). The official public website is{" "}
                  <strong>https://www.resqhealth.africa</strong>.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">1.2.</span>
                <span className="lg-pt">
                  "ResQ" refers to the patient-facing website and discovery and
                  booking experience. "RefByResQ" refers to the clinician
                  referral service. "Rego" refers to the provider-facing service
                  management platform. These names may be used on distinct
                  websites, portals or subdomains but form part of the Platform
                  for the purposes of these Terms when operated by ResQ.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">1.3.</span>
                <span className="lg-pt">
                  Specific booking terms, consent forms, pricing disclosures,
                  provider agreements, clinician agreements or other policies
                  presented at a relevant transaction may supplement these
                  Terms. Where a specifically accepted commercial agreement
                  governs an issue concerning a provider or clinician, that
                  agreement governs that issue; it does not reduce a patient's
                  mandatory legal rights.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-2">
              <h2>
                <span className="lg-n">2</span>
                <span>Acceptance, eligibility and authority</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">2.1.</span>
                <span className="lg-pt">
                  By accessing, browsing or using the Platform, creating an
                  account, making a booking or submitting a referral, you agree
                  to these Terms to the extent permitted by applicable law. A
                  person using a guest booking journey must also review and
                  accept the terms presented before completing a transaction.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">2.2.</span>
                <span className="lg-pt">
                  You must provide accurate information and be legally capable
                  of entering the relevant transaction. A person using the
                  Platform on behalf of an organisation represents that they are
                  authorised to act for it.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">2.3.</span>
                <span className="lg-pt">
                  A parent, legal guardian or otherwise authorised
                  representative may arrange an appointment for a child or
                  another person who needs assistance, where permitted by law.
                  The patient remains the person receiving the medical service
                  and retains the applicable rights over their health
                  information.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">2.4.</span>
                <span className="lg-pt">
                  Clinicians and providers must hold the registrations,
                  professional qualifications, licences, permissions and
                  authorisations required to perform their activities. ResQ may
                  request evidence and may restrict access while verification is
                  pending or if verification is unsuccessful.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-3">
              <h2>
                <span className="lg-n">3</span>
                <span>What ResQ does and does not do</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">3.1.</span>
                <span className="lg-pt">
                  ResQ provides technology for service information, provider
                  discovery, referrals, booking coordination, payment-related
                  workflows, appointment communications and, where supported,
                  report availability or delivery.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">3.2.</span>
                <span className="lg-pt">
                  Unless a service is expressly identified as being provided
                  directly by ResQ through properly qualified personnel,{" "}
                  <strong>
                    ResQ is not the diagnostic centre, examining clinician,
                    radiologist, pathologist or treating medical practitioner
                  </strong>
                  . Participating providers are responsible for the clinical
                  services they deliver, including professional judgement,
                  clinical suitability, patient consent, safety, equipment,
                  interpretation and the content and release of medical reports.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">3.3.</span>
                <span className="lg-pt">
                  General information on the Platform is educational and is not
                  a diagnosis, prescription, guarantee of clinical suitability
                  or substitute for advice from a qualified healthcare
                  professional. Do not choose an imaging examination solely on
                  the basis of website content if clinical advice is needed.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">3.4.</span>
                <span className="lg-pt">
                  <strong>
                    The Platform is not an emergency-response service.
                  </strong>{" "}
                  If you or another person may need urgent medical attention,
                  seek immediate assistance from an appropriate emergency
                  service or medical facility rather than relying on a routine
                  booking, referral, chat or support channel.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-4">
              <h2>
                <span className="lg-n">4</span>
                <span>Access, guest use and accounts</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">4.1.</span>
                <span className="lg-pt">
                  Visitors may browse available services and participating
                  providers without an account. ResQ also supports guest patient
                  journeys where offered. A booking may nevertheless require
                  sufficient identity, contact, patient and payment information
                  to arrange the service and meet applicable obligations.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">4.2.</span>
                <span className="lg-pt">
                  Where you register, you are responsible for keeping
                  credentials and security codes confidential and for promptly
                  telling ResQ if an account or referral link may have been
                  compromised. You must not attempt to use another person's
                  credentials or access their health information without
                  authorisation.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">4.3.</span>
                <span className="lg-pt">
                  Patient and clinician accounts may use a shared authentication
                  service with distinct, fixed roles. Provider access to Rego
                  uses a separate business authentication journey. An account
                  does not automatically confer the permissions of another role.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">4.4.</span>
                <span className="lg-pt">
                  You must keep account details accurate. ResQ may require
                  additional verification before providing access to sensitive
                  information, changing important account details or accepting a
                  high-risk instruction.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-5">
              <h2>
                <span className="lg-n">5</span>
                <span>Services, listings and search results</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">5.1.</span>
                <span className="lg-pt">
                  Diagnostic service names, categories, body parts, contrast
                  requirements, descriptions, prices, preparation information
                  and provider details are intended to help users locate
                  relevant services. They may be supplied or updated by
                  participating providers and can change.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">5.2.</span>
                <span className="lg-pt">
                  A broad category such as "MRI" does not mean that a facility
                  offers every MRI examination, contrast variation or
                  preparation pathway. Users should confirm that the exact
                  requested examination is shown and that the facility can
                  perform it before attending.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">5.3.</span>
                <span className="lg-pt">
                  Search results, distance estimates, availability indications,
                  reviews and rankings do not constitute medical endorsements or
                  guarantees of immediate service. Any paid promotion or other
                  material basis of ranking should be identified where
                  applicable.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">5.4.</span>
                <span className="lg-pt">
                  ResQ may correct inaccurate listings and may remove a service
                  or provider where required by safety, quality, legal or
                  operational concerns. We will not deliberately substitute a
                  clinically different procedure without an appropriate,
                  informed confirmation process.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-6">
              <h2>
                <span className="lg-n">6</span>
                <span>Clinician referrals through RefByResQ</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">6.1.</span>
                <span className="lg-pt">
                  A verified clinician may use RefByResQ to create and manage
                  referrals within the permissions granted to their account. A
                  referral may allow the clinician to choose a participating
                  facility or allow the patient to select a facility, depending
                  on the referral journey and available services.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">6.2.</span>
                <span className="lg-pt">
                  The referring clinician is responsible for the clinical
                  appropriateness of the request, the accuracy of the
                  examination and patient details entered, and obtaining any
                  consent or other lawful authority required to make and share
                  the referral.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">6.3.</span>
                <span className="lg-pt">
                  A referral is not itself a confirmed appointment, a guarantee
                  of provider acceptance or evidence that a scan has been paid
                  for. Where the patient chooses a facility, booking and payment
                  may occur later.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">6.4.</span>
                <span className="lg-pt">
                  Referral links or identifiers must not be published, shared
                  casually or used to access another person's records. ResQ may
                  require identity checks before allowing a referral to be
                  resumed, linked to an account or used to view sensitive
                  content.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">6.5.</span>
                <span className="lg-pt">
                  A clinician's ability to view appointment status or medical
                  reports is governed by the clinical relationship, applicable
                  law, patient permissions and the features actually available
                  on the Platform. A referral does not automatically grant
                  unrestricted access to a patient's results.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-7">
              <h2>
                <span className="lg-n">7</span>
                <span>Booking requests, acceptance and appointment status</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">7.1.</span>
                <span className="lg-pt">
                  A booking begins when a patient or authorised booking contact
                  selects a service and provider, provides necessary details and
                  submits the booking or request. The applicable provider's
                  confirmation policy determines whether a slot can be confirmed
                  automatically or requires manual acceptance.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">7.2.</span>
                <span className="lg-pt">
                  <strong>
                    Submitting a request or making a payment does not always
                    mean the appointment is confirmed.
                  </strong>{" "}
                  Confirmation occurs only when ResQ or the provider
                  communicates a confirmed appointment under the applicable
                  workflow.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">7.3.</span>
                <span className="lg-pt">
                  If the provider declines, is unavailable or cannot offer the
                  exact examination, we may help present an alternative service
                  provider or appointment. An alternative will not be charged or
                  substituted without the appropriate user's agreement.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">7.4.</span>
                <span className="lg-pt">
                  Appointment communications may contain distinct milestones,
                  including request received, awaiting payment, pending provider
                  response, confirmed, rejected, rescheduled, cancelled,
                  attended, completed, report processing, report ready and
                  report delivered. Some milestones may be displayed differently
                  in the patient interface. Only the applicable status shown in
                  the booking record is authoritative for the Platform workflow.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">7.5.</span>
                <span className="lg-pt">
                  Patients should review appointment date, location, provider
                  requirements and preparation instructions. Providers remain
                  responsible for clinical scheduling suitability and making
                  reasonable updates when a booked service cannot be performed
                  as arranged.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-8">
              <h2>
                <span className="lg-n">8</span>
                <span>Prices, payments and financial transactions</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">8.1.</span>
                <span className="lg-pt">
                  The total amount payable for a booking, including any
                  disclosed service fees, taxes and applicable charges, should
                  be displayed before payment is authorised. Service prices may
                  vary by facility, body part, procedure, contrast requirement,
                  timing or other clearly disclosed factors.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">8.2.</span>
                <span className="lg-pt">
                  Payments may be processed through independent payment service
                  providers. Their processing terms may apply to the payment
                  transaction. ResQ and participating facilities will provide
                  appropriate receipts or payment records as required by law and
                  the relevant payment arrangement.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">8.3.</span>
                <span className="lg-pt">
                  A payment may be linked to a booking awaiting provider
                  acceptance. Where a paid booking is rejected, cannot be
                  fulfilled or is materially changed, the patient will be
                  informed of the available lawful refund or rebooking options.
                  Funds must not be silently applied to a different facility or
                  examination.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">8.4.</span>
                <span className="lg-pt">
                  Provider settlements, platform commissions, transaction
                  charges and payout arrangements are governed by the provider's
                  separately accepted commercial terms and disclosures. A
                  statement about subscription-free access to Rego should not be
                  interpreted as a promise that all processing, transaction or
                  other commercial charges are absent.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">8.5.</span>
                <span className="lg-pt">
                  An error in a displayed price does not permit ResQ or a
                  provider to impose a higher amount after payment without the
                  customer's agreement. Where the parties cannot agree to a
                  corrected price, a legally appropriate cancellation and refund
                  remedy will be offered.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-9">
              <h2>
                <span className="lg-n">9</span>
                <span>Cancellations, rescheduling, no-shows and refunds</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">9.1.</span>
                <span className="lg-pt">
                  A patient may request cancellation or rescheduling using the
                  available Platform process or published support channel. The
                  options and any properly disclosed, reasonable charge depend
                  on the booking status, provider policy, service stage and
                  applicable law.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">9.2.</span>
                <span className="lg-pt">
                  Any material cancellation charge or restriction will be
                  brought to the customer's attention before the relevant
                  booking is concluded. No term in these Terms removes a
                  consumer's mandatory right to a refund, remedy or fair
                  treatment under the{" "}
                  <strong>
                    Federal Competition and Consumer Protection Act, 2018
                  </strong>{" "}
                  or other applicable law.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">9.3.</span>
                <span className="lg-pt">
                  If a provider rejects a booking after payment, cancels without
                  delivering the service, or is unable to perform the booked
                  examination, ResQ will facilitate the relevant refund or
                  alternative arrangement in accordance with the payment
                  structure, applicable terms and mandatory consumer
                  protections.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">9.4.</span>
                <span className="lg-pt">
                  Where a patient does not attend a confirmed appointment, any
                  no-show consequences must be reasonable, supported by the
                  disclosed policy and distinguishable from cancellation by the
                  provider. Once a clinical examination has begun, cancellation
                  may require separate operational and clinical handling.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">9.5.</span>
                <span className="lg-pt">
                  ResQ may need to investigate disputed charges, duplicate
                  payments, card reversals, refunds, partially delivered
                  services and other exceptional cases. We will provide a
                  reasonable complaint channel and will not treat a payment
                  status as conclusive proof that a clinical service was
                  completed.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-10">
              <h2>
                <span className="lg-n">10</span>
                <span>Attending appointments and receiving reports</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">10.1.</span>
                <span className="lg-pt">
                  The healthcare provider may require a referral,
                  identification, medical questionnaire, safety screening,
                  informed consent or other clinically appropriate information
                  before performing an examination. The provider may reschedule
                  or decline a procedure for legitimate safety or clinical
                  reasons, subject to applicable law and fair treatment of the
                  patient.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">10.2.</span>
                <span className="lg-pt">
                  Preparation requirements may depend on the exact examination.
                  General advice on a service page does not override
                  instructions given by the examining facility or treating
                  clinician.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">10.3.</span>
                <span className="lg-pt">
                  A provider is responsible for producing, interpreting,
                  approving and releasing clinical reports in accordance with
                  its professional duties. A status such as "Report Ready" must
                  not be treated as meaning that a clinically approved report is
                  available for release unless the underlying provider workflow
                  supports it.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">10.4.</span>
                <span className="lg-pt">
                  Reports and clinical information may be accessible through the
                  Platform where the provider has supplied them and appropriate
                  authorisation has been established. ResQ does not guarantee a
                  universal report turnaround time unless expressly stated for a
                  particular service.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">10.5.</span>
                <span className="lg-pt">
                  If a report appears inaccurate, incomplete or relates to the
                  wrong person, contact the relevant provider and ResQ support
                  promptly. Clinical corrections must be made through the
                  appropriate healthcare professional and record-control
                  process.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-11">
              <h2>
                <span className="lg-n">11</span>
                <span>
                  Booking for someone else and patient confidentiality
                </span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">11.1.</span>
                <span className="lg-pt">
                  A person arranging an appointment for another individual must
                  have a lawful basis and appropriate authority to provide that
                  person's information and manage the booking. Do not submit
                  another person's details without the permission or legal
                  authority required in the circumstances.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">11.2.</span>
                <span className="lg-pt">
                  The patient and the booking contact are not necessarily the
                  same person. ResQ may provide booking logistics to the
                  authorised contact while restricting clinical results or
                  detailed health information to the patient and other legally
                  authorised recipients.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">11.3.</span>
                <span className="lg-pt">
                  In particular, booking an appointment for another adult does
                  not automatically give the booking contact access to that
                  adult's diagnostic report. Additional consent or authority may
                  be required.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-12">
              <h2>
                <span className="lg-n">12</span>
                <span>Additional responsibilities of providers using Rego</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">12.1.</span>
                <span className="lg-pt">
                  A participating provider must maintain the licences,
                  registrations, approvals, trained staff and standards required
                  for the diagnostic services it offers and comply with
                  applicable professional, health, safety, confidentiality and
                  consumer-protection duties.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">12.2.</span>
                <span className="lg-pt">
                  The provider must keep its public service catalogue, procedure
                  and body-part descriptions, published prices, business hours,
                  relevant availability, booking rules and facility details
                  materially accurate.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">12.3.</span>
                <span className="lg-pt">
                  The provider is responsible for timely action on booking
                  requests, fair appointment management, patient safety, proper
                  examination and informed consent, truthful service statuses,
                  appropriately authorised report release and lawful handling of
                  patient records.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">12.4.</span>
                <span className="lg-pt">
                  Provider staff must access only the patient information
                  necessary for their assigned duties. The provider must
                  promptly remove access for departing personnel and report
                  suspected misuse or security incidents affecting Platform
                  information.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">12.5.</span>
                <span className="lg-pt">
                  Providers must not manipulate service listings, fabricate
                  reviews, advertise examinations they cannot perform,
                  misrepresent credentials, charge undisclosed amounts or use
                  patient contact data obtained through ResQ for unrelated
                  marketing without a valid lawful basis.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">12.6.</span>
                <span className="lg-pt">
                  Rego is not represented as a substitute for a provider's
                  complete clinical record system, legally required records,
                  professional insurance or licensed healthcare operations.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-13">
              <h2>
                <span className="lg-n">13</span>
                <span>Additional responsibilities of clinicians</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">13.1.</span>
                <span className="lg-pt">
                  A clinician using RefByResQ must act within their professional
                  registration, competence, practice requirements and lawful
                  authority.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">13.2.</span>
                <span className="lg-pt">
                  Clinical referrals must be accurate and include only relevant
                  information. The clinician remains responsible for
                  communicating material clinical concerns and urgent follow-up
                  through appropriate professional channels.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">13.3.</span>
                <span className="lg-pt">
                  Clinicians must respect patient confidentiality, use access
                  permissions appropriately and not create misleading,
                  duplicate, fraudulent or unnecessary referrals.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">13.4.</span>
                <span className="lg-pt">
                  ResQ may suspend or end a clinician account if professional
                  verification is withdrawn or there is reasonable evidence of
                  unsafe or unauthorised use, subject to appropriate review and
                  applicable law.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-14">
              <h2>
                <span className="lg-n">14</span>
                <span>Privacy, data protection and communications</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">14.1.</span>
                <span className="lg-pt">
                  Personal information, including sensitive health information,
                  is handled under the{" "}
                  <strong>ResQ Health Africa Privacy Policy</strong>, the{" "}
                  <strong>Nigeria Data Protection Act, 2023</strong>, applicable
                  implementation directives and relevant healthcare
                  confidentiality requirements.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">14.2.</span>
                <span className="lg-pt">
                  The Platform may use contact details to send essential
                  booking, payment, referral, security and service-status
                  messages through the channels supported and selected for the
                  transaction. Marketing communications are separate and subject
                  to applicable consent and opt-out rights.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">14.3.</span>
                <span className="lg-pt">
                  Healthcare providers and clinicians may be independently
                  responsible for particular clinical records and processing
                  activities. The Privacy Policy explains these relationships,
                  the purposes of processing, information-sharing categories and
                  user rights.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-15">
              <h2>
                <span className="lg-n">15</span>
                <span>Acceptable use</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">15.1.</span>
                <span className="lg-pt">
                  You must not: (a) submit false identities, referrals, clinical
                  records or payment information; (b) access data or accounts
                  without authorisation; (c) scrape or commercially harvest
                  patient or provider information without permission; (d)
                  interfere with Platform security; (e) upload malware or
                  unlawful content; (f) impersonate a clinician or provider; or
                  (g) exploit the Platform in a way that threatens patient
                  safety or privacy.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">15.2.</span>
                <span className="lg-pt">
                  ResQ may remove harmful or unlawful content, investigate
                  suspected misuse and restrict access where reasonably
                  necessary, with regard to applicable law and the need to
                  preserve legitimate patient access to booking information.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-16">
              <h2>
                <span className="lg-n">16</span>
                <span>Intellectual property and content</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">16.1.</span>
                <span className="lg-pt">
                  ResQ and its licensors own the Platform's software, design,
                  trademarks, original editorial content and other protected
                  materials, except materials owned by healthcare providers,
                  clinicians or users.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">16.2.</span>
                <span className="lg-pt">
                  Users receive a limited, revocable, non-transferable right to
                  access and use the Platform for its intended purposes. No
                  right is granted to copy the software, commercially exploit
                  the Platform or use ResQ branding without authorisation.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">16.3.</span>
                <span className="lg-pt">
                  A user who submits content confirms they have the right to do
                  so and grants ResQ only the permissions reasonably necessary
                  to host, process, transmit and display that content for the
                  requested service, subject to privacy law and confidentiality
                  obligations. Ownership of medical reports and applicable
                  clinical records is not transferred by these Terms.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-17">
              <h2>
                <span className="lg-n">17</span>
                <span>Availability, updates and third parties</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">17.1.</span>
                <span className="lg-pt">
                  ResQ may maintain, improve or modify the Platform, and
                  services may be temporarily unavailable because of
                  maintenance, connectivity problems, partner systems or events
                  outside reasonable control.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">17.2.</span>
                <span className="lg-pt">
                  External facilities, payment processors, map providers,
                  communications services and other third parties may have their
                  own terms and legal responsibilities. ResQ does not control
                  every act or omission of these parties but remains responsible
                  for its own obligations under applicable law.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">17.3.</span>
                <span className="lg-pt">
                  We will take reasonable steps to communicate material
                  disruptions affecting confirmed appointments or important
                  access to user records when practicable.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-18">
              <h2>
                <span className="lg-n">18</span>
                <span>Responsibility and limits of liability</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">18.1.</span>
                <span className="lg-pt">
                  Each party is responsible for its own acts, omissions and
                  obligations under applicable law. Clinical providers remain
                  responsible for medical treatment, diagnostic accuracy and
                  professional services they provide. ResQ remains responsible
                  for the Platform services and commitments it undertakes.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">18.2.</span>
                <span className="lg-pt">
                  To the maximum extent permitted by law, ResQ is not liable for
                  losses arising solely from inaccurate information supplied by
                  a user or from a third-party clinical decision outside ResQ's
                  control. This does not exclude liability where the loss is
                  attributable to ResQ's own negligence, fraud,
                  misrepresentation, breach of statutory duty or other matter
                  for which liability cannot lawfully be excluded.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">18.3.</span>
                <span className="lg-pt">
                  Nothing in these Terms excludes or limits mandatory consumer
                  rights, remedies under data-protection law, or liability that
                  cannot lawfully be excluded or limited. No blanket exclusion
                  applies to unsafe or defective services or unlawful conduct.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-19">
              <h2>
                <span className="lg-n">19</span>
                <span>Suspension and termination</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">19.1.</span>
                <span className="lg-pt">
                  You may stop using the Platform or request account closure
                  through available account or support channels, subject to
                  legal record retention, outstanding appointments, legitimate
                  payment issues and necessary clinical-record obligations.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">19.2.</span>
                <span className="lg-pt">
                  ResQ may suspend or terminate access where reasonably
                  necessary for security, suspected fraud, unlawful conduct,
                  serious policy breaches or loss of required professional or
                  facility credentials. We will consider the impact on ongoing
                  appointments and lawful access to patient information.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">19.3.</span>
                <span className="lg-pt">
                  Closing an account does not automatically erase records that
                  must lawfully be retained or relieve the parties of payment,
                  privacy, confidentiality or professional obligations arising
                  before closure.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-20">
              <h2>
                <span className="lg-n">20</span>
                <span>Complaints and dispute resolution</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">20.1.</span>
                <span className="lg-pt">
                  If you have a concern about a booking, payment, privacy issue
                  or use of the Platform, contact ResQ through the official Help
                  Centre or Contact Us channel on{" "}
                  <strong>https://www.resqhealth.africa</strong>. Clinical
                  quality or report-related concerns may also need to be raised
                  with the facility or clinician that provided the service.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">20.2.</span>
                <span className="lg-pt">
                  We will seek to handle complaints fairly and in good faith. A
                  complaint that concerns a provider may require fact-finding
                  with that provider, subject to patient confidentiality and
                  applicable law.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">20.3.</span>
                <span className="lg-pt">
                  These Terms are governed by the laws of the Federal Republic
                  of Nigeria, subject to any mandatory rights and protections
                  that apply. Nothing here prevents a consumer from contacting
                  the Federal Competition and Consumer Protection Commission, a
                  data subject from complaining to the Nigeria Data Protection
                  Commission, or any person from bringing a claim before a court
                  or competent body with jurisdiction.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-21">
              <h2>
                <span className="lg-n">21</span>
                <span>Changes to these Terms</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">21.1.</span>
                <span className="lg-pt">
                  ResQ may update these Terms to reflect product changes, legal
                  requirements or changes in its operations. The date at the top
                  of the published version will be updated. Where changes
                  materially affect existing users, we will provide appropriate
                  advance notice where required and seek any renewed consent
                  that the law requires.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">21.2.</span>
                <span className="lg-pt">
                  Changes will not retrospectively remove rights that have
                  already accrued under an accepted booking or mandatory law.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-22">
              <h2>
                <span className="lg-n">22</span>
                <span>General provisions</span>
              </h2>
              <p className="lg-np">
                <span className="lg-pn">22.1.</span>
                <span className="lg-pt">
                  If a part of these Terms is unenforceable, the remainder will
                  continue to apply to the extent lawful. A failure to enforce a
                  provision immediately is not a general waiver of that
                  provision.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">22.2.</span>
                <span className="lg-pt">
                  The English-language version of these Terms governs unless
                  another version is expressly designated for a relevant
                  transaction in accordance with law.
                </span>
              </p>
              <p className="lg-np">
                <span className="lg-pn">22.3.</span>
                <span className="lg-pt">
                  These Terms, together with the transaction-specific
                  information and any separately accepted professional or
                  commercial agreements, describe the relevant contractual
                  relationship for use of the Platform.
                </span>
              </p>
            </section>
            <section className="lg-s" id="lg-terms-23">
              <h2>
                <span className="lg-n">23</span>
                <span>Contact</span>
              </h2>
              <p>
                <strong>Operator:</strong> MedResQ Healthcare, trading as ResQ
                Health Africa
              </p>
              <p>
                <strong>Website:</strong>
                <a
                  href="https://www.resqhealth.africa"
                  target="_blank"
                  rel="noopener"
                >
                  https://www.resqhealth.africa
                </a>
              </p>
              <p>
                <strong>Enquiries and complaints:</strong> Use the official
                Contact Us or Help Centre channel published on the website.
              </p>
              <p>
                <strong>Privacy matters:</strong> See the Privacy Policy for
                data-subject rights and the applicable privacy contact route.
              </p>
            </section>
            <div className="lg-end">
              <div>
                <h2>Questions about this agreement?</h2>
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
