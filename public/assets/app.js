/* ResQ Health site runtime: template renderer, state, routing. No dependencies. */
(function () {
  "use strict";
  var ROUTES = {
    home: "/",
    mri: "/services/mri",
    ct: "/services/ct-scan",
    us: "/services/ultrasound",
    xr: "/services/x-ray",
    lab: "/services/lab-tests",
    hs: "/services/health-screenings",
    prov: "/for-providers",
    clin: "/for-clinicians",
    blog: "/blog",
    help: "/help-centre",
    privacy: "/privacy",
    terms: "/terms",
    about: "/about",
  };
  var META = {
    home: {
      t: "Diagnostic Scans & Services in Nigeria | ResQ Health Africa",
      d: "Search MRI, CT, ultrasound, X-ray, lab tests and health screenings, compare diagnostic centres and send a booking request through ResQ Health.",
      u: "https://www.resqhealth.africa/",
    },
    mri: {
      t: "MRI Scans: Find Centres & Compare Prices | ResQ",
      d: "An MRI uses a strong magnet and radio waves to take detailed pictures of the inside of your body. Find a centre that offers it with ResQ Health.",
      u: "https://www.resqhealth.africa/services/mri",
    },
    ct: {
      t: "CT Scans: Find Centres & Request a Booking | ResQ",
      d: "A CT scan combines X-rays taken from many angles to build detailed cross-section images of the inside of your body. Find a centre that offers it with ResQ Health.",
      u: "https://www.resqhealth.africa/services/ct-scan",
    },
    us: {
      t: "Ultrasound Scans: Find Centres Near You | ResQ",
      d: "An ultrasound uses high-frequency sound waves to make live images of organs and tissue. Find a centre that offers it with ResQ Health.",
      u: "https://www.resqhealth.africa/services/ultrasound",
    },
    xr: {
      t: "X-ray Scans: Find Centres Near You | ResQ",
      d: "An X-ray is a quick scan that uses a small amount of radiation to take pictures of bones and some other structures. Find a centre that offers it with ResQ Health.",
      u: "https://www.resqhealth.africa/services/x-ray",
    },
    lab: {
      t: "Lab Tests: Find Centres & Request a Booking | ResQ",
      d: "Lab tests look at samples such as blood or urine to help your doctor understand your health. Find a centre that offers it with ResQ Health.",
      u: "https://www.resqhealth.africa/services/lab-tests",
    },
    hs: {
      t: "Health Screenings: Find Centres & Request a Booking | ResQ",
      d: "Health screenings are check-ups that look for signs of a problem, often before you have symptoms. Find a centre that offers it with ResQ Health.",
      u: "https://www.resqhealth.africa/services/health-screenings",
    },
    prov: {
      t: "Grow Your Diagnostic Business with Rego | ResQ",
      d: "See how diagnostic centres list services, receive booking requests and manage appointments and payments with ResQ Health and Rego.",
      u: "https://www.resqhealth.africa/for-providers",
    },
    clin: {
      t: "Diagnostic Referrals Made Easier | RefByResQ",
      d: "ResQ Health for clinicians: refer patients to diagnostic centres and keep the referral in one place.",
      u: "https://www.resqhealth.africa/for-clinicians",
    },
    blog: {
      t: "Blog: Guides to Diagnostic Scans and Tests | ResQ Health",
      d: "Plain-language guides on booking, preparing for and making sense of diagnostic scans, from the ResQ Health team.",
      u: "https://www.resqhealth.africa/blog",
    },
    help: {
      t: "Help Centre: Answers and Support | ResQ Health",
      d: "Search answers to common questions about booking requests, scans and tests, or contact the ResQ Health team by email or phone.",
      u: "https://www.resqhealth.africa/help-centre",
    },
    privacy: {
      t: "Privacy Policy | ResQ Health Africa",
      d: "How MedResQ Healthcare, trading as ResQ Health Africa, collects, uses and protects personal information.",
      u: "https://www.resqhealth.africa/privacy",
    },
    terms: {
      t: "Terms of Service | ResQ Health Africa",
      d: "The terms that apply when you use the ResQ Health Africa website and services, operated by MedResQ Healthcare.",
      u: "https://www.resqhealth.africa/terms",
    },
    about: {
      t: "About ResQ Health | Diagnostic Care Made Simpler",
      d: "ResQ Health makes finding diagnostic care simpler, clearer and more connected for patients, clinicians and diagnostic centres.",
      u: "https://www.resqhealth.africa/about",
    },
  };
  var TPL =
    '\n\n<div class="vpw {{ wrapCls }}" onKeyDown="{{ keys }}"><div class="vpf" style="width: {{ vpW }}"><div class="vpi">\n<header class="nav">\n<template data-if="ddOpen"><div class="dd-back" onClick="{{ closeAll }}" aria-hidden="true"></div></template>\n<div class="wrap">\n<div class="nav-in">\n<a class="nav-logo" href="/" onClick="{{ nav }}" aria-label="ResQ Health home"><img src="/assets/img/resq-logo.svg" alt="ResQ Health"></a>\n<nav class="nav-links" aria-label="Main">\n<div class="dd mega"><button type="button" aria-haspopup="true" aria-expanded="{{ svcOpen }}" onClick="{{ toggleSvc }}">Services <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="{{ svcClass }} mega-p"><div class="mg2"><div class="mg-rail" role="group" aria-label="Service groups"><template data-for="mgTabs" data-as="o"><button type="button" class="mg-tab {{ o.cls }}" aria-pressed="{{ o.on }}" onMouseEnter="{{ o.go }}" onFocus="{{ o.go }}" onClick="{{ o.go }}"><span class="mg-tt"><b>{{ o.t }}</b><small>{{ o.d }}</small></span><svg class="mg-ar" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></template></div><div class="mg-body"><template data-if="mgScan"><div><p class="mg-lead"><b>Scans and imaging</b><span>See what is happening inside the body.</span></p><div class="mg-grid"><a class="mg-c" href="/services/mri" onClick="{{ nav }}"><span class="mg-ph art" style="background:#E6FAFA"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><rect x=\'6\' y=\'9\' width=\'36\' height=\'28\' rx=\'12\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.2\'/><circle cx=\'24\' cy=\'23\' r=\'7\' fill=\'#59EBE9\' stroke=\'#181962\' stroke-width=\'2.2\'/><path d=\'M12 42h24\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></svg></span><span class="mg-ct"><b>MRI scans</b><small>Detailed images of organs and soft tissue</small></span></a><a class="mg-c" href="/services/ct-scan" onClick="{{ nav }}"><span class="mg-ph art" style="background:#E8F5FB"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx=\'24\' cy=\'22\' r=\'15\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.2\'/><circle cx=\'24\' cy=\'22\' r=\'7\' fill=\'#24A0E3\' stroke=\'#181962\' stroke-width=\'2.2\'/><path d=\'M10 42h28\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></svg></span><span class="mg-ct"><b>CT scans</b><small>Cross-sectional images using X-rays</small></span></a><a class="mg-c" href="/services/ultrasound" onClick="{{ nav }}"><span class="mg-ph art" style="background:#FBEFFD"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><rect x=\'18\' y=\'6\' width=\'12\' height=\'16\' rx=\'6\' fill=\'#F998FF\' stroke=\'#181962\' stroke-width=\'2.2\'/><path d=\'M10 32q14-12 28 0M5 41q19-17 38 0\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></svg></span><span class="mg-ct"><b>Ultrasound</b><small>Imaging using sound waves</small></span></a><a class="mg-c" href="https://resq-patient.vercel.app/search"><span class="mg-ph art" style="background:#FFEFF9"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d=\'M24 40C10 30 7 22 8 17a8 8 0 0116-3 8 8 0 0116 3c1 5-2 13-16 23z\' fill=\'#F998FF\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linejoin=\'round\'/><path d=\'M13 24h6l3-6 4 11 3-5h6\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></svg></span><span class="mg-ct"><b>Echocardiograms</b><small>Ultrasound images of the heart</small></span></a><a class="mg-c" href="https://resq-patient.vercel.app/search"><span class="mg-ph art" style="background:#F3EBFB"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d=\'M8 14h32\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/><path d=\'M12 14c0 12 4 22 12 22s12-10 12-22\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linejoin=\'round\'/><circle cx=\'24\' cy=\'28\' r=\'4\' fill=\'#B44FD5\' stroke=\'#181962\' stroke-width=\'2.2\'/></svg></span><span class="mg-ct"><b>Mammograms</b><small>X-ray imaging of the breast</small></span></a><a class="mg-c" href="https://resq-patient.vercel.app/search"><span class="mg-ph art" style="background:#E8F5FB"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d=\'M24 8c9 0 15 6 15 13 0 9-7 18-15 18S9 30 9 21C9 14 15 8 24 8z\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.2\'/><circle cx=\'24\' cy=\'24\' r=\'6\' fill=\'#59EBE9\' stroke=\'#181962\' stroke-width=\'2.2\'/><path d=\'M24 39v5\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></svg></span><span class="mg-ct"><b>Prostate scans</b><small>Imaging of the prostate gland</small></span></a></div><p class="mg-foot"><span>Not sure which service is right for you? <a href="#search" onClick="{{ navHelp }}">Get help</a></span><a class="mg-all" href="https://resq-patient.vercel.app/search">View all other services <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></p></div></template><template data-if="mgTest"><div><p class="mg-lead"><b>Tests and check-ups</b><span>Check how your body is doing, from a single test to a wider screen.</span></p><div class="mg-grid"><a class="mg-c" href="/services/lab-tests" onClick="{{ nav }}"><span class="mg-ph art" style="background:#E6FAFA"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d=\'M19 6h10M21 6v14L11 38a3 3 0 003 5h20a3 3 0 003-5L27 20V6\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linejoin=\'round\' stroke-linecap=\'round\'/><path d=\'M15 33h18l3 6a2 2 0 01-2 3H14a2 2 0 01-2-3z\' fill=\'#59EBE9\'/><circle cx=\'22\' cy=\'28\' r=\'1.6\' fill=\'#181962\'/><circle cx=\'28\' cy=\'32\' r=\'1.2\' fill=\'#181962\'/></svg></span><span class="mg-ct"><b>Lab tests</b><small>Blood, urine and other samples</small></span></a><a class="mg-c" href="/services/health-screenings" onClick="{{ nav }}"><span class="mg-ph art" style="background:#F3F5FA"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d=\'M24 6l14 5v11c0 9-6 15-14 19C16 37 10 31 10 22V11z\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linejoin=\'round\'/><path d=\'M24 16v14M17 23h14\' stroke=\'#742FC0\' stroke-width=\'3\' stroke-linecap=\'round\'/></svg></span><span class="mg-ct"><b>Health screenings</b><small>Check-ups offered by participating centres</small></span></a></div><p class="mg-foot"><span>Not sure which service is right for you? <a href="#search" onClick="{{ navHelp }}">Get help</a></span><a class="mg-all" href="https://resq-patient.vercel.app/search">View all other services <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></p></div></template></div></div></div></div>\n<a href="/about" onClick="{{ nav }}">About</a>\n<a href="/blog" onClick="{{ nav }}">Blog</a>\n<div class="dd"><button type="button" aria-haspopup="true" aria-expanded="{{ bizOpen }}" onClick="{{ toggleBiz }}">For Business <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="{{ bizClass }} biz-p"><div class="mg-grid biz-g"><a class="mg-c" href="/for-clinicians" onClick="{{ nav }}"><span class="mg-ph art" style="background:#FBEFFD"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><rect x=\'9\' y=\'7\' width=\'30\' height=\'36\' rx=\'5\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.2\'/><path d=\'M18 7V5h12v2\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/><path d=\'M24 19v12M18 25h12\' stroke=\'#B44FD5\' stroke-width=\'3.2\' stroke-linecap=\'round\'/></svg></span><span class="mg-ct"><b>For Clinicians</b><small>RefByResQ. Refer and follow patients.</small></span></a><a class="mg-c" href="/for-providers" onClick="{{ nav }}"><span class="mg-ph art" style="background:#E6FAFA"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><rect x=\'8\' y=\'11\' width=\'32\' height=\'31\' rx=\'4\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.2\'/><path d=\'M24 5v8M20 9h8\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/><path d=\'M17 22h4M27 22h4M17 29h4M27 29h4\' stroke=\'#24A0E3\' stroke-width=\'3\' stroke-linecap=\'round\'/><path d=\'M21 42v-6h6v6\' fill=\'#59EBE9\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linejoin=\'round\'/></svg></span><span class="mg-ct"><b>For Providers</b><small>Rego. List services and manage bookings.</small></span></a></div></div></div>\n</nav>\n<div class="nav-end">\n<template data-if="isProv"><a class="nav-login" href="/sign-in/provider">Log in</a><a class="rq-btn rq-btn--primary" href="/sign-in/provider" style="box-shadow:none">Get started</a></template><template data-if="isClin"><a class="nav-login" href="/sign-in/clinician">Log in</a><a class="rq-btn rq-btn--primary" href="/sign-in/clinician" style="box-shadow:none">Create a referral</a></template><template data-if="notProv"><a class="nav-login" href="/sign-in">Log in</a><a class="rq-btn rq-btn--primary" href="/sign-in" style="box-shadow:none">Get started</a></template>\n<button type="button" class="nav-menu" aria-label="Menu" aria-expanded="{{ menuOpen }}" aria-controls="mnav" onClick="{{ toggleMenu }}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>\n</div>\n</div>\n</div>\n<div class="{{ menuClass }}" id="mnav">\n<div class="wrap mn-in">\n<button type="button" class="m-acc" aria-expanded="{{ msvOpen }}" onClick="{{ togMsv }}">Services<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="{{ msvCls }}"><p class="mg-h">I need a scan</p><a class="ddi m-i" href="/services/mri" onClick="{{ nav }}"><span class="ddt art" style="background:#E6FAFA"><svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true"><rect x=\'6\' y=\'9\' width=\'36\' height=\'28\' rx=\'12\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.2\'/><circle cx=\'24\' cy=\'23\' r=\'7\' fill=\'#59EBE9\' stroke=\'#181962\' stroke-width=\'2.2\'/><path d=\'M12 42h24\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></svg></span><span class="ddx"><b>MRI scans</b><small>Detailed images of organs and soft tissue</small></span></a><a class="ddi m-i" href="/services/ct-scan" onClick="{{ nav }}"><span class="ddt art" style="background:#E8F5FB"><svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true"><circle cx=\'24\' cy=\'22\' r=\'15\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.2\'/><circle cx=\'24\' cy=\'22\' r=\'7\' fill=\'#24A0E3\' stroke=\'#181962\' stroke-width=\'2.2\'/><path d=\'M10 42h28\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></svg></span><span class="ddx"><b>CT scans</b><small>Cross-sectional images using X-rays</small></span></a><a class="ddi m-i" href="/services/ultrasound" onClick="{{ nav }}"><span class="ddt art" style="background:#FBEFFD"><svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true"><rect x=\'18\' y=\'6\' width=\'12\' height=\'16\' rx=\'6\' fill=\'#F998FF\' stroke=\'#181962\' stroke-width=\'2.2\'/><path d=\'M10 32q14-12 28 0M5 41q19-17 38 0\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></svg></span><span class="ddx"><b>Ultrasound</b><small>Imaging using sound waves</small></span></a><a class="ddi m-i" href="https://resq-patient.vercel.app/search"><span class="ddt art" style="background:#FFEFF9"><svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true"><path d=\'M24 40C10 30 7 22 8 17a8 8 0 0116-3 8 8 0 0116 3c1 5-2 13-16 23z\' fill=\'#F998FF\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linejoin=\'round\'/><path d=\'M13 24h6l3-6 4 11 3-5h6\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></svg></span><span class="ddx"><b>Echocardiograms</b><small>Ultrasound images of the heart</small></span></a><a class="ddi m-i" href="https://resq-patient.vercel.app/search"><span class="ddt art" style="background:#F3EBFB"><svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true"><path d=\'M8 14h32\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/><path d=\'M12 14c0 12 4 22 12 22s12-10 12-22\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linejoin=\'round\'/><circle cx=\'24\' cy=\'28\' r=\'4\' fill=\'#B44FD5\' stroke=\'#181962\' stroke-width=\'2.2\'/></svg></span><span class="ddx"><b>Mammograms</b><small>X-ray imaging of the breast</small></span></a><a class="ddi m-i" href="https://resq-patient.vercel.app/search"><span class="ddt art" style="background:#E8F5FB"><svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true"><path d=\'M24 8c9 0 15 6 15 13 0 9-7 18-15 18S9 30 9 21C9 14 15 8 24 8z\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.2\'/><circle cx=\'24\' cy=\'24\' r=\'6\' fill=\'#59EBE9\' stroke=\'#181962\' stroke-width=\'2.2\'/><path d=\'M24 39v5\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></svg></span><span class="ddx"><b>Prostate scans</b><small>Imaging of the prostate gland</small></span></a><p class="mg-h">I need a test or check-up</p><a class="ddi m-i" href="/services/lab-tests" onClick="{{ nav }}"><span class="ddt art" style="background:#E6FAFA"><svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true"><path d=\'M19 6h10M21 6v14L11 38a3 3 0 003 5h20a3 3 0 003-5L27 20V6\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linejoin=\'round\' stroke-linecap=\'round\'/><path d=\'M15 33h18l3 6a2 2 0 01-2 3H14a2 2 0 01-2-3z\' fill=\'#59EBE9\'/><circle cx=\'22\' cy=\'28\' r=\'1.6\' fill=\'#181962\'/><circle cx=\'28\' cy=\'32\' r=\'1.2\' fill=\'#181962\'/></svg></span><span class="ddx"><b>Lab tests</b><small>Blood, urine and other samples</small></span></a><a class="ddi m-i" href="/services/health-screenings" onClick="{{ nav }}"><span class="ddt art" style="background:#F3F5FA"><svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true"><path d=\'M24 6l14 5v11c0 9-6 15-14 19C16 37 10 31 10 22V11z\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.2\' stroke-linejoin=\'round\'/><path d=\'M24 16v14M17 23h14\' stroke=\'#742FC0\' stroke-width=\'3\' stroke-linecap=\'round\'/></svg></span><span class="ddx"><b>Health screenings</b><small>Check-ups offered by participating centres</small></span></a><p class="mg-h">Not sure yet?</p><a class="ddi" href="#search" onClick="{{ navHelp }}"><span class="ddt"><svg class="rq-ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-1 .7-1.5 1.2-1.5 2.5M12 17.2v.1"/></svg></span><span class="ddx"><b>Get Help</b><small>Not sure which service you need?</small></span></a><a class="ddi" href="https://resq-patient.vercel.app/search"><span class="ddt"><svg class="rq-ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg></span><span class="ddx"><b>Find a Service</b><small>Search the full catalogue</small></span></a></div>\n<a class="m-l" href="/about" onClick="{{ nav }}">About</a>\n<a class="m-l" href="/blog" onClick="{{ nav }}">Blog</a>\n<button type="button" class="m-acc" aria-expanded="{{ mbzOpen }}" onClick="{{ togMbz }}">For Business<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="{{ mbzCls }}"><a class="ddi" href="/for-clinicians" onClick="{{ nav }}"><span class="ddt"><svg class="rq-ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M12 3v18M3 12h18"/><rect x="5" y="5" width="14" height="14" rx="3"/></svg></span><span class="ddx"><b>For Clinicians</b><small>RefByResQ. Refer and follow patients.</small></span></a><a class="ddi" href="/for-providers" onClick="{{ nav }}"><span class="ddt"><svg class="rq-ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/></svg></span><span class="ddx"><b>For Providers</b><small>Rego. List services and manage bookings.</small></span></a></div>\n<a class="m-l" href="/help-centre" onClick="{{ nav }}">Help Centre</a>\n<div class="mn-end"><template data-if="isProv"><a class="rq-btn rq-btn--secondary" href="/sign-in/provider">Log in</a><a class="rq-btn rq-btn--primary" href="/sign-in/provider">Get started</a></template><template data-if="isClin"><a class="rq-btn rq-btn--secondary" href="/sign-in/clinician">Log in</a><a class="rq-btn rq-btn--primary" href="/sign-in/clinician">Create a referral</a></template><template data-if="notProv"><a class="rq-btn rq-btn--secondary" href="/sign-in">Log in</a><a class="rq-btn rq-btn--primary" href="/sign-in">Get started</a></template></div>\n</div>\n</div>\n</header>\n<template data-if="isHome"><main id="top">\n<section class="hero-sec">\n<div class="hero-bg" aria-hidden="true"><img src="/assets/img/resq-pattern.svg" alt=""></div>\n<div class="wrap hero">\n<div class="hero-copy">\n<span class="eyebrow in" style="--d:0ms">Your caring guide for diagnostic care</span>\n<h1 class="h1"><span class="w"><span style="--i:0">Find</span></span> <span class="w"><span style="--i:1">the</span></span> <span class="w"><span style="--i:2">diagnostic</span></span> <span class="w"><span style="--i:3">care</span></span> <span class="w"><span style="--i:4">you</span></span> <span class="w"><span style="--i:5">need.</span></span> <span class="rq-mark"><span class="w"><span style="--i:6">We\'ll</span></span> <span class="w"><span style="--i:7">help</span></span> <span class="w"><span style="--i:8">you</span></span> <span class="w"><span style="--i:9">take</span></span> <span class="w"><span style="--i:10">the</span></span> <span class="w"><span style="--i:11">next</span></span> <span class="w"><span style="--i:12">step.</span></span></span></h1>\n<p class="lead in" style="--d:700ms">Book MRI, CT, ultrasound, X-ray and lab services at centres near you. Compare locations, prices and options, for yourself or the people you love.</p>\n<form class="finder in" style="--d:850ms" id="search" action="https://resq-patient.vercel.app/search" onSubmit="{{ submit }}" onKeyDown="{{ keys }}" novalidate>\n<template data-if="pkOpen"><div class="scrim" onClick="{{ closePk }}"></div></template>\n<div class="tabs" role="tablist" aria-label="How do you want to start?">\n<button type="button" role="tab" class="{{ tabFindCls }}" aria-selected="{{ isFind }}" onClick="{{ goFind }}"><b>Find a Service</b><small>I know what I need</small></button>\n<button type="button" role="tab" class="{{ tabHelpCls }}" aria-selected="{{ isHelp }}" onClick="{{ goHelp }}"><b>Get Help</b><small>Not sure where to start</small></button>\n</div>\n<div class="fpanel">\n<template data-if="isFind">\n<div class="fields">\n<div class="sug-wrap">\n<button type="button" class="pick" aria-haspopup="listbox" aria-expanded="{{ svcOpen2 }}" onClick="{{ togSv }}"><span class="pt"><span class="lbl">Service type</span><span class="val {{ svCls }}">{{ svLabel }}</span></span><svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>\n<template data-if="svcOpen2"><div class="rq-sug" role="listbox" aria-label="Service type"><template data-for="svOptions" data-as="o"><button type="button" role="option" onClick="{{ o.pick }}"><span>{{ o.label }}</span></button></template></div></template>\n</div>\n<div class="sug-wrap">\n<button type="button" class="pick {{ bdOff }}" aria-haspopup="listbox" aria-expanded="{{ bodyOpen2 }}" onClick="{{ togBd }}"><span class="pt"><span class="lbl">Body part</span><span class="val {{ bdCls }}">{{ bdLabel }}</span></span><svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>\n<template data-if="bodyOpen2"><div class="rq-sug" role="listbox" aria-label="Body part"><template data-for="bdOptions" data-as="o"><button type="button" role="option" onClick="{{ o.pick }}"><span>{{ o.label }}</span></button></template></div></template>\n</div>\n<div class="locrow"><label class="pick loc"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg><span class="pt"><span class="lbl">Location</span><input type="text" name="location" placeholder="City or preferred area" autocomplete="off" enterkeyhint="search" value="{{ loc }}" onChange="{{ onLoc }}"></span><button type="button" class="loc-btn" aria-label="Use my location" onClick="{{ useLoc }}"><svg class="rq-ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg></button></label>\n<button class="rq-btn rq-btn--primary go-btn" type="submit" style="box-shadow:none"><span class="sr">Find a Service</span><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg><span class="gl">Find a Service</span></button></div>\n</div>\n</template>\n<template data-if="isHelp">\n<div class="helpbox"><p>Unfamiliar scan name, or arranging care for a loved one? We\'ll help you find the next step.</p><div class="acts"><a class="rq-btn rq-btn--primary" href="/help-centre/" style="box-shadow:none">Get Help</a><a class="rq-btn rq-btn--secondary" href="#guides">Diagnostic guides</a></div></div>\n</template>\n<p class="status" role="status" aria-live="polite">{{ msg }}</p>\n</div>\n<div class="pop">Popular <a class="rq-pill" href="#services">MRI</a><a class="rq-pill" href="#services">CT Scan</a><a class="rq-pill" href="#services">Ultrasound</a><a class="rq-pill" href="#services">X-ray</a><a class="rq-pill" href="#services">Lab Tests</a></div>\n<p style="font-size:14px; margin:8px 0 0">Search opens in ResQ. Choose your filters there.</p></form>\n</div>\n<div class="stage" aria-label="A ResQ Health booking, step by step">\n<div class="dev">\n<div class="dev-h"><img src="/assets/img/resq-mark.svg" alt="" width="24" height="24"><b>Your booking request</b></div>\n<div class="res"><div><b>Harbour Point Diagnostics</b><small>Lagos · Ultrasound</small></div></div>\n<div class="trow2"><span>Booking approval</span><span class="rq-chip rq-chip--progress">Pending</span></div>\n<div class="trow2"><span>Service delivery</span><span class="rq-chip rq-chip--neutral">Not started</span></div>\n<p class="dev-p">Sent to the centre. We\'ll tell you when it\'s confirmed.</p>\n</div>\n<div class="notes"><div class="note n1"><span class="av" style="background:var(--sky)"><img src="/assets/img/resq-mark.svg" alt="" width="30" height="30"></span><div class="nt"><b>ResQ Health</b><span>Request sent. Waiting for the centre.</span></div><div class="nm"><time>9:41 am</time><i class=dot></i></div></div><div class="note n2"><span class="av" style="background:var(--aqua)">H</span><div class="nt"><b>Harbour Point</b><span>Your request was approved.</span></div><div class="nm"><time>10:12 am</time><i class=dot></i></div></div><div class="note n3"><span class="av" style="background:var(--blush)"><img src="/assets/img/resq-mark.svg" alt="" width="30" height="30"></span><div class="nt"><b>ResQ Health</b><span>Your report is ready to view.</span></div><div class="nm"><time>2:14 pm</time><i class=dot></i></div></div></div>\n</div>\n</div>\n</section>\n<section class="svc" id="services">\n<div class="svc-pin">\n<div class="wrap"><div class="stack c rv"><h2 class="rq-h2">Explore diagnostic services.</h2></div></div>\n<div class="rail" tabindex="0" aria-label="Diagnostic services, scroll sideways"><div class="track"><a class="svc-card t-sky" href="/services/mri" onClick="{{ nav }}"><div class="art"><svg viewBox="0 0 160 120" role="img" aria-label="" aria-hidden="true"><rect x="26" y="12" width="108" height="86" rx="28" fill="#181962"/><circle cx="80" cy="55" r="27" fill="#E8F5FB"/><circle cx="80" cy="55" r="27" fill="none" stroke="#59EBE9" stroke-width="4"/><rect x="14" y="90" width="132" height="10" rx="5" fill="#24A0E3"/><rect x="52" y="76" width="56" height="12" rx="6" fill="#F998FF"/></svg></div><div class="txt"><h3>MRI scans</h3><p>Soft tissue, joints, brain.</p><p class="cx">Brain · Spine · Knee</p></div><span class="go"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg><span class="sr">Explore MRI scans</span></span></a><a class="svc-card t-mist" href="/services/ct-scan" onClick="{{ nav }}"><div class="art"><svg viewBox="0 0 160 120" role="img" aria-label="" aria-hidden="true"><circle cx="80" cy="56" r="46" fill="#1C79D7"/><circle cx="80" cy="56" r="28" fill="#E8F5FB"/><circle cx="80" cy="56" r="37" fill="none" stroke="#59EBE9" stroke-width="4" stroke-dasharray="7 9" stroke-linecap="round"/><rect x="14" y="96" width="132" height="10" rx="5" fill="#181962"/></svg></div><div class="txt"><h3>CT scans</h3><p>A closer look inside.</p><p class="cx">Head · Chest · Abdomen</p></div><span class="go"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg><span class="sr">Explore CT scans</span></span></a><a class="svc-card t-blush" href="/services/ultrasound" onClick="{{ nav }}"><div class="art"><svg viewBox="0 0 160 120" role="img" aria-label="" aria-hidden="true"><rect x="62" y="8" width="38" height="56" rx="16" fill="#181962"/><rect x="71" y="58" width="20" height="16" rx="4" fill="#24A0E3"/><path d="M44 92Q81 62 118 92" fill="none" stroke="#59EBE9" stroke-width="5" stroke-linecap="round"/><path d="M28 106Q81 66 134 106" fill="none" stroke="#1C79D7" stroke-width="5" stroke-linecap="round"/></svg></div><div class="txt"><h3>Ultrasound</h3><p>Sound waves, clear images.</p><p class="cx">Abdomen · Pelvis</p></div><span class="go"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg><span class="sr">Explore Ultrasound</span></span></a><a class="svc-card t-aqua" href="/services/x-ray" onClick="{{ nav }}"><div class="art"><svg viewBox="0 0 160 120" role="img" aria-label="" aria-hidden="true"><rect x="26" y="10" width="108" height="100" rx="14" fill="#181962"/><ellipse cx="57" cy="64" rx="17" ry="28" fill="#E8F5FB" opacity=".16"/><ellipse cx="103" cy="64" rx="17" ry="28" fill="#E8F5FB" opacity=".16"/><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M62 27Q80 20 98 27"/><path d="M75 38Q54 38 45 56"/><path d="M75 52Q50 52 42 72"/><path d="M75 66Q52 66 46 87"/><path d="M85 38Q106 38 115 56"/><path d="M85 52Q110 52 118 72"/><path d="M85 66Q108 66 114 87"/></g><rect x="75" y="30" width="10" height="68" rx="5" fill="#fff"/><g stroke="#181962" stroke-width="2.5"><path d="M75 44h10M75 58h10M75 72h10M75 86h10"/></g><circle cx="116" cy="26" r="5" fill="#59EBE9"/></svg></div><div class="txt"><h3>X-rays</h3><p>Bones and chest, fast.</p><p class="cx">Chest · Spine · Joints</p></div><span class="go"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg><span class="sr">Explore X-rays</span></span></a><a class="svc-card t-sky" href="/services/lab-tests" onClick="{{ nav }}"><div class="art"><svg viewBox="0 0 160 120" role="img" aria-label="" aria-hidden="true"><rect x="32" y="14" width="26" height="86" rx="13" fill="#fff" stroke="#181962" stroke-width="4"/><rect x="67" y="14" width="26" height="86" rx="13" fill="#fff" stroke="#181962" stroke-width="4"/><rect x="102" y="14" width="26" height="86" rx="13" fill="#fff" stroke="#181962" stroke-width="4"/><path d="M36 64h18v22a9 9 0 01-18 0z" fill="#F998FF"/><path d="M71 48h18v38a9 9 0 01-18 0z" fill="#24A0E3"/><path d="M106 72h18v14a9 9 0 01-18 0z" fill="#59EBE9"/><rect x="22" y="40" width="116" height="9" rx="4.5" fill="#181962"/></svg></div><div class="txt"><h3>Lab tests</h3><p>Blood, urine and more.</p><p class="cx">Blood · Urine</p></div><span class="go"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg><span class="sr">Explore Lab tests</span></span></a><a class="svc-card t-blush" href="/services/health-screenings" onClick="{{ nav }}"><div class="art"><svg viewBox="0 0 160 120" role="img" aria-label="" aria-hidden="true"><path d="M80 104C22 68 30 20 62 24c10 1 16 9 18 15 2-6 8-14 18-15 32-4 40 44-18 80z" fill="#F998FF"/><path d="M34 62h26l9-20 14 42 10-26h28" fill="none" stroke="#181962" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="txt"><h3>Health screenings</h3><p>Routine checks.</p><p class="cx">Routine checks</p></div><span class="go"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg><span class="sr">Explore Health screenings</span></span></a></div></div>\n<div class="wrap"><div class="svc-prog" aria-hidden="true"><i></i></div><p class="swipe">Swipe to see more</p></div>\n</div>\n</section>\n<section class="sec" id="journey" style="padding-top:clamp(24px,4vw,48px)"><div class="wrap">\n<div class="stack c rv"><h2 class="rq-h2">From search to report.</h2><p class="lead">One request, followed from first search to your report.</p></div>\n<ol class="jr"><div class="jr-rail" aria-hidden="true"><svg class="jr-svg g" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50,0 C50,5.0 43,5.0 43,10 C43,20.0 57,20.0 57,30 C57,40.0 43,40.0 43,50 C43,60.0 57,60.0 57,70 C57,80.0 43,80.0 43,90 C43,95.0 50,95.0 50,100" vector-effect="non-scaling-stroke"/></svg><svg class="jr-svg i" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50,0 C50,5.0 43,5.0 43,10 C43,20.0 57,20.0 57,30 C57,40.0 43,40.0 43,50 C43,60.0 57,60.0 57,70 C57,80.0 43,80.0 43,90 C43,95.0 50,95.0 50,100" vector-effect="non-scaling-stroke"/></svg><div class="jr-pw"><span class="jr-pill"><svg class="rq-ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg><em>You</em></span></div></div><li class="jr-s"><div class="jr-t"><h3>Find your scan</h3><p>Search by service, body part and place. Your exam stays exactly as you chose it.</p></div><span class="jr-n" aria-hidden="true"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg></span><div class="jr-v"><div class="jv"><div class="jf"><span class="jf-i"><svg class="rq-ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg></span><span class="tok r1">Ultrasound · Abdomen</span></div>\n<div class="jchips r2"><span><small>Service</small>Ultrasound</span><span><small>Body part</small>Abdomen</span><span><small>Location</small>Lagos</span></div></div></div></li><li class="jr-s"><div class="jr-t"><h3>Compare diagnostic centres</h3><p>See the centres that offer your service, with their locations and options side by side.</p></div><span class="jr-n" aria-hidden="true"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg></span><div class="jr-v"><div class="jv"><div class="jh">Centres matching your search</div>\n<div class="jc sel r1"><div><b>Harbour Point Diagnostics</b><small>Lagos · Ultrasound</small></div><span class="jc-s"><svg class="rq-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M5 13l4 4L19 7"/></svg></span></div>\n<div class="jc ghost r2" aria-hidden="true"><div><i class="bar w60"></i><i class="bar w40"></i></div></div>\n<div class="jc ghost r3" aria-hidden="true"><div><i class="bar w50"></i><i class="bar w30"></i></div></div></div></div></li><li class="jr-s"><div class="jr-t"><h3>Book for you, or someone you love</h3><p>Choose who the appointment is for, pick a day and send your request. No account needed.</p></div><span class="jr-n" aria-hidden="true"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M9 15l2 2 4-4"/></svg></span><div class="jr-v"><div class="jv"><div class="jh">Who is this for?</div>\n<div class="seg2 r1"><span class="s1">For me</span><span class="s2">For a loved one</span></div>\n<div class="days r2"><span><small>Mon</small>7</span><span class="on"><small>Tue</small>8</span><span><small>Wed</small>9</span><span><small>Thu</small>10</span></div>\n<div class="fake-btn r3">Send request <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div></div></div></li><li class="jr-s"><div class="jr-t"><h3>Attend your appointment</h3><p>Your centre confirms the details. Date, place and any preparation notes stay in one spot.</p></div><span class="jr-n" aria-hidden="true"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/></svg></span><div class="jr-v"><div class="jv"><div class="jrow r1"><b>Request approved</b><span class="rq-chip rq-chip--done">Approved</span></div>\n<div class="jappt r2"><small>Harbour Point Diagnostics</small><b>Tue 8 · 10:30 am</b></div>\n<ul class="jticks r3"><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/></svg>Bring your request or referral if you have one</li><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/></svg>Arrive a few minutes early</li></ul></div></div></li><li class="jr-s"><div class="jr-t"><h3>Follow up and get your report</h3><p>Track each stage, and view your report when the centre releases it.</p></div><span class="jr-n" aria-hidden="true"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 14l2 2 4-4"/></svg></span><div class="jr-v"><div class="jv"><div class="trow r1"><span class="tk ok"><svg class="rq-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M5 13l4 4L19 7"/></svg></span><b>Booking approval</b><span class="rq-chip rq-chip--done" style="margin-left:auto">Approved</span></div>\n<div class="trow r2"><span class="tk ok"><svg class="rq-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M5 13l4 4L19 7"/></svg></span><b>Service delivery</b><span class="rq-chip rq-chip--done" style="margin-left:auto">Completed</span></div>\n<div class="jrep r3"><span class="jrep-i"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 14l2 2 4-4"/></svg></span><div><b>Your report is ready to view</b><small>Released by the centre</small></div><span class="jrep-b">View</span></div></div></div></li></ol>\n</div></section>\n<section class="sec" id="reminders" style="padding-top:0"><div class="wrap">\n<div class="wx rv"><img class="wx-pat" src="/assets/img/resq-pattern.svg" alt="">\n<div class="wx-t"><h2 class="rq-h2">Reminders where you already are.</h2><p>Appointment reminders from ResQ Health, straight to WhatsApp.</p>\n<ul class="wx-l"><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/></svg>A reminder before every appointment</li><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/></svg>Confirm or reschedule in one tap</li><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/></svg>Know the moment your report is ready</li></ul></div>\n<div class="wx-p"><div class="phn" role="img" aria-label="A WhatsApp chat with ResQ Health: an appointment reminder with Confirm and Reschedule, and a message that the report is ready to view.">\n<div class="phn-s"><span>9:41</span><i></i><span>5G</span></div>\n<div class="wa-h"><span class="bk"><svg class="rq-ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M15 5l-7 7 7 7"/></svg></span><img src="/assets/img/resq-mark.svg" alt="" width="42" height="42"><div><b>ResQ Health <em>✓</em></b><small>Business account</small></div><span class="ic"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg><svg class="rq-ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"/></svg></span></div>\n<div class="wa-b"><div class="wa-m in" style="--i:0"><p>Hi Ada, your ultrasound is tomorrow at 10:30 am at <b>Harbour Point Diagnostics</b>, Lagos. Please arrive 15 minutes early.</p><span class="wa-t">4:00 pm</span></div><div class="wa-q" style="--i:1"><span>Confirm</span><span>Reschedule</span></div><div class="wa-m out" style="--i:2"><p>Confirm</p><span class="wa-t">4:02 pm <i>✓✓</i></span></div><div class="wa-m in" style="--i:3"><p>Your report is ready to view.</p><div class="wa-btn">View report</div><span class="wa-t">2:14 pm</span></div></div>\n<div class="wa-in"><span>Message</span><i><svg class="rq-ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M12 5v14M5 12h14"/></svg></i></div>\n</div></div>\n</div></div></section>\n<section class="sec" id="business" style="padding-top:0"><div class="wrap" style="display:grid;gap:clamp(28px,4vw,44px)">\n<div class="stack c rv"><h2 class="rq-h2">Made for everyone in the journey.</h2><p class="lead">Whether you are arranging care for yourself, someone you love, or helping patients reach diagnostics professionally, there is a place for you on ResQ Health.</p></div>\n<div class="am-row rv">\n<article class="am t-sky"><div class="am-t"><h3>For yourself</h3><p>Find a diagnostic service, compare centres and book without creating an account.</p><a class="rq-btn rq-btn--primary" href="https://resq-patient.vercel.app/search" style="box-shadow:none">Find a Service</a></div>\n<div class="am-v"><div class="jf"><span class="jf-i"><svg class="rq-ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg></span><span class="tok">Ultrasound · Abdomen</span></div><div class="jc sel"><div><b>Harbour Point Diagnostics</b><small>Lagos · Ultrasound</small></div></div></div></article>\n<article class="am t-blush"><div class="am-t"><h3>For someone you care about</h3><p>Help a loved one get the care they need, with the patient and booking details handled clearly.</p><a class="rq-btn rq-btn--primary" href="https://resq-patient.vercel.app/search" style="box-shadow:none">Book for a loved one</a></div>\n<div class="am-v"><div class="seg2"><span>For me</span><span class="on">For a loved one</span></div><div class="line"><small>Patient</small><b class="ph">Full name</b></div><div class="line"><small>Send updates to</small><b>Me</b></div></div></article>\n</div>\n<div class="pro rv"><span class="pro-l">Working in healthcare?</span>\n<a href="/for-clinicians" onClick="{{ nav }}"><span class="pro-i"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M12 3v18M3 12h18"/><rect x="5" y="5" width="14" height="14" rx="3"/></svg></span><span><b>Clinicians</b><small>Refer patients and follow them through with RefByResQ</small></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>\n<a href="/for-providers" onClick="{{ nav }}"><span class="pro-i"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/></svg></span><span><b>Providers</b><small>Get discovered and manage requests with Rego</small></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>\n</div></section>\n<section class="sec" id="guides" style="padding-top:0"><div class="wrap" style="display:grid;gap:clamp(28px,4vw,44px)">\n<div class="stack c rv"><h2 class="rq-h2">A little clarity before your appointment.</h2><p class="lead">Unfamiliar scan? Medical terms you don\'t understand? Get straightforward information to help you prepare and know what to expect.</p></div>\n<div class="gg rv">\n<a class="gf" href="#guides"><div class="gf-t"><span class="gt">Featured guide · MRI</span><h3>Your first MRI? Here\'s what to expect.</h3><p>A simple guide to the examination, common preparation questions and what happens on the day.</p><span class="al">Explore the MRI guide <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>\n<ol class="gf-v"><li><b>Before your visit</b><small>Questions to ask your centre</small></li><li><b>On the day</b><small>What to expect when you arrive</small></li><li><b>After your scan</b><small>How your report reaches you</small></li></ol></a>\n<ul class="gl"><li><a href="#guides" onClick="{{ nav }}"><span class="gl-i"><svg class="rq-ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.8.6-1.5 1-1.5 2M12 17h.01"/></svg></span><span class="gl-x"><small>Medical terms</small><b>What does "with contrast" mean?</b></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></li><li><a href="#guides" onClick="{{ nav }}"><span class="gl-i"><svg class="rq-ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/></svg></span><span class="gl-x"><small>Referrals</small><b>Understanding your referral</b></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></li><li><a href="#guides" onClick="{{ nav }}"><span class="gl-i"><svg class="rq-ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 14l2 2 4-4"/></svg></span><span class="gl-x"><small>Preparation</small><b>Before your appointment</b></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></li></ul>\n</div>\n<p class="gnote">General information to help you prepare. It does not replace advice from your doctor or your centre.</p>\n</div></section>\n<section class="sec" id="faq" style="padding-top:0"><div class="wrap faqc"><div class="stack c rv"><h2 class="rq-h2">Quick answers.</h2></div><div class="rq-acc rv"><details open><summary>What happens after I send a request?<svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d=\'M12 5v14M5 12h14\'/></svg></summary><p>The centre reviews it. We tell you once it is confirmed.</p></details><details><summary>Is ResQ Health for emergencies?<svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d=\'M12 5v14M5 12h14\'/></svg></summary><p>No. In an emergency, call your local emergency number.</p></details><details><summary>Can I book for a loved one?<svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d=\'M12 5v14M5 12h14\'/></svg></summary><p>Yes. Add the patient\'s details when you book.</p></details><details><summary>Not sure which scan I need?<svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d=\'M12 5v14M5 12h14\'/></svg></summary><p>Your doctor can tell you. Or tap Get Help.</p></details><details><summary>Do I need an account to search?<svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ><path d=\'M12 5v14M5 12h14\'/></svg></summary><p>No. Search and compare freely.</p></details></div></div></section>\n<section style="padding:0 0 clamp(56px,9vw,96px)">\n<div class="wrap">\n<div class="cta rv">\n<img class="pat" src="/assets/img/resq-pattern.svg" alt="">\n<div class="cta-t"><h2>Ready to find your service?</h2><a class="rq-btn rq-btn--primary" href="https://resq-patient.vercel.app/search">Find a Service</a></div>\n<div class="notes cta-n"><div class="note n1 c1"><span class="av" style="background:var(--sky)"><img src="/assets/img/resq-mark.svg" alt="" width="30" height="30"></span><div class="nt"><b>ResQ Health</b><span>Request sent. Waiting for the centre.</span></div><div class="nm"><time>9:41 am</time><i class=dot></i></div></div><div class="note n2 c2"><span class="av" style="background:var(--aqua)">H</span><div class="nt"><b>Harbour Point</b><span>Your request was approved.</span></div><div class="nm"><time>10:12 am</time><i class=dot></i></div></div></div>\n</div>\n</div>\n</section>\n</main></template>\n<template data-if="isSvc">\n<main id="top" class="sp">\n<section class="sp-hero"><div class="wrap">\n<nav class="sp-crumb" aria-label="Breadcrumb"><a href="/" onClick="{{ nav }}">Home</a><span aria-hidden="true">/</span><span>Services</span><span aria-hidden="true">/</span><b aria-current="page">{{ svName }}</b></nav>\n<div class="sp-h">\n<div class="sp-hc">\n<h1 class="h1">{{ svName }}</h1>\n<p class="lead">{{ svLead }}</p>\n<form class="sp-sf" id="sp-find" action="https://resq-patient.vercel.app/search" onSubmit="{{ spFind }}" novalidate>\n<p class="sp-sf-t">{{ svFindTitle }}</p>\n<div class="sp-sf-g">\n<template data-if="hasExams"><label class="pick sp-sel"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg><span class="pt"><span class="lbl">Body part</span><select name="exam" onChange="{{ onSpExam }}"><option value="">All body parts</option><template data-for="examOpts" data-as="o"><option value="{{ o.key }}" selected="{{ o.sel }}">{{ o.label }}</option></template></select></span></label></template>\n<label class="pick loc" id="sp-loc"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg><span class="pt"><span class="lbl">Location</span><input type="text" name="location" placeholder="City or preferred area" autocomplete="off" enterkeyhint="search" value="{{ loc }}" onChange="{{ onLoc }}"></span><button type="button" class="loc-btn" aria-label="Use my location" onClick="{{ useLoc }}"><svg class="rq-ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg></button></label>\n<button class="rq-btn rq-btn--primary" type="submit" style="box-shadow:none">{{ svFindBtn }}</button>\n</div>\n<p class="status" role="status">{{ msg }}</p>\n<p style="font-size:14px; margin:8px 0 0">Search opens in ResQ. Choose your filters there.</p></form>\n<ul class="sp-facts"><template data-for="facts" data-as="f"><li><span>{{ f.k }}</span><b>{{ f.v }}</b></li></template></ul>\n</div>\n<div class="sp-ph {{ svTint }}"><img class="sp-pat" src="/assets/img/resq-pattern.svg" alt=""><div class="sp-frame"><img class="sp-photo" src="{{ svImg }}" alt="{{ svImgAlt }}" style="object-position:{{ svFocus }}" fetchpriority="high"><span class="sp-grade" aria-hidden="true"></span></div><div class="sp-sticker" aria-hidden="true"><template data-if="art_mri"><svg viewBox="0 0 160 120" aria-hidden="true"><rect x="26" y="12" width="108" height="86" rx="28" fill="#181962"/><circle cx="80" cy="55" r="27" fill="#E8F5FB"/><circle cx="80" cy="55" r="27" fill="none" stroke="#59EBE9" stroke-width="4"/><rect x="14" y="90" width="132" height="10" rx="5" fill="#24A0E3"/><rect x="52" y="76" width="56" height="12" rx="6" fill="#F998FF"/></svg></template><template data-if="art_ct"><svg viewBox="0 0 160 120" aria-hidden="true"><circle cx="80" cy="56" r="46" fill="#1C79D7"/><circle cx="80" cy="56" r="28" fill="#E8F5FB"/><circle cx="80" cy="56" r="37" fill="none" stroke="#59EBE9" stroke-width="4" stroke-dasharray="7 9" stroke-linecap="round"/><rect x="14" y="96" width="132" height="10" rx="5" fill="#181962"/></svg></template><template data-if="art_us"><svg viewBox="0 0 160 120" aria-hidden="true"><rect x="62" y="8" width="38" height="56" rx="16" fill="#181962"/><rect x="71" y="58" width="20" height="16" rx="4" fill="#24A0E3"/><path d="M44 92Q81 62 118 92" fill="none" stroke="#59EBE9" stroke-width="5" stroke-linecap="round"/><path d="M28 106Q81 66 134 106" fill="none" stroke="#1C79D7" stroke-width="5" stroke-linecap="round"/></svg></template><template data-if="art_xr"><svg viewBox="0 0 160 120" aria-hidden="true"><rect x="26" y="10" width="108" height="100" rx="14" fill="#181962"/><ellipse cx="57" cy="64" rx="17" ry="28" fill="#E8F5FB" opacity=".16"/><ellipse cx="103" cy="64" rx="17" ry="28" fill="#E8F5FB" opacity=".16"/><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M62 27Q80 20 98 27"/><path d="M75 38Q54 38 45 56"/><path d="M75 52Q50 52 42 72"/><path d="M75 66Q52 66 46 87"/><path d="M85 38Q106 38 115 56"/><path d="M85 52Q110 52 118 72"/><path d="M85 66Q108 66 114 87"/></g><rect x="75" y="30" width="10" height="68" rx="5" fill="#fff"/><g stroke="#181962" stroke-width="2.5"><path d="M75 44h10M75 58h10M75 72h10M75 86h10"/></g><circle cx="116" cy="26" r="5" fill="#59EBE9"/></svg></template><template data-if="art_lab"><svg viewBox="0 0 160 120" aria-hidden="true"><rect x="32" y="14" width="26" height="86" rx="13" fill="#fff" stroke="#181962" stroke-width="4"/><rect x="67" y="14" width="26" height="86" rx="13" fill="#fff" stroke="#181962" stroke-width="4"/><rect x="102" y="14" width="26" height="86" rx="13" fill="#fff" stroke="#181962" stroke-width="4"/><path d="M36 64h18v22a9 9 0 01-18 0z" fill="#F998FF"/><path d="M71 48h18v38a9 9 0 01-18 0z" fill="#24A0E3"/><path d="M106 72h18v14a9 9 0 01-18 0z" fill="#59EBE9"/><rect x="22" y="40" width="116" height="9" rx="4.5" fill="#181962"/></svg></template><template data-if="art_hs"><svg viewBox="0 0 160 120" aria-hidden="true"><path d="M80 104C22 68 30 20 62 24c10 1 16 9 18 15 2-6 8-14 18-15 32-4 40 44-18 80z" fill="#F998FF"/><path d="M34 62h26l9-20 14 42 10-26h28" fill="none" stroke="#181962" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></template></div><div class="sp-float"><i class="sp-dot" aria-hidden="true"></i><div><b>Request sent</b><small>We tell you when the centre confirms.</small></div></div></div>\n</div>\n</div></section>\n\n<template data-if="hasExams"><section class="sp-sec" id="sp-exams"><div class="wrap">\n<div class="sp-hd"><h2 class="rq-h2">{{ svExamQ }}</h2><p class="lead">{{ svExamSub }}</p></div>\n<div class="sp-ex-g" role="radiogroup" aria-label="{{ svExamQ }}"><template data-for="exams" data-as="o"><button type="button" role="radio" aria-checked="{{ o.on }}" class="sp-ex {{ o.cls }}" onClick="{{ o.pick }}"><i class="gx {{ o.gx }}" aria-hidden="true"></i><b>{{ o.label }}</b><small>{{ o.med }}</small><span class="sp-ex-ok" aria-hidden="true"><svg class="rq-ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span></button></template></div>\n<p class="sp-note">{{ svExamNote }}</p>\n</div></section></template>\n\n<section class="sp-sec sp-band" id="sp-centres"><div class="wrap">\n<div class="sp-hd row"><div><h2 class="rq-h2">{{ svCentresH }}</h2><p class="lead">{{ svCentresP }}</p></div>\n<div class="sp-ctx"><span class="sp-chip">{{ selLabel }}</span><button type="button" class="sp-chip sp-chip-b" onClick="{{ focusLoc }}"><svg class="rq-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg>{{ locLabel }}<u>Change</u></button></div></div>\n<div class="sp-cen-g"><template data-for="cards" data-as="c"><article class="sp-cen"><h3>{{ c.title }}</h3><a class="sp-cen-c" href="https://resq-patient.vercel.app/search">{{ c.centre }}</a><p class="sp-cen-a">{{ c.addr }}</p><div class="sp-cen-pr"><a class="rq-btn rq-btn--primary" href="https://resq-patient.vercel.app/search" style="box-shadow:none">Book now</a></div></article></template><template data-if="noCards"><p class="sp-note">{{ noCardsMsg }}</p></template></div>\n<div class="sp-cen-f"><a class="rq-btn rq-btn--primary" href="https://resq-patient.vercel.app/search">{{ svViewAll }}</a></div>\n</div></section>\n\n<section class="sp-sec" id="sp-learn"><div class="wrap sp-two">\n<div class="sp-hd"><h2 class="rq-h2">Understanding your {{ svShort }}</h2><p class="lead">{{ svLearnLead }}</p>\n<ol class="sp-flow"><template data-for="steps" data-as="o"><li><span class="sp-n">{{ o.n }}</span><div><b>{{ o.t }}</b><p>{{ o.d }}</p></div></li></template></ol></div>\n<div class="rq-acc sp-acc"><template data-for="learn" data-as="o"><details open="{{ o.open }}"><summary>{{ o.q }}<svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><p>{{ o.a }}</p></details></template></div>\n</div></section>\n\n<section class="sp-sec sp-tint" id="sp-prep"><div class="wrap">\n<div class="sp-hd"><h2 class="rq-h2">{{ svPrepH }}</h2><p class="lead">{{ svPrepLead }}</p></div>\n<ul class="sp-prep"><template data-for="prep" data-as="o"><li><span class="sp-tick" aria-hidden="true"><svg class="rq-ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span><div><b>{{ o.t }}</b><p>{{ o.d }}</p></div></li></template></ul>\n<p class="sp-safe"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg><span>The centre does its own safety screening before your appointment. Follow their instructions if they differ from the general points here.</span></p>\n</div></section>\n\n<section class="sp-sec" id="sp-price"><div class="wrap">\n<div class="sp-hd"><h2 class="rq-h2">{{ svPriceH }}</h2><p class="lead">{{ svPriceLead }}</p></div>\n<div class="sp-pr"><template data-for="price" data-as="o"><div><span class="sp-n">{{ o.n }}</span><b>{{ o.t }}</b><p>{{ o.d }}</p></div></template></div>\n</div></section>\n\n<section class="sp-sec sp-tint" id="sp-faq"><div class="wrap sp-two">\n<div class="sp-hd"><h2 class="rq-h2">Questions people ask.</h2>\n<div class="sp-help"><h3>Not sure which service you need?</h3><p>Your doctor decides which scan or test you need. If you have a request form, we can help you find the examination it names.</p><a class="rq-btn rq-btn--primary" href="#search" onClick="{{ navHelp }}">Get Help</a></div></div>\n<div class="rq-acc sp-acc"><template data-for="faqs" data-as="o"><details><summary>{{ o.q }}<svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><p>{{ o.a }}</p></details></template></div>\n</div></section>\n\n<section class="sp-sec" id="sp-related"><div class="wrap">\n<div class="sp-hd"><h2 class="rq-h2">Other diagnostic services.</h2></div>\n<div class="sp-rel-g"><template data-if="rel_mri"><a class="sp-rel t-sky" href="/services/mri" onClick="{{ nav }}"><div class="sp-rel-a"><img src="/assets/img/mri.jpg" alt="" loading="lazy"></div><div><h3>MRI scans</h3><p>Detailed images of organs and soft tissue</p></div><span class="sp-rel-go"><svg class="rq-ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></template><template data-if="rel_ct"><a class="sp-rel t-mist" href="/services/ct-scan" onClick="{{ nav }}"><div class="sp-rel-a"><img src="/assets/img/ct.jpg" alt="" loading="lazy"></div><div><h3>CT scans</h3><p>Cross-sectional images using X-rays</p></div><span class="sp-rel-go"><svg class="rq-ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></template><template data-if="rel_us"><a class="sp-rel t-blush" href="/services/ultrasound" onClick="{{ nav }}"><div class="sp-rel-a"><img src="/assets/img/ultrasound.jpg" alt="" loading="lazy"></div><div><h3>Ultrasound</h3><p>Imaging using sound waves</p></div><span class="sp-rel-go"><svg class="rq-ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></template><template data-if="rel_xr"><a class="sp-rel t-aqua" href="/services/x-ray" onClick="{{ nav }}"><div class="sp-rel-a"><img src="/assets/img/xray.jpg" alt="" loading="lazy"></div><div><h3>X-rays</h3><p>Images of bones and the chest</p></div><span class="sp-rel-go"><svg class="rq-ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></template><template data-if="rel_lab"><a class="sp-rel t-sky" href="/services/lab-tests" onClick="{{ nav }}"><div class="sp-rel-a"><img src="/assets/img/lab.jpg" alt="" loading="lazy"></div><div><h3>Lab tests</h3><p>Blood, urine and other samples</p></div><span class="sp-rel-go"><svg class="rq-ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></template><template data-if="rel_hs"><a class="sp-rel t-blush" href="/services/health-screenings" onClick="{{ nav }}"><div class="sp-rel-a"><img src="/assets/img/screening.jpg" alt="" loading="lazy"></div><div><h3>Health screenings</h3><p>Check-ups offered by participating centres</p></div><span class="sp-rel-go"><svg class="rq-ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></template></div>\n</div></section>\n\n<section class="sp-end" style="padding:0 0 clamp(56px,9vw,96px)"><div class="wrap">\n<div class="cta"><img class="pat" src="/assets/img/resq-pattern.svg" alt="">\n<div class="cta-t"><h2>Ready to find your {{ svShort }}?</h2><a class="rq-btn rq-btn--primary" href="#sp-find" onClick="{{ spTop }}">{{ svFindBtn }}</a></div>\n<div class="notes cta-n"><div class="note n1 c1"><span class="av" style="background:var(--sky)"><img src="/assets/img/resq-mark.svg" alt="" width="30" height="30"></span><div class="nt"><b>ResQ Health</b><span>Request sent. Waiting for the centre.</span></div><div class="nm"><time>9:41 am</time><i class=dot></i></div></div><div class="note n2 c2"><span class="av" style="background:var(--aqua)">H</span><div class="nt"><b>Harbour Point</b><span>Your request was approved.</span></div><div class="nm"><time>10:12 am</time><i class=dot></i></div></div></div>\n</div></div></section>\n<div class="sp-sbw"><div class="sp-sb" role="region" aria-label="Your selection"><div class="sp-sb-t"><small>Your search</small><b>{{ selLabel }} <span class="sp-l">· {{ locLabel }}</span></b></div><a class="rq-btn rq-btn--primary" href="#sp-centres">View centres</a></div></div>\n</main>\n</template>\n<template data-if="isProv">\n<main id="top" class="pv">\n<section class="pv-hero"><div class="wrap pv-hg">\n<div class="pv-hc">\n<span class="eyebrow">ResQ for diagnostic providers</span>\n<h1 class="h1 pv-h1">Get discovered. <span class="pv-hl">Get booked.</span> Grow with Rego.</h1>\n<p class="lead">Make your diagnostic services easier to find, connect with patients and clinician referrals, and manage bookings, appointments and payments from one place.</p>\n<div class="pv-cta-r"><a class="rq-btn rq-btn--primary" href="/sign-in/provider">List your facility</a><a class="rq-btn rq-btn--secondary" href="#pv-how" onClick="{{ pvTo }}">See how Rego works</a></div>\n<ul class="pv-proof"><li>No monthly software subscription</li><li>Your services, prices and hours</li><li>One workspace for bookings</li></ul>\n</div>\n<div class="pv-stage" role="img" aria-label="Illustration with sample data: a Spine MRI listing on ResQ becomes a booking request in Rego, which the centre accepts and then sees as a scheduled appointment.">\n<div class="pv-stage-in" aria-hidden="true">\n<img class="pv-pat" src="/assets/img/resq-pattern.svg" alt="">\n<article class="pv-card">\n<p class="pv-k">On ResQ</p>\n<h3>Spine MRI</h3>\n<p class="pv-cen">Phoebe Medical Center</p>\n<p class="pv-ad">24 Adeola Odeku Street, VI, Lagos</p>\n<div class="pv-pr"><b>&#8358; 15,000</b><span class="pv-fb">Book now</span></div>\n</article>\n<div class="pv-lk"><span class="pv-pill">Booking request received</span></div>\n<div class="rg pv-b">\n<div class="rg-h"><span class="rg-tag">Rego</span><b class="rg-t">Booking Requests</b><span class="rg-bdg pv-bdg">1</span></div>\n<div class="pv-rq"><div class="rg-q"><span class="rg-av">CO</span><div class="rg-n"><b>Chioma Okafor</b><small>Spine MRI &middot; Tue 9:00 am</small></div><span class="st st-paid">Paid</span><div class="rg-act"><span class="rg-bt rg-ok"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>Accept</span><span class="rg-bt rg-no">Decline</span></div></div><div class="pv-toast"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg><span>Request accepted</span></div></div>\n<p class="rg-sub">Appointments</p>\n<ul class="rg-list pv-ap"><li class="rg-r"><span class="rg-av">TA</span><div class="rg-n"><b>Tunde Adeyemi</b><small>Brain MRI &middot; Mon 11:30 am</small></div><span class="st st-sch">Scheduled</span></li><li class="rg-r"><span class="rg-av">HB</span><div class="rg-n"><b>Halima Bello</b><small>MRA - Chest &middot; Mon 11:15 am</small></div><span class="st st-prog">In Progress</span></li><li class="rg-r"><span class="rg-av">SB</span><div class="rg-n"><b>Segun Bakare</b><small>Full Body CT Scan &middot; Mon 9:30 am</small></div><span class="st st-rep">Report Processing</span></li><li class="rg-r pv-new"><span class="rg-av">CO</span><div class="rg-n"><b>Chioma Okafor</b><small>Spine MRI &middot; Tue 9:00 am</small></div><span class="st st-sch">Scheduled</span></li></ul>\n</div>\n<!-- <p class="pv-samp">Sample data</p> -->\n</div></div>\n</div></section>\n\n<section class="pv-logos" aria-labelledby="pv-lg-t"><div class="wrap">\n<p class="pv-lg-t" id="pv-lg-t">Diagnostic centres already on ResQ</p>\n<ul class="pv-lg"><li><img src="/assets/img/logo-clinix.png" alt="Clinix Healthcare logo" loading="lazy"></li><li><img src="/assets/img/logo-foremost.png" alt="Foremost Radiology Consultants logo" loading="lazy"></li><li><img src="/assets/img/logo-insight-plus.png" alt="Insight Plus Healthcare logo" loading="lazy"></li><li><img src="/assets/img/logo-echo-lab.png" alt="Echo Lab Radiology and Laboratory Services logo" loading="lazy"></li></ul>\n</div></section>\n<section class="pv-sec" id="pv-demand"><div class="wrap">\n<div class="sp-hd"><h2 class="rq-h2">Put your diagnostic services where people are looking.</h2>\n<p class="lead">Patients search ResQ for scans and diagnostic services. Clinicians use RefByResQ to refer patients. Rego connects your centre to relevant booking opportunities and gives you one place to manage them.</p></div>\n<div class="pv-flow">\n<div class="pv-src">\n<article class="pv-s"><span class="pv-s-ic"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg></span><div><h3>Patients can find your services.</h3><p>List the examinations you offer, so patients searching by service and location can find your centre and explore booking options.</p><p class="pv-chips"><span>Spine MRI</span><span>Lagos</span></p></div></article>\n<article class="pv-s"><span class="pv-s-ic"><svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg></span><div><h3>Stay connected to referrals.</h3><p>Connect with patients referred by participating clinicians through RefByResQ, with the request arriving in the same place.</p><p class="pv-chips"><span>Brain MRI</span><span>Referral</span></p></div></article>\n</div>\n<div class="pv-conn" aria-hidden="true"><svg viewBox="0 0 120 200" preserveAspectRatio="none"><path d="M0 50C60 50 60 100 120 100" /><path d="M0 150C60 150 60 100 120 100" /></svg></div>\n<div class="rg pv-in2" aria-hidden="true">\n<div class="rg-h"><span class="rg-tag">Rego</span><b class="rg-t">Booking Requests</b><span class="rg-bdg">2</span></div>\n<ul class="rg-list"><li class="rg-r"><span class="rg-av">CO</span><div class="rg-n"><b>Chioma Okafor</b><small>Spine MRI &middot; Tue 9:00 am</small></div><span class="st st-new">New</span></li><li class="rg-r"><span class="rg-av">IA</span><div class="rg-n"><b>Ibrahim Abubakar</b><small>Brain MRI &middot; Wed 10:30 am</small></div><span class="st st-new">New</span></li></ul>\n<!-- <p class="pv-samp in">Sample data</p> -->\n</div>\n</div>\n</div></section>\n<section class="pv-sec pv-tint" id="pv-journey"><div class="wrap">\n<div class="sp-hd"><h2 class="rq-h2">From the first booking to the final update, keep things moving.</h2>\n<p class="lead">Review requests, manage appointments and follow the diagnostic journey in Rego, without losing sight of the work behind it.</p></div>\n<div class="pv-jg">\n<div class="pv-jl" role="tablist" aria-label="Booking journey" onKeyDown="{{ pvJKey }}">\n<template data-for="pvSteps" data-as="o"><button type="button" role="tab" id="{{ o.id }}" aria-selected="{{ o.on }}" aria-controls="pv-jp" tabindex="{{ o.ti }}" class="pv-st {{ o.cls }}" onClick="{{ o.pick }}"><i>{{ o.n }}</i><span class="pv-st-t"><b>{{ o.t }}</b><small>{{ o.d }}</small></span></button></template>\n</div>\n<div class="pv-jr">\n<div class="pv-jh"><span class="pv-svp">Spine MRI</span><span class="pv-jc">{{ pvJcap }}</span></div>\n<div class="pv-pane" id="pv-jp" role="tabpanel" aria-live="polite">\n<template data-if="pvJ1"><div class="pv-in"><article class="pv-card pv-w">\n<p class="pv-k">On ResQ</p><h3>Spine MRI</h3><p class="pv-cen">Phoebe Medical Center</p><p class="pv-ad">24 Adeola Odeku Street, VI, Lagos</p>\n<div class="pv-pr"><b>&#8358; 15,000</b><span class="pv-fb">Book now</span></div></article>\n<p class="pv-note">A patient searches for Spine MRI in Lagos. Your centre appears because you listed the service.</p></div></template>\n<template data-if="pvJ2"><div class="pv-in"><div class="rg"><div class="rg-h"><span class="rg-tag">Rego</span><b class="rg-t">Booking Requests</b><span class="rg-bdg">1</span></div>\n<p class="rg-sub plain">1 requested appointment waiting for action</p>\n<div class="pv-rq2"><div class="rg-q pv-q2"><span class="rg-av">CO</span><div class="rg-n"><b>Chioma Okafor</b><small>Spine MRI &middot; Tue 9:00 am</small></div><span class="st st-paid">Paid</span><div class="rg-act"><span class="rg-bt rg-ok"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>Accept</span><span class="rg-bt rg-no">Decline</span></div></div></div></div>\n<p class="pv-note">The request arrives with the service, the time and the payment status.</p></div></template>\n<template data-if="pvJ3"><div class="pv-in"><div class="rg"><div class="rg-h"><span class="rg-tag">Rego</span><b class="rg-t">Settings &middot; Booking Page</b></div>\n<div class="pv-set">\n<div class="pv-set-r"><div><b>Cancellation Policy</b><small>How soon before an appointment can customers reschedule or cancel?</small></div><span class="pv-sel">24 Hours</span></div>\n<div class="pv-set-r"><div><b>Auto-Confirm Appointments</b><small>New appointment requests are confirmed without manual approval.</small></div><label class="pv-tg2"><input type="checkbox" class="pv-sw" checked="{{ pvA }}" onChange="{{ pvTogA }}" aria-label="Auto-Confirm Appointments"></label></div>\n<div class="pv-set-r"><div><b>Request-to-Book Feature</b><small>Patients send a request without paying first. You review it, then payment is prompted.</small></div><label class="pv-tg2"><input type="checkbox" class="pv-sw" checked="{{ pvQ }}" onChange="{{ pvTogQ }}" aria-label="Request-to-Book Feature"></label></div>\n</div>\n<div class="pv-res"><template data-if="pvAutoOn"><ul class="rg-list"><li class="rg-r"><span class="rg-av">CO</span><div class="rg-n"><b>Chioma Okafor</b><small>Spine MRI &middot; Tue 9:00 am</small></div><span class="st st-sch">Scheduled</span></li></ul></template><template data-if="pvAutoOff"><div class="rg-q pv-q2"><span class="rg-av">CO</span><div class="rg-n"><b>Chioma Okafor</b><small>Spine MRI &middot; Tue 9:00 am</small></div><span class="st st-paid">Paid</span><div class="rg-act"><span class="rg-bt rg-ok dim"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>Accept</span><span class="rg-bt rg-no">Decline</span></div></div></template></div><p class="pv-out"><b>{{ pvOut }}</b></p></div>\n<p class="pv-note">Try the switches. Your policy decides what happens to the next request.</p></div></template>\n<template data-if="pvJ4"><div class="pv-in"><div class="rg"><div class="rg-h"><span class="rg-tag">Rego</span><b class="rg-t">Calendar &middot; Appointments</b></div>\n<ul class="rg-list"><li class="rg-r hi"><span class="rg-av">HB</span><div class="rg-n"><b>Halima Bello</b><small>MRA - Chest &middot; Mon 11:15 am</small></div><span class="st st-prog">In Progress</span></li><li class="rg-r"><span class="rg-av">TA</span><div class="rg-n"><b>Tunde Adeyemi</b><small>Brain MRI &middot; Mon 11:30 am</small></div><span class="st st-sch">Scheduled</span></li><li class="rg-r"><span class="rg-av">CO</span><div class="rg-n"><b>Chioma Okafor</b><small>Spine MRI &middot; Tue 9:00 am</small></div><span class="st st-sch">Scheduled</span></li></ul></div>\n<p class="pv-note">Your team sees the day in one list and moves each appointment along.</p></div></template>\n<template data-if="pvJ5"><div class="pv-in"><div class="rg"><div class="rg-h"><span class="rg-tag">Rego</span><b class="rg-t">Calendar &middot; Appointments</b></div>\n<ul class="rg-list"><li class="rg-r hi"><span class="rg-av">SB</span><div class="rg-n"><b>Segun Bakare</b><small>Full Body CT Scan &middot; Mon 9:30 am</small></div><span class="st st-rep">Report Processing</span></li><li class="rg-r"><span class="rg-av">HB</span><div class="rg-n"><b>Halima Bello</b><small>MRA - Chest &middot; Mon 11:15 am</small></div><span class="st st-prog">In Progress</span></li><li class="rg-r"><span class="rg-av">TA</span><div class="rg-n"><b>Tunde Adeyemi</b><small>Brain MRI &middot; Mon 11:30 am</small></div><span class="st st-sch">Scheduled</span></li></ul></div>\n<p class="pv-note">Report progress sits on the appointment, from processing through to follow-up.</p></div></template>\n</div>\n</div>\n</div>\n<div class="pv-lane"><span class="pv-lane-k">Alongside every step</span><div class="pv-lane-b"><b>Payments</b><span>History, status and bank details stay in view in Rego, whenever the payment happens.</span></div></div>\n</div></section>\n<section class="pv-sec" id="pv-how"><div class="wrap">\n<div class="sp-hd"><h2 class="rq-h2">One workspace for the work behind every appointment.</h2>\n<p class="lead">From listing services and setting business hours to managing appointments and reviewing payments, Rego keeps the pieces connected.</p></div>\n<div class="pv-tabs" role="tablist" aria-label="Rego workspace" onKeyDown="{{ pvTKey }}">\n<template data-for="pvTabs" data-as="o"><button type="button" role="tab" id="{{ o.id }}" aria-selected="{{ o.on }}" aria-controls="pv-tp" tabindex="{{ o.ti }}" class="pv-tb {{ o.cls }}" onClick="{{ o.pick }}">{{ o.label }}</button></template>\n</div>\n<div class="pv-tp" id="pv-tp" role="tabpanel">\n<div class="pv-tc"><h3>{{ pvTabH }}</h3><p>{{ pvTabP }}</p><ul class="pv-bl"><template data-for="pvTabB" data-as="b"><li><span class="pv-tk"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span><span>{{ b.t }}</span></li></template></ul></div>\n<div class="pv-tv">\n<template data-if="pvTsvc"><div class="pv-pair pv-in">\n<div class="rg"><div class="rg-h"><span class="rg-tag">Rego</span><b class="rg-t">New Service</b></div><div class="rg-b">\n<div class="pv-f2"><div class="pv-fl"><small>Scan Type</small><span>MRI</span></div><div class="pv-fl"><small>Body Part</small><span>Spine</span></div></div>\n<div class="pv-fl"><small>Description</small><span class="ph">Describe your service to booking page visitors</span></div>\n<div class="pv-f2"><div class="pv-fl"><small>Duration</small><span>45 mins</span></div><div class="pv-fl"><small>Cost</small><span>&#8358; 15,000</span></div></div>\n<p class="rg-lab">Business hours</p>\n<ul class="pv-days"><template data-for="pvDays" data-as="d"><li><label class="pv-tg"><input type="checkbox" class="pv-sw" checked="{{ d.on }}" onChange="{{ d.tog }}" aria-label="{{ d.aria }}"><b>{{ d.name }}</b></label><span class="pv-tm {{ d.cls }}">{{ d.tm }}</span></li></template></ul>\n</div></div>\n<div class="pv-ar" aria-hidden="true"><span>Appears on your centre page</span><svg class="rq-ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div>\n<div class="rg rs"><div class="rg-h"><span class="rg-tag rs">ResQ</span><b class="rg-t">Phoebe Medical Center</b></div><div class="rg-b">\n<p class="rg-lab first">Services</p>\n<ul class="pv-sv"><li><span>Spine MRI</span><b>&#8358;15,000</b><i class="pv-bk">Book</i></li><li><span>Echocardiogram</span><b>&#8358;15,000</b><i class="pv-bk">Book</i></li><li><span>Ultrasound</span><b>&#8358;15,000</b><i class="pv-bk">Book</i></li></ul>\n<p class="rg-lab">Opening hours</p>\n<ul class="pv-oh"><template data-for="pvDays" data-as="d"><li><span>{{ d.name }}</span><b class="{{ d.cls }}">{{ d.hrs }}</b></li></template></ul>\n</div></div>\n<!-- <p class="pv-samp left">Sample data. Switch a day on or off to see it change.</p> -->\n</div></template>\n<template data-if="pvTappt"><div class="pv-pair pv-in">\n<div class="rg"><div class="rg-h"><span class="rg-tag">Rego</span><b class="rg-t">Calendar</b><span class="rg-sg"><i class="on">Appointments</i></span></div>\n<ul class="rg-list"><li class="rg-r"><span class="rg-av">TA</span><div class="rg-n"><b>Tunde Adeyemi</b><small>Brain MRI &middot; Mon 11:30 am</small></div><span class="st st-sch">Scheduled</span></li><li class="rg-r"><span class="rg-av">HB</span><div class="rg-n"><b>Halima Bello</b><small>MRA - Chest &middot; Mon 11:15 am</small></div><span class="st st-prog">In Progress</span></li><li class="rg-r"><span class="rg-av">SB</span><div class="rg-n"><b>Segun Bakare</b><small>Full Body CT Scan &middot; Mon 9:30 am</small></div><span class="st st-rep">Report Processing</span></li><li class="rg-r"><span class="rg-av">CO</span><div class="rg-n"><b>Chioma Okafor</b><small>Spine MRI &middot; Tue 9:00 am</small></div><span class="st st-sch">Scheduled</span></li></ul>\n<p class="rg-foot">1 booking request waiting in Booking Requests</p></div>\n<div class="pv-ar" aria-hidden="true"><span>Patients choose from your times</span><svg class="rq-ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div>\n<div class="rg rs"><div class="rg-h"><span class="rg-tag rs">ResQ</span><b class="rg-t">Choose a time</b></div><div class="rg-b">\n<div class="pv-cal-h"><b>December 2026</b></div>\n<div class="pv-cal"><span class="dw">Mo</span><span class="dw">Tu</span><span class="dw">We</span><span class="dw">Th</span><span class="dw">Fr</span><span class="dw">Sa</span><span class="dw">Su</span>\n<template data-for="pvCal" data-as="c"><button type="button" class="pv-dc {{ c.cls }}" disabled="{{ c.dis }}" aria-pressed="{{ c.on }}" onClick="{{ c.pick }}">{{ c.n }}</button></template></div>\n<p class="rg-lab">{{ pvDateLbl }}</p>\n<div class="pv-slots"><template data-for="pvSlots" data-as="t"><button type="button" class="pv-sl {{ t.cls }}" aria-pressed="{{ t.on }}" onClick="{{ t.pick }}">{{ t.t }}</button></template></div>\n</div></div>\n<!-- <p class="pv-samp left">Sample data. Days you close are not offered.</p> -->\n</div></template>\n<template data-if="pvTpay"><div class="pv-pair one pv-in">\n<div class="rg"><div class="rg-h"><span class="rg-tag">Rego</span><b class="rg-t">Payments</b></div><div class="rg-b">\n<p class="rg-lab first">Set up your bank details</p>\n<div class="pv-f2 bk"><div class="pv-fl"><small>Bank</small><span class="ph">Select bank</span></div><div class="pv-fl"><small>Account number</small><span class="ph">10 digits</span></div></div>\n<span class="rg-bt dark">Verify Account Details</span>\n<p class="rg-lab">Payment History</p>\n<ul class="rg-list pay">\n<li class="rg-r"><div class="rg-n"><b>&#8358;8,000 <span class="st st-ok">Success</span></b><small>Full blood count (FBC) &middot; Transfer</small></div><small class="rg-w">Dec 3, 3:50 PM</small></li>\n<li class="rg-r"><div class="rg-n"><b>&#8358;5,000 <span class="st st-ok">Success</span></b><small>X-ray &middot; USSD</small></div><small class="rg-w">Dec 4, 12:50 AM</small></li>\n<li class="rg-r"><div class="rg-n"><b>&#8358;12,750 <span class="st st-ok">Success</span></b><small>Echocardiogram &middot; Card</small></div><small class="rg-w">Dec 4, 2:50 PM</small></li>\n</ul></div></div>\n<!-- <p class="pv-samp left">Sample data. Bank details are never shown on this page.</p> -->\n</div></template>\n<template data-if="pvTovw"><div class="pv-pair one pv-in">\n<div class="rg"><div class="rg-h"><span class="rg-tag">Rego</span><b class="rg-t">Overview</b></div><div class="rg-b">\n<div class="pv-kp"><div><small>Total Appointments</small><b>18</b></div><div><small>Completed</small><b>15</b></div><div><small>Upcoming</small><b>03</b></div><div><small>Cancelled</small><b>00</b></div></div>\n<p class="rg-lab">Revenue by service</p>\n<ul class="pv-br"><li><span>MRI Scan</span><div class="pv-bar"><i style="--w:92%;--c:var(--indigo)"></i></div></li><li><span>Full Blood Count (CBC)</span><div class="pv-bar"><i style="--w:74%;--c:var(--azure)"></i></div></li><li><span>Hepatitis B and C</span><div class="pv-bar"><i style="--w:58%;--c:var(--aqua)"></i></div></li><li><span>Echocardiogram</span><div class="pv-bar"><i style="--w:40%;--c:var(--orchid)"></i></div></li><li><span>Malaria Test</span><div class="pv-bar"><i style="--w:26%;--c:var(--pink)"></i></div></li></ul>\n</div></div>\n<!-- <p class="pv-samp left">Sample data and relative bars, not real figures.</p> -->\n</div></template>\n</div>\n</div>\n</div></section>\n<section class="pv-sec pv-tint" id="pv-start"><div class="wrap pv-sg">\n<div class="pv-sc">\n<div class="sp-hd"><h2 class="rq-h2">Bring your centre onto ResQ, without the complicated setup.</h2>\n<p class="lead">Create your provider account, add the information patients need to find you, and prepare your services for booking. Your team then manages the requests that come through Rego.</p></div>\n<ol class="sp-flow pv-fl4">\n<li><span class="sp-n">1</span><div><b>Create your provider account</b><p>Start from the Rego sign-up page.</p></div></li>\n<li><span class="sp-n">2</span><div><b>Add your centre details</b><p>Tell patients who you are and where to find you.</p></div></li>\n<li><span class="sp-n">3</span><div><b>List services, prices and hours</b><p>Set up what you offer and when you are open.</p></div></li>\n<li><span class="sp-n">4</span><div><b>Start managing booking requests</b><p>Confirm requests yourself, or turn on auto-confirm.</p></div></li>\n</ol>\n<div class="pv-cta-r"><a class="rq-btn rq-btn--primary" href="/sign-in/provider">List your facility</a></div>\n<p class="pv-fine">No monthly software subscription to start using Rego. Any applicable transaction, settlement or service charges are made clear before you join.</p>\n</div>\n<div class="pv-fit"><p class="pv-fit-t">Built around diagnostic businesses like yours.</p>\n<div class="pv-ph2"><figure><img src="/assets/img/mri.jpg" alt="An MRI scanner and patient table in a bright scan room" loading="lazy"><figcaption>Imaging centres</figcaption></figure><figure><img src="/assets/img/lab.jpg" alt="A laboratory scientist holding up a sample" loading="lazy"><figcaption>Medical laboratories</figcaption></figure></div>\n<ul class="pv-tags"><li>Imaging centres</li><li>Medical laboratories</li><li>Diagnostic units in hospitals</li><li>Multi-service facilities</li></ul></div>\n</div></section>\n<section class="pv-sec" id="pv-faq"><div class="wrap sp-two">\n<div class="sp-hd"><h2 class="rq-h2">The important questions, answered.</h2>\n<div class="sp-help"><h3>Still have a question?</h3><p>Talk to the ResQ team before you decide. We are happy to walk you through Rego.</p><a class="rq-btn rq-btn--primary" href="mailto:Hello@resqhealthcare.com">Contact support</a></div></div>\n<div class="rq-acc sp-acc"><template data-for="pvFaq" data-as="o"><details name="pv-faq"><summary>{{ o.q }}<svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><p>{{ o.a }}</p></details></template></div>\n</div></section>\n\n<section class="pv-end"><div class="wrap"><div class="pv-cta"><img class="pat" src="/assets/img/resq-pattern.svg" alt="">\n<div class="pv-cta-t"><h2>Make it easier for patients to find your services. Easier for your team to manage them.</h2>\n<p>Join the ResQ network and bring your diagnostic services, bookings and business activity together through Rego.</p>\n<div class="pv-cta-r"><a class="rq-btn rq-btn--primary" href="/sign-in/provider">List your facility</a><a class="pv-lnk" href="/sign-in/provider">Already using Rego? Log in</a></div>\n<p class="pv-mc">Create your centre account with your phone number. It takes a minute.</p></div>\n</div></div></section>\n</main>\n</template>\n<template data-if="isClin">\n<main id="top" class="pv cl">\n<section class="pv-hero"><div class="wrap pv-hg">\n<div class="pv-hc">\n<span class="eyebrow">RESQ FOR DOCTORS &amp; CLINICIANS</span>\n<h1 class="h1 pv-h1">Refer patients for diagnostics. <span class="pv-hl">Without the usual back-and-forth.</span></h1>\n<p class="lead">Create diagnostic referrals, give patients a clear route to participating centres, and follow their journey from referral to appointment and available results, all through RefByResQ.</p>\n<div class="pv-cta-r"><a class="rq-btn rq-btn--primary" href="/sign-in/clinician">Create a referral</a><a class="rq-btn rq-btn--secondary" href="#cl-how" onClick="{{ clTo }}">See how it works</a></div>\n<ul class="pv-proof"><li>Designed for clinicians</li><li>Patient-centred referrals</li><li>Free to sign up</li></ul>\n</div>\n<div class="pv-stage" role="img" aria-label="Illustration with sample data: a doctor sends a CT Scan referral for the abdomen and pelvis, with contrast. The patient then receives a card to choose a diagnostic centre. The referral is sent, not yet booked.">\n<div class="pv-stage-in cl-stage" aria-hidden="true">\n<img class="pv-pat" src="/assets/img/resq-pattern.svg" alt="">\n<div class="rg cl-fm">\n<div class="rg-h"><span class="rg-tag">RefByResQ</span><b class="rg-t">New referral</b><span class="cl-step">Step 2 of 3</span></div>\n<div class="rg-b">\n<div class="pv-fl"><small>Scan Type</small><span>CT Scan (Computed Tomography)</span></div>\n<div class="pv-f2"><div class="pv-fl"><small>Body Part</small><span>Abdomen &amp; Pelvis</span></div><div class="pv-fl"><small>Contrast</small><span>With Contrast</span></div></div>\n<span class="rg-bt dark cl-send">Send referral</span>\n</div></div>\n<div class="pv-lk"><span class="pv-pill cl-pill">Referral sent. Not booked yet.</span></div>\n<div class="rg rs pv-b cl-pc">\n<div class="rg-h"><span class="rg-tag rs">ResQ</span><b class="rg-t">Your referral</b></div>\n<div class="rg-b">\n<p class="cl-pf">Dr. Amara Bello referred you for</p>\n<p class="pv-chips"><span>CT Scan</span><span>Abdomen &amp; Pelvis</span><span>With contrast</span></p>\n<p class="cl-pn">Next: choose a diagnostic centre and a time.</p>\n<span class="pv-fb">Choose a centre</span>\n</div></div>\n<!-- <p class="pv-samp">Sample data</p> -->\n</div></div>\n</div></section>\n<section class="pv-sec pv-tint" id="cl-how"><div class="wrap">\n<div class="sp-hd"><h2 class="rq-h2">You make the referral. We make the next steps easier to navigate.</h2>\n<p class="lead">Keep the clinical request clear while giving your patient a straightforward way to arrange the diagnostic service. Choose a route to follow it through.</p></div>\n<div class="cl-brw"><span class="cl-brl" id="cl-brl">Who picks the centre?</span>\n<div class="cl-seg" role="group" aria-labelledby="cl-brl"><template data-for="clBr" data-as="o"><button type="button" class="{{ o.cls }}" aria-pressed="{{ o.on }}" onClick="{{ o.pick }}">{{ o.label }}</button></template></div></div>\n<div class="pv-jg">\n<div class="pv-jl" role="tablist" aria-label="Referral journey" onKeyDown="{{ clJKey }}">\n<template data-for="clSteps" data-as="o"><button type="button" role="tab" id="{{ o.id }}" aria-selected="{{ o.on }}" aria-controls="cl-jp" tabindex="{{ o.ti }}" class="pv-st {{ o.cls }}" onClick="{{ o.pick }}"><i>{{ o.n }}</i><span class="pv-st-t"><b>{{ o.t }}</b><small>{{ o.d }}</small></span></button></template>\n</div>\n<div class="pv-jr">\n<div class="pv-jh"><span class="pv-svp">{{ clSpec }}</span><span class="pv-jc">{{ clJcap }}</span></div>\n<div class="pv-pane" id="cl-jp" role="tabpanel" aria-live="polite">\n<template data-if="clJ1"><div class="pv-in"><div class="rg"><div class="rg-h"><span class="rg-tag">RefByResQ</span><b class="rg-t">Scan Details</b><span class="cl-step">Step 2 of 3</span></div><div class="rg-b">\n<div class="pv-fl"><small>Scan Type</small><span>CT Scan (Computed Tomography)</span></div>\n<div class="pv-fl"><small>Body Part</small><span>Abdomen &amp; Pelvis</span></div>\n<div class="pv-fl"><small>Contrast Selection</small><div class="cl-seg cl-con" role="group" aria-label="Contrast selection"><template data-for="clCon" data-as="o"><button type="button" class="{{ o.cls }}" aria-pressed="{{ o.on }}" onClick="{{ o.pick }}">{{ o.label }}</button></template></div></div>\n<div class="pv-fl"><small>Clinical Note</small><span class="ph cl-ta">Optional note for the diagnostic centre</span></div>\n<div class="cl-up">Upload a supporting file<small>PDF, JPG or PNG, up to 10 MB</small></div>\n</div></div>\n<!-- <p class="pv-note">The exact service, body part and contrast selection travel with the referral. Nothing is swapped for a different examination.</p> --></div></template>\n<template data-if="clJ2"><div class="pv-in"><div class="rg"><div class="rg-h"><span class="rg-tag">RefByResQ</span><b class="rg-t">Scan Location &amp; Routing</b><span class="cl-step">Step 3 of 3</span></div><div class="rg-b">\n<p class="rg-lab first">Where should the patient have the scan?</p>\n<div class="cl-ops"><template data-for="clBr" data-as="o"><button type="button" class="cl-op {{ o.cls }}" aria-pressed="{{ o.on }}" onClick="{{ o.pick }}"><span class="cl-rd" aria-hidden="true"></span><span class="cl-opt"><b>{{ o.label }}</b><em>{{ o.tag }}</em><small>{{ o.d1 }}</small><small>{{ o.d2 }}</small></span></button></template></div>\n</div></div>\n<p class="pv-note">Two routes, one referral. The route you pick decides who chooses the centre, and the rest of the journey follows it.</p></div></template>\n<template data-if="clJ3"><div class="pv-in"><div class="rg"><div class="rg-h"><span class="rg-tag">RefByResQ</span><b class="rg-t">Referring Clinician Authorisation</b></div><div class="rg-b cl-au">\n<div class="cl-id"><span class="rg-av lg">AB</span><div><b>Dr. Amara Bello</b><small>General practitioner &middot; Lagos</small></div></div>\n<div class="cl-reg"><small>Regulatory accreditation</small><p><b>MDCN no. &bull;&bull;&bull;&bull;&bull;&bull;</b></p></div>\n<p class="cl-att">&ldquo;I certify, under professional standards, that I am a registered medical practitioner and that the requested examination is medically justified by clinical evaluation.&rdquo;</p>\n<div class="cl-sig"><span class="cl-sg">Dr. Amara Bello</span><small>Digitally signed on ResQ</small></div>\n<div class="cl-req"><span class="cl-pdf">PDF</span><div><b>Clinical_Requisition_Order.pdf</b><small>1 page &middot; Digitally sealed &middot; Bound to referral</small></div><span class="rg-bt">View</span></div>\n</div></div>\n<p class="pv-note">Every referral carries your professional details and a digital signature. The requisition order is generated and attached to the referral.</p></div></template>\n<template data-if="clJ4"><div class="pv-in">\n<template data-if="clDoc"><div><div class="rg"><div class="rg-h"><span class="rg-tag">RefByResQ</span><b class="rg-t">Select a diagnostic centre</b></div>\n<p class="rg-sub plain">Order: Ngozi Eze &middot; CT Scan &middot; Abdomen &amp; Pelvis</p>\n<div class="cl-cs">\n<article class="cl-cc on"><div class="cl-ch"><span class="cl-cm">HP</span><div><b>Harbour Point Diagnostics</b><small>Lekki, Lagos</small></div><span class="st st-prog">4 slots available</span></div>\n<p class="rg-lab">Choose a time</p><div class="pv-slots"><template data-for="clSlots" data-as="t"><button type="button" class="pv-sl {{ t.cls }}" aria-pressed="{{ t.on }}" onClick="{{ t.pick }}">{{ t.t }}</button></template></div>\n<p class="cl-sel">{{ clSlotLbl }}</p><span class="rg-bt dark">Select &amp; Book</span></article>\n<article class="cl-cc"><div class="cl-ch"><span class="cl-cm b">MI</span><div><b>Mainland Imaging Centre</b><small>Yaba, Lagos</small></div><span class="st st-sch">6 slots available</span></div></article>\n</div></div>\n<p class="pv-note">You pick the centre and a time from the slots shown. The booking then follows the centre\'s confirmation settings, so a chosen time is not yet a confirmed appointment.</p></div></template>\n<template data-if="clPat"><div><div class="rg rs"><div class="rg-h"><span class="rg-tag rs">ResQ</span><b class="rg-t">Your referral</b></div><div class="rg-b">\n<p class="cl-pf">Dr. Amara Bello referred you for</p>\n<p class="pv-chips"><span>CT Scan</span><span>Abdomen &amp; Pelvis</span><span>With contrast</span></p>\n<div class="cl-lnk"><small>Secure link sent by</small><b>SMS and email</b></div>\n<p class="rg-lab">Choose a centre</p>\n<div class="pv-fl"><span class="ph">Search centres</span></div>\n<div class="cl-ch"><span class="cl-cm">HP</span><div><b>Harbour Point Diagnostics</b><small>Lekki, Lagos</small></div><span class="rg-bt">Select &amp; Book</span></div>\n</div></div>\n<p class="pv-note">Your patient receives the link by SMS and email, then chooses a centre and time. Until they do, the referral stays as sent, not booked.</p></div></template>\n</div></template>\n<template data-if="clJ5"><div class="pv-in"><div class="rg"><div class="rg-h"><span class="rg-tag">RefByResQ</span><b class="rg-t">Referrals</b></div>\n<ul class="rg-list"><li class="rg-r hi"><span class="rg-av">NE</span><div class="rg-n"><b>Ngozi Eze</b><small>CT Scan &middot; Abdomen &amp; Pelvis &middot; REF-0001</small></div><span class="st st-prog">Booking in Progress</span></li></ul>\n<ol class="cl-lad">\n<li class="done"><i><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></i><div><b>Referral sent</b><small>Your patient and the centre have the request.</small></div></li>\n<li class="now"><i></i><div><b>Booking in Progress</b><small>The patient is choosing, or the centre is reviewing.</small></div></li>\n<li><i></i><div><b>Confirmed</b><small>The centre confirms automatically or after review.</small></div></li>\n<li><i></i><div><b>Scan completed</b><small>The centre delivers the service.</small></div></li>\n<li><i></i><div><b>Report sent</b><small>Sent to you and your patient when the centre has it ready.</small></div></li>\n</ol></div>\n<p class="pv-note">A referral is not a booking, and a booking is not a confirmed appointment.</p></div></template>\n</div>\n</div>\n</div>\n</div></section>\n<section class="pv-sec" id="cl-product"><div class="wrap">\n<div class="sp-hd"><h2 class="rq-h2">Every referral, clearer from the start.</h2>\n<p class="lead">Create, review and follow diagnostic referrals from one familiar workspace. <!-- These are RefByResQ screens rebuilt with sample data. --></p></div>\n<div class="pv-tabs" role="tablist" aria-label="RefByResQ workspace" onKeyDown="{{ clTKey }}">\n<template data-for="clTabs" data-as="o"><button type="button" role="tab" id="{{ o.id }}" aria-selected="{{ o.on }}" aria-controls="cl-tp" tabindex="{{ o.ti }}" class="pv-tb {{ o.cls }}" onClick="{{ o.pick }}">{{ o.label }}</button></template>\n</div>\n<div class="pv-tp" id="cl-tp" role="tabpanel">\n<div class="pv-tc"><h3>{{ clTabH }}</h3><p>{{ clTabP }}</p><ul class="pv-bl"><template data-for="clTabB" data-as="b"><li><span class="pv-tk"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span><span>{{ b.t }}</span></li></template></ul></div>\n<div class="pv-tv">\n<template data-if="clTnew"><div class="pv-pair one pv-in">\n<div class="rg"><div class="rg-h"><span class="rg-tag">RefByResQ</span><b class="rg-t">Scan Details</b><span class="cl-step">Step 2 of 3</span></div><div class="rg-b">\n<div class="pv-f2"><div class="pv-fl"><small>Scan Type</small><span>CT Scan</span></div><div class="pv-fl"><small>Body Part</small><span>Abdomen &amp; Pelvis</span></div></div>\n<div class="pv-fl"><small>Contrast Selection</small><div class="cl-seg cl-con" role="group" aria-label="Contrast selection"><template data-for="clCon" data-as="o"><button type="button" class="{{ o.cls }}" aria-pressed="{{ o.on }}" onClick="{{ o.pick }}">{{ o.label }}</button></template></div></div>\n<div class="pv-fl"><small>Clinical Note</small><span class="ph cl-ta">Optional note for the diagnostic centre</span></div>\n<div class="cl-up">Upload a supporting file<small>PDF, JPG or PNG, up to 10 MB</small></div>\n<p class="cl-out"><small>Sent with the referral</small><b>{{ clSpec }}</b></p>\n</div></div>\n<!-- <p class="pv-samp left">Sample data. Change the contrast to see it carried through.</p> -->\n</div></template>\n<template data-if="clTcentre"><div class="pv-pair one pv-in"><div class="rg"><div class="rg-h"><span class="rg-tag">RefByResQ</span><b class="rg-t">Select a diagnostic centre</b></div>\n<p class="rg-sub plain">Order: Ngozi Eze &middot; CT Scan &middot; Abdomen &amp; Pelvis</p>\n<div class="cl-cs">\n<article class="cl-cc on"><div class="cl-ch"><span class="cl-cm">HP</span><div><b>Harbour Point Diagnostics</b><small>Lekki, Lagos</small></div><span class="st st-prog">4 slots available</span></div>\n<p class="rg-lab">Choose a time</p><div class="pv-slots"><template data-for="clSlots" data-as="t"><button type="button" class="pv-sl {{ t.cls }}" aria-pressed="{{ t.on }}" onClick="{{ t.pick }}">{{ t.t }}</button></template></div>\n<p class="cl-sel">{{ clSlotLbl }}</p><span class="rg-bt dark">Select &amp; Book</span></article>\n<article class="cl-cc"><div class="cl-ch"><span class="cl-cm b">MI</span><div><b>Mainland Imaging Centre</b><small>Yaba, Lagos</small></div><span class="st st-sch">6 slots available</span></div></article>\n</div></div>\n<!-- <p class="pv-samp left">Sample data. Pick a time to see it update.</p> --></div></template>\n<template data-if="clTsent"><div class="pv-pair one pv-in">\n<div class="rg"><div class="rg-h"><span class="rg-tag">RefByResQ</span><b class="rg-t">Referral submitted</b><span class="st st-prog">Booking in Progress</span></div><div class="rg-b">\n<div class="cl-ok"><span class="cl-okc"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span><div><b>Clinical requisition sent</b><small>The referral is created and routed. The appointment is not confirmed yet.</small></div></div>\n<div class="cl-3">\n<div><small>Patient</small><b>Ngozi Eze</b><span>Contact details held in the referral</span></div>\n<div><small>Ordered examination</small><b>CT Scan &middot; Abdomen &amp; Pelvis</b><span>With contrast</span></div>\n<div><small>Facility and appointment</small><b>Harbour Point Diagnostics</b><span>Mon 14 Dec, 8:30 am</span></div>\n</div>\n<p class="rg-lab">Referral reference</p><p class="cl-ref">REF-0001</p>\n<ul class="cl-cl"><li><span class="pv-tk"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span>Order sent to the diagnostic centre</li><li><span class="pv-tk"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span>SMS and email sent to the patient</li><li><span class="pv-tk"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span>Requisition PDF generated</li></ul>\n<div class="cl-bts"><span class="rg-bt dark">View requisition PDF</span><span class="rg-bt">Return to referrals</span></div>\n</div></div>\n<!-- <p class="pv-samp left">Sample data.</p> -->\n</div></template>\n<template data-if="clTcal"><div class="pv-pair one pv-in">\n<div class="rg"><div class="rg-h"><span class="rg-tag">RefByResQ</span><b class="rg-t">Diagnostic &amp; Referral Calendar</b></div>\n<div class="cl-flt" role="group" aria-label="Filter by status"><template data-for="clFilt" data-as="o"><button type="button" class="cl-fc {{ o.cls }}" aria-pressed="{{ o.on }}" onClick="{{ o.pick }}">{{ o.label }}<i>{{ o.n }}</i></button></template></div>\n<ul class="rg-list"><template data-for="clRows" data-as="r"><li class="rg-r"><span class="rg-av">{{ r.av }}</span><div class="rg-n"><b>{{ r.name }}</b><small>{{ r.sub }}</small></div><span class="st {{ r.cls }}">{{ r.st }}</span></li></template></ul>\n<p class="rg-foot">Showing {{ clShown }} of 5 referrals</p></div>\n<!-- <p class="pv-samp left">Sample data. Use the filters to change the list.</p> -->\n</div></template>\n</div>\n</div>\n</div></section>\n<section class="pv-sec pv-tint" id="cl-patient"><div class="wrap cl-pg">\n<div class="cl-pgc">\n<div class="sp-hd"><h2 class="rq-h2">A clearer next step for your patient.</h2>\n<p class="lead">A referral should tell your patient what to do next, not leave them wondering which centre to contact or how to arrange a scan.</p></div>\n<ul class="pv-bl cl-pbl">\n<li><span class="pv-tk"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span><span>The examination you chose comes with the referral, so they are not asked to explain it again.</span></li>\n<li><span class="pv-tk"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span><span>A secure link by SMS and email shows directions, preparation instructions and scan status.</span></li>\n<li><span class="pv-tk"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span><span>If you let them choose, they compare participating centres by budget, location and schedule.</span></li>\n<li><span class="pv-tk"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span><span>They can book for themselves or someone they care for, as a guest on ResQ.</span></li>\n<li><span class="pv-tk"><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span><span>ResQ support is there if they cannot find an option or need help booking.</span></li>\n</ul>\n</div>\n<div class="cl-phw"><figure class="cl-photo tall"><img src="/assets/img/mri-patient.jpg" alt="A patient resting on an MRI table, ready for a scan" loading="lazy"></figure>\n<div class="cl-phone" role="img" aria-label="Illustration with sample data: the patient side of a referral, showing the examination, the stages of the journey and a participating centre.">\n<div class="cl-pt-h"><span class="rg-tag rs">ResQ</span><b>Your referral</b></div>\n<p class="cl-pf">Referred by Dr. Amara Bello</p>\n<p class="pv-chips"><span>CT Scan</span><span>Abdomen &amp; Pelvis</span><span>With contrast</span></p>\n<ol class="cl-trk"><li class="done"><i><svg class="rq-ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></i>Referral received</li><li class="now"><i></i>Choose a centre and time</li><li><i></i>Appointment confirmed</li><li><i></i>Scan and report</li></ol>\n<div class="cl-ch"><span class="cl-cm">HP</span><div><b>Harbour Point Diagnostics</b><small>Lekki, Lagos</small></div></div>\n<span class="pv-fb cl-wide">Select &amp; Book</span>\n</div>\n<!-- <p class="pv-samp left">Sample data</p> -->\n</div>\n</div></section>\n<section class="pv-sec" id="cl-start"><div class="wrap pv-sg">\n<div class="pv-sc">\n<div class="sp-hd"><h2 class="rq-h2">Start referring in a few clear steps.</h2>\n<p class="lead">Create your clinician account, add your professional details and send your first referral. Your role is set as a clinician from the start.</p></div>\n<ol class="sp-flow pv-fl4">\n<li><span class="sp-n">1</span><div><b>Create your clinician account</b><p>Start from the clinician sign-up. It is free to sign up.</p></div></li>\n<li><span class="sp-n">2</span><div><b>Add your professional details</b><p>Your name, specialty, practice and MDCN registration number.</p></div></li>\n<li><span class="sp-n">3</span><div><b>Create your first referral</b><p>Choose the examination, add the patient and send it.</p></div></li>\n</ol>\n<div class="pv-cta-r"><a class="rq-btn rq-btn--primary" href="/sign-in/clinician">Create a referral</a></div>\n<p class="pv-fine">Sign in or create your doctor account with your phone number.</p>\n</div>\n<div class="pv-fit"><figure class="cl-photo wide"><img src="/assets/img/screening.jpg" alt="A doctor talking with a patient in a consulting room" loading="lazy"></figure><p class="pv-fit-t">Your details stay with every referral.</p>\n<div class="rg"><div class="rg-h"><span class="rg-tag">RefByResQ</span><b class="rg-t">Clinician profile</b></div><div class="rg-b cl-au">\n<div class="cl-id"><span class="rg-av lg">AB</span><div><b>Dr. Amara Bello</b><small>General practitioner &middot; Lagos</small></div></div>\n<div class="cl-reg"><small>Regulatory accreditation</small><p><b>MDCN no. &bull;&bull;&bull;&bull;&bull;&bull;</b></p></div>\n<div class="cl-sig"><span class="cl-sg">Dr. Amara Bello</span><small>Digitally signed on ResQ</small></div>\n</div></div>\n<!-- <p class="pv-samp left">Sample profile and sample data.</p> --></div>\n</div></section>\n<section class="pv-sec pv-tint" id="cl-faq"><div class="wrap sp-two">\n<div class="sp-hd"><h2 class="rq-h2">The important questions, answered.</h2>\n<div class="sp-help"><h3>Still have a question?</h3><p>Talk to the ResQ team before you decide. We are happy to walk you through RefByResQ.</p><a class="rq-btn rq-btn--primary" href="mailto:Hello@resqhealthcare.com">Contact support</a></div></div>\n<div class="rq-acc sp-acc"><template data-for="clFaq" data-as="o"><details name="cl-faq"><summary>{{ o.q }}<svg class="rq-ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><p>{{ o.a }}</p></details></template></div>\n</div></section>\n\n<section class="pv-end"><div class="wrap"><div class="pv-cta cl-cta"><img class="pat" src="/assets/img/resq-pattern.svg" alt=""><img class="cl-ctaimg" src="/assets/img/ct.jpg" alt="" loading="lazy">\n<div class="pv-cta-t"><h2>Give your patients a clearer way to complete their diagnostics.</h2>\n<p>Create the referral, help them reach a suitable centre and stay informed about the next steps, without adding unnecessary work to your day.</p>\n<div class="pv-cta-r"><a class="rq-btn rq-btn--primary" href="/sign-in/clinician">Create a referral</a></div>\n<p class="pv-mc">Sign in or create your doctor account with your phone number.</p></div>\n</div></div></section>\n</main>\n</template>\n<template data-if="isAbout"><main id="top" class="pv ab">\n<section class="ab-hero" onPointerMove="{{ abMove }}"><div class="ab-dots" aria-hidden="true"></div><div class="bl-blob b1" aria-hidden="true"></div><div class="bl-blob b2" aria-hidden="true"></div><svg class="ab-rings" viewBox="0 0 600 600" fill="none" aria-hidden="true"><circle class="ab-r1" cx="300" cy="300" r="290" stroke="#181962" stroke-width="1.5"/><circle class="ab-r2" cx="300" cy="300" r="225" stroke="#181962" stroke-width="1.5" stroke-dasharray="3 9"/><circle class="ab-r3" cx="300" cy="300" r="160" stroke="#181962" stroke-width="1.5"/><circle cx="300" cy="300" r="96" fill="#59EBE9" fill-opacity=".38"/><path class="ab-ecg" pathLength="700" d="M70 300h120l30-74 44 150 40-112 26 36h200" stroke="#181962" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>\n<div class="wrap ab-hw"><span class="eyebrow ab-u" style="--d:0ms">ABOUT RESQ</span><h1 class="ab-h1 ab-u" style="--d:120ms">Getting healthcare shouldn\'t be <span class="ab-mk">the hard part.</span></h1><p class="ab-lede ab-u" style="--d:300ms">Behind every scan, appointment and medical referral is a person looking for answers. We believe finding the care you need should feel simpler, clearer and more connected.</p></div>\n<div class="ab-scan" aria-hidden="true"><div class="ab-sgrid"></div><svg class="ab-rings" viewBox="0 0 600 600" fill="none" aria-hidden="true"><circle class="ab-r1" cx="300" cy="300" r="290" stroke="#59EBE9" stroke-width="1.5"/><circle class="ab-r2" cx="300" cy="300" r="225" stroke="#59EBE9" stroke-width="1.5" stroke-dasharray="3 9"/><circle class="ab-r3" cx="300" cy="300" r="160" stroke="#59EBE9" stroke-width="1.5"/><circle cx="300" cy="300" r="96" fill="#59EBE9" fill-opacity=".22"/><path class="ab-ecg" pathLength="700" d="M70 300h120l30-74 44 150 40-112 26 36h200" stroke="#59EBE9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="wrap ab-hw"><span class="eyebrow">SCAN VIEW</span><div class="ab-h1">Getting healthcare should be <span class="ab-sm">the simple part.</span></div><p class="ab-lede">Discover scans and lab services, compare, book, and follow the journey all the way through to results.</p></div><span class="ab-an a1"><b>01</b>Discover</span><span class="ab-an a2"><b>02</b>Compare</span><span class="ab-an a3"><b>03</b>Book</span><span class="ab-an a4"><b>04</b>Results</span></div>\n<div class="ab-lens" aria-hidden="true"><span class="ab-lt">SCAN VIEW</span></div>\n<p class="ab-hint"><span class="ab-hm">Move your cursor to scan this page</span><span class="ab-ht">Drag to scan this page</span></p></section>\n<div class="ab-mqw"><div class="ab-mq ab-m1" aria-hidden="true"><div class="ab-mqt"><span>X-ray</span><i aria-hidden="true"></i><span>Ultrasound</span><i aria-hidden="true"></i><span>MRI</span><i aria-hidden="true"></i><span>CT scan</span><i aria-hidden="true"></i><span>Mammogram</span><i aria-hidden="true"></i><span>Lab tests</span><i aria-hidden="true"></i><span>ECG</span><i aria-hidden="true"></i><span>X-ray</span><i aria-hidden="true"></i><span>Ultrasound</span><i aria-hidden="true"></i><span>MRI</span><i aria-hidden="true"></i><span>CT scan</span><i aria-hidden="true"></i><span>Mammogram</span><i aria-hidden="true"></i><span>Lab tests</span><i aria-hidden="true"></i><span>ECG</span><i aria-hidden="true"></i><span>X-ray</span><i aria-hidden="true"></i><span>Ultrasound</span><i aria-hidden="true"></i><span>MRI</span><i aria-hidden="true"></i><span>CT scan</span><i aria-hidden="true"></i><span>Mammogram</span><i aria-hidden="true"></i><span>Lab tests</span><i aria-hidden="true"></i><span>ECG</span><i aria-hidden="true"></i><span>X-ray</span><i aria-hidden="true"></i><span>Ultrasound</span><i aria-hidden="true"></i><span>MRI</span><i aria-hidden="true"></i><span>CT scan</span><i aria-hidden="true"></i><span>Mammogram</span><i aria-hidden="true"></i><span>Lab tests</span><i aria-hidden="true"></i><span>ECG</span><i aria-hidden="true"></i></div></div><div class="ab-mq ab-m2" aria-hidden="true"><div class="ab-mqt"><span>Knowledge</span><i aria-hidden="true"></i><span>Access</span><i aria-hidden="true"></i><span>Support</span><i aria-hidden="true"></i><span>Clarity</span><i aria-hidden="true"></i><span>Choice</span><i aria-hidden="true"></i><span>Care</span><i aria-hidden="true"></i><span>Connection</span><i aria-hidden="true"></i><span>Knowledge</span><i aria-hidden="true"></i><span>Access</span><i aria-hidden="true"></i><span>Support</span><i aria-hidden="true"></i><span>Clarity</span><i aria-hidden="true"></i><span>Choice</span><i aria-hidden="true"></i><span>Care</span><i aria-hidden="true"></i><span>Connection</span><i aria-hidden="true"></i><span>Knowledge</span><i aria-hidden="true"></i><span>Access</span><i aria-hidden="true"></i><span>Support</span><i aria-hidden="true"></i><span>Clarity</span><i aria-hidden="true"></i><span>Choice</span><i aria-hidden="true"></i><span>Care</span><i aria-hidden="true"></i><span>Connection</span><i aria-hidden="true"></i><span>Knowledge</span><i aria-hidden="true"></i><span>Access</span><i aria-hidden="true"></i><span>Support</span><i aria-hidden="true"></i><span>Clarity</span><i aria-hidden="true"></i><span>Choice</span><i aria-hidden="true"></i><span>Care</span><i aria-hidden="true"></i><span>Connection</span><i aria-hidden="true"></i></div></div></div>\n<section class="ab-sec" id="ab-story"><div class="wrap ab-story"><div class="ab-side"><span class="eyebrow">OUR STORY</span><h2 class="ab-h2">We believe people deserve a clearer path to care.</h2><svg class="ab-mini" viewBox="0 0 160 40" fill="none" aria-hidden="true"><path d="M2 22h44l8-14 14 30 12-24 8 8h72" stroke="#59EBE9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="ab-prose"><p class="ab-rv"><span class="ab-w" style="--i:0">Finding</span> <span class="ab-w" style="--i:1">out</span> <span class="ab-w" style="--i:2">you</span> <span class="ab-w" style="--i:3">need</span> <span class="ab-w" style="--i:4">a</span> <span class="ab-w" style="--i:5">medical</span> <span class="ab-w" style="--i:6">examination</span> <span class="ab-w" style="--i:7">is</span> <span class="ab-w" style="--i:8">one</span> <span class="ab-w" style="--i:9">thing.</span> <span class="ab-w" style="--i:10">Figuring</span> <span class="ab-w" style="--i:11">out</span> <span class="ab-w" style="--i:12">where</span> <span class="ab-w" style="--i:13">to</span> <span class="ab-w" style="--i:14">go,</span> <span class="ab-w" style="--i:15">how</span> <span class="ab-w" style="--i:16">much</span> <span class="ab-w" style="--i:17">it</span> <span class="ab-w" style="--i:18">will</span> <span class="ab-w" style="--i:19">cost,</span> <span class="ab-w" style="--i:20">how</span> <span class="ab-w" style="--i:21">to</span> <span class="ab-w" style="--i:22">book</span> <span class="ab-w" style="--i:23">and</span> <span class="ab-w" style="--i:24">what</span> <span class="ab-w" style="--i:25">happens</span> <span class="ab-w" style="--i:26">afterwards</span> <span class="ab-w" style="--i:27">can</span> <span class="ab-w" style="--i:28">be</span> <span class="ab-w" style="--i:29">another</span> <span class="ab-w" style="--i:30">challenge</span> <span class="ab-w" style="--i:31">entirely.</span> </p><p>And sometimes, it\'s not even your own appointment you\'re arranging. It\'s for a parent, a child, a partner or someone who depends on you.</p><p class="ab-big">We believe the process should be easier.</p><p>That\'s the thinking behind ResQ: bringing people, healthcare professionals and diagnostic providers into a more connected experience, where information is easier to find, decisions are clearer and accessing care feels less complicated.</p><p>We\'re starting by making diagnostic healthcare easier to navigate, from discovering scans and laboratory services to arranging appointments and following the journey through to results.</p><p class="ab-pull">Because when someone needs healthcare, they should be able to spend less energy figuring out the process and more energy focusing on what matters.</p></div></div></section>\n<section class="ab-dark" id="ab-mission" onPointerMove="{{ abMove }}"><div class="ab-glow" aria-hidden="true"></div><svg class="ab-bgr" viewBox="0 0 600 600" fill="none" aria-hidden="true"><circle cx="300" cy="300" r="290" stroke="#fff" stroke-opacity=".14" stroke-width="1.5"/><circle cx="300" cy="300" r="220" stroke="#59EBE9" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="3 9"/><circle cx="300" cy="300" r="150" stroke="#fff" stroke-opacity=".14" stroke-width="1.5"/><circle cx="300" cy="300" r="80" stroke="#F998FF" stroke-opacity=".45" stroke-width="1.5"/></svg><div class="wrap"><div class="ab-mv"><div class="ab-mvr"><span class="eyebrow">OUR MISSION</span><p class="ab-st">To empower people with the <mark class="ab-hl">knowledge, access and support</mark> they need to navigate healthcare with confidence.</p></div><div class="ab-mvr"><span class="eyebrow">OUR VISION</span><p class="ab-st">A future where accessing healthcare is <mark class="ab-hl pk">simpler, more connected</mark> and within reach for people across Africa.</p></div></div></div></section>\n<section class="ab-sec" id="ab-drives"><div class="wrap"><div class="ab-hd"><span class="eyebrow">WHAT DRIVES US</span><h2 class="ab-h2">Four ideas we build around.</h2></div><ol class="ab-pr"><li class="p1" style="--k:0"><span class="ab-ghost" aria-hidden="true">01</span><span class="ab-ico"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg></span><h3>Clarity</h3><p>Healthcare information should be understandable, and people should know what they\'re agreeing to, booking or paying for.</p></li><li class="p2" style="--k:1"><span class="ab-ghost" aria-hidden="true">02</span><span class="ab-ico"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20v-8M12 12L6 6M12 12l6-6M6 6v4M6 6h4M18 6v4M18 6h-4"/></svg></span><h3>Choice</h3><p>People deserve meaningful options when deciding where and how to access diagnostic services.</p></li><li class="p3" style="--k:2"><span class="ab-ghost" aria-hidden="true">03</span><span class="ab-ico"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></span><h3>Care</h3><p>Behind every appointment is a real person, sometimes dealing with uncertainty, worry or responsibility for someone else.</p></li><li class="p4" style="--k:3"><span class="ab-ghost" aria-hidden="true">04</span><span class="ab-ico"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 11l7.6-4M8.2 13l7.6 4"/></svg></span><h3>Connection</h3><p>A better healthcare experience depends on patients, clinicians and providers being able to work together more easily.</p></li></ol></div></section>\n<section class="ab-sec ab-people" id="ab-people"><div class="wrap"><div class="ab-hd"><span class="eyebrow">PEOPLE OF RESQ</span><h2 class="ab-h2">Meet the people behind ResQ.</h2><p class="ab-lede">We\'re a team bringing together perspectives from healthcare, technology and the wider patient experience, working to make accessing care simpler and more connected.</p></div><div class="ab-col"><div class="ab-t t1 c-sky"><svg viewBox="0 0 160 100" aria-hidden="true"><path d="M4 54h40l10-26 18 52 14-40 10 14h60" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="ab-chip">Healthcare</span></div><div class="ab-t t2 c-aqua"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M40 14h20v26h26v20H60v26H40V60H14V40h26z" fill="currentColor"/></svg></div><div class="ab-t t3 c-ind"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="50" cy="50" r="8" fill="currentColor"/></svg><span class="ab-chip">Technology</span></div><div class="ab-t t4 c-blush"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M10 80a40 40 0 0 1 80 0" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M26 80a24 24 0 0 1 48 0" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg></div><div class="ab-t t5 c-mist"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="50" cy="50" r="8" fill="currentColor"/></svg></div><div class="ab-t t6 c-vio"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M40 14h20v26h26v20H60v26H40V60H14V40h26z" fill="currentColor"/></svg><span class="ab-chip">Patient experience</span></div><div class="ab-t t7 c-sky"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M10 80a40 40 0 0 1 80 0" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M26 80a24 24 0 0 1 48 0" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg></div><div class="ab-t t8 c-aqua"><svg viewBox="0 0 160 100" aria-hidden="true"><path d="M4 54h40l10-26 18 52 14-40 10 14h60" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div></div></section>\n<section class="ab-sec" id="ab-action"><div class="wrap"><div class="ab-act"><div class="ab-big5"><span class="ab-pulse" aria-hidden="true"><i></i><i></i><i></i></span><span class="ab-num" role="img" aria-label="500"></span><span class="ab-numl">women offered free breast cancer screening</span><div class="ab-dotf" aria-hidden="true"></div></div><div class="ab-actt"><span class="eyebrow">RESQ IN ACTION</span><h2 class="ab-h2">Early detection, made accessible.</h2><p>In November 2024, ResQ Health launched a free breast cancer screening initiative as part of its community work, offering mammograms to women across different communities.</p><a class="ab-l" href="https://www.vanguardngr.com/2024/11/resq-provides-free-mammograms-to-nigerian-women/" target="_blank" rel="noopener">Read the report in Vanguard</a></div></div></div></section>\n<section class="ab-sec" id="ab-work" style="padding-top:0"><div class="wrap"><div class="ab-hd"><span class="eyebrow">WHAT WE\'RE BUILDING TODAY</span><h2 class="ab-h2">One connected experience, three ways in.</h2></div><div class="ab-wk"><div><span class="ab-ico sm ab-c1"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5M11 8.5v5M8.5 11h5"/></svg></span><h3>For patients</h3><p>Find diagnostic services, compare centres and book, for yourself or the people you love.</p><a class="ab-l" href="/" onClick="{{ nav }}">Explore ResQ</a></div><div><span class="ab-ico sm ab-c2"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4V3h6v1M12 10v6M9 13h6"/></svg></span><h3>For clinicians</h3><p>Refer patients with RefByResQ and follow each one from referral to result.</p><a class="ab-l" href="/for-clinicians" onClick="{{ nav }}">See RefByResQ</a></div><div><span class="ab-ico sm ab-c3"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/></svg></span><h3>For providers</h3><p>List your services and manage bookings in one place with Rego.</p><a class="ab-l" href="/for-providers" onClick="{{ nav }}">See Rego</a></div></div></div></section>\n<section class="ab-sec" style="padding-top:0"><div class="wrap"><div class="pv-cta ab-cta"><svg class="ab-bgr ab-bc" viewBox="0 0 600 600" fill="none" aria-hidden="true"><circle cx="300" cy="300" r="290" stroke="#fff" stroke-opacity=".14" stroke-width="1.5"/><circle cx="300" cy="300" r="220" stroke="#59EBE9" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="3 9"/><circle cx="300" cy="300" r="150" stroke="#fff" stroke-opacity=".14" stroke-width="1.5"/><circle cx="300" cy="300" r="80" stroke="#F998FF" stroke-opacity=".45" stroke-width="1.5"/></svg><div class="pv-cta-t"><span class="eyebrow">LOOKING AHEAD</span><h2>We\'re building towards a better healthcare experience. One clearer step at a time.</h2><p>Whether you\'re looking for diagnostic care, supporting a patient or helping deliver healthcare services, there\'s a place for you in the ResQ journey.</p><div class="pv-cta-r"><a class="rq-btn rq-btn--primary" href="/" onClick="{{ nav }}">Explore ResQ</a><a class="rq-btn rq-btn--secondary" href="/for-providers" onClick="{{ nav }}">For Business</a></div></div></div></div></section>\n</main></template>\n<template data-if="isBlog"><main id="top" class="pv bl"><section class="bl-hero"><div class="bl-blob b1" aria-hidden="true"></div><div class="bl-blob b2" aria-hidden="true"></div><div class="wrap bl-hg"><span class="eyebrow">THE RESQ JOURNAL</span><h1 class="h1 bl-h1">Calm reads for <span class="bl-hl">your next scan.</span></h1><p class="lead bl-lead">Plain-language guides on booking, preparing for and making sense of diagnostic care.</p><form class="bl-s" role="search" onSubmit="{{ blSubmit }}"><span class="bl-si"><svg width=\'22\' height=\'22\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\' aria-hidden=\'true\'><circle cx=\'11\' cy=\'11\' r=\'7\'/><path d=\'M20 20l-3.5-3.5\'/></svg></span><input type="search" name="q" placeholder="Search articles, e.g. CT scan or booking" autocomplete="off" aria-label="Search articles" value="{{ blQ }}" onInput="{{ onBlQ }}"><template data-if="blHasQ"><button type="button" class="bl-x" aria-label="Clear search" onClick="{{ blClear }}"><svg width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2.2\' stroke-linecap=\'round\' aria-hidden=\'true\'><path d=\'M6 6l12 12M18 6L6 18\'/></svg></button></template></form><div class="bl-sg"><span>Try</span><template data-for="blSugs" data-as="o"><button type="button" onClick="{{ o.pick }}">{{ o.label }}</button></template></div></div></section><section class="bl-bar"><div class="wrap bl-bw"><div class="bl-tabs" role="group" aria-label="Topics"><template data-for="blTopics" data-as="o"><button type="button" class="{{ o.cls }}" aria-pressed="{{ o.on }}" onClick="{{ o.pick }}">{{ o.label }}</button></template></div><div class="bl-so"><span class="bl-ct" aria-live="polite">{{ blCount }}</span><div class="bl-seg" role="group" aria-label="Sort"><template data-for="blSorts" data-as="o"><button type="button" class="{{ o.cls }}" aria-pressed="{{ o.on }}" onClick="{{ o.pick }}">{{ o.label }}</button></template></div></div></div></section><section class="bl-list"><div class="wrap"><template data-if="blHasFeat"><div class="bl-feat"><span class="bl-fl-t">Latest</span><a class="bl-c feat" href="{{ blFeat.url }}" target="_blank" rel="noopener" style="--i:{{ blFeat.i }}"><span class="bl-cv"><template data-if="blFeat.a1"><svg class=\'bl-art\' viewBox=\'0 0 400 260\' preserveAspectRatio=\'xMidYMid slice\' aria-hidden=\'true\'><rect width=\'400\' height=\'260\' fill=\'#FBEFFD\'/><circle cx=\'330\' cy=\'40\' r=\'90\' fill=\'#F998FF\' opacity=\'.35\'/><circle cx=\'40\' cy=\'250\' r=\'100\' fill=\'#E8F5FB\'/><g class=\'bl-fl\'><rect x=\'96\' y=\'52\' width=\'84\' height=\'150\' rx=\'18\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\'/><rect x=\'108\' y=\'70\' width=\'60\' height=\'10\' rx=\'5\' fill=\'#E3E6F0\'/><rect x=\'108\' y=\'90\' width=\'44\' height=\'10\' rx=\'5\' fill=\'#E3E6F0\'/><circle cx=\'138\' cy=\'160\' r=\'20\' fill=\'#F998FF\' stroke=\'#181962\' stroke-width=\'3\'/><path d=\'M130 160h16\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></g><g class=\'bl-w\' fill=\'none\' stroke=\'#742FC0\' stroke-width=\'3\' stroke-linecap=\'round\'><path d=\'M196 100q14 18 0 36\'/><path d=\'M212 88q24 30 0 60\' opacity=\'.6\'/><path d=\'M228 76q34 42 0 84\' opacity=\'.3\'/></g><g class=\'bl-fl2\'><path d=\'M270 70h66M270 200h66M278 70c0 40 26 40 26 65 0-25 26-25 26-65M278 200c0-40 26-40 26-65 0 25 26 25 26 65\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\' stroke-linejoin=\'round\'/><path d=\'M288 190c4-20 16-22 16-30 0 8 12 10 16 30z\' fill=\'#59EBE9\'/></g></svg></template><template data-if="blFeat.a2"><svg class=\'bl-art\' viewBox=\'0 0 400 260\' preserveAspectRatio=\'xMidYMid slice\' aria-hidden=\'true\'><rect width=\'400\' height=\'260\' fill=\'#E6FAFA\'/><circle cx=\'60\' cy=\'40\' r=\'80\' fill=\'#59EBE9\' opacity=\'.35\'/><circle cx=\'350\' cy=\'240\' r=\'110\' fill=\'#E8F5FB\'/><g class=\'bl-fl\'><rect x=\'120\' y=\'28\' width=\'116\' height=\'196\' rx=\'22\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\'/><rect x=\'134\' y=\'50\' width=\'88\' height=\'40\' rx=\'12\' fill=\'#E8F5FB\' stroke=\'#181962\' stroke-width=\'2.5\'/><circle cx=\'152\' cy=\'70\' r=\'9\' fill=\'#24A0E3\'/><rect x=\'168\' y=\'62\' width=\'42\' height=\'7\' rx=\'3.5\' fill=\'#181962\'/><rect x=\'168\' y=\'75\' width=\'28\' height=\'6\' rx=\'3\' fill=\'#E3E6F0\'/><rect x=\'134\' y=\'100\' width=\'88\' height=\'40\' rx=\'12\' fill=\'#FBEFFD\' stroke=\'#181962\' stroke-width=\'2.5\'/><circle cx=\'152\' cy=\'120\' r=\'9\' fill=\'#F998FF\'/><rect x=\'168\' y=\'112\' width=\'42\' height=\'7\' rx=\'3.5\' fill=\'#181962\'/><rect x=\'168\' y=\'125\' width=\'28\' height=\'6\' rx=\'3\' fill=\'#E3E6F0\'/><rect x=\'134\' y=\'170\' width=\'88\' height=\'34\' rx=\'17\' fill=\'#742FC0\'/><path d=\'M166 187l8 8 16-16\' fill=\'none\' stroke=\'#fff\' stroke-width=\'3.4\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></g><g class=\'bl-fl2\'><circle cx=\'292\' cy=\'92\' r=\'34\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\'/><circle cx=\'292\' cy=\'92\' r=\'14\' fill=\'#59EBE9\' stroke=\'#181962\' stroke-width=\'3\'/></g><g class=\'bl-w\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\'><path d=\'M260 160l24 20 40-44\'/></g></svg></template><template data-if="blFeat.a3"><svg class=\'bl-art\' viewBox=\'0 0 400 260\' preserveAspectRatio=\'xMidYMid slice\' aria-hidden=\'true\'><rect width=\'400\' height=\'260\' fill=\'#E8F5FB\'/><circle cx=\'350\' cy=\'50\' r=\'90\' fill=\'#24A0E3\' opacity=\'.18\'/><circle cx=\'50\' cy=\'230\' r=\'90\' fill=\'#F998FF\' opacity=\'.35\'/><g class=\'bl-fl\'><rect x=\'84\' y=\'54\' width=\'150\' height=\'140\' rx=\'18\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\'/><path d=\'M84 96h150\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/><path d=\'M120 40v28M198 40v28\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/><g fill=\'#E3E6F0\'><rect x=\'104\' y=\'112\' width=\'20\' height=\'16\' rx=\'5\'/><rect x=\'134\' y=\'112\' width=\'20\' height=\'16\' rx=\'5\'/><rect x=\'164\' y=\'112\' width=\'20\' height=\'16\' rx=\'5\'/><rect x=\'194\' y=\'112\' width=\'20\' height=\'16\' rx=\'5\'/><rect x=\'104\' y=\'140\' width=\'20\' height=\'16\' rx=\'5\'/><rect x=\'164\' y=\'140\' width=\'20\' height=\'16\' rx=\'5\'/><rect x=\'104\' y=\'166\' width=\'20\' height=\'16\' rx=\'5\'/><rect x=\'134\' y=\'166\' width=\'20\' height=\'16\' rx=\'5\'/></g><rect x=\'134\' y=\'140\' width=\'20\' height=\'16\' rx=\'5\' fill=\'#59EBE9\'/><rect x=\'194\' y=\'140\' width=\'20\' height=\'16\' rx=\'5\' fill=\'#F998FF\'/></g><g class=\'bl-fl2\'><circle cx=\'292\' cy=\'150\' r=\'46\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\'/><circle cx=\'292\' cy=\'150\' r=\'36\' fill=\'#FBEFFD\'/><path d=\'M292 126v26l16 10\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/><path d=\'M280 96h24\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></g></svg></template><template data-if="blFeat.a4"><svg class=\'bl-art\' viewBox=\'0 0 400 260\' preserveAspectRatio=\'xMidYMid slice\' aria-hidden=\'true\'><rect width=\'400\' height=\'260\' fill=\'#F3EBFB\'/><circle cx=\'70\' cy=\'60\' r=\'90\' fill=\'#B44FD5\' opacity=\'.18\'/><circle cx=\'350\' cy=\'230\' r=\'100\' fill=\'#59EBE9\' opacity=\'.3\'/><g class=\'bl-fl\'><circle cx=\'190\' cy=\'120\' r=\'78\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\'/><circle cx=\'190\' cy=\'120\' r=\'46\' fill=\'#E6FAFA\' stroke=\'#181962\' stroke-width=\'3\'/><circle cx=\'190\' cy=\'120\' r=\'16\' fill=\'#F998FF\' stroke=\'#181962\' stroke-width=\'3\'/><path d=\'M96 204h188\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></g><g class=\'bl-w\' fill=\'none\' stroke=\'#742FC0\' stroke-width=\'3\' stroke-linecap=\'round\'><path d=\'M290 90h40M290 120h56M290 150h30\'/></g></svg></template><template data-if="blFeat.a5"><svg class=\'bl-art\' viewBox=\'0 0 400 260\' preserveAspectRatio=\'xMidYMid slice\' aria-hidden=\'true\'><rect width=\'400\' height=\'260\' fill=\'#FFEFF9\'/><circle cx=\'330\' cy=\'50\' r=\'90\' fill=\'#F998FF\' opacity=\'.35\'/><circle cx=\'50\' cy=\'230\' r=\'100\' fill=\'#E8F5FB\'/><g class=\'bl-fl\'><path d=\'M170 190C110 150 100 118 108 96a32 32 0 0162-10 32 32 0 0162 10c8 22-2 54-62 94z\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\' stroke-linejoin=\'round\'/><path d=\'M138 126h22l10-20 14 36 10-16h20\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></g><g class=\'bl-fl2\'><path d=\'M286 150c-24-16-28-28-25-37a13 13 0 0125-4 13 13 0 0125 4c3 9-1 21-25 37z\' fill=\'#F998FF\' stroke=\'#181962\' stroke-width=\'3\' stroke-linejoin=\'round\'/></g></svg></template><template data-if="blFeat.a6"><svg class=\'bl-art\' viewBox=\'0 0 400 260\' preserveAspectRatio=\'xMidYMid slice\' aria-hidden=\'true\'><rect width=\'400\' height=\'260\' fill=\'#E6FAFA\'/><circle cx=\'60\' cy=\'50\' r=\'90\' fill=\'#59EBE9\' opacity=\'.35\'/><circle cx=\'340\' cy=\'230\' r=\'100\' fill=\'#F998FF\' opacity=\'.3\'/><g class=\'bl-fl\'><path d=\'M200 214c-44-48-62-74-62-102a62 62 0 01124 0c0 28-18 54-62 102z\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\' stroke-linejoin=\'round\'/><circle cx=\'200\' cy=\'112\' r=\'28\' fill=\'#742FC0\' stroke=\'#181962\' stroke-width=\'3\'/><path d=\'M200 98v28M186 112h28\' stroke=\'#fff\' stroke-width=\'4\' stroke-linecap=\'round\'/></g><g class=\'bl-w\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\'><ellipse cx=\'200\' cy=\'226\' rx=\'46\' ry=\'9\'/><ellipse cx=\'200\' cy=\'226\' rx=\'76\' ry=\'15\' opacity=\'.4\'/></g></svg></template></span><span class="bl-cb"><span class="bl-meta"><span class="bl-tp">{{ blFeat.topic }}</span><template data-if="blFeat.hasDate"><time datetime="{{ blFeat.date }}">{{ blFeat.label }}</time></template></span><h3 class="bl-t">{{ blFeat.title }}</h3><template data-if="blFeat.hasEx"><p class="bl-ex">{{ blFeat.ex }}</p></template><span class="bl-ft"><span class="bl-by"><i>R</i>By ResQ Health</span><span class="bl-rd">Read on Medium <svg width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\' aria-hidden=\'true\'><path d=\'M7 17L17 7M9 7h8v8\'/></svg></span></span></span></a></div></template><div class="bl-grid"><template data-for="blCards" data-as="o"><a class="bl-c" href="{{ o.url }}" target="_blank" rel="noopener" style="--i:{{ o.i }}"><span class="bl-cv"><template data-if="o.a1"><svg class=\'bl-art\' viewBox=\'0 0 400 260\' preserveAspectRatio=\'xMidYMid slice\' aria-hidden=\'true\'><rect width=\'400\' height=\'260\' fill=\'#FBEFFD\'/><circle cx=\'330\' cy=\'40\' r=\'90\' fill=\'#F998FF\' opacity=\'.35\'/><circle cx=\'40\' cy=\'250\' r=\'100\' fill=\'#E8F5FB\'/><g class=\'bl-fl\'><rect x=\'96\' y=\'52\' width=\'84\' height=\'150\' rx=\'18\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\'/><rect x=\'108\' y=\'70\' width=\'60\' height=\'10\' rx=\'5\' fill=\'#E3E6F0\'/><rect x=\'108\' y=\'90\' width=\'44\' height=\'10\' rx=\'5\' fill=\'#E3E6F0\'/><circle cx=\'138\' cy=\'160\' r=\'20\' fill=\'#F998FF\' stroke=\'#181962\' stroke-width=\'3\'/><path d=\'M130 160h16\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></g><g class=\'bl-w\' fill=\'none\' stroke=\'#742FC0\' stroke-width=\'3\' stroke-linecap=\'round\'><path d=\'M196 100q14 18 0 36\'/><path d=\'M212 88q24 30 0 60\' opacity=\'.6\'/><path d=\'M228 76q34 42 0 84\' opacity=\'.3\'/></g><g class=\'bl-fl2\'><path d=\'M270 70h66M270 200h66M278 70c0 40 26 40 26 65 0-25 26-25 26-65M278 200c0-40 26-40 26-65 0 25 26 25 26 65\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\' stroke-linejoin=\'round\'/><path d=\'M288 190c4-20 16-22 16-30 0 8 12 10 16 30z\' fill=\'#59EBE9\'/></g></svg></template><template data-if="o.a2"><svg class=\'bl-art\' viewBox=\'0 0 400 260\' preserveAspectRatio=\'xMidYMid slice\' aria-hidden=\'true\'><rect width=\'400\' height=\'260\' fill=\'#E6FAFA\'/><circle cx=\'60\' cy=\'40\' r=\'80\' fill=\'#59EBE9\' opacity=\'.35\'/><circle cx=\'350\' cy=\'240\' r=\'110\' fill=\'#E8F5FB\'/><g class=\'bl-fl\'><rect x=\'120\' y=\'28\' width=\'116\' height=\'196\' rx=\'22\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\'/><rect x=\'134\' y=\'50\' width=\'88\' height=\'40\' rx=\'12\' fill=\'#E8F5FB\' stroke=\'#181962\' stroke-width=\'2.5\'/><circle cx=\'152\' cy=\'70\' r=\'9\' fill=\'#24A0E3\'/><rect x=\'168\' y=\'62\' width=\'42\' height=\'7\' rx=\'3.5\' fill=\'#181962\'/><rect x=\'168\' y=\'75\' width=\'28\' height=\'6\' rx=\'3\' fill=\'#E3E6F0\'/><rect x=\'134\' y=\'100\' width=\'88\' height=\'40\' rx=\'12\' fill=\'#FBEFFD\' stroke=\'#181962\' stroke-width=\'2.5\'/><circle cx=\'152\' cy=\'120\' r=\'9\' fill=\'#F998FF\'/><rect x=\'168\' y=\'112\' width=\'42\' height=\'7\' rx=\'3.5\' fill=\'#181962\'/><rect x=\'168\' y=\'125\' width=\'28\' height=\'6\' rx=\'3\' fill=\'#E3E6F0\'/><rect x=\'134\' y=\'170\' width=\'88\' height=\'34\' rx=\'17\' fill=\'#742FC0\'/><path d=\'M166 187l8 8 16-16\' fill=\'none\' stroke=\'#fff\' stroke-width=\'3.4\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></g><g class=\'bl-fl2\'><circle cx=\'292\' cy=\'92\' r=\'34\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\'/><circle cx=\'292\' cy=\'92\' r=\'14\' fill=\'#59EBE9\' stroke=\'#181962\' stroke-width=\'3\'/></g><g class=\'bl-w\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\'><path d=\'M260 160l24 20 40-44\'/></g></svg></template><template data-if="o.a3"><svg class=\'bl-art\' viewBox=\'0 0 400 260\' preserveAspectRatio=\'xMidYMid slice\' aria-hidden=\'true\'><rect width=\'400\' height=\'260\' fill=\'#E8F5FB\'/><circle cx=\'350\' cy=\'50\' r=\'90\' fill=\'#24A0E3\' opacity=\'.18\'/><circle cx=\'50\' cy=\'230\' r=\'90\' fill=\'#F998FF\' opacity=\'.35\'/><g class=\'bl-fl\'><rect x=\'84\' y=\'54\' width=\'150\' height=\'140\' rx=\'18\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\'/><path d=\'M84 96h150\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/><path d=\'M120 40v28M198 40v28\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/><g fill=\'#E3E6F0\'><rect x=\'104\' y=\'112\' width=\'20\' height=\'16\' rx=\'5\'/><rect x=\'134\' y=\'112\' width=\'20\' height=\'16\' rx=\'5\'/><rect x=\'164\' y=\'112\' width=\'20\' height=\'16\' rx=\'5\'/><rect x=\'194\' y=\'112\' width=\'20\' height=\'16\' rx=\'5\'/><rect x=\'104\' y=\'140\' width=\'20\' height=\'16\' rx=\'5\'/><rect x=\'164\' y=\'140\' width=\'20\' height=\'16\' rx=\'5\'/><rect x=\'104\' y=\'166\' width=\'20\' height=\'16\' rx=\'5\'/><rect x=\'134\' y=\'166\' width=\'20\' height=\'16\' rx=\'5\'/></g><rect x=\'134\' y=\'140\' width=\'20\' height=\'16\' rx=\'5\' fill=\'#59EBE9\'/><rect x=\'194\' y=\'140\' width=\'20\' height=\'16\' rx=\'5\' fill=\'#F998FF\'/></g><g class=\'bl-fl2\'><circle cx=\'292\' cy=\'150\' r=\'46\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\'/><circle cx=\'292\' cy=\'150\' r=\'36\' fill=\'#FBEFFD\'/><path d=\'M292 126v26l16 10\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/><path d=\'M280 96h24\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></g></svg></template><template data-if="o.a4"><svg class=\'bl-art\' viewBox=\'0 0 400 260\' preserveAspectRatio=\'xMidYMid slice\' aria-hidden=\'true\'><rect width=\'400\' height=\'260\' fill=\'#F3EBFB\'/><circle cx=\'70\' cy=\'60\' r=\'90\' fill=\'#B44FD5\' opacity=\'.18\'/><circle cx=\'350\' cy=\'230\' r=\'100\' fill=\'#59EBE9\' opacity=\'.3\'/><g class=\'bl-fl\'><circle cx=\'190\' cy=\'120\' r=\'78\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\'/><circle cx=\'190\' cy=\'120\' r=\'46\' fill=\'#E6FAFA\' stroke=\'#181962\' stroke-width=\'3\'/><circle cx=\'190\' cy=\'120\' r=\'16\' fill=\'#F998FF\' stroke=\'#181962\' stroke-width=\'3\'/><path d=\'M96 204h188\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></g><g class=\'bl-w\' fill=\'none\' stroke=\'#742FC0\' stroke-width=\'3\' stroke-linecap=\'round\'><path d=\'M290 90h40M290 120h56M290 150h30\'/></g></svg></template><template data-if="o.a5"><svg class=\'bl-art\' viewBox=\'0 0 400 260\' preserveAspectRatio=\'xMidYMid slice\' aria-hidden=\'true\'><rect width=\'400\' height=\'260\' fill=\'#FFEFF9\'/><circle cx=\'330\' cy=\'50\' r=\'90\' fill=\'#F998FF\' opacity=\'.35\'/><circle cx=\'50\' cy=\'230\' r=\'100\' fill=\'#E8F5FB\'/><g class=\'bl-fl\'><path d=\'M170 190C110 150 100 118 108 96a32 32 0 0162-10 32 32 0 0162 10c8 22-2 54-62 94z\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\' stroke-linejoin=\'round\'/><path d=\'M138 126h22l10-20 14 36 10-16h20\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></g><g class=\'bl-fl2\'><path d=\'M286 150c-24-16-28-28-25-37a13 13 0 0125-4 13 13 0 0125 4c3 9-1 21-25 37z\' fill=\'#F998FF\' stroke=\'#181962\' stroke-width=\'3\' stroke-linejoin=\'round\'/></g></svg></template><template data-if="o.a6"><svg class=\'bl-art\' viewBox=\'0 0 400 260\' preserveAspectRatio=\'xMidYMid slice\' aria-hidden=\'true\'><rect width=\'400\' height=\'260\' fill=\'#E6FAFA\'/><circle cx=\'60\' cy=\'50\' r=\'90\' fill=\'#59EBE9\' opacity=\'.35\'/><circle cx=\'340\' cy=\'230\' r=\'100\' fill=\'#F998FF\' opacity=\'.3\'/><g class=\'bl-fl\'><path d=\'M200 214c-44-48-62-74-62-102a62 62 0 01124 0c0 28-18 54-62 102z\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'3\' stroke-linejoin=\'round\'/><circle cx=\'200\' cy=\'112\' r=\'28\' fill=\'#742FC0\' stroke=\'#181962\' stroke-width=\'3\'/><path d=\'M200 98v28M186 112h28\' stroke=\'#fff\' stroke-width=\'4\' stroke-linecap=\'round\'/></g><g class=\'bl-w\' fill=\'none\' stroke=\'#181962\' stroke-width=\'3\' stroke-linecap=\'round\'><ellipse cx=\'200\' cy=\'226\' rx=\'46\' ry=\'9\'/><ellipse cx=\'200\' cy=\'226\' rx=\'76\' ry=\'15\' opacity=\'.4\'/></g></svg></template></span><span class="bl-cb"><span class="bl-meta"><span class="bl-tp">{{ o.topic }}</span><template data-if="o.hasDate"><time datetime="{{ o.date }}">{{ o.label }}</time></template></span><h3 class="bl-t">{{ o.title }}</h3><template data-if="o.hasEx"><p class="bl-ex">{{ o.ex }}</p></template><span class="bl-ft"><span class="bl-by"><i>R</i>By ResQ Health</span><span class="bl-rd">Read on Medium <svg width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\' aria-hidden=\'true\'><path d=\'M7 17L17 7M9 7h8v8\'/></svg></span></span></span></a></template></div><template data-if="blNone"><div class="bl-none"><div class="bl-none-i"><svg width=\'22\' height=\'22\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\' aria-hidden=\'true\'><circle cx=\'11\' cy=\'11\' r=\'7\'/><path d=\'M20 20l-3.5-3.5\'/></svg></div><h2>Nothing matches that yet</h2><p>Try a shorter word, or clear the search to see every article.</p><button type="button" class="rq-btn rq-btn--secondary" onClick="{{ blReset }}">Show all articles</button></div></template></div></section><section class="bl-more"><div class="wrap"><div class="bl-mb"><div><h2>More from us on Medium</h2><p>Every article we publish lives on our Medium page. New ones will land here as we move them across.</p></div><div class="bl-mba"><a class="rq-btn rq-btn--secondary" href="https://medium.com/@medresqhealthcare" target="_blank" rel="noopener">Visit our Medium</a><a class="rq-btn rq-btn--primary" href="https://resq-patient.vercel.app/search">Find a service</a></div></div></div></section></main></template><template data-if="isHelpPg"><main id="top" class="pv bl hc"><section class="hc-hero"><div class="bl-blob b1" aria-hidden="true"></div><div class="bl-blob b2" aria-hidden="true"></div><div class="wrap hc-hg"><span class="eyebrow">HELP CENTRE</span><h1 class="h1 bl-h1">How can we <span class="bl-hl">help?</span></h1><p class="lead bl-lead">Search the answers below, or reach the ResQ team directly.</p><form class="bl-s" role="search" onSubmit="{{ blSubmit }}"><span class="bl-si"><svg width=\'22\' height=\'22\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\' aria-hidden=\'true\'><circle cx=\'11\' cy=\'11\' r=\'7\'/><path d=\'M20 20l-3.5-3.5\'/></svg></span><input type="search" name="hq" placeholder="Search help, e.g. booking or referral" autocomplete="off" aria-label="Search help" value="{{ hcQ }}" onInput="{{ onHcQ }}"><template data-if="hcHasQ"><button type="button" class="bl-x" aria-label="Clear search" onClick="{{ hcClear }}"><svg width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2.2\' stroke-linecap=\'round\' aria-hidden=\'true\'><path d=\'M6 6l12 12M18 6L6 18\'/></svg></button></template></form></div></section><section class="hc-con"><div class="wrap"><div class="hc-cards"><a class="hc-card" href="mailto:Hello@resqhealthcare.com"><span class="hc-ti" style="background:#E6FAFA"><svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><rect x=\'7\' y=\'12\' width=\'34\' height=\'25\' rx=\'6\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.4\'/><path d=\'M9 16l15 12 15-12\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.4\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/><circle cx=\'38\' cy=\'13\' r=\'5\' fill=\'#F998FF\' stroke=\'#181962\' stroke-width=\'2.2\'/></svg></span><span class="hc-ct"><b>Email us</b><small>Hello@resqhealthcare.com</small></span></a><a class="hc-card" href="tel:+2347068393906"><span class="hc-ti" style="background:#FBEFFD"><svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><path d=\'M14 8h8l3 10-5 3a22 22 0 009 9l3-5 10 3v8a4 4 0 01-4 4C22 40 8 26 8 12a4 4 0 014-4z\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.4\' stroke-linejoin=\'round\'/><path d=\'M30 10a10 10 0 018 8M30 4a16 16 0 0114 14\' stroke=\'#742FC0\' stroke-width=\'2.4\' stroke-linecap=\'round\' fill=\'none\'/></svg></span><span class="hc-ct"><b>Call us</b><small>+234 706 839 3906</small></span></a><a class="hc-card" href="https://wa.me/2347068393906?text=Hello%2C%20I%20would%20like%20to%20book%20a%20diagnostic%20scan%20with%20ResQ." target="_blank" rel="noopener noreferrer"><span class="hc-ti" style="background:#E8F5FB"><svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><circle cx=\'24\' cy=\'24\' r=\'16\' fill=\'#fff\' stroke=\'#181962\' stroke-width=\'2.4\'/><circle cx=\'24\' cy=\'24\' r=\'6\' fill=\'#59EBE9\' stroke=\'#181962\' stroke-width=\'2.4\'/><path d=\'M13 13l7 7M35 13l-7 7M13 35l7-7M35 35l-7-7\' fill=\'none\' stroke=\'#181962\' stroke-width=\'2.4\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/></svg></span><span class="hc-ct"><b>Help choosing a scan</b><small>Not sure which service is right for you?</small></span></a></div></div></section><section class="hc-ask" id="hc-form"><div class="wrap"><div class="hc-askb"><div class="hc-ai"><h2>Send us a message</h2><p>Tell us what you need and the ResQ team will take it from there.</p><ul class="hc-ways"><li><b>Email</b><a href="mailto:Hello@resqhealthcare.com">Hello@resqhealthcare.com</a></li><li><b>Phone</b><a href="tel:+2347068393906">+234 706 839 3906</a></li></ul></div><form class="hc-form" novalidate onSubmit="{{ hfSubmit }}"><div class="hc-r2"><label class="hc-f"><span>Name</span><input type="text" name="name" autocomplete="name" value="{{ hfN }}" onInput="{{ onHfN }}" aria-required="true"></label><label class="hc-f"><span>Phone number <i>optional</i></span><input type="tel" name="tel" autocomplete="tel" inputmode="tel" value="{{ hfP }}" onInput="{{ onHfP }}"></label></div><label class="hc-f"><span>Email</span><input type="email" name="email" autocomplete="email" value="{{ hfE }}" onInput="{{ onHfE }}" aria-required="true"></label><label class="hc-f"><span>What do you need help with?</span><select name="topic" onChange="{{ onHfT }}" aria-required="true"><option value="">Choose a topic</option><template data-for="hfTopics" data-as="o"><option value="{{ o.key }}" selected="{{ o.sel }}">{{ o.label }}</option></template></select></label><label class="hc-f"><span>Comment</span><textarea name="msg" rows="4" onInput="{{ onHfM }}">{{ hfM }}</textarea></label><template data-if="hfErr"><p class="hc-err" role="alert">{{ hfErr }}</p></template><div class="hc-sub"><button type="submit" class="rq-btn rq-btn--primary" onClick="{{ hfSubmit }}">Send message</button><span>Opens your email app with your message ready to send.</span></div><template data-if="hfDone"><p class="hc-ok" role="status">Your email app should open now. If it does not, write to <a href="mailto:Hello@resqhealthcare.com">Hello@resqhealthcare.com</a>.</p></template></form></div></div></section><section class="hc-faq"><div class="wrap"><div class="hc-fh"><h2>Quick answers</h2><div class="bl-tabs" role="group" aria-label="Help topics"><template data-for="hcTabs" data-as="o"><button type="button" class="{{ o.cls }}" aria-pressed="{{ o.on }}" onClick="{{ o.pick }}">{{ o.label }}</button></template></div></div><div class="rq-acc hc-acc"><template data-for="hcFaq" data-as="o"><details name="hc-faq"><summary>{{ o.q }}<svg class=\'rq-ic\' width=\'22\' height=\'22\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\' aria-hidden=\'true\'><path d=\'M12 5v14M5 12h14\'/></svg></summary><p>{{ o.a }}</p></details></template></div><template data-if="hcNone"><div class="bl-none"><div class="bl-none-i"><svg width=\'22\' height=\'22\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\' aria-hidden=\'true\'><circle cx=\'11\' cy=\'11\' r=\'7\'/><path d=\'M20 20l-3.5-3.5\'/></svg></div><h2>No answer for that yet</h2><p>Email or call us and we will help. Or clear the search to see every answer.</p><button type="button" class="rq-btn rq-btn--secondary" onClick="{{ hcReset }}">Show all answers</button></div></template></div></section></main></template><template data-if="isPrivacy"><main id="top" class="pv bl lg"><section class="lg-hero"><div class="bl-blob b1" aria-hidden="true"></div><div class="bl-blob b2" aria-hidden="true"></div><div class="wrap lg-hg"><span class="eyebrow">LEGAL</span><h1 class="h1 bl-h1">Privacy Policy</h1><p class="lead bl-lead">MedResQ Healthcare, trading as ResQ Health Africa</p><div class="lg-meta"><span class="lg-pill">Effective 6 December 2026</span><a class="lg-sw" href="/terms" onClick="{{ nav }}">Read the Terms of Service</a></div></div></section><section class="lg-wrap"><div class="wrap lg-g"><aside class="lg-toc" aria-label="On this page"><p class="lg-th">On this page</p><nav><template data-for="lgToc" data-as="o"><a href="{{ o.href }}" onClick="{{ o.go }}"><i>{{ o.n }}</i><span>{{ o.t }}</span></a></template></nav></aside><details class="lg-tm"><summary>On this page<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><nav><template data-for="lgToc" data-as="o"><a href="{{ o.href }}" onClick="{{ o.go }}"><i>{{ o.n }}</i><span>{{ o.t }}</span></a></template></nav></details><article class="lg-art"><div class="lg-lead"><p>Your health information deserves particular care. This Privacy Policy explains how MedResQ Healthcare, operating as ResQ Health Africa ("ResQ", "we", "us" or "our"), collects, uses, shares, protects and retains personal information when people use our public website and connected ResQ, RefByResQ and Rego platforms. It also explains the choices and rights available to patients, family members and caregivers, clinicians, providers and other users.</p><p>ResQ helps people discover and book diagnostic services, clinicians create and manage referrals, and participating facilities manage relevant appointments and service-delivery workflows. This may involve information about health, diagnostic procedures, referrals and reports. We treat such information as sensitive and seek to use only what is necessary for the relevant service.</p></div><section class="lg-s" id="lg-privacy-1"><h2><span class="lg-n">1</span><span>Who is responsible for your information?</span></h2><p class="lg-np"><span class="lg-pn">1.1.</span><span class="lg-pt"><strong>MedResQ Healthcare, trading as ResQ Health Africa</strong>, operates the Platform at <strong>https://www.resqhealth.africa</strong> and determines the purposes and means of processing personal information for its own platform operations, such as account administration, marketplace search, booking coordination, referral routing, service support, security and communications. In these contexts, ResQ ordinarily acts as a <strong>data controller</strong> under the Nigeria Data Protection Act, 2023 ("NDPA").</span></p><p class="lg-np"><span class="lg-pn">1.2.</span><span class="lg-pt">Participating diagnostic centres and clinicians have independent professional duties and may be <strong>separate data controllers</strong> for the clinical services they provide, the referrals they originate, their medical records, professional decisions, consent forms, results and legally required recordkeeping. Depending on the specific workflow and agreements, ResQ may also process certain information <strong>on a provider\'s behalf</strong> as a data processor, or work with a provider under another lawful controller arrangement. The allocation of responsibilities depends on the actual processing activity, not merely which application displays the information.</span></p><p class="lg-np"><span class="lg-pn">1.3.</span><span class="lg-pt">Where another organisation independently controls the clinical information it collects, its own privacy notice may also apply. We expect participating professionals and providers to protect confidentiality and use patient data only for authorised care and operational purposes.</span></p><p class="lg-np"><span class="lg-pn">1.4.</span><span class="lg-pt">You can contact ResQ about privacy through the official Help Centre or Contact Us channel on the website. Where a dedicated data protection officer or privacy contact has been designated, its verified details should be available through the same official channel. We may require reasonable identity verification before disclosing sensitive information in response to a request.</span></p></section><section class="lg-s" id="lg-privacy-2"><h2><span class="lg-n">2</span><span>Who this Policy covers</span></h2><p>This Policy applies to (a) website visitors and people searching for diagnostic services; (b) registered and guest patients; (c) parents, guardians, relatives and other people arranging appointments; (d) referring doctors and other authorised clinicians using RefByResQ; (e) diagnostic providers, their staff and approved Rego users; and (f) people who contact support, submit feedback or communicate with ResQ.</p></section><section class="lg-s" id="lg-privacy-3"><h2><span class="lg-n">3</span><span>Personal information we may collect</span></h2><p>We collect information relevant to the function you use. Not every category below is collected from every person.</p><p><strong>Identity and contact details.</strong> Names, date of birth where needed for the service, telephone number, email address, relevant address, account or booking identifiers, and details of a person authorised to manage the booking.</p><p><strong>Account and access information.</strong> Login credentials or authentication records, verification and security-event data, user role and permissions, account preferences and account activity. Passwords and security secrets should be protected using appropriate controls rather than stored or transmitted in unnecessary readable form.</p><p><strong>Diagnostic and health-related information.</strong> Requested examination or laboratory investigation, modality, body part, contrast requirements, referral notes, relevant medical history or safety information submitted for a particular service, clinician instructions, service and appointment status, and medical documents or reports where the supported workflow requires them.</p><p><strong>Booking and service data.</strong> Selected facility, service, location, preferred dates and times, appointment status, attendance or no-show status, rescheduling and cancellation history, price quotation, service fulfilment and relevant support correspondence.</p><p><strong>Payments and transaction information.</strong> Payment amount and currency, transaction reference, payment method category, transaction status, refunds, disputes and receipt information. Sensitive card or banking credentials should be handled only through appropriate payment and financial-service workflows and limited to what the relevant party needs.</p><p><strong>Clinician and provider credentials.</strong> Where applicable, professional registration details, place of practice, affiliation, verification materials, facility identifiers, business information, service catalogue, opening hours, and authorised staff details.</p><p><strong>Provider banking and business data.</strong> Settlement or bank account details submitted through Rego where needed for lawful provider payment arrangements; payment history and related commercial records.</p><p><strong>Technical and usage data.</strong> IP address, device and browser information, approximate location inferred from normal network activity, diagnostic logs, error reports, cookies, preferences and interactions necessary for service operation, security and lawful analytics.</p><p><strong>Location data.</strong> The city, area or facility location you enter and, where you affirmatively allow it, device-location information used to help identify nearby centres. You can search by a manually entered location without giving ResQ access to precise device location.</p><p><strong>Support and feedback.</strong> Messages, complaints, reviews, uploaded evidence and communications needed to respond, manage bookings and address quality or security concerns.</p></section><section class="lg-s" id="lg-privacy-4"><h2><span class="lg-n">4</span><span>Where we obtain information</span></h2><p class="lg-np"><span class="lg-pn">4.1.</span><span class="lg-pt">We receive information directly from users when they search, register, book, refer, upload documents, set up a provider account, pay or contact support.</span></p><p class="lg-np"><span class="lg-pn">4.2.</span><span class="lg-pt">Information may also be provided by the clinician who refers a patient; by a diagnostic provider responding to a booking, updating appointment status or issuing a report; by an authorised caregiver acting for a patient; or by a payment, identity-verification, communications or other partner supporting a requested transaction.</span></p><p class="lg-np"><span class="lg-pn">4.3.</span><span class="lg-pt">Where information concerns someone other than the person submitting it, the submitter must have the lawful permission or authority needed. ResQ may take additional steps to verify the person and the relationship before allowing sensitive information to be released.</span></p></section><section class="lg-s" id="lg-privacy-5"><h2><span class="lg-n">5</span><span>Why we use information and our lawful bases</span></h2><p>The lawful basis depends on the purpose and type of information. Examples include:</p><p><strong>Service discovery and responding to requests:</strong> To show relevant diagnostic services and locations, answer questions and assist with enquiries. We may rely on steps requested before a contract, performance of a contract or legitimate interests where lawful and balanced against your rights.</p><p><strong>Registration and account administration:</strong> To establish appropriate patient, clinician or provider access, maintain security, prevent misuse and fulfil contractual obligations. We may rely on contract, legal obligation and proportionate legitimate interests as applicable.</p><p><strong>Referrals and bookings:</strong> To link the correct patient, examination, clinician and provider; arrange or coordinate appointments; send operational communications; and maintain accurate transaction records. Depending on the activity, contract, lawful consent, legal obligation and applicable healthcare-related processing conditions may apply.</p><p><strong>Sensitive health information:</strong> Health data is subject to additional protections under <strong>section 30 of the NDPA</strong>. We rely only on a condition permitted by law, such as specific, valid consent where required, or a relevant statutory condition for medical care carried out by or under the responsibility of professionals owing a duty of confidentiality, where that condition genuinely applies. We do not treat general acceptance of these Terms as blanket permission for unrelated processing of health information.</p><p><strong>Payments and financial records:</strong> To complete a transaction, investigate payment problems, make provider settlements where applicable and comply with tax, accounting, anti-fraud or other legal requirements. The relevant bases may include contract, legal obligation and legitimate interests.</p><p><strong>Safety, security and fraud prevention:</strong> To protect accounts, investigate misuse, safeguard patient information, keep audit records and respond to incidents. We rely on legal obligation, legitimate interests or another applicable lawful basis, using proportionate safeguards.</p><p><strong>Service communications:</strong> To send confirmations, referral notifications, payment receipts, appointment reminders and report-ready notifications that are necessary to the service, through an appropriate supported channel.</p><p><strong>Service improvement and analytics:</strong> To understand performance and improve the Platform using minimal, aggregated or de-identified information where practicable. Where non-essential cookies or similar tracking tools are used, we request the consent required under applicable rules.</p><p><strong>Marketing:</strong> To send optional promotions or newsletters where permitted and with the required consent or other lawful basis. You can opt out of direct marketing at any time.</p><p>We assess the necessary purpose, lawful basis, data minimisation and relevant confidentiality protections before processing sensitive personal information.</p></section><section class="lg-s" id="lg-privacy-6"><h2><span class="lg-n">6</span><span>How referral information moves through ResQ</span></h2><p class="lg-np"><span class="lg-pn">6.1.</span><span class="lg-pt">When a clinician creates a referral using RefByResQ, the data may include the patient\'s identity and contact details, the requested examination, body part, contrast instruction, clinical notes or other necessary referral material. The referral can be linked to the patient and the relevant provider through secure workflows.</span></p><p class="lg-np"><span class="lg-pn">6.2.</span><span class="lg-pt">Depending on the configured journey, the clinician may select the facility, or the patient may select a participating provider after receiving the referral. A referral does not automatically mean the patient has consented to every onward disclosure; information should be shared only as required for the authorised referral and booking.</span></p><p class="lg-np"><span class="lg-pn">6.3.</span><span class="lg-pt">Referral links are not public records. We use appropriate checks to reduce the risk of a referral being claimed, viewed or altered by the wrong person. Users should avoid forwarding private referral identifiers to people who do not need them.</span></p></section><section class="lg-s" id="lg-privacy-7"><h2><span class="lg-n">7</span><span>Patients, caregivers and booking for someone else</span></h2><p class="lg-np"><span class="lg-pn">7.1.</span><span class="lg-pt">ResQ supports people arranging care for someone else. We distinguish the <strong>patient receiving healthcare</strong> from the <strong>booking contact</strong> who may handle logistics, payment and appointment communications.</span></p><p class="lg-np"><span class="lg-pn">7.2.</span><span class="lg-pt">We may disclose scheduling details to an authorised booking contact when needed, but the booking role alone does not establish a right to review another adult\'s complete medical report or underlying health history. Clinical records and reports are made available only to the patient or to recipients with appropriate consent or legal authority.</span></p><p class="lg-np"><span class="lg-pn">7.3.</span><span class="lg-pt">A parent, legal guardian or other authorised representative may provide information and exercise certain rights where applicable law permits. We take particular care with information about children and people unable to provide valid consent themselves.</span></p><p class="lg-np"><span class="lg-pn">7.4.</span><span class="lg-pt">Users should provide accurate authorisation details. We may withhold sensitive information or ask for further verification if a claimed relationship or access request cannot be established.</span></p></section><section class="lg-s" id="lg-privacy-8"><h2><span class="lg-n">8</span><span>Providers, clinical records and medical reports</span></h2><p class="lg-np"><span class="lg-pn">8.1.</span><span class="lg-pt">Participating facilities may receive patient and booking information reasonably necessary to assess, schedule and perform a requested diagnostic service. They are responsible for respecting professional confidentiality and maintaining lawful clinical records.</span></p><p class="lg-np"><span class="lg-pn">8.2.</span><span class="lg-pt">Providers may update attendance, service-delivery and report-processing statuses in Rego. A provider may upload or make a report available through the Platform only where permitted, accurately linked to the relevant patient and approved for release through the appropriate clinical workflow.</span></p><p class="lg-np"><span class="lg-pn">8.3.</span><span class="lg-pt">A medical report should be accessible only to properly authorised users. ResQ does not permit booking contacts, unauthorised provider personnel or unrelated clinicians to obtain unrestricted access merely because they know an appointment reference.</span></p><p class="lg-np"><span class="lg-pn">8.4.</span><span class="lg-pt">A patient seeking to correct clinical findings should contact the responsible healthcare professional. ResQ can assist with locating or correcting administrative mistakes but must not independently rewrite a clinical report or professional opinion.</span></p></section><section class="lg-s" id="lg-privacy-9"><h2><span class="lg-n">9</span><span>When we share information</span></h2><p>We share only information relevant to a lawful purpose and the person\'s role. Recipients may include:</p><p><strong>Diagnostic providers:</strong> To evaluate and fulfil bookings, confirm appointments, provide preparation instructions and deliver reports where authorised.</p><p><strong>Referring clinicians:</strong> To create or follow a permitted referral and, where authorised, receive appropriate service-progress or report information.</p><p><strong>Patients and authorised representatives:</strong> To manage bookings and access permitted appointment or report information.</p><p><strong>Payment and financial service partners:</strong> To process payments, verify relevant provider bank accounts, issue refunds, settle payments and investigate disputes.</p><p><strong>Technology and operational service providers:</strong> Such as secure hosting, communications, identity verification, customer support, monitoring and analytics vendors acting for authorised purposes under appropriate safeguards and contractual obligations.</p><p><strong>Professional advisers, regulators and authorities:</strong> Where disclosure is required by law, a valid legal process, protection of rights, lawful investigation or an appropriate public-health or safety obligation.</p><p><strong>Business successors:</strong> In a lawful merger, acquisition or business reorganisation, subject to appropriate confidentiality and data-protection safeguards.</p><p>We do not regard a provider\'s legitimate access for an appointment as permission to use patient health information for unrelated advertising, data brokering or other incompatible purposes.</p></section><section class="lg-s" id="lg-privacy-10"><h2><span class="lg-n">10</span><span>Payment and provider settlement information</span></h2><p class="lg-np"><span class="lg-pn">10.1.</span><span class="lg-pt">When a transaction is processed, ResQ may receive the amount, reference, status and other details needed to confirm payment, issue records and handle disputes. Payment providers may independently process account or card information under their own notices and legal duties.</span></p><p class="lg-np"><span class="lg-pn">10.2.</span><span class="lg-pt">When a provider supplies bank details through Rego, the information is used for verification and payout-related administration where such features are supported. Authorised payment or banking partners may receive what is necessary for those tasks.</span></p><p class="lg-np"><span class="lg-pn">10.3.</span><span class="lg-pt">We limit access to financial information based on the relevant payment or business role and retain records as required for legal, accounting, fraud-prevention and dispute-resolution purposes.</span></p></section><section class="lg-s" id="lg-privacy-11"><h2><span class="lg-n">11</span><span>Appointment communications and messaging</span></h2><p class="lg-np"><span class="lg-pn">11.1.</span><span class="lg-pt">We may communicate essential service information, including booking requests, confirmation, payment instructions, appointment changes and report availability, through the supported email, SMS, in-platform or other messaging channels associated with the transaction.</span></p><p class="lg-np"><span class="lg-pn">11.2.</span><span class="lg-pt">Where messaging occurs through an external channel, its operator may process message metadata under its own terms. We seek to minimise sensitive medical detail in notifications, particularly on channels where a device, inbox or phone number may be shared.</span></p><p class="lg-np"><span class="lg-pn">11.3.</span><span class="lg-pt">A report-ready notification is not necessarily the report itself. Access to sensitive report content may require a secure login, verified link or other authorisation.</span></p><p class="lg-np"><span class="lg-pn">11.4.</span><span class="lg-pt">You may opt out of marketing without losing essential operational communications required for a booking or account-security purpose.</span></p></section><section class="lg-s" id="lg-privacy-12"><h2><span class="lg-n">12</span><span>Cookies, analytics and similar technologies</span></h2><p class="lg-np"><span class="lg-pn">12.1.</span><span class="lg-pt">Necessary cookies or similar technologies may be used for security, session continuity, authentication, accessibility and other core functions, subject to applicable law.</span></p><p class="lg-np"><span class="lg-pn">12.2.</span><span class="lg-pt"><strong>Non-essential analytics, advertising or preference-tracking tools will be subject to the affirmative choice required by law.</strong> Where used, we provide a clear and accessible cookie choice and a method to withdraw consent. Refusing non-essential cookies should not prevent the use of essential service functions.</span></p><p class="lg-np"><span class="lg-pn">12.3.</span><span class="lg-pt">The Nigeria Data Protection Act General Application and Implementation Directive (GAID) 2025 addresses cookies and other tracking tools. We do not treat continued browsing or inactivity as automatic consent to non-essential tracking.</span></p><p class="lg-np"><span class="lg-pn">12.4.</span><span class="lg-pt">Users may also manage browser-level cookie settings, but those controls do not replace any consent mechanism that ResQ must provide.</span></p></section><section class="lg-s" id="lg-privacy-13"><h2><span class="lg-n">13</span><span>Location information</span></h2><p class="lg-np"><span class="lg-pn">13.1.</span><span class="lg-pt">You may search using a location you type, such as a city or area. This helps match facilities to the location relevant to the patient, which may be different from the booking contact\'s own location.</span></p><p class="lg-np"><span class="lg-pn">13.2.</span><span class="lg-pt">Precise device location is requested only when the user chooses to permit it and where the feature is supported. Permission can be changed in device or browser settings. We do not require precise device location merely to browse the service catalogue.</span></p></section><section class="lg-s" id="lg-privacy-14"><h2><span class="lg-n">14</span><span>Children\'s information and other vulnerable patients</span></h2><p class="lg-np"><span class="lg-pn">14.1.</span><span class="lg-pt">Certain diagnostic services may involve children or persons lacking legal capacity. A lawful parent, guardian or authorised representative may assist with booking and information handling, subject to applicable law and the responsibilities of the treating provider.</span></p><p class="lg-np"><span class="lg-pn">14.2.</span><span class="lg-pt">We take special care with the lawful basis, consent or other authority, access controls and disclosure of a child\'s or vulnerable patient\'s information. A general account relationship does not override mandatory confidentiality or patient-protection duties.</span></p></section><section class="lg-s" id="lg-privacy-15"><h2><span class="lg-n">15</span><span>International transfers and third-party technology</span></h2><p class="lg-np"><span class="lg-pn">15.1.</span><span class="lg-pt">Some approved technology or operational service providers may process information outside Nigeria. We assess cross-border transfers under the NDPA and applicable directives and use an appropriate lawful transfer basis, safeguards and contractual controls where required.</span></p><p class="lg-np"><span class="lg-pn">15.2.</span><span class="lg-pt">We consider the nature and sensitivity of health information before allowing a transfer. A destination country\'s laws may differ from Nigeria\'s, but a transfer should not remove the protections and individual rights required under applicable Nigerian law.</span></p><p class="lg-np"><span class="lg-pn">15.3.</span><span class="lg-pt">Where international transfer information must be provided for a specific processing arrangement, we will make that information available through the relevant privacy notice or contact process.</span></p></section><section class="lg-s" id="lg-privacy-16"><h2><span class="lg-n">16</span><span>Retention and deletion</span></h2><p class="lg-np"><span class="lg-pn">16.1.</span><span class="lg-pt">We retain personal information only for as long as reasonably necessary for the relevant purpose, including fulfilment of an appointment or referral, secure access to records, legal and professional recordkeeping, financial reconciliation, complaints, security investigations and the establishment or defence of legal claims.</span></p><p class="lg-np"><span class="lg-pn">16.2.</span><span class="lg-pt">Different categories have different retention considerations: (a) temporary search and session data are kept only as needed for their purpose; (b) booking and referral records may need to remain available for legitimate service and legal obligations; (c) clinical records and reports may be subject to healthcare-specific duties applicable to the responsible provider; (d) payment records may be subject to accounting, regulatory and dispute periods; and (e) security logs may be retained for appropriate risk management.</span></p><p class="lg-np"><span class="lg-pn">16.3.</span><span class="lg-pt">When retention is no longer justified, we delete, anonymise or otherwise securely dispose of information as appropriate. A valid deletion request does not override records that must lawfully be retained, but the person should be told the applicable reason for continued retention where required.</span></p><p class="lg-np"><span class="lg-pn">16.4.</span><span class="lg-pt">ResQ and an independent clinical provider may retain different records for different lawful purposes. Removing an account from ResQ does not automatically erase a provider\'s legally required clinical records.</span></p></section><section class="lg-s" id="lg-privacy-17"><h2><span class="lg-n">17</span><span>How we protect information</span></h2><p class="lg-np"><span class="lg-pn">17.1.</span><span class="lg-pt">We use and seek to maintain technical and organisational safeguards proportionate to the risks of processing personal information, including access controls, confidentiality practices, secure authentication, limited permissions, security monitoring, appropriate vendor due diligence and incident response procedures.</span></p><p class="lg-np"><span class="lg-pn">17.2.</span><span class="lg-pt">We apply additional attention to patient data and report access, including separating booking logistics from clinical permissions where appropriate. Security controls are reviewed and improved in response to identified risks.</span></p><p class="lg-np"><span class="lg-pn">17.3.</span><span class="lg-pt">No digital system can be guaranteed completely secure. If you believe your account, referral link or sensitive information has been exposed, notify ResQ promptly through the official support channel.</span></p></section><section class="lg-s" id="lg-privacy-18"><h2><span class="lg-n">18</span><span>Personal data incidents</span></h2><p class="lg-np"><span class="lg-pn">18.1.</span><span class="lg-pt">We investigate suspected unauthorised access, loss or misuse of personal information and take reasonable steps to contain and remediate incidents.</span></p><p class="lg-np"><span class="lg-pn">18.2.</span><span class="lg-pt">Where a personal data breach meets statutory notification thresholds, we will notify the Nigeria Data Protection Commission and affected persons in accordance with the NDPA and applicable directives, including the relevant notification deadlines and content requirements.</span></p><p class="lg-np"><span class="lg-pn">18.3.</span><span class="lg-pt">Where an independent diagnostic provider is responsible for a clinical record incident, it may have direct legal responsibilities; ResQ will cooperate where its systems or processing are involved.</span></p></section><section class="lg-s" id="lg-privacy-19"><h2><span class="lg-n">19</span><span>Your privacy rights</span></h2><p>Subject to applicable legal conditions and exceptions, you may have the right to:</p><p>(a) know whether and why we process your personal information and request access to relevant information;</p><p>(b) request correction of inaccurate, incomplete or outdated information;</p><p>(c) request erasure or restriction of processing where legally applicable;</p><p>(d) withdraw consent where consent is the lawful basis for a processing activity, without affecting prior lawful processing;</p><p>(e) object to processing based on legitimate interests in appropriate circumstances and object at any time to processing for direct marketing;</p><p>(f) obtain a portable copy of eligible information where required by law;</p><p>(g) challenge certain significant decisions based solely on automated processing and request the safeguards or human intervention required by law; and</p><p>(h) lodge a complaint with the <strong>Nigeria Data Protection Commission</strong> or seek an appropriate legal remedy.</p><p>You may exercise these rights by contacting ResQ through the privacy/support contact route described below. We may ask for information necessary to verify identity or legal authority before acting on a request involving sensitive personal data. We will respond within the time required by applicable law and explain any lawful reason why a request cannot be fulfilled in full.</p></section><section class="lg-s" id="lg-privacy-20"><h2><span class="lg-n">20</span><span>Automated processing and recommendations</span></h2><p class="lg-np"><span class="lg-pn">20.1.</span><span class="lg-pt">Search tools may suggest service names, recognised synonyms, matching providers or other discovery options. These functions help users navigate the catalogue; they are not autonomous medical diagnosis or treatment decisions.</span></p><p class="lg-np"><span class="lg-pn">20.2.</span><span class="lg-pt">We do not intend to use solely automated decisions with legally or similarly significant effects about individuals without a lawful basis and the safeguards required by the NDPA. Where an automated decision is used in such a context, affected individuals may have rights to information, review and human intervention.</span></p></section><section class="lg-s" id="lg-privacy-21"><h2><span class="lg-n">21</span><span>Marketing, preferences and choices</span></h2><p class="lg-np"><span class="lg-pn">21.1.</span><span class="lg-pt">Optional newsletters, campaigns or promotions are separate from essential booking communications. You may opt out using the unsubscribe facility or the relevant support route.</span></p><p class="lg-np"><span class="lg-pn">21.2.</span><span class="lg-pt">Where consent is required for particular processing, we will seek a specific and informed choice. Withdrawing consent does not necessarily require us to delete records we are obliged to retain or stop processing that lawfully relies on a different basis.</span></p><p class="lg-np"><span class="lg-pn">21.3.</span><span class="lg-pt">You can search manually by location, decline optional device-location access and, where applicable, reject non-essential cookies while still accessing core public functions.</span></p></section><section class="lg-s" id="lg-privacy-22"><h2><span class="lg-n">22</span><span>Privacy complaints and how to reach us</span></h2><p><strong>Data controller / Platform operator:</strong> MedResQ Healthcare, trading as ResQ Health Africa</p><p><strong>Official website:</strong><a href="https://www.resqhealth.africa" target="_blank" rel="noopener">https://www.resqhealth.africa</a></p><p><strong>Privacy and data-subject requests:</strong> Use the official Contact Us or Help Centre channel published on the website and identify the request as a privacy or data-protection matter.</p><p><strong>Regulator:</strong> Nigeria Data Protection Commission (NDPC), <a href="https://ndpc.gov.ng" target="_blank" rel="noopener">https://ndpc.gov.ng</a></p><p>We encourage you to bring a concern to us so we can investigate, but you are not required to exhaust an internal complaints process before exercising any right to approach the Commission or a court where the law permits.</p></section><section class="lg-s" id="lg-privacy-23"><h2><span class="lg-n">23</span><span>Changes to this Policy</span></h2><p>We may update this Policy as the Platform, legal requirements, service providers or data practices change. The updated effective date will appear at the top of the published policy. If a change materially affects how personal information is processed, we will provide any further notice or seek any renewed consent that applicable law requires.</p></section><section class="lg-s" id="lg-privacy-24"><h2><span class="lg-n">24</span><span>Applicable legal framework</span></h2><p>This Policy is intended to be interpreted consistently with the <strong>Nigeria Data Protection Act, 2023</strong>, the <strong>Nigeria Data Protection Act General Application and Implementation Directive (GAID) 2025</strong>, applicable healthcare confidentiality duties under the <strong>National Health Act, 2014</strong>, and other relevant Nigerian law. It does not reduce privacy rights or legal duties that cannot lawfully be waived.</p></section><div class="lg-end"><div><h2>Questions about this Policy?</h2><p>Our Help Centre has the ways to reach the ResQ team.</p></div><a class="rq-btn rq-btn--primary" href="/help-centre" onClick="{{ nav }}">Go to Help Centre</a></div></article></div></section></main></template><template data-if="isTerms"><main id="top" class="pv bl lg"><section class="lg-hero"><div class="bl-blob b1" aria-hidden="true"></div><div class="bl-blob b2" aria-hidden="true"></div><div class="wrap lg-hg"><span class="eyebrow">LEGAL</span><h1 class="h1 bl-h1">Terms of Service</h1><p class="lead bl-lead">MedResQ Healthcare, trading as ResQ Health Africa</p><div class="lg-meta"><span class="lg-pill">Effective 6 December 2026</span><a class="lg-sw" href="/privacy" onClick="{{ nav }}">Read the Privacy Policy</a></div></div></section><section class="lg-wrap"><div class="wrap lg-g"><aside class="lg-toc" aria-label="On this page"><p class="lg-th">On this page</p><nav><template data-for="lgToc" data-as="o"><a href="{{ o.href }}" onClick="{{ o.go }}"><i>{{ o.n }}</i><span>{{ o.t }}</span></a></template></nav></aside><details class="lg-tm"><summary>On this page<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><nav><template data-for="lgToc" data-as="o"><a href="{{ o.href }}" onClick="{{ o.go }}"><i>{{ o.n }}</i><span>{{ o.t }}</span></a></template></nav></details><article class="lg-art"><div class="lg-lead"><p>These Terms of Service ("Terms") explain the rules for using the ResQ Health Africa website and the connected ResQ, RefByResQ and Rego platforms (together, the "Platform"). They cover visitors, patients, people arranging appointments for others, clinicians, and diagnostic service providers. Please read them carefully before using the Platform or making a booking.</p><p>The Platform helps people discover diagnostic services, find participating centres, create or receive referrals, request or arrange appointments, and follow parts of the diagnostic service journey. The medical examination itself is ordinarily delivered by an independent healthcare provider, not by the Platform.</p></div><section class="lg-s" id="lg-terms-1"><h2><span class="lg-n">1</span><span>Who we are and the scope of these Terms</span></h2><p class="lg-np"><span class="lg-pn">1.1.</span><span class="lg-pt">The Platform is operated under the trading name <strong>ResQ Health Africa</strong> by <strong>MedResQ Healthcare</strong> ("ResQ", "we", "our" or "us"). The official public website is <strong>https://www.resqhealth.africa</strong>.</span></p><p class="lg-np"><span class="lg-pn">1.2.</span><span class="lg-pt">"ResQ" refers to the patient-facing website and discovery and booking experience. "RefByResQ" refers to the clinician referral service. "Rego" refers to the provider-facing service management platform. These names may be used on distinct websites, portals or subdomains but form part of the Platform for the purposes of these Terms when operated by ResQ.</span></p><p class="lg-np"><span class="lg-pn">1.3.</span><span class="lg-pt">Specific booking terms, consent forms, pricing disclosures, provider agreements, clinician agreements or other policies presented at a relevant transaction may supplement these Terms. Where a specifically accepted commercial agreement governs an issue concerning a provider or clinician, that agreement governs that issue; it does not reduce a patient\'s mandatory legal rights.</span></p></section><section class="lg-s" id="lg-terms-2"><h2><span class="lg-n">2</span><span>Acceptance, eligibility and authority</span></h2><p class="lg-np"><span class="lg-pn">2.1.</span><span class="lg-pt">By accessing, browsing or using the Platform, creating an account, making a booking or submitting a referral, you agree to these Terms to the extent permitted by applicable law. A person using a guest booking journey must also review and accept the terms presented before completing a transaction.</span></p><p class="lg-np"><span class="lg-pn">2.2.</span><span class="lg-pt">You must provide accurate information and be legally capable of entering the relevant transaction. A person using the Platform on behalf of an organisation represents that they are authorised to act for it.</span></p><p class="lg-np"><span class="lg-pn">2.3.</span><span class="lg-pt">A parent, legal guardian or otherwise authorised representative may arrange an appointment for a child or another person who needs assistance, where permitted by law. The patient remains the person receiving the medical service and retains the applicable rights over their health information.</span></p><p class="lg-np"><span class="lg-pn">2.4.</span><span class="lg-pt">Clinicians and providers must hold the registrations, professional qualifications, licences, permissions and authorisations required to perform their activities. ResQ may request evidence and may restrict access while verification is pending or if verification is unsuccessful.</span></p></section><section class="lg-s" id="lg-terms-3"><h2><span class="lg-n">3</span><span>What ResQ does and does not do</span></h2><p class="lg-np"><span class="lg-pn">3.1.</span><span class="lg-pt">ResQ provides technology for service information, provider discovery, referrals, booking coordination, payment-related workflows, appointment communications and, where supported, report availability or delivery.</span></p><p class="lg-np"><span class="lg-pn">3.2.</span><span class="lg-pt">Unless a service is expressly identified as being provided directly by ResQ through properly qualified personnel, <strong>ResQ is not the diagnostic centre, examining clinician, radiologist, pathologist or treating medical practitioner</strong>. Participating providers are responsible for the clinical services they deliver, including professional judgement, clinical suitability, patient consent, safety, equipment, interpretation and the content and release of medical reports.</span></p><p class="lg-np"><span class="lg-pn">3.3.</span><span class="lg-pt">General information on the Platform is educational and is not a diagnosis, prescription, guarantee of clinical suitability or substitute for advice from a qualified healthcare professional. Do not choose an imaging examination solely on the basis of website content if clinical advice is needed.</span></p><p class="lg-np"><span class="lg-pn">3.4.</span><span class="lg-pt"><strong>The Platform is not an emergency-response service.</strong> If you or another person may need urgent medical attention, seek immediate assistance from an appropriate emergency service or medical facility rather than relying on a routine booking, referral, chat or support channel.</span></p></section><section class="lg-s" id="lg-terms-4"><h2><span class="lg-n">4</span><span>Access, guest use and accounts</span></h2><p class="lg-np"><span class="lg-pn">4.1.</span><span class="lg-pt">Visitors may browse available services and participating providers without an account. ResQ also supports guest patient journeys where offered. A booking may nevertheless require sufficient identity, contact, patient and payment information to arrange the service and meet applicable obligations.</span></p><p class="lg-np"><span class="lg-pn">4.2.</span><span class="lg-pt">Where you register, you are responsible for keeping credentials and security codes confidential and for promptly telling ResQ if an account or referral link may have been compromised. You must not attempt to use another person\'s credentials or access their health information without authorisation.</span></p><p class="lg-np"><span class="lg-pn">4.3.</span><span class="lg-pt">Patient and clinician accounts may use a shared authentication service with distinct, fixed roles. Provider access to Rego uses a separate business authentication journey. An account does not automatically confer the permissions of another role.</span></p><p class="lg-np"><span class="lg-pn">4.4.</span><span class="lg-pt">You must keep account details accurate. ResQ may require additional verification before providing access to sensitive information, changing important account details or accepting a high-risk instruction.</span></p></section><section class="lg-s" id="lg-terms-5"><h2><span class="lg-n">5</span><span>Services, listings and search results</span></h2><p class="lg-np"><span class="lg-pn">5.1.</span><span class="lg-pt">Diagnostic service names, categories, body parts, contrast requirements, descriptions, prices, preparation information and provider details are intended to help users locate relevant services. They may be supplied or updated by participating providers and can change.</span></p><p class="lg-np"><span class="lg-pn">5.2.</span><span class="lg-pt">A broad category such as "MRI" does not mean that a facility offers every MRI examination, contrast variation or preparation pathway. Users should confirm that the exact requested examination is shown and that the facility can perform it before attending.</span></p><p class="lg-np"><span class="lg-pn">5.3.</span><span class="lg-pt">Search results, distance estimates, availability indications, reviews and rankings do not constitute medical endorsements or guarantees of immediate service. Any paid promotion or other material basis of ranking should be identified where applicable.</span></p><p class="lg-np"><span class="lg-pn">5.4.</span><span class="lg-pt">ResQ may correct inaccurate listings and may remove a service or provider where required by safety, quality, legal or operational concerns. We will not deliberately substitute a clinically different procedure without an appropriate, informed confirmation process.</span></p></section><section class="lg-s" id="lg-terms-6"><h2><span class="lg-n">6</span><span>Clinician referrals through RefByResQ</span></h2><p class="lg-np"><span class="lg-pn">6.1.</span><span class="lg-pt">A verified clinician may use RefByResQ to create and manage referrals within the permissions granted to their account. A referral may allow the clinician to choose a participating facility or allow the patient to select a facility, depending on the referral journey and available services.</span></p><p class="lg-np"><span class="lg-pn">6.2.</span><span class="lg-pt">The referring clinician is responsible for the clinical appropriateness of the request, the accuracy of the examination and patient details entered, and obtaining any consent or other lawful authority required to make and share the referral.</span></p><p class="lg-np"><span class="lg-pn">6.3.</span><span class="lg-pt">A referral is not itself a confirmed appointment, a guarantee of provider acceptance or evidence that a scan has been paid for. Where the patient chooses a facility, booking and payment may occur later.</span></p><p class="lg-np"><span class="lg-pn">6.4.</span><span class="lg-pt">Referral links or identifiers must not be published, shared casually or used to access another person\'s records. ResQ may require identity checks before allowing a referral to be resumed, linked to an account or used to view sensitive content.</span></p><p class="lg-np"><span class="lg-pn">6.5.</span><span class="lg-pt">A clinician\'s ability to view appointment status or medical reports is governed by the clinical relationship, applicable law, patient permissions and the features actually available on the Platform. A referral does not automatically grant unrestricted access to a patient\'s results.</span></p></section><section class="lg-s" id="lg-terms-7"><h2><span class="lg-n">7</span><span>Booking requests, acceptance and appointment status</span></h2><p class="lg-np"><span class="lg-pn">7.1.</span><span class="lg-pt">A booking begins when a patient or authorised booking contact selects a service and provider, provides necessary details and submits the booking or request. The applicable provider\'s confirmation policy determines whether a slot can be confirmed automatically or requires manual acceptance.</span></p><p class="lg-np"><span class="lg-pn">7.2.</span><span class="lg-pt"><strong>Submitting a request or making a payment does not always mean the appointment is confirmed.</strong> Confirmation occurs only when ResQ or the provider communicates a confirmed appointment under the applicable workflow.</span></p><p class="lg-np"><span class="lg-pn">7.3.</span><span class="lg-pt">If the provider declines, is unavailable or cannot offer the exact examination, we may help present an alternative service provider or appointment. An alternative will not be charged or substituted without the appropriate user\'s agreement.</span></p><p class="lg-np"><span class="lg-pn">7.4.</span><span class="lg-pt">Appointment communications may contain distinct milestones, including request received, awaiting payment, pending provider response, confirmed, rejected, rescheduled, cancelled, attended, completed, report processing, report ready and report delivered. Some milestones may be displayed differently in the patient interface. Only the applicable status shown in the booking record is authoritative for the Platform workflow.</span></p><p class="lg-np"><span class="lg-pn">7.5.</span><span class="lg-pt">Patients should review appointment date, location, provider requirements and preparation instructions. Providers remain responsible for clinical scheduling suitability and making reasonable updates when a booked service cannot be performed as arranged.</span></p></section><section class="lg-s" id="lg-terms-8"><h2><span class="lg-n">8</span><span>Prices, payments and financial transactions</span></h2><p class="lg-np"><span class="lg-pn">8.1.</span><span class="lg-pt">The total amount payable for a booking, including any disclosed service fees, taxes and applicable charges, should be displayed before payment is authorised. Service prices may vary by facility, body part, procedure, contrast requirement, timing or other clearly disclosed factors.</span></p><p class="lg-np"><span class="lg-pn">8.2.</span><span class="lg-pt">Payments may be processed through independent payment service providers. Their processing terms may apply to the payment transaction. ResQ and participating facilities will provide appropriate receipts or payment records as required by law and the relevant payment arrangement.</span></p><p class="lg-np"><span class="lg-pn">8.3.</span><span class="lg-pt">A payment may be linked to a booking awaiting provider acceptance. Where a paid booking is rejected, cannot be fulfilled or is materially changed, the patient will be informed of the available lawful refund or rebooking options. Funds must not be silently applied to a different facility or examination.</span></p><p class="lg-np"><span class="lg-pn">8.4.</span><span class="lg-pt">Provider settlements, platform commissions, transaction charges and payout arrangements are governed by the provider\'s separately accepted commercial terms and disclosures. A statement about subscription-free access to Rego should not be interpreted as a promise that all processing, transaction or other commercial charges are absent.</span></p><p class="lg-np"><span class="lg-pn">8.5.</span><span class="lg-pt">An error in a displayed price does not permit ResQ or a provider to impose a higher amount after payment without the customer\'s agreement. Where the parties cannot agree to a corrected price, a legally appropriate cancellation and refund remedy will be offered.</span></p></section><section class="lg-s" id="lg-terms-9"><h2><span class="lg-n">9</span><span>Cancellations, rescheduling, no-shows and refunds</span></h2><p class="lg-np"><span class="lg-pn">9.1.</span><span class="lg-pt">A patient may request cancellation or rescheduling using the available Platform process or published support channel. The options and any properly disclosed, reasonable charge depend on the booking status, provider policy, service stage and applicable law.</span></p><p class="lg-np"><span class="lg-pn">9.2.</span><span class="lg-pt">Any material cancellation charge or restriction will be brought to the customer\'s attention before the relevant booking is concluded. No term in these Terms removes a consumer\'s mandatory right to a refund, remedy or fair treatment under the <strong>Federal Competition and Consumer Protection Act, 2018</strong> or other applicable law.</span></p><p class="lg-np"><span class="lg-pn">9.3.</span><span class="lg-pt">If a provider rejects a booking after payment, cancels without delivering the service, or is unable to perform the booked examination, ResQ will facilitate the relevant refund or alternative arrangement in accordance with the payment structure, applicable terms and mandatory consumer protections.</span></p><p class="lg-np"><span class="lg-pn">9.4.</span><span class="lg-pt">Where a patient does not attend a confirmed appointment, any no-show consequences must be reasonable, supported by the disclosed policy and distinguishable from cancellation by the provider. Once a clinical examination has begun, cancellation may require separate operational and clinical handling.</span></p><p class="lg-np"><span class="lg-pn">9.5.</span><span class="lg-pt">ResQ may need to investigate disputed charges, duplicate payments, card reversals, refunds, partially delivered services and other exceptional cases. We will provide a reasonable complaint channel and will not treat a payment status as conclusive proof that a clinical service was completed.</span></p></section><section class="lg-s" id="lg-terms-10"><h2><span class="lg-n">10</span><span>Attending appointments and receiving reports</span></h2><p class="lg-np"><span class="lg-pn">10.1.</span><span class="lg-pt">The healthcare provider may require a referral, identification, medical questionnaire, safety screening, informed consent or other clinically appropriate information before performing an examination. The provider may reschedule or decline a procedure for legitimate safety or clinical reasons, subject to applicable law and fair treatment of the patient.</span></p><p class="lg-np"><span class="lg-pn">10.2.</span><span class="lg-pt">Preparation requirements may depend on the exact examination. General advice on a service page does not override instructions given by the examining facility or treating clinician.</span></p><p class="lg-np"><span class="lg-pn">10.3.</span><span class="lg-pt">A provider is responsible for producing, interpreting, approving and releasing clinical reports in accordance with its professional duties. A status such as "Report Ready" must not be treated as meaning that a clinically approved report is available for release unless the underlying provider workflow supports it.</span></p><p class="lg-np"><span class="lg-pn">10.4.</span><span class="lg-pt">Reports and clinical information may be accessible through the Platform where the provider has supplied them and appropriate authorisation has been established. ResQ does not guarantee a universal report turnaround time unless expressly stated for a particular service.</span></p><p class="lg-np"><span class="lg-pn">10.5.</span><span class="lg-pt">If a report appears inaccurate, incomplete or relates to the wrong person, contact the relevant provider and ResQ support promptly. Clinical corrections must be made through the appropriate healthcare professional and record-control process.</span></p></section><section class="lg-s" id="lg-terms-11"><h2><span class="lg-n">11</span><span>Booking for someone else and patient confidentiality</span></h2><p class="lg-np"><span class="lg-pn">11.1.</span><span class="lg-pt">A person arranging an appointment for another individual must have a lawful basis and appropriate authority to provide that person\'s information and manage the booking. Do not submit another person\'s details without the permission or legal authority required in the circumstances.</span></p><p class="lg-np"><span class="lg-pn">11.2.</span><span class="lg-pt">The patient and the booking contact are not necessarily the same person. ResQ may provide booking logistics to the authorised contact while restricting clinical results or detailed health information to the patient and other legally authorised recipients.</span></p><p class="lg-np"><span class="lg-pn">11.3.</span><span class="lg-pt">In particular, booking an appointment for another adult does not automatically give the booking contact access to that adult\'s diagnostic report. Additional consent or authority may be required.</span></p></section><section class="lg-s" id="lg-terms-12"><h2><span class="lg-n">12</span><span>Additional responsibilities of providers using Rego</span></h2><p class="lg-np"><span class="lg-pn">12.1.</span><span class="lg-pt">A participating provider must maintain the licences, registrations, approvals, trained staff and standards required for the diagnostic services it offers and comply with applicable professional, health, safety, confidentiality and consumer-protection duties.</span></p><p class="lg-np"><span class="lg-pn">12.2.</span><span class="lg-pt">The provider must keep its public service catalogue, procedure and body-part descriptions, published prices, business hours, relevant availability, booking rules and facility details materially accurate.</span></p><p class="lg-np"><span class="lg-pn">12.3.</span><span class="lg-pt">The provider is responsible for timely action on booking requests, fair appointment management, patient safety, proper examination and informed consent, truthful service statuses, appropriately authorised report release and lawful handling of patient records.</span></p><p class="lg-np"><span class="lg-pn">12.4.</span><span class="lg-pt">Provider staff must access only the patient information necessary for their assigned duties. The provider must promptly remove access for departing personnel and report suspected misuse or security incidents affecting Platform information.</span></p><p class="lg-np"><span class="lg-pn">12.5.</span><span class="lg-pt">Providers must not manipulate service listings, fabricate reviews, advertise examinations they cannot perform, misrepresent credentials, charge undisclosed amounts or use patient contact data obtained through ResQ for unrelated marketing without a valid lawful basis.</span></p><p class="lg-np"><span class="lg-pn">12.6.</span><span class="lg-pt">Rego is not represented as a substitute for a provider\'s complete clinical record system, legally required records, professional insurance or licensed healthcare operations.</span></p></section><section class="lg-s" id="lg-terms-13"><h2><span class="lg-n">13</span><span>Additional responsibilities of clinicians</span></h2><p class="lg-np"><span class="lg-pn">13.1.</span><span class="lg-pt">A clinician using RefByResQ must act within their professional registration, competence, practice requirements and lawful authority.</span></p><p class="lg-np"><span class="lg-pn">13.2.</span><span class="lg-pt">Clinical referrals must be accurate and include only relevant information. The clinician remains responsible for communicating material clinical concerns and urgent follow-up through appropriate professional channels.</span></p><p class="lg-np"><span class="lg-pn">13.3.</span><span class="lg-pt">Clinicians must respect patient confidentiality, use access permissions appropriately and not create misleading, duplicate, fraudulent or unnecessary referrals.</span></p><p class="lg-np"><span class="lg-pn">13.4.</span><span class="lg-pt">ResQ may suspend or end a clinician account if professional verification is withdrawn or there is reasonable evidence of unsafe or unauthorised use, subject to appropriate review and applicable law.</span></p></section><section class="lg-s" id="lg-terms-14"><h2><span class="lg-n">14</span><span>Privacy, data protection and communications</span></h2><p class="lg-np"><span class="lg-pn">14.1.</span><span class="lg-pt">Personal information, including sensitive health information, is handled under the <strong>ResQ Health Africa Privacy Policy</strong>, the <strong>Nigeria Data Protection Act, 2023</strong>, applicable implementation directives and relevant healthcare confidentiality requirements.</span></p><p class="lg-np"><span class="lg-pn">14.2.</span><span class="lg-pt">The Platform may use contact details to send essential booking, payment, referral, security and service-status messages through the channels supported and selected for the transaction. Marketing communications are separate and subject to applicable consent and opt-out rights.</span></p><p class="lg-np"><span class="lg-pn">14.3.</span><span class="lg-pt">Healthcare providers and clinicians may be independently responsible for particular clinical records and processing activities. The Privacy Policy explains these relationships, the purposes of processing, information-sharing categories and user rights.</span></p></section><section class="lg-s" id="lg-terms-15"><h2><span class="lg-n">15</span><span>Acceptable use</span></h2><p class="lg-np"><span class="lg-pn">15.1.</span><span class="lg-pt">You must not: (a) submit false identities, referrals, clinical records or payment information; (b) access data or accounts without authorisation; (c) scrape or commercially harvest patient or provider information without permission; (d) interfere with Platform security; (e) upload malware or unlawful content; (f) impersonate a clinician or provider; or (g) exploit the Platform in a way that threatens patient safety or privacy.</span></p><p class="lg-np"><span class="lg-pn">15.2.</span><span class="lg-pt">ResQ may remove harmful or unlawful content, investigate suspected misuse and restrict access where reasonably necessary, with regard to applicable law and the need to preserve legitimate patient access to booking information.</span></p></section><section class="lg-s" id="lg-terms-16"><h2><span class="lg-n">16</span><span>Intellectual property and content</span></h2><p class="lg-np"><span class="lg-pn">16.1.</span><span class="lg-pt">ResQ and its licensors own the Platform\'s software, design, trademarks, original editorial content and other protected materials, except materials owned by healthcare providers, clinicians or users.</span></p><p class="lg-np"><span class="lg-pn">16.2.</span><span class="lg-pt">Users receive a limited, revocable, non-transferable right to access and use the Platform for its intended purposes. No right is granted to copy the software, commercially exploit the Platform or use ResQ branding without authorisation.</span></p><p class="lg-np"><span class="lg-pn">16.3.</span><span class="lg-pt">A user who submits content confirms they have the right to do so and grants ResQ only the permissions reasonably necessary to host, process, transmit and display that content for the requested service, subject to privacy law and confidentiality obligations. Ownership of medical reports and applicable clinical records is not transferred by these Terms.</span></p></section><section class="lg-s" id="lg-terms-17"><h2><span class="lg-n">17</span><span>Availability, updates and third parties</span></h2><p class="lg-np"><span class="lg-pn">17.1.</span><span class="lg-pt">ResQ may maintain, improve or modify the Platform, and services may be temporarily unavailable because of maintenance, connectivity problems, partner systems or events outside reasonable control.</span></p><p class="lg-np"><span class="lg-pn">17.2.</span><span class="lg-pt">External facilities, payment processors, map providers, communications services and other third parties may have their own terms and legal responsibilities. ResQ does not control every act or omission of these parties but remains responsible for its own obligations under applicable law.</span></p><p class="lg-np"><span class="lg-pn">17.3.</span><span class="lg-pt">We will take reasonable steps to communicate material disruptions affecting confirmed appointments or important access to user records when practicable.</span></p></section><section class="lg-s" id="lg-terms-18"><h2><span class="lg-n">18</span><span>Responsibility and limits of liability</span></h2><p class="lg-np"><span class="lg-pn">18.1.</span><span class="lg-pt">Each party is responsible for its own acts, omissions and obligations under applicable law. Clinical providers remain responsible for medical treatment, diagnostic accuracy and professional services they provide. ResQ remains responsible for the Platform services and commitments it undertakes.</span></p><p class="lg-np"><span class="lg-pn">18.2.</span><span class="lg-pt">To the maximum extent permitted by law, ResQ is not liable for losses arising solely from inaccurate information supplied by a user or from a third-party clinical decision outside ResQ\'s control. This does not exclude liability where the loss is attributable to ResQ\'s own negligence, fraud, misrepresentation, breach of statutory duty or other matter for which liability cannot lawfully be excluded.</span></p><p class="lg-np"><span class="lg-pn">18.3.</span><span class="lg-pt">Nothing in these Terms excludes or limits mandatory consumer rights, remedies under data-protection law, or liability that cannot lawfully be excluded or limited. No blanket exclusion applies to unsafe or defective services or unlawful conduct.</span></p></section><section class="lg-s" id="lg-terms-19"><h2><span class="lg-n">19</span><span>Suspension and termination</span></h2><p class="lg-np"><span class="lg-pn">19.1.</span><span class="lg-pt">You may stop using the Platform or request account closure through available account or support channels, subject to legal record retention, outstanding appointments, legitimate payment issues and necessary clinical-record obligations.</span></p><p class="lg-np"><span class="lg-pn">19.2.</span><span class="lg-pt">ResQ may suspend or terminate access where reasonably necessary for security, suspected fraud, unlawful conduct, serious policy breaches or loss of required professional or facility credentials. We will consider the impact on ongoing appointments and lawful access to patient information.</span></p><p class="lg-np"><span class="lg-pn">19.3.</span><span class="lg-pt">Closing an account does not automatically erase records that must lawfully be retained or relieve the parties of payment, privacy, confidentiality or professional obligations arising before closure.</span></p></section><section class="lg-s" id="lg-terms-20"><h2><span class="lg-n">20</span><span>Complaints and dispute resolution</span></h2><p class="lg-np"><span class="lg-pn">20.1.</span><span class="lg-pt">If you have a concern about a booking, payment, privacy issue or use of the Platform, contact ResQ through the official Help Centre or Contact Us channel on <strong>https://www.resqhealth.africa</strong>. Clinical quality or report-related concerns may also need to be raised with the facility or clinician that provided the service.</span></p><p class="lg-np"><span class="lg-pn">20.2.</span><span class="lg-pt">We will seek to handle complaints fairly and in good faith. A complaint that concerns a provider may require fact-finding with that provider, subject to patient confidentiality and applicable law.</span></p><p class="lg-np"><span class="lg-pn">20.3.</span><span class="lg-pt">These Terms are governed by the laws of the Federal Republic of Nigeria, subject to any mandatory rights and protections that apply. Nothing here prevents a consumer from contacting the Federal Competition and Consumer Protection Commission, a data subject from complaining to the Nigeria Data Protection Commission, or any person from bringing a claim before a court or competent body with jurisdiction.</span></p></section><section class="lg-s" id="lg-terms-21"><h2><span class="lg-n">21</span><span>Changes to these Terms</span></h2><p class="lg-np"><span class="lg-pn">21.1.</span><span class="lg-pt">ResQ may update these Terms to reflect product changes, legal requirements or changes in its operations. The date at the top of the published version will be updated. Where changes materially affect existing users, we will provide appropriate advance notice where required and seek any renewed consent that the law requires.</span></p><p class="lg-np"><span class="lg-pn">21.2.</span><span class="lg-pt">Changes will not retrospectively remove rights that have already accrued under an accepted booking or mandatory law.</span></p></section><section class="lg-s" id="lg-terms-22"><h2><span class="lg-n">22</span><span>General provisions</span></h2><p class="lg-np"><span class="lg-pn">22.1.</span><span class="lg-pt">If a part of these Terms is unenforceable, the remainder will continue to apply to the extent lawful. A failure to enforce a provision immediately is not a general waiver of that provision.</span></p><p class="lg-np"><span class="lg-pn">22.2.</span><span class="lg-pt">The English-language version of these Terms governs unless another version is expressly designated for a relevant transaction in accordance with law.</span></p><p class="lg-np"><span class="lg-pn">22.3.</span><span class="lg-pt">These Terms, together with the transaction-specific information and any separately accepted professional or commercial agreements, describe the relevant contractual relationship for use of the Platform.</span></p></section><section class="lg-s" id="lg-terms-23"><h2><span class="lg-n">23</span><span>Contact</span></h2><p><strong>Operator:</strong> MedResQ Healthcare, trading as ResQ Health Africa</p><p><strong>Website:</strong><a href="https://www.resqhealth.africa" target="_blank" rel="noopener">https://www.resqhealth.africa</a></p><p><strong>Enquiries and complaints:</strong> Use the official Contact Us or Help Centre channel published on the website.</p><p><strong>Privacy matters:</strong> See the Privacy Policy for data-subject rights and the applicable privacy contact route.</p></section><div class="lg-end"><div><h2>Questions about this agreement?</h2><p>Our Help Centre has the ways to reach the ResQ team.</p></div><a class="rq-btn rq-btn--primary" href="/help-centre" onClick="{{ nav }}">Go to Help Centre</a></div></article></div></section></main></template>\n<footer class="foot">\n<div class="wrap">\n<div class="fcols">\n<div class="fbrand"><img src="/assets/img/resq-logo-white.svg" alt="ResQ Health" height="34"><p>Your caring guide for diagnostic care.</p><small>ResQ Health is not an emergency service. In an emergency, call your local emergency number.</small></div>\n<div><h4>Services</h4><a href="/services/mri" onClick="{{ nav }}">MRI scans</a><a href="/services/ct-scan" onClick="{{ nav }}">CT scans</a><a href="/services/ultrasound" onClick="{{ nav }}">Ultrasound</a><a href="/services/x-ray" onClick="{{ nav }}">X-rays</a><a href="/services/lab-tests" onClick="{{ nav }}">Lab tests</a><a href="/services/health-screenings" onClick="{{ nav }}">Health screenings</a></div>\n<div><h4>Company</h4><a href="/about" onClick="{{ nav }}">About</a><a href="/blog" onClick="{{ nav }}">Blog</a><a href="/help-centre" onClick="{{ nav }}">Help Centre</a></div>\n<div><h4>For Business</h4><a href="/for-providers" onClick="{{ nav }}">For Providers</a><a href="/for-clinicians" onClick="{{ nav }}">For Clinicians</a></div>\n<div><h4>Legal</h4><a href="/privacy" onClick="{{ nav }}">Privacy Policy</a><a href="/terms" onClick="{{ nav }}">Terms of Service</a></div>\n</div>\n</div>\n<div class="wrap fbot"><span>© 2026 ResQ Health. All rights reserved.</span></div>\n</footer>\n</div></div></div>\n<template data-if="ckOpen"><div class="ck" role="dialog" aria-labelledby="ck-t" aria-describedby="ck-d">\n<button type="button" class="ck-x" onClick="{{ ckReject }}">Continue without accepting</button>\n<h2 id="ck-t">A quick note on cookies</h2>\n<p id="ck-d">We use essential cookies to make ResQ Health work. With your permission we also use analytics cookies to see which pages help and which do not, so we can improve them. You can change your choice at any time. <a href="#top" onClick="{{ ckPolicy }}">Cookie Policy</a></p>\n<template data-if="ckSet"><ul class="ck-l"><li><div><b>Essential</b><small>Needed for the site to work. Always on.</small></div><span class="ck-on">Always on</span></li><li><label for="ck-an"><b>Analytics</b><small>Helps us understand how the site is used.</small></label><input id="ck-an" type="checkbox" class="ck-sw" checked="{{ ckAn }}" onChange="{{ ckTogAn }}"></li></ul></template>\n<div class="ck-b"><template data-if="ckSet"><button type="button" class="ck-s" onClick="{{ ckSave }}">Save choices</button></template><template data-if="ckNotSet"><button type="button" class="ck-s" onClick="{{ ckOpenSet }}">Cookie settings</button></template><span class="ck-sp"></span><button type="button" class="ck-d" onClick="{{ ckReject }}">Reject all</button><button type="button" class="ck-d" onClick="{{ ckAccept }}">Accept all</button></div>\n</div></template>\n<template data-if="handOpen"><div class="hand-s" onClick="{{ closeHand }}" onKeyDown="{{ keys }}"><div class="hand" role="dialog" aria-modal="true" aria-labelledby="hand-t" onClick="{{ stopEv }}">\n<p class="hand-k">Prototype hand-off</p>\n<h3 id="hand-t">Opens the marketplace with your choices.</h3>\n<ul class="hand-c"><template data-for="handChips" data-as="o"><li><span>{{ o.k }}</span><b>{{ o.v }}</b></li></template></ul>\n<p class="hand-r"><b>Matches</b> {{ handIn }}</p>\n<p class="hand-r"><b>Does not match</b> {{ handOut }}</p>\n<code class="hand-u">{{ handUrl }}</code>\n<button type="button" class="rq-btn rq-btn--secondary" autofocus onClick="{{ closeHand }}">Close</button>\n</div></div></template>\n\n';
  if (document.getElementById("react-header")) {
    TPL = TPL.replace(/<header class="nav">[\s\S]*?<\/header>/, "");
    TPL = TPL.replace(
      /<section class="hero-sec">[\s\S]*?<\/section>/,
      '<div id="react-hero" style="display:contents"></div>',
    );
    TPL = TPL.replace(
      /<section class="svc" id="services">[\s\S]*?<\/section>/,
      '<div id="react-services" style="display:contents"></div>',
    );
    TPL = TPL.replace(
      /<section class="sec" id="journey"[\s\S]*?(?=<\/main>)/,
      '<div id="react-home-sections" style="display:contents"></div>',
    );
    TPL = TPL.replace(
      /<footer class="foot">[\s\S]*?<\/footer>/,
      '<div id="react-footer" style="display:contents"></div>',
    );
    TPL = TPL.replace(
      /<main id="top" class="sp">[\s\S]*?<\/main>/,
      '<div id="react-service-page" style="display:contents"></div>',
    );
    TPL = TPL.replace(
      /(<template data-if="(?:isProv|isClin|isAbout|isBlog|isHelpPg|isPrivacy|isTerms)">\s*)<main\b[\s\S]*?<\/main>/g,
      '$1<div id="react-marketing" style="display:contents"></div>',
    );
    TPL = TPL.replace(
      /<template data-if="ckOpen">[\s\S]*?(?=<template data-if="handOpen">)/,
      "",
    );
  }

  var BOOL = {
    checked: 1,
    selected: 1,
    disabled: 1,
    open: 1,
    hidden: 1,
    readonly: 1,
    required: 1,
    autofocus: 1,
    novalidate: 1,
  };
  var root = document.getElementById("root");

  function get(scope, path) {
    var parts = path.split("."),
      v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }
  var HOLE = /\{\{\s*([\w$.]+)\s*\}\}/g,
    ONE = /^\{\{\s*([\w$.]+)\s*\}\}$/;
  function interp(str, scope) {
    return str.replace(HOLE, function (m, p) {
      var v = get(scope, p);
      return v == null || v === false ? "" : String(v);
    });
  }

  var tplRoot = document.createElement("template");
  tplRoot.innerHTML = TPL;

  function kids(src, scope, parent) {
    for (var n = src.firstChild; n; n = n.nextSibling) build(n, scope, parent);
  }

  function build(node, scope, parent) {
    if (node.nodeType === 3) {
      var tx = node.nodeValue;
      if (tx.indexOf("{{") < 0) {
        parent.appendChild(document.createTextNode(tx));
        return;
      }
      var sp = document.createElement("span");
      sp.className = "sc-interp";
      sp.textContent = interp(tx, scope);
      parent.appendChild(sp);
      return;
    }
    if (node.nodeType !== 1) return;
    if (node.localName === "template") {
      if (node.hasAttribute("data-if")) {
        if (get(scope, node.getAttribute("data-if")))
          kids(node.content, scope, parent);
      } else if (node.hasAttribute("data-for")) {
        var list = get(scope, node.getAttribute("data-for")) || [],
          as = node.getAttribute("data-as") || "item";
        for (var i = 0; i < list.length; i++) {
          var sc = Object.create(scope);
          sc[as] = list[i];
          sc.$index = i;
          kids(node.content, sc, parent);
        }
      }
      return;
    }
    var el = document.createElementNS(node.namespaceURI, node.localName),
      h = null;
    for (var j = 0; j < node.attributes.length; j++) {
      var a = node.attributes[j],
        name = a.name,
        val = a.value;
      if (/^on[a-z]+$/.test(name) && val.indexOf("{{") === 0) {
        var m = ONE.exec(val),
          fn = m && get(scope, m[1]);
        if (typeof fn === "function") {
          (h || (h = {}))[name.slice(2)] = fn;
        }
        continue;
      }
      if (val.indexOf("{{") >= 0) {
        var one = ONE.exec(val),
          v;
        if (one) {
          v = get(scope, one[1]);
          if (BOOL[name]) {
            if (v && v !== "false") el.setAttribute(name, "");
            continue;
          }
          if (v == null) continue;
          val = String(v);
        } else {
          val = interp(val, scope);
        }
      }
      if (a.namespaceURI) el.setAttributeNS(a.namespaceURI, name, val);
      else el.setAttribute(name, val);
    }
    if (h) el.__h = h;
    kids(node, scope, el);
    parent.appendChild(el);
  }

  function same(a, b) {
    return (
      a.nodeType === b.nodeType &&
      (a.nodeType !== 1 ||
        (a.nodeName === b.nodeName && a.namespaceURI === b.namespaceURI))
    );
  }
  function syncProps(live, next) {
    var n = live.nodeName;
    if (n === "INPUT" || n === "TEXTAREA") {
      var t = next.getAttribute("type");
      if (t === "checkbox" || t === "radio")
        live.checked = next.hasAttribute("checked");
      else if (
        next.hasAttribute("value") &&
        live.value !== next.getAttribute("value")
      )
        live.value = next.getAttribute("value");
    } else if (n === "OPTION") {
      live.selected = next.hasAttribute("selected");
    }
  }
  function morph(live, next) {
    if (live.nodeType === 3) {
      if (live.nodeValue !== next.nodeValue) live.nodeValue = next.nodeValue;
      return;
    }
    if (live.id && live.id.startsWith("react-") && live.id === next.id) return;
    var i, a;
    for (i = 0; i < next.attributes.length; i++) {
      a = next.attributes[i];
      if (live.getAttribute(a.name) !== a.value) {
        if (a.namespaceURI)
          live.setAttributeNS(a.namespaceURI, a.name, a.value);
        else live.setAttribute(a.name, a.value);
      }
    }
    for (i = live.attributes.length - 1; i >= 0; i--) {
      a = live.attributes[i];
      if (!next.hasAttribute(a.name)) live.removeAttribute(a.name);
    }
    live.__h = next.__h || null;
    morphKids(live, next);
    syncProps(live, next);
  }
  function focusNew(n) {
    if (n.nodeType !== 1) return;
    var f = n.hasAttribute("autofocus") ? n : n.querySelector("[autofocus]");
    if (f && f.focus) f.focus();
  }
  function morphKids(live, next) {
    var l = live.firstChild,
      n = next.firstChild,
      nn,
      ln;
    while (n) {
      nn = n.nextSibling;
      if (!l) {
        live.appendChild(n);
        focusNew(n);
      } else if (same(l, n)) {
        ln = l.nextSibling;
        morph(l, n);
        l = ln;
      } else {
        ln = l.nextSibling;
        live.replaceChild(n, l);
        focusNew(n);
        l = ln;
      }
      n = nn;
    }
    while (l) {
      ln = l.nextSibling;
      live.removeChild(l);
      l = ln;
    }
  }

  /* Component base */
  var comp,
    pending = false,
    lastPage = null,
    fromPop = false,
    finderRevision = 0;
  function DCLogic() {}
  DCLogic.prototype.setState = function (p) {
    var prev = this.state;
    var update = typeof p === "function" ? p(prev) : p;
    if (update && ("tab" in update || "sv" in update)) finderRevision++;
    this.state = Object.assign({}, prev, update);
    if (!pending) {
      pending = true;
      Promise.resolve().then(render);
    }
  };
  window.DCLogic = DCLogic;

  function render() {
    pending = false;
    var vals = comp.renderVals();
    var frag = document.createElement("div");
    kids(tplRoot.content, vals, frag);
    var ae = document.activeElement,
      keep = ae && root.contains(ae) ? ae : null;
    morphKids(root, frag);
    if (keep && document.activeElement !== keep && document.body.contains(keep))
      keep.focus();
    route();
    if (document.getElementById("react-header")) {
      document.dispatchEvent(
        new CustomEvent("resq:handoff-render", {
          detail: {
            tab: comp.state.tab,
            service: comp.state.sv,
            revision: finderRevision,
            page: comp.state.page,
            view: vals,
          },
        }),
      );
    }
  }

  /* Routing */
  var BYPATH = {};
  Object.keys(ROUTES).forEach(function (k) {
    BYPATH[ROUTES[k]] = k;
  });
  function pageFromPath(p) {
    p = p.replace(/\/+$/, "") || "/";
    return BYPATH[p] || "home";
  }
  function setMeta(page) {
    var m = META[page] || META.home;
    document.title = m.t;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", m.d);
    var c = document.querySelector('link[rel="canonical"]');
    if (c) c.setAttribute("href", m.u);
    var og = { "og:title": m.t, "og:description": m.d, "og:url": m.u };
    Object.keys(og).forEach(function (k) {
      var e = document.querySelector('meta[property="' + k + '"]');
      if (e) e.setAttribute("content", og[k]);
    });
  }
  function route() {
    var page = comp.state.page;
    if (page === lastPage) return;
    var first = lastPage === null;
    lastPage = page;
    var path = ROUTES[page] || "/";
    if (
      !first &&
      !fromPop &&
      (location.pathname.replace(/\/+$/, "") || "/") !== path
    ) {
      try {
        history.pushState({ page: page }, "", path);
      } catch (e) {}
    }
    fromPop = false;
    setMeta(page);
  }
  window.addEventListener("popstate", function () {
    fromPop = true;
    comp.setState({
      page: pageFromPath(location.pathname),
      menu: false,
      svc: false,
      biz: false,
      msv: false,
      mbz: false,
      hand: "",
    });
    window.scrollTo(0, 0);
  });

  /* Events (delegated) */
  function dispatch(e, key, enter) {
    var el = e.target;
    while (el && el !== document) {
      var h = el.__h && el.__h[key];
      if (h && !(enter && e.relatedTarget && el.contains(e.relatedTarget))) {
        (function (t) {
          Object.defineProperty(e, "currentTarget", {
            configurable: true,
            get: function () {
              return t;
            },
          });
        })(el);
        h(e);
        if (e.cancelBubble) break;
      }
      el = el.parentNode;
    }
  }
  ["click", "input", "change", "keydown", "submit", "pointermove"].forEach(
    function (t) {
      document.addEventListener(t, function (e) {
        dispatch(e, t);
      });
    },
  );
  document.addEventListener("focusin", function (e) {
    dispatch(e, "focus");
  });
  document.addEventListener("mouseover", function (e) {
    dispatch(e, "mouseenter", true);
  });

  /* App logic (from the design file) */

  class Component extends DCLogic {
    state = {
      ckd: false,
      cks: false,
      cka: false,
      page: "home",
      pvj: 1,
      pvt: "svc",
      pvd: [1, 1, 1, 1, 1, 1, 0],
      pvslot: 0,
      pvdate: 8,
      pva: false,
      pvq: false,
      clj: 1,
      clb: "doc",
      clt: "new",
      clc: "with",
      clsl: 0,
      clf: "all",
      blq: "",
      blt: "All",
      bls: "new",
      hcq: "",
      hcg: "All",
      spx: "",
      hand: "",
      vp: "auto",
      vpOpen: false,
      msv: false,
      mbz: false,
      menu: false,
      svc: false,
      biz: false,
      tab: "find",
      pk: "",
      sv: "",
      bd: "",
      loc: "",
      exam: "",
      msg: "",
    };
    renderVals() {
      const s = this.state;

      const SERVICES = {
        mri: {
          slug: "mri",
          name: "MRI scans",
          short: "MRI",
          art: "mri",
          tint: "t-sky",
          nav: "Detailed images of organs and soft tissue",
          lead: "An MRI uses a strong magnet and radio waves to take detailed pictures of the inside of your body. Choose the scan you need, see what to expect and find a centre that offers it.",
          findTitle: "Find an MRI centre",
          findBtn: "Find MRI centres",
          viewAll: "View all matching MRI centres",
          examQ: "What part of the body is being scanned?",
          examSub:
            "Pick the one on your request form, or the closest match. The medical name stays underneath so you can check it against your referral.",
          examNote:
            "A scan name can differ between a request form and this list. Each centre confirms the exact examination before your appointment.",
          exams: [
            {
              key: "brain-mri",
              label: "Brain / Head",
              med: "MRI Brain",
              cat: "Brain MRI",
              reg: "head",
              gx: "brain",
            },
            {
              key: "spine-mri-cervical",
              label: "Neck",
              med: "MRI Cervical Spine",
              cat: "Spine MRI",
              reg: "trunk",
              gx: "neck",
            },
            {
              key: "spine-mri-lumbar",
              label: "Lower back",
              med: "MRI Lumbar Spine",
              cat: "Spine MRI",
              reg: "trunk",
              gx: "back",
            },
            {
              key: "msk-mri-knee",
              label: "Knee",
              med: "MRI Knee",
              cat: "Musculoskeletal (MSK) MRI",
              reg: "lower-limbs",
              gx: "knee",
            },
            {
              key: "msk-mri-shoulder",
              label: "Shoulder",
              med: "MRI Shoulder",
              cat: "Musculoskeletal (MSK) MRI",
              reg: "upper-limbs",
              gx: "shoulder",
            },
            {
              key: "abdomen-mri",
              label: "Abdomen",
              med: "MRI Abdomen",
              cat: "Abdominal MRI",
              reg: "trunk",
              gx: "abdomen",
            },
          ],
          facts: [
            ["How it works", "Magnet and radio waves"],
            ["Radiation", "None"],
            ["Time in the scanner", "About 15 to 90 minutes"],
          ],
          centresH: "Find an MRI centre that works for you.",
          centresP:
            "Compare centres offering the MRI you chose, see where they are and what they list, then pick where to send your request.",
          learnLead:
            "Short answers to what most people want to know before they book.",
          steps: [
            [
              "Arrive and check in",
              "The centre confirms your details and goes through a safety checklist with you.",
            ],
            [
              "The scan",
              "You lie on a table that slides into the scanner. You need to stay still. The scanner is loud, so you will be given ear protection.",
            ],
            [
              "Afterwards",
              "Most people go home the same day. The centre prepares your report and will tell you how you receive it.",
            ],
          ],
          learn: [
            [
              "What is an MRI?",
              "Magnetic resonance imaging uses a strong magnetic field and radio waves, not X-rays, to build detailed images of organs, joints and soft tissue.",
            ],
            [
              "What can it show?",
              "It is often used to look at the brain and spinal cord, joints and ligaments, and organs in the abdomen and pelvis. Your doctor decides whether an MRI is the right test for you.",
            ],
            [
              "Does an MRI use radiation?",
              "No. MRI does not use ionising radiation.",
            ],
            [
              "What is contrast?",
              "For some scans, a dye is given through a vein to make certain tissues clearer. Whether you need it depends on the scan your doctor asked for.",
            ],
            [
              "How long does it take?",
              "The time in the scanner is usually between 15 and 90 minutes, depending on the area. Allow extra time to check in and prepare.",
            ],
          ],
          prepH: "Before your appointment",
          prepLead:
            "A strong magnet is why preparation matters. The centre screens every patient for safety before a scan.",
          prep: [
            [
              "Tell the centre about implants and devices",
              "Pacemakers, cochlear implants, aneurysm clips, metal fragments and some other implants can affect whether a scan is safe.",
            ],
            [
              "Remove metal",
              "You will be asked to take off jewellery, watches, hairpins and anything with metal. Clothes without metal zips or fastenings help.",
            ],
            [
              "Pregnancy and kidney health",
              "Tell the centre if you are or might be pregnant, or if you have kidney problems, especially if contrast is planned.",
            ],
            [
              "Feeling anxious or closed in",
              "Say so when you send your request. The centre can explain the scan and what support it offers.",
            ],
            [
              "Follow the centre's instructions",
              "Some scans need preparation such as not eating beforehand. The centre tells you what applies to yours.",
            ],
          ],
          priceH: "Pricing and what to expect",
          priceLead:
            "Prices differ by examination and by centre. You see a centre's listed price before you send a request.",
          price: [
            [
              "What affects the price",
              "The examination, whether contrast is used, and the centre you choose.",
            ],
            [
              "What you need to book",
              "No account is needed to search or send a request. Your doctor's request form helps the centre if you have one.",
            ],
            [
              "What happens after you send a request",
              "The centre reviews it. A request is not a confirmed appointment until the centre approves it, and we tell you when it does.",
            ],
          ],
          faqs: [
            [
              "Do I need a referral for an MRI?",
              "That depends on the centre. Many ask for a doctor's request form. Check the centre's details before you send a request.",
            ],
            [
              "Can I book an MRI for a loved one?",
              "Yes. Add the patient's details when you send the request.",
            ],
            [
              "Is an MRI safe?",
              "MRI does not use ionising radiation. The centre checks every patient for metal and implants before the scan.",
            ],
            [
              "Will I need contrast?",
              "Only some scans use it. It depends on the scan requested and the centre's own practice.",
            ],
            [
              "Is a request the same as an appointment?",
              "No. The centre reviews your request first. We tell you once it is approved.",
            ],
          ],
          img: "/assets/img/mri.jpg",
          focus: "38% 50%",
          alt: "An MRI scanner and patient table in a bright scan room",
        },
        ct: {
          slug: "ct-scan",
          name: "CT scans",
          short: "CT scan",
          art: "ct",
          tint: "t-mist",
          nav: "Cross-sectional images using X-rays",
          lead: "A CT scan combines X-rays taken from many angles to build detailed cross-section images of the inside of your body. See what to expect and find a centre that offers the scan you need.",
          findTitle: "Find a CT centre",
          findBtn: "Find CT centres",
          viewAll: "View all matching CT centres",
          examQ: "What part of the body is being scanned?",
          examSub:
            "Pick the one on your request form, or the closest match. The medical name stays underneath.",
          examNote:
            "Each centre confirms the exact examination, including whether contrast is used, before your appointment.",
          exams: [
            {
              key: "head-ct",
              label: "Head",
              med: "CT Head",
              cat: "Head CT",
              reg: "head",
              gx: "head",
            },
            {
              key: "thoracic-ct",
              label: "Chest",
              med: "CT Thorax",
              cat: "Thoracic CT",
              reg: "trunk",
              gx: "chest",
            },
            {
              key: "abdominal-ct",
              label: "Abdomen",
              med: "CT Abdomen",
              cat: "Abdominal CT",
              reg: "trunk",
              gx: "abdomen",
            },
            {
              key: "pelvic-ct",
              label: "Pelvis",
              med: "CT Pelvis",
              cat: "Pelvic CT",
              reg: "trunk",
              gx: "pelvis",
            },
          ],
          facts: [
            ["How it works", "X-rays and a computer"],
            ["Radiation", "Yes, a small dose"],
            ["Time in the scanner", "Usually a few minutes"],
          ],
          centresH: "Find a CT centre that works for you.",
          centresP:
            "Compare centres offering the CT scan you chose, see where they are and what they list, then pick where to send your request.",
          learnLead:
            "Short answers to what most people want to know before they book.",
          steps: [
            [
              "Arrive and check in",
              "The centre confirms your details and asks about allergies, kidney health and pregnancy.",
            ],
            [
              "The scan",
              "You lie on a table that moves through a ring-shaped scanner. You need to stay still for short periods and may be asked to hold your breath.",
            ],
            [
              "Afterwards",
              "Most people go home the same day. The centre prepares your report and will tell you how you receive it.",
            ],
          ],
          learn: [
            [
              "What is a CT scan?",
              "A CT scan uses X-rays taken from many angles and a computer to make cross-section images of bones, organs and blood vessels.",
            ],
            [
              "Does a CT scan use radiation?",
              "Yes. It uses a small dose of ionising radiation. Your doctor weighs the benefit against it when they ask for a scan.",
            ],
            [
              "What is contrast?",
              "For some scans, a dye is given through a vein or as a drink to make certain areas clearer. Whether you need it depends on the scan requested.",
            ],
            [
              "How long does it take?",
              "The scan itself is usually quick. Allow longer for check-in, preparation and any contrast.",
            ],
          ],
          prepH: "Before your appointment",
          prepLead:
            "The centre will tell you what applies to your scan. These are the common points.",
          prep: [
            [
              "Tell the centre about allergies and kidney health",
              "This matters most if contrast is planned.",
            ],
            [
              "Pregnancy",
              "Tell the centre if you are or might be pregnant before the scan.",
            ],
            [
              "Remove metal",
              "You may be asked to take off jewellery and anything metal near the area being scanned.",
            ],
            [
              "Eating and drinking",
              "Some scans need you to avoid food or drink beforehand. The centre tells you if yours does.",
            ],
          ],
          priceH: "Pricing and what to expect",
          priceLead:
            "Prices differ by examination and by centre. You see a centre's listed price before you send a request.",
          price: [
            [
              "What affects the price",
              "The examination, whether contrast is used, and the centre you choose.",
            ],
            [
              "What you need to book",
              "No account is needed to search or send a request. Your doctor's request form helps the centre if you have one.",
            ],
            [
              "What happens after you send a request",
              "The centre reviews it. A request is not a confirmed appointment until the centre approves it, and we tell you when it does.",
            ],
          ],
          faqs: [
            [
              "Do I need a referral for a CT scan?",
              "That depends on the centre. Many ask for a doctor's request form. Check the centre's details before you send a request.",
            ],
            [
              "Can I book a CT scan for a loved one?",
              "Yes. Add the patient's details when you send the request.",
            ],
            [
              "Will I need contrast?",
              "Only some scans use it. It depends on the scan requested and the centre's own practice.",
            ],
            [
              "Is a request the same as an appointment?",
              "No. The centre reviews your request first. We tell you once it is approved.",
            ],
          ],
          img: "/assets/img/ct.jpg",
          focus: "42% 50%",
          alt: "A CT scanner and patient table in a hospital scan room",
        },
        us: {
          slug: "ultrasound",
          name: "Ultrasound",
          short: "ultrasound",
          art: "us",
          tint: "t-blush",
          nav: "Imaging using sound waves",
          lead: "An ultrasound uses high-frequency sound waves to make live images of organs and tissue. It is used for many everyday checks, including pregnancy scans. Find a centre that offers the one you need.",
          findTitle: "Find an ultrasound centre",
          findBtn: "Find ultrasound centres",
          viewAll: "View all matching ultrasound centres",
          examQ: "What is being scanned?",
          examSub:
            "Pick the one on your request form, or the closest match. The medical name stays underneath.",
          examNote:
            "Each centre confirms the exact examination before your appointment.",
          exams: [
            {
              key: "abdominal-ultrasound",
              label: "Abdomen",
              med: "Abdominal ultrasound",
              cat: "Abdominal Ultrasound",
              reg: "trunk",
              gx: "abdomen",
            },
            {
              key: "pelvic-ultrasound",
              label: "Pelvis",
              med: "Pelvic ultrasound",
              cat: "Pelvic Ultrasound",
              reg: "trunk",
              gx: "pelvis",
            },
            {
              key: "obstetric-ultrasound",
              label: "Pregnancy",
              med: "Obstetric ultrasound",
              cat: "Obstetric (Pregnancy) Ultrasound",
              reg: "trunk",
              gx: "preg",
            },
            {
              key: "cardiac-ultrasound",
              label: "Heart",
              med: "Cardiac ultrasound",
              cat: "Cardiac Ultrasound",
              reg: "trunk",
              gx: "heart",
            },
          ],
          facts: [
            ["How it works", "Sound waves"],
            ["Radiation", "None"],
            ["Time", "Often about 15 to 45 minutes"],
          ],
          centresH: "Find an ultrasound centre that works for you.",
          centresP:
            "Compare centres offering the ultrasound you chose, see where they are and what they list, then pick where to send your request.",
          learnLead:
            "Short answers to what most people want to know before they book.",
          steps: [
            [
              "Arrive and check in",
              "The centre confirms your details and tells you if you need to prepare in a particular way.",
            ],
            [
              "The scan",
              "A trained professional spreads a little gel on your skin and moves a small handheld probe over the area. It is usually painless.",
            ],
            [
              "Afterwards",
              "You can usually carry on with your day. The centre prepares your report and will tell you how you receive it.",
            ],
          ],
          learn: [
            [
              "What is an ultrasound?",
              "An ultrasound sends high-frequency sound waves into the body and turns the echoes into images on a screen.",
            ],
            [
              "Does an ultrasound use radiation?",
              "No. It does not use ionising radiation.",
            ],
            [
              "What is it used for?",
              "Common uses include looking at the abdomen and pelvis, checking a pregnancy and looking at the heart. Your doctor decides which scan you need.",
            ],
            [
              "How long does it take?",
              "Many scans take between 15 and 45 minutes, depending on the area.",
            ],
          ],
          prepH: "Before your appointment",
          prepLead:
            "Preparation depends on the scan. The centre will tell you what applies to yours.",
          prep: [
            [
              "A full bladder",
              "Some pelvic and pregnancy scans need you to drink water and not pass urine beforehand.",
            ],
            [
              "Not eating beforehand",
              "Some abdominal scans need you to avoid food and drink for several hours.",
            ],
            [
              "Comfortable clothing",
              "Wear something that is easy to adjust so the area can be reached.",
            ],
            [
              "Bring your request form",
              "If you have one, it helps the centre confirm the right scan.",
            ],
          ],
          priceH: "Pricing and what to expect",
          priceLead:
            "Prices differ by examination and by centre. You see a centre's listed price before you send a request.",
          price: [
            [
              "What affects the price",
              "The type of scan and the centre you choose.",
            ],
            [
              "What you need to book",
              "No account is needed to search or send a request. Your doctor's request form helps the centre if you have one.",
            ],
            [
              "What happens after you send a request",
              "The centre reviews it. A request is not a confirmed appointment until the centre approves it, and we tell you when it does.",
            ],
          ],
          faqs: [
            [
              "Do I need a referral for an ultrasound?",
              "That depends on the centre. Many ask for a doctor's request form. Check the centre's details before you send a request.",
            ],
            [
              "Can I book an ultrasound for a loved one?",
              "Yes. Add the patient's details when you send the request.",
            ],
            [
              "Will it hurt?",
              "Ultrasound is usually painless. You may feel light pressure from the probe.",
            ],
            [
              "Is a request the same as an appointment?",
              "No. The centre reviews your request first. We tell you once it is approved.",
            ],
          ],
          img: "/assets/img/ultrasound.jpg",
          focus: "50% 55%",
          alt: "A doctor moving an ultrasound probe over a pregnant patient's abdomen",
        },
        xr: {
          slug: "x-ray",
          name: "X-rays",
          short: "X-ray",
          art: "xr",
          tint: "t-aqua",
          nav: "Images of bones and the chest",
          lead: "An X-ray is a quick scan that uses a small amount of radiation to take pictures of bones and some other structures. See what to expect and find a centre that offers it.",
          findTitle: "Find an X-ray centre",
          findBtn: "Find X-ray centres",
          viewAll: "View all matching X-ray centres",
          examQ: "What part of the body is being scanned?",
          examSub: "Pick the one on your request form, or the closest match.",
          examNote:
            "Each centre confirms the exact examination before your appointment.",
          exams: [
            {
              key: "chest-xray",
              label: "Chest",
              med: "Chest X-ray",
              cat: "Chest X-ray",
              reg: "trunk",
              gx: "chest",
            },
            {
              key: "spine-xray",
              label: "Spine",
              med: "Spine X-ray",
              cat: "Spine X-ray",
              reg: "trunk",
              gx: "back",
            },
            {
              key: "hand-xray",
              label: "Hand and wrist",
              med: "Hand and wrist X-ray",
              cat: "Hand and wrist X-ray",
              reg: "upper-limbs",
              gx: "hand",
            },
            {
              key: "knee-xray",
              label: "Knee",
              med: "Knee X-ray",
              cat: "Knee X-ray",
              reg: "lower-limbs",
              gx: "knee",
            },
            {
              key: "foot-xray",
              label: "Foot and ankle",
              med: "Foot and ankle X-ray",
              cat: "Foot and ankle X-ray",
              reg: "lower-limbs",
              gx: "foot",
            },
          ],
          facts: [
            ["How it works", "X-rays"],
            ["Radiation", "Yes, a small dose"],
            ["Time", "Usually a few minutes"],
          ],
          centresH: "Find an X-ray centre that works for you.",
          centresP:
            "Compare centres offering the X-ray you chose, see where they are and what they list, then pick where to send your request.",
          learnLead:
            "Short answers to what most people want to know before they book.",
          steps: [
            [
              "Arrive and check in",
              "The centre confirms your details and asks if you might be pregnant.",
            ],
            [
              "The X-ray",
              "You stand, sit or lie in a set position while the image is taken. You need to stay still for a moment.",
            ],
            [
              "Afterwards",
              "You can usually go straight back to your day. The centre prepares your report and will tell you how you receive it.",
            ],
          ],
          learn: [
            [
              "What is an X-ray?",
              "An X-ray passes a small amount of radiation through the body to make an image. Dense tissue such as bone shows up clearly.",
            ],
            [
              "Is it safe?",
              "The radiation dose is small. Tell the centre if you are or might be pregnant.",
            ],
            [
              "How long does it take?",
              "Taking the image usually takes only a few minutes.",
            ],
          ],
          prepH: "Before your appointment",
          prepLead:
            "Most X-rays need little preparation. The centre will tell you if yours is different.",
          prep: [
            [
              "Remove metal",
              "You may be asked to take off jewellery and anything metal near the area being imaged.",
            ],
            [
              "Pregnancy",
              "Tell the centre if you are or might be pregnant before the X-ray.",
            ],
            [
              "Bring your request form",
              "If you have one, it helps the centre confirm the right examination.",
            ],
          ],
          priceH: "Pricing and what to expect",
          priceLead:
            "Prices differ by examination and by centre. You see a centre's listed price before you send a request.",
          price: [
            [
              "What affects the price",
              "The examination and the centre you choose.",
            ],
            [
              "What you need to book",
              "No account is needed to search or send a request. Your doctor's request form helps the centre if you have one.",
            ],
            [
              "What happens after you send a request",
              "The centre reviews it. A request is not a confirmed appointment until the centre approves it, and we tell you when it does.",
            ],
          ],
          faqs: [
            [
              "Do I need a referral for an X-ray?",
              "That depends on the centre. Many ask for a doctor's request form. Check the centre's details before you send a request.",
            ],
            [
              "Can I book an X-ray for a loved one?",
              "Yes. Add the patient's details when you send the request.",
            ],
            [
              "Is a request the same as an appointment?",
              "No. The centre reviews your request first. We tell you once it is approved.",
            ],
          ],
          img: "/assets/img/xray.jpg",
          focus: "50% 40%",
          alt: "A chest X-ray image",
        },
        lab: {
          slug: "lab-tests",
          name: "Lab tests",
          short: "lab test",
          art: "lab",
          tint: "t-sky",
          nav: "Blood, urine and other samples",
          lead: "Lab tests look at samples such as blood or urine to help your doctor understand your health. See what to expect and find a centre that offers the test you need.",
          findTitle: "Find a lab test",
          findBtn: "Find lab tests",
          viewAll: "View all matching lab tests",
          examQ: "What kind of sample is needed?",
          examSub:
            "Your request form says which test you need. Pick the sample type to start.",
          examNote:
            "Each centre confirms the exact tests it offers and any preparation before your appointment.",
          exams: [
            {
              key: "blood-tests",
              label: "Blood",
              med: "Blood tests",
              cat: "Blood tests",
              reg: "",
              gx: "drop",
            },
            {
              key: "urine-tests",
              label: "Urine",
              med: "Urine tests",
              cat: "Urine tests",
              reg: "",
              gx: "cup",
            },
            {
              key: "other-samples",
              label: "Other samples",
              med: "Other samples",
              cat: "Other samples",
              reg: "",
              gx: "tube",
            },
          ],
          facts: [
            ["How it works", "A sample is collected and tested"],
            ["Time at the centre", "Often a short visit"],
            ["Results", "Timing varies by test"],
          ],
          centresH: "Find a lab test that works for you.",
          centresP:
            "Compare centres offering the test you chose, see where they are and what they list, then pick where to send your request.",
          learnLead:
            "Short answers to what most people want to know before they book.",
          steps: [
            [
              "Arrive and check in",
              "The centre confirms your details and the tests on your request.",
            ],
            [
              "Sample collection",
              "A trained professional collects your sample. For a blood test this is a small needle in your arm. For urine you give a sample in a container.",
            ],
            [
              "Afterwards",
              "The sample goes to the laboratory. The centre will tell you when and how you receive your results.",
            ],
          ],
          learn: [
            [
              "What do lab tests show?",
              "They measure things in a sample, such as blood cells or chemicals in urine. Your doctor uses the results alongside other information.",
            ],
            [
              "How long do results take?",
              "It depends on the test. The centre will tell you when to expect yours.",
            ],
          ],
          prepH: "Before your appointment",
          prepLead:
            "Preparation depends on the test. Your request form or the centre will tell you what applies.",
          prep: [
            [
              "Fasting",
              "Some blood tests need you to avoid food and drink for several hours first. Check your instructions.",
            ],
            [
              "Medicines",
              "Ask your doctor before changing any medicine for a test.",
            ],
            [
              "Bring your request form",
              "If you have one, it helps the centre confirm the right tests.",
            ],
          ],
          priceH: "Pricing and what to expect",
          priceLead:
            "Prices differ by test and by centre. You see a centre's listed price before you send a request.",
          price: [
            [
              "What affects the price",
              "The tests requested and the centre you choose.",
            ],
            [
              "What you need to book",
              "No account is needed to search or send a request. Your doctor's request form helps the centre if you have one.",
            ],
            [
              "What happens after you send a request",
              "The centre reviews it. A request is not a confirmed appointment until the centre approves it, and we tell you when it does.",
            ],
          ],
          faqs: [
            [
              "Do I need a request form for a lab test?",
              "That depends on the centre and the test. Check the centre's details before you send a request.",
            ],
            [
              "Can I book a lab test for a loved one?",
              "Yes. Add the patient's details when you send the request.",
            ],
            [
              "Is a request the same as an appointment?",
              "No. The centre reviews your request first. We tell you once it is approved.",
            ],
          ],
          img: "/assets/img/lab.jpg",
          focus: "50% 30%",
          alt: "A laboratory scientist holding up a sample",
        },
        hs: {
          slug: "health-screenings",
          name: "Health screenings",
          short: "health screening",
          art: "hs",
          tint: "t-blush",
          nav: "Check-ups offered by participating centres",
          lead: "Health screenings are check-ups that look for signs of a problem, often before you have symptoms. Which screenings you can book depends on the centre.",
          findTitle: "Find a health screening",
          findBtn: "Find screenings",
          viewAll: "View all matching screenings",
          examQ: "",
          examSub: "",
          examNote: "",
          exams: [],
          facts: [
            ["What it is", "A planned check-up"],
            ["Availability", "Depends on the centre"],
            ["Booking", "Request, then centre approval"],
          ],
          centresH: "Find a screening that works for you.",
          centresP:
            "Compare centres offering health screenings, see where they are and what they list, then pick where to send your request.",
          learnLead:
            "Short answers to what most people want to know before they book.",
          steps: [
            [
              "Arrive and check in",
              "The centre confirms your details and what is included in your screening.",
            ],
            [
              "The screening",
              "The centre carries out the checks listed for your screening.",
            ],
            [
              "Afterwards",
              "The centre will tell you how and when you receive your results.",
            ],
          ],
          learn: [
            [
              "What is a health screening?",
              "A screening is a set of checks that looks for signs of a health problem. What is included depends on the centre and the package.",
            ],
            [
              "Is a screening the same as a diagnosis?",
              "No. A screening can show that you need further tests. Your doctor helps you understand the results.",
            ],
          ],
          prepH: "Before your appointment",
          prepLead: "The centre will tell you what applies to your screening.",
          prep: [
            [
              "Check what is included",
              "Read the centre's listing so you know which checks are part of your screening.",
            ],
            [
              "Fasting",
              "Some checks need you to avoid food and drink beforehand. The centre tells you if yours does.",
            ],
            [
              "Bring your request form",
              "If you have one, it helps the centre confirm what you need.",
            ],
          ],
          priceH: "Pricing and what to expect",
          priceLead:
            "Prices differ by screening and by centre. You see a centre's listed price before you send a request.",
          price: [
            [
              "What affects the price",
              "The checks included and the centre you choose.",
            ],
            [
              "What you need to book",
              "No account is needed to search or send a request.",
            ],
            [
              "What happens after you send a request",
              "The centre reviews it. A request is not a confirmed appointment until the centre approves it, and we tell you when it does.",
            ],
          ],
          faqs: [
            [
              "Which screenings can I book?",
              "That depends on what each centre lists. Search to see what is available.",
            ],
            [
              "Can I book a screening for a loved one?",
              "Yes. Add the patient's details when you send the request.",
            ],
            [
              "Is a request the same as an appointment?",
              "No. The centre reviews your request first. We tell you once it is approved.",
            ],
          ],
          img: "/assets/img/screening.jpg",
          focus: "40% 30%",
          alt: "A doctor talking with a patient in a consulting room",
        },
      };
      const SLUGS = {
        mri: "mri",
        "ct-scan": "ct",
        ultrasound: "us",
        "x-ray": "xr",
        "lab-tests": "lab",
        "health-screenings": "hs",
      };
      const ckStored = () => {
        try {
          return !!localStorage.getItem("resq-cookies");
        } catch (e) {
          return false;
        }
      };
      const ckSave = (v) => {
        try {
          localStorage.setItem("resq-cookies", v);
        } catch (e) {}
      };
      const SP = SERVICES[s.page];
      const ORDER = ["mri", "ct", "us", "xr", "lab", "hs"];
      const go = (extra) => {
        this.setState(
          Object.assign(
            { menu: false, svc: false, biz: false, msv: false, mbz: false },
            extra,
          ),
        );
      };
      const toEl = (sel, tries) => {
        const el = document.querySelector(sel);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (tries > 0) setTimeout(() => toEl(sel, tries - 1), 60);
      };
      const exSel = SP ? SP.exams.find((x) => x.key === s.spx) || null : null;
      const locTxt = s.loc.trim();
      const handFor = (withFilters) => {
        const chips = [];
        let url = "/marketplace";
        const q = [];
        let inc = "All examinations that match your search.";
        let exc = "Nothing is excluded until you choose a service.";
        if (withFilters && SP) {
          chips.push({ k: "Service", v: SP.short });
          q.push("service=" + SP.slug);
          if (exSel) {
            chips.push({ k: "Body part", v: exSel.cat });
            q.push("exam=" + exSel.key);
            if (exSel.reg) {
              chips.push({
                k: "Body region",
                v:
                  {
                    head: "Head",
                    trunk: "Trunk",
                    "upper-limbs": "Upper limbs",
                    "lower-limbs": "Lower limbs",
                  }[exSel.reg] || exSel.reg,
              });
              q.push("region=" + exSel.reg);
            }
            inc = exSel.med + " offerings at centres that list them.";
            const others = SP.exams
              .filter((x) => x.cat !== exSel.cat)
              .map((x) => x.cat);
            const same = SP.exams
              .filter((x) => x.cat === exSel.cat && x.key !== exSel.key)
              .map((x) => x.med);
            exc =
              (same.length ? same.join(", ") + ", " : "") +
              (others.length
                ? others.filter((v, i, a) => a.indexOf(v) === i).join(", ") +
                  ", "
                : "") +
              "and other services.";
          } else {
            inc = "All " + SP.short + " examinations.";
            exc = "Other services.";
          }
        }
        if (locTxt) {
          chips.push({ k: "Location", v: locTxt });
          q.push("location=" + encodeURIComponent(locTxt.toLowerCase()));
        }
        if (!chips.length) chips.push({ k: "Search", v: "Full catalogue" });
        if (q.length) url += "?" + q.join("&");
        return { chips, url, inc, exc };
      };
      const spRows = SP
        ? {
            examOpts: SP.exams.map((x) => ({
              key: x.key,
              label: x.label,
              sel: x.key === s.spx,
            })),
            exams: SP.exams.map((x) => ({
              label: x.label,
              med: x.med,
              gx: "gx-" + x.gx,
              on: x.key === s.spx ? "true" : "false",
              cls: x.key === s.spx ? "on" : "",
              pick: () =>
                this.setState({ spx: s.spx === x.key ? "" : x.key, msg: "" }),
            })),
            facts: SP.facts.map((f) => ({ k: f[0], v: f[1] })),
            steps: SP.steps.map((x, i) => ({
              n: String(i + 1),
              t: x[0],
              d: x[1],
            })),
            learn: SP.learn.map((x, i) => ({
              q: x[0],
              a: x[1],
              open: i === 0,
            })),
            prep: SP.prep.map((x) => ({ t: x[0], d: x[1] })),
            price: SP.price.map((x, i) => ({
              n: String(i + 1),
              t: x[0],
              d: x[1],
            })),
            faqs: SP.faqs.map((x) => ({ q: x[0], a: x[1] })),
          }
        : {
            examOpts: [],
            exams: [],
            facts: [],
            steps: [],
            learn: [],
            prep: [],
            price: [],
            faqs: [],
          };
      const hf = handFor(s.hand === "svc" && !!SP);
      const spVals = {
        isHome: !SP,
        isSvc: !!SP,
        hasExams: !!(SP && SP.exams.length),
        svName: SP ? SP.name : "",
        svImg: SP ? SP.img : "",
        svImgAlt: SP ? SP.alt : "",
        svFocus: SP ? SP.focus : "50% 50%",
        svShort: SP ? SP.short : "",
        svLead: SP ? SP.lead : "",
        svTint: SP ? SP.tint : "",
        svFindTitle: SP ? SP.findTitle : "",
        svFindBtn: SP ? SP.findBtn : "",
        svViewAll: SP ? SP.viewAll : "",
        svExamQ: SP ? SP.examQ : "",
        svExamSub: SP ? SP.examSub : "",
        svExamNote: SP ? SP.examNote : "",
        svCentresH: SP ? SP.centresH : "",
        svCentresP: SP ? SP.centresP : "",
        svLearnLead: SP ? SP.learnLead : "",
        svPrepH: SP ? SP.prepH : "",
        svPrepLead: SP ? SP.prepLead : "",
        svPriceH: SP ? SP.priceH : "",
        svPriceLead: SP ? SP.priceLead : "",
        selLabel: SP
          ? SP.short +
            " · " +
            (exSel ? exSel.label : SP.exams.length ? "All body parts" : "All")
          : "",
        selLong: SP
          ? exSel
            ? exSel.med
            : SP.exams.length
              ? SP.short + ", any examination"
              : SP.name
          : "",
        locLabel: locTxt || "All locations",
        handOpen: s.hand !== "",
        handChips: hf.chips,
        handUrl: hf.url,
        handIn: hf.inc,
        handOut: hf.exc,
        cards: SP
          ? (exSel ? SP.exams.filter((x) => x.cat === exSel.cat) : SP.exams)
              .filter((x, i, a) => a.findIndex((y) => y.cat === x.cat) === i)
              .slice(0, 3)
              .map((x) => x.cat)
              .concat(SP.exams.length ? [] : [SP.name])
              .filter(
                () =>
                  !locTxt || /lagos|victoria|\bvi\b|ikoyi|lekki/i.test(locTxt),
              )
              .map((c) => ({
                title: c,
                centre: "Phoebe Medical Center",
                addr: "24 Adeola Odeku Street, VI, Lagos",
              }))
          : [],
        noCards:
          !!SP &&
          !!locTxt &&
          !/lagos|victoria|\bvi\b|ikoyi|lekki/i.test(locTxt),
        noCardsMsg: locTxt
          ? "No centres to preview for " +
            locTxt +
            " yet. View all matching centres to search the full marketplace."
          : "",
        ckOpen: !s.ckd && !ckStored(),
        ckSet: s.cks,
        ckNotSet: !s.cks,
        ckAn: s.cka,
        ckOpenSet: () => this.setState({ cks: true }),
        ckTogAn: (e) => this.setState({ cka: e.target.checked }),
        ckAccept: () => {
          ckSave("all");
          this.setState({ ckd: true, cks: false, cka: true });
        },
        ckReject: () => {
          ckSave("essential");
          this.setState({ ckd: true, cks: false, cka: false });
        },
        ckSave: () => {
          ckSave(s.cka ? "all" : "essential");
          this.setState({ ckd: true, cks: false });
        },
        ckPolicy: (e) => e.preventDefault(),
        closeHand: () => this.setState({ hand: "" }),
        stopEv: (e) => e.stopPropagation(),
        openHand: (e) => {
          e.preventDefault();
          this.setState({ hand: "svc" });
        },
        spFind: (e) => {
          e.preventDefault();
          const url = new URL("https://resq-patient.vercel.app/search");
          if (SP) url.searchParams.set("service", SP.short);
          if (exSel) url.searchParams.set("body", exSel.label);
          if (locTxt) url.searchParams.set("location", locTxt);
          window.location.assign(url.href);
        },
        onSpExam: (e) => this.setState({ spx: e.target.value, msg: "" }),
        focusLoc: (e) => {
          e.preventDefault();
          toEl("#sp-find", 3);
          setTimeout(() => {
            const i = document.querySelector("#sp-loc input");
            if (i) i.focus({ preventScroll: true });
          }, 450);
        },
        spTop: (e) => {
          e.preventDefault();
          toEl("#sp-find", 3);
        },
        navHelp: (e) => {
          e.preventDefault();
          go({ page: "home", tab: "help", hand: "", pk: "", msg: "" });
          window.scrollTo(0, 0);
          setTimeout(() => toEl("#search", 6), 80);
        },
        navFind: (e) => {
          if (s.page === "home") {
            go({});
            return;
          }
          e.preventDefault();
          go({ page: "home", tab: "find", hand: "", pk: "", msg: "" });
          window.scrollTo(0, 0);
          setTimeout(() => toEl("#search", 6), 80);
        },
        abMove: (e) => {
          const el = e.currentTarget;
          if (!el || (e.pointerType === "touch" && e.buttons === 0)) return;
          const r = el.getBoundingClientRect();
          const k = el.offsetWidth ? r.width / el.offsetWidth : 1;
          el.style.setProperty("--an", "none");
          el.style.setProperty("--x", (e.clientX - r.left) / k + "px");
          el.style.setProperty("--y", (e.clientY - r.top) / k + "px");
        },
        nav: (e) => {
          const a = e.currentTarget;
          const h = a.getAttribute("href") || "";
          const m = h.match(/^\/services\/([a-z-]+)/);
          if (m && SLUGS[m[1]]) return;
          if (h.indexOf("/marketplace") === 0) {
            e.preventDefault();
            go({ hand: "free" });
            return;
          }
          if (h === "/for-clinicians") {
            e.preventDefault();
            go({ page: "clin", hand: "" });
            window.scrollTo(0, 0);
            return;
          }
          if (h === "/privacy") {
            e.preventDefault();
            go({ page: "privacy", hand: "" });
            window.scrollTo(0, 0);
            return;
          }
          if (h === "/terms") {
            e.preventDefault();
            go({ page: "terms", hand: "" });
            window.scrollTo(0, 0);
            return;
          }
          if (h === "/help-centre") {
            e.preventDefault();
            go({ page: "help", hand: "" });
            window.scrollTo(0, 0);
            return;
          }
          if (h === "/about") {
            e.preventDefault();
            go({ page: "about", hand: "" });
            window.scrollTo(0, 0);
            return;
          }
          if (h === "/blog") {
            e.preventDefault();
            go({ page: "blog", hand: "" });
            window.scrollTo(0, 0);
            return;
          }
          if (h === "/for-providers") {
            e.preventDefault();
            go({ page: "prov", hand: "" });
            window.scrollTo(0, 0);
            return;
          }
          if (h === "/") return;
          if (h.charAt(0) === "#" && h.length > 1) {
            if (document.querySelector(h)) {
              go({});
              return;
            }
            e.preventDefault();
            go({ page: "home", hand: "" });
            window.scrollTo(0, 0);
            setTimeout(() => toEl(h, 6), 80);
            return;
          }
          go({});
        },
        art_mri: s.page === "mri",
        art_ct: s.page === "ct",
        art_us: s.page === "us",
        art_xr: s.page === "xr",
        art_lab: s.page === "lab",
        art_hs: s.page === "hs",
        rel_mri: s.page !== "mri",
        rel_ct: s.page !== "ct",
        rel_us: s.page !== "us",
        rel_xr: s.page !== "xr",
        rel_lab: s.page !== "lab",
        rel_hs: s.page !== "hs",
      };
      Object.assign(spVals, spRows);

      const pvD = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ];
      const pvJd = [
        [
          "Get found",
          "A service matches a patient search or an eligible referral.",
          "On ResQ",
        ],
        [
          "Receive a request",
          "The booking reaches your centre with the service, the time and the payment status.",
          "In Rego, Booking Requests",
        ],
        [
          "Confirm and prepare",
          "Confirm each request yourself, or turn on auto-confirm. Your policy decides.",
          "In Rego, Settings",
        ],
        [
          "Deliver the service",
          "Your team sees the day in one list and updates each appointment as it moves.",
          "In Rego, Calendar",
        ],
        [
          "Follow through to reports",
          "Report progress is tracked on the appointment, so nothing is lost after the scan.",
          "In Rego, Appointments",
        ],
      ];
      const pvTd = [
        [
          "svc",
          "Services and hours",
          "Your services, your information.",
          "Set up the examinations you offer, describe them clearly, and manage prices, durations and business hours from Rego. What you enter is what patients see on your centre page.",
          [
            "Scan type, body part, description, duration and price",
            "Opening hours for each day",
            "Shown on your centre page on ResQ",
          ],
        ],
        [
          "appt",
          "Appointments",
          "Know what is booked and what needs attention.",
          "Keep a clear view of appointments, booking requests and the next step for your team. Patients choose from the times you offer.",
          [
            "Day, week and month views, plus an appointments list",
            "Statuses from Scheduled to Report Processing",
            "Booking requests waiting for action in one place",
          ],
        ],
        [
          "pay",
          "Payments",
          "Keep the business side in view.",
          "Review payment history and set up your bank details alongside the bookings behind them.",
          [
            "Amount, method, date and status for each payment",
            "Bank details set up in the same workspace",
            "A record you can come back to",
          ],
        ],
        [
          "ovw",
          "Overview",
          "See how the week is going.",
          "A quick read of appointments and services before the day starts.",
          [
            "Appointment counts for the week or month",
            "Revenue by service",
            "Your top services at a glance",
          ],
        ],
      ];
      const pvFaqD = [
        [
          "What does it cost to join Rego?",
          "Rego is designed to let diagnostic providers start without a monthly software subscription. Any applicable booking, transaction or settlement charges are shown in the provider terms before you complete sign-up.",
        ],
        [
          "Who sets the prices patients see?",
          "You do. You enter the price for each service you list, and it appears next to that service on your centre page.",
        ],
        [
          "How do bookings reach my centre?",
          "Patients find your services on ResQ and book from your centre page. Referrals from participating clinicians come through RefByResQ. Both arrive in Rego.",
        ],
        [
          "Can I approve a booking before it is confirmed?",
          "Yes. In your Booking Page settings you can confirm each request yourself, or turn on Auto-Confirm Appointments. With Request-to-Book, patients send a request without paying first, and payment is prompted after you review it.",
        ],
        [
          "Can I manage my hours and appointments?",
          "Yes. Set your business hours for each day, and see appointments by day, week or month, or as a list with a status for each one.",
        ],
        [
          "How do payments and settlements work?",
          "Rego shows your payment history, with amount, method, date and status, and lets you set up your bank details. Settlement timing and any charges are set out in the provider terms. Contact us if you would like to go through them first.",
        ],
        [
          "What happens if a patient cancels?",
          "Your cancellation policy is a setting on your Booking Page, for example how many hours before an appointment patients can reschedule or cancel. Refund and settlement details follow the provider terms.",
        ],
        [
          "How are reports and patient information handled?",
          "Patient details appear in Rego for bookings made with your centre, and report progress is tracked on each appointment. For specifics on access and data handling, see the provider terms or contact us.",
        ],
        [
          "Do I need to replace my existing software?",
          "No. Rego covers listing, bookings, appointments and payment records. It is not a replacement for your clinical or hospital systems.",
        ],
      ];
      const pvKey = (list, cur, setter, sel) => (e) => {
        const k = e.key;
        let i = list.indexOf(cur);
        if (k === "ArrowRight" || k === "ArrowDown") i = (i + 1) % list.length;
        else if (k === "ArrowLeft" || k === "ArrowUp")
          i = (i - 1 + list.length) % list.length;
        else if (k === "Home") i = 0;
        else if (k === "End") i = list.length - 1;
        else return;
        e.preventDefault();
        setter(list[i]);
        setTimeout(() => {
          const el = document.querySelector(sel + ' [aria-selected="true"]');
          if (el) el.focus();
        }, 40);
      };
      const pvJList = [1, 2, 3, 4, 5];
      const pvTList = pvTd.map((x) => x[0]);
      const pvTab = pvTd.find((x) => x[0] === s.pvt) || pvTd[0];
      const pvOpen = (i) => s.pvd[i] === 1;
      const pvWd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const pvCalCells = [];
      for (let i = 0; i < 35; i++) {
        const dt = new Date(2026, 10, 30 + i);
        const dm = dt.getMonth() === 11;
        const n = dt.getDate();
        const idx = (dt.getDay() + 6) % 7;
        const dis = !dm || n < 5 || !pvOpen(idx);
        const on = dm && n === s.pvdate && !dis;
        pvCalCells.push({
          n: String(n),
          cls: (dm ? "" : "out ") + (on ? "sel" : ""),
          dis: dis,
          on: on ? "true" : "false",
          pick: () => this.setState({ pvdate: n }),
        });
      }
      const pvDt = new Date(2026, 11, s.pvdate);
      const pvDateLbl =
        "Times on " + pvWd[pvDt.getDay()] + " " + s.pvdate + " Dec";
      const pvSlotsD = [
        "9:00 am",
        "10:30 am",
        "12:00 pm",
        "2:00 pm",
        "3:30 pm",
      ];
      const pvVals = {
        isProv: s.page === "prov",
        isAbout: s.page === "about",
        notProv: s.page !== "prov",
        pvTo: (e) => {
          e.preventDefault();
          const h = e.currentTarget.getAttribute("href");
          toEl(h, 3);
        },
        pvSteps: pvJd.map((x, i) => ({
          id: "pv-j" + (i + 1),
          n: String(i + 1),
          t: x[0],
          d: x[1],
          on: s.pvj === i + 1 ? "true" : "false",
          cls: s.pvj === i + 1 ? "on" : "",
          ti: s.pvj === i + 1 ? "0" : "-1",
          pick: () => this.setState({ pvj: i + 1 }),
        })),
        pvJKey: pvKey(
          pvJList,
          s.pvj,
          (v) => this.setState({ pvj: v }),
          ".pv-jl",
        ),
        pvJcap: pvJd[s.pvj - 1][2],
        pvJ1: s.pvj === 1,
        pvJ2: s.pvj === 2,
        pvJ3: s.pvj === 3,
        pvJ4: s.pvj === 4,
        pvJ5: s.pvj === 5,
        pvA: s.pva,
        pvQ: s.pvq,
        pvTogA: (e) => this.setState({ pva: e.target.checked }),
        pvTogQ: (e) => this.setState({ pvq: e.target.checked }),
        pvAutoOn: s.pva,
        pvAutoOff: !s.pva,
        pvOut: s.pva
          ? "New requests are confirmed automatically."
          : s.pvq
            ? "New requests wait for your review. Payment is prompted after you confirm."
            : "New requests wait for you to Accept or Decline.",
        pvTabs: pvTd.map((x) => ({
          id: "pv-t-" + x[0],
          label: x[1],
          on: s.pvt === x[0] ? "true" : "false",
          cls: s.pvt === x[0] ? "on" : "",
          ti: s.pvt === x[0] ? "0" : "-1",
          pick: () => this.setState({ pvt: x[0] }),
        })),
        pvTKey: pvKey(
          pvTList,
          s.pvt,
          (v) => this.setState({ pvt: v }),
          ".pv-tabs",
        ),
        pvTabH: pvTab[2],
        pvTabP: pvTab[3],
        pvTabB: pvTab[4].map((t) => ({ t: t })),
        pvTsvc: s.pvt === "svc",
        pvTappt: s.pvt === "appt",
        pvTpay: s.pvt === "pay",
        pvTovw: s.pvt === "ovw",
        pvDays: pvD.map((n, i) => ({
          name: n,
          on: pvOpen(i),
          aria: n + " open",
          cls: pvOpen(i) ? "" : "off",
          tm: pvOpen(i) ? "9:00 AM - 5:00 PM" : "Closed",
          hrs: pvOpen(i) ? "9:00am-5:00pm" : "Closed",
          tog: () => {
            const d = s.pvd.slice();
            d[i] = d[i] ? 0 : 1;
            this.setState({ pvd: d });
          },
        })),
        pvCal: pvCalCells,
        pvDateLbl: pvDateLbl,
        pvSlots: pvSlotsD.map((t, i) => ({
          t: t,
          cls: s.pvslot === i ? "sel" : "",
          on: s.pvslot === i ? "true" : "false",
          pick: () => this.setState({ pvslot: i }),
        })),
        pvFaq: pvFaqD.map((x) => ({ q: x[0], a: x[1] })),
      };
      Object.assign(spVals, pvVals);
      spVals.isHome = !SP && s.page !== "prov";

      const clConD = [
        ["with", "With Contrast"],
        ["without", "Without Contrast"],
        ["ns", "Not specified"],
      ];
      const clConL = (clConD.find((x) => x[0] === s.clc) || clConD[0])[1];
      const clSpecT = "CT Scan · Abdomen & Pelvis · " + clConL;
      const clJd = [
        [
          "Describe the examination",
          "Choose the service, body part and contrast, then add your clinical note and any supporting file.",
          "In RefByResQ, Scan Details",
        ],
        [
          "Choose who picks the centre",
          "You choose the centre, or your patient does. Each referral follows one route.",
          "In RefByResQ, Scan Location and Routing",
        ],
        [
          "Authorise and sign",
          "Your professional details and digital signature go on the requisition order.",
          "In RefByResQ, Authorisation",
        ],
        [null, null, null],
        [
          "Follow the referral",
          "See the available stage of the referral, from sent through to the report.",
          "In RefByResQ, Referrals",
        ],
      ];
      clJd[3] =
        s.clb === "pat"
          ? [
              "Your patient picks the centre",
              "Your patient receives a secure link, chooses a centre and a time, and books.",
              "On ResQ, patient side",
            ]
          : [
              "Pick the centre and a time",
              "Choose a participating centre and one of its available slots.",
              "In RefByResQ, Select a centre",
            ];
      const clTd = [
        [
          "new",
          "New referral",
          "Exact details, kept intact.",
          "Choose the scan type, body part and contrast, add your clinical note and a supporting file, and send one clear request.",
          [
            "Scan type, body part and contrast selection",
            "A clinical note and one supporting file",
            "The same details follow the patient and the centre",
          ],
        ],
        [
          "centre",
          "Choose a centre",
          "Pick the centre and a time.",
          "When you choose the centre, compare participating centres and their available slots, then book a time for your patient.",
          [
            "Participating centres with available slots",
            "Pick a time that suits the patient",
            "The centre can then confirm automatically or after review",
          ],
        ],
        [
          "sent",
          "Referral sent",
          "A clear record of what was sent.",
          "After you send the referral, you get a reference, the status and a summary of what the patient and the centre have received.",
          [
            "A referral reference and a status",
            "Patient notified by SMS and email",
            "The requisition PDF, ready to view",
          ],
        ],
        [
          "cal",
          "Calendar",
          "See what needs attention.",
          "The calendar and list group referrals by status, so you can tell what is confirmed, in progress or pending.",
          [
            "Confirmed, In Progress and Pending at a glance",
            "Month and agenda views",
            "Search by patient, scan or centre",
          ],
        ],
      ];
      const clTab = clTd.find((x) => x[0] === s.clt) || clTd[0];
      const clSlotsD = [
        "Mon 14 Dec, 8:30 am",
        "Mon 14 Dec, 10:00 am",
        "Tue 15 Dec, 9:00 am",
        "Wed 16 Dec, 11:30 am",
      ];
      const clRowsD = [
        [
          "NE",
          "Ngozi Eze",
          "CT Scan · Abdomen & Pelvis · Mon 14 Dec",
          "prog",
          "Booking in Progress",
        ],
        [
          "TA",
          "Tayo Ajayi",
          "MRI · Lumbar Spine · Tue 15 Dec",
          "conf",
          "Confirmed",
        ],
        [
          "RL",
          "Rukayat Lawal",
          "Ultrasound · Abdomen · Wed 16 Dec",
          "pend",
          "Pending",
        ],
        [
          "EO",
          "Emeka Obi",
          "X-ray · Chest · Thu 17 Dec",
          "prog",
          "Booking in Progress",
        ],
        [
          "FA",
          "Funke Adams",
          "Full blood count · Fri 18 Dec",
          "conf",
          "Confirmed",
        ],
      ];
      const clStCls = { prog: "st-prog", conf: "st-ok", pend: "st-new" };
      const clFiltD = [
        ["all", "All"],
        ["conf", "Confirmed"],
        ["prog", "In Progress"],
        ["pend", "Pending"],
      ];
      const clRowsShown = clRowsD.filter(
        (r) => s.clf === "all" || r[3] === s.clf,
      );
      const clFaqD = [
        [
          "Who can use RefByResQ to make referrals?",
          "RefByResQ is for doctors and clinicians. You sign up as a clinician with your professional details, including your MDCN registration number. Patients use ResQ, and their role is separate.",
        ],
        [
          "How do I refer a new or existing patient?",
          "In a referral you can add a new patient or select one you already have under Patients. You then choose the examination and add your clinical note.",
        ],
        [
          "Can I choose the diagnostic centre, or can my patient decide?",
          "Either. You can select a centre and a time yourself, or let your patient choose. With patient choice, they get a secure link by SMS and email and pick a centre by budget, location and schedule. Each referral follows one route.",
        ],
        [
          "Does my patient need a ResQ account?",
          "No. Your patient receives a secure link and can continue on ResQ as a guest, for themselves or for someone they care for.",
        ],
        [
          "What details does a referral need?",
          "The scan type, the body part, and the contrast selection (with contrast, without contrast or not specified). You can add a clinical note of up to 2,000 characters and a supporting file in PDF, JPG or PNG format, up to 10 MB.",
        ],
        [
          "Will I know when the patient has booked?",
          "Each referral shows a status, for example Booking in Progress or Confirmed. Your calendar groups referrals as Confirmed, In Progress or Pending. A sent referral is not a confirmed appointment until the centre confirms it.",
        ],
        [
          "How are reports shared?",
          "When the diagnostic centre has the report ready, it is sent to you as the referring doctor and to your patient.",
        ],
        [
          "What happens if the centre cannot take the appointment?",
          "Centres confirm bookings automatically or after reviewing them, so your referral stays at Booking in Progress until then. If a centre cannot take it, contact ResQ support for help with next steps.",
        ],
        [
          "Is there a charge to use RefByResQ?",
          "It is free to sign up. The price of a diagnostic service is set by the centre and shown when it is booked.",
        ],
      ];
      const clJList = [1, 2, 3, 4, 5];
      const clTList = clTd.map((x) => x[0]);
      const clVals = {
        isClin: s.page === "clin",
        clTo: (e) => {
          e.preventDefault();
          const h = e.currentTarget.getAttribute("href");
          toEl(h, 3);
        },
        clCon: clConD.map((x) => ({
          label: x[1],
          on: s.clc === x[0] ? "true" : "false",
          cls: s.clc === x[0] ? "on" : "",
          pick: () => this.setState({ clc: x[0] }),
        })),
        clSpec: clSpecT,
        clBr: [
          [
            "doc",
            "You choose the centre",
            "Clinician choice",
            "Compare centres and live available slots, then book a time for your patient.",
            "The centre confirms according to its own settings.",
          ],
          [
            "pat",
            "Your patient chooses",
            "Patient scheduling",
            "A secure link goes to your patient by SMS and email.",
            "They pick a centre by budget, location and schedule.",
          ],
        ].map((x) => ({
          label: x[1],
          tag: x[2],
          d1: x[3],
          d2: x[4],
          on: s.clb === x[0] ? "true" : "false",
          cls: s.clb === x[0] ? "on" : "",
          pick: () => this.setState({ clb: x[0] }),
        })),
        clDoc: s.clb === "doc",
        clPat: s.clb === "pat",
        clSteps: clJd.map((x, i) => ({
          id: "cl-j" + (i + 1),
          n: String(i + 1),
          t: x[0],
          d: x[1],
          on: s.clj === i + 1 ? "true" : "false",
          cls: s.clj === i + 1 ? "on" : "",
          ti: s.clj === i + 1 ? "0" : "-1",
          pick: () => this.setState({ clj: i + 1 }),
        })),
        clJKey: pvKey(
          clJList,
          s.clj,
          (v) => this.setState({ clj: v }),
          ".cl .pv-jl",
        ),
        clJcap: clJd[s.clj - 1][2],
        clJ1: s.clj === 1,
        clJ2: s.clj === 2,
        clJ3: s.clj === 3,
        clJ4: s.clj === 4,
        clJ5: s.clj === 5,
        clTabs: clTd.map((x) => ({
          id: "cl-t-" + x[0],
          label: x[1],
          on: s.clt === x[0] ? "true" : "false",
          cls: s.clt === x[0] ? "on" : "",
          ti: s.clt === x[0] ? "0" : "-1",
          pick: () => this.setState({ clt: x[0] }),
        })),
        clTKey: pvKey(
          clTList,
          s.clt,
          (v) => this.setState({ clt: v }),
          ".cl .pv-tabs",
        ),
        clTabH: clTab[2],
        clTabP: clTab[3],
        clTabB: clTab[4].map((t) => ({ t: t })),
        clTnew: s.clt === "new",
        clTcentre: s.clt === "centre",
        clTsent: s.clt === "sent",
        clTcal: s.clt === "cal",
        clSlots: clSlotsD.map((t, i) => ({
          t: t,
          on: s.clsl === i ? "true" : "false",
          cls: s.clsl === i ? "sel" : "",
          pick: () => this.setState({ clsl: i }),
        })),
        clSlotLbl: "Selected: " + clSlotsD[s.clsl],
        clFilt: clFiltD.map((x) => ({
          label: x[1],
          n: String(
            clRowsD.filter((r) => x[0] === "all" || r[3] === x[0]).length,
          ),
          on: s.clf === x[0] ? "true" : "false",
          cls: s.clf === x[0] ? "on" : "",
          pick: () => this.setState({ clf: x[0] }),
        })),
        clRows: clRowsShown.map((r) => ({
          av: r[0],
          name: r[1],
          sub: r[2],
          cls: clStCls[r[3]],
          st: r[4],
        })),
        clShown: String(clRowsShown.length),
        clFaq: clFaqD.map((x) => ({ q: x[0], a: x[1] })),
      };
      Object.assign(spVals, clVals);
      spVals.isHome = !SP && s.page !== "prov" && s.page !== "clin";
      spVals.notProv = s.page !== "prov" && s.page !== "clin";

      const BL = [
        {
          k: 1,
          date: "2025-06-26",
          label: "Jun 26, 2025",
          topics: ["Booking", "Patient guide"],
          title:
            "Why the Way You Book Medical Scans Might Be Putting Your Health on Hold",
          ex: "Picture this: you need to book a medical scan. It's not urgent, but it's important. You call a diagnostic center, stay on hold for several minutes\u2026",
          url: "https://medium.com/@medresqhealthcare/why-the-way-you-book-medical-scans-might-be-putting-your-health-on-hold-abf86e62b129",
        },
        {
          k: 2,
          date: "2025-06-25",
          label: "Jun 25, 2025",
          topics: ["Booking", "Scans"],
          title:
            "What if booking your Scans is as easy as ordering food online?",
          ex: "Healthcare should never add stress to your life. Yet for many people, just trying to book a CT scan or lab test becomes a battle, from hospital queues\u2026",
          url: "https://medium.com/@medresqhealthcare/what-if-booking-your-scans-is-as-easy-as-ordering-food-online-b0a0cbaae127",
        },
        {
          k: 3,
          date: "2025-06-21",
          label: "Jun 21, 2025",
          topics: ["Booking", "Scans"],
          title: "How to Book a Diagnostic Scan in Minutes, Not Days",
          ex: "For many people, booking a CT scan, MRI, or X-ray in Nigeria still feels like a stressful task\u2026",
          url: "https://medium.com/@medresqhealthcare/how-to-book-a-diagnostic-scan-in-minutes-not-days-b2ecd559c0a2",
        },
        {
          k: 4,
          date: "",
          label: "",
          topics: ["Scans", "Booking"],
          title:
            "Why Booking a CT Scan in Nigeria Shouldn't Be This Hard (and How to Make It Easier)",
          ex: "",
          url: "https://medium.com/@medresqhealthcare/why-booking-a-ct-scan-in-nigeria-shouldnt-be-this-hard-and-how-to-make-it-easier-8b1091ea192a",
        },
        {
          k: 5,
          date: "",
          label: "",
          topics: ["Patient story"],
          title: "She Almost Lost Her Baby Because of a Missed Scan",
          ex: "",
          url: "https://medium.com/@medresqhealthcare/she-almost-lost-her-baby-because-of-a-missed-scan-36aee7010423",
        },
        {
          k: 6,
          date: "",
          label: "",
          topics: ["About ResQ"],
          title: "Meet ResQ: Transforming the Face of Diagnostics in Nigeria",
          ex: "",
          url: "https://medium.com/@medresqhealthcare/meet-resq-transforming-the-face-of-diagnostics-in-nigeria-a5c9fafd3be8",
        },
      ];
      const BLT = [
        "All",
        "Booking",
        "Scans",
        "Patient guide",
        "Patient story",
        "About ResQ",
      ];
      const blq = (s.blq || "").trim().toLowerCase();
      const blHit = (p) =>
        (s.blt === "All" || p.topics.indexOf(s.blt) >= 0) &&
        blq
          .split(/\s+/)
          .filter(Boolean)
          .every(
            (w) =>
              (p.title + " " + p.ex + " " + p.topics.join(" "))
                .toLowerCase()
                .indexOf(w) >= 0,
          );
      let blL = BL.filter(blHit).sort(
        (a, b) =>
          (s.bls === "old" ? 1 : -1) *
          (a.date === b.date ? 0 : a.date < b.date ? -1 : 1),
      );
      const blFilt = !!blq || s.blt !== "All";
      const blMk = (p, i) => ({
        url: p.url,
        i: i,
        topic: p.topics[0],
        date: p.date,
        label: p.label,
        title: p.title,
        ex: p.ex,
        hasDate: !!p.date,
        hasEx: !!p.ex,
        a1: p.k === 1,
        a2: p.k === 2,
        a3: p.k === 3,
        a4: p.k === 4,
        a5: p.k === 5,
        a6: p.k === 6,
      });
      const blFeatP = !blFilt && blL.length > 1 ? blL[0] : null;
      const blRest = blFeatP ? blL.slice(1) : blL;
      const blVals = {
        isBlog: s.page === "blog",
        blQ: s.blq || "",
        blHasQ: !!s.blq,
        onBlQ: (e) => this.setState({ blq: e.target.value }),
        blSubmit: (e) => {
          e.preventDefault();
        },
        blClear: () => this.setState({ blq: "" }),
        blReset: () => this.setState({ blq: "", blt: "All" }),
        blSugs: ["Booking", "CT scan", "MRI", "X-ray"].map((l) => ({
          label: l,
          pick: () => this.setState({ blq: l, blt: "All" }),
        })),
        blTopics: BLT.map((t) => ({
          label: t,
          cls: "bl-tb" + (s.blt === t ? " on" : ""),
          on: s.blt === t,
          pick: () => this.setState({ blt: t }),
        })),
        blSorts: [
          ["new", "Newest"],
          ["old", "Oldest"],
        ].map((o) => ({
          label: o[1],
          cls: s.bls === o[0] ? "on" : "",
          on: s.bls === o[0],
          pick: () => this.setState({ bls: o[0] }),
        })),
        blCount:
          blL.length +
          (blL.length === 1 ? " article" : " articles") +
          (blq ? " for “" + (s.blq || "").trim() + "”" : ""),
        blHasFeat: !!blFeatP,
        blFeat: blFeatP ? blMk(blFeatP, 0) : blMk(BL[0], 0),
        blCards: blRest.map((p, i) => blMk(p, i + 1)),
        blNone: blL.length === 0,
      };
      Object.assign(spVals, blVals);
      spVals.isHome =
        !SP && s.page !== "prov" && s.page !== "clin" && s.page !== "blog";

      const HCF = [
        [
          "Patients",
          "What happens after I send a request?",
          "The centre reviews it. We tell you once it is confirmed.",
        ],
        [
          "Patients",
          "Is a request the same as a confirmed appointment?",
          "No. A request becomes an appointment only when the centre confirms it. We tell you when that happens.",
        ],
        [
          "Patients",
          "Is ResQ Health for emergencies?",
          "No. In an emergency, call your local emergency number.",
        ],
        [
          "Patients",
          "Can I book for a loved one?",
          "Yes. Add the patient's details when you book.",
        ],
        [
          "Patients",
          "Not sure which scan I need?",
          "Your doctor can tell you. Or use Get Help and we will help you find the next step.",
        ],
        [
          "Patients",
          "Do I need an account to search?",
          "No. Search and compare freely.",
        ],
        [
          "Clinicians",
          "How do I create a referral?",
          "Use RefByResQ. Describe the examination, choose who picks the centre, then authorise and sign. Signing up is free.",
        ],
        [
          "Clinicians",
          "Who chooses the diagnostic centre?",
          "You can choose the centre, or let your patient choose. Each referral follows one route.",
        ],
        [
          "Clinicians",
          "Do the report details reach my patient too?",
          "Reports are transmitted to the doctor and to the patient.",
        ],
        [
          "Providers",
          "How do I list my facility?",
          "Set up a provider account on Rego, then add your services, prices and opening hours.",
        ],
        [
          "Providers",
          "Can I confirm bookings myself?",
          "Yes. Confirm each request yourself, or turn on auto-confirm. Your policy decides.",
        ],
      ];
      const HCG = ["All", "Patients", "Clinicians", "Providers"];
      const hcq = (s.hcq || "").trim().toLowerCase();
      const hcL = HCF.filter(
        (f) =>
          (s.hcg === "All" || f[0] === s.hcg) &&
          hcq
            .split(/\s+/)
            .filter(Boolean)
            .every((w) => (f[1] + " " + f[2]).toLowerCase().indexOf(w) >= 0),
      );
      Object.assign(spVals, {
        isHelpPg: s.page === "help",
        hcQ: s.hcq || "",
        hcHasQ: !!s.hcq,
        onHcQ: (e) => this.setState({ hcq: e.target.value }),
        hcClear: () => this.setState({ hcq: "" }),
        hcReset: () => this.setState({ hcq: "", hcg: "All" }),
        hcTabs: HCG.map((t) => ({
          label: t,
          cls: "bl-tb" + (s.hcg === t ? " on" : ""),
          on: s.hcg === t,
          pick: () => this.setState({ hcg: t }),
        })),
        hcFaq: hcL.map((f) => ({ q: f[1], a: f[2] })),
        hcNone: hcL.length === 0,
      });

      const HFT = [
        ["scan", "I'm not sure which scan I need", "Help choosing a scan"],
        [
          "booking",
          "I'm not sure about the booking process",
          "Question about booking",
        ],
        [
          "email",
          "I can't find my booking email",
          "Cannot find my booking email",
        ],
        [
          "referral",
          "I have a question about a referral",
          "Question about a referral",
        ],
        ["list", "I want to list my facility", "Listing my facility on ResQ"],
        ["other", "Something else", "Question for ResQ Health"],
      ];
      const hfv = (k) => s[k] || "";
      const hfTopic = HFT.find((x) => x[0] === s.hft);
      Object.assign(spVals, {
        hfN: hfv("hfn"),
        hfP: hfv("hfp"),
        hfE: hfv("hfe"),
        hfM: hfv("hfm"),
        hfDone: !!s.hfd,
        hfErr: s.hfx || "",
        onHfN: (e) =>
          this.setState({ hfn: e.target.value, hfd: false, hfx: "" }),
        onHfP: (e) => this.setState({ hfp: e.target.value, hfd: false }),
        onHfE: (e) =>
          this.setState({ hfe: e.target.value, hfd: false, hfx: "" }),
        onHfT: (e) =>
          this.setState({ hft: e.target.value, hfd: false, hfx: "" }),
        onHfM: (e) => this.setState({ hfm: e.target.value, hfd: false }),
        hfTopics: HFT.map((x) => ({
          key: x[0],
          label: x[1],
          sel: s.hft === x[0],
        })),
        hfSubmit: (e) => {
          e.preventDefault();
          const n = (s.hfn || "").trim(),
            m = (s.hfe || "").trim();
          if (!n) {
            this.setState({ hfx: "Please add your name." });
            return;
          }
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) {
            this.setState({
              hfx: "Please add a valid email address so we can reply.",
            });
            return;
          }
          if (!hfTopic) {
            this.setState({ hfx: "Please choose what you need help with." });
            return;
          }
          const body =
            "Name: " +
            n +
            "\nEmail: " +
            m +
            "\nPhone: " +
            ((s.hfp || "").trim() || "Not given") +
            "\nTopic: " +
            hfTopic[1] +
            "\n\n" +
            (s.hfm || "").trim();
          this.setState({ hfd: true, hfx: "" });
          window.location.href =
            "mailto:Hello@resqhealthcare.com?subject=" +
            encodeURIComponent(hfTopic[2]) +
            "&body=" +
            encodeURIComponent(body);
        },
      });

      spVals.isHome =
        !SP &&
        s.page !== "prov" &&
        s.page !== "clin" &&
        s.page !== "blog" &&
        s.page !== "help";

      const LGT = {
        privacy: [
          ["1", "Who is responsible for your information?"],
          ["2", "Who this Policy covers"],
          ["3", "Personal information we may collect"],
          ["4", "Where we obtain information"],
          ["5", "Why we use information and our lawful bases"],
          ["6", "How referral information moves through ResQ"],
          ["7", "Patients, caregivers and booking for someone else"],
          ["8", "Providers, clinical records and medical reports"],
          ["9", "When we share information"],
          ["10", "Payment and provider settlement information"],
          ["11", "Appointment communications and messaging"],
          ["12", "Cookies, analytics and similar technologies"],
          ["13", "Location information"],
          ["14", "Children's information and other vulnerable patients"],
          ["15", "International transfers and third-party technology"],
          ["16", "Retention and deletion"],
          ["17", "How we protect information"],
          ["18", "Personal data incidents"],
          ["19", "Your privacy rights"],
          ["20", "Automated processing and recommendations"],
          ["21", "Marketing, preferences and choices"],
          ["22", "Privacy complaints and how to reach us"],
          ["23", "Changes to this Policy"],
          ["24", "Applicable legal framework"],
        ],
        terms: [
          ["1", "Who we are and the scope of these Terms"],
          ["2", "Acceptance, eligibility and authority"],
          ["3", "What ResQ does and does not do"],
          ["4", "Access, guest use and accounts"],
          ["5", "Services, listings and search results"],
          ["6", "Clinician referrals through RefByResQ"],
          ["7", "Booking requests, acceptance and appointment status"],
          ["8", "Prices, payments and financial transactions"],
          ["9", "Cancellations, rescheduling, no-shows and refunds"],
          ["10", "Attending appointments and receiving reports"],
          ["11", "Booking for someone else and patient confidentiality"],
          ["12", "Additional responsibilities of providers using Rego"],
          ["13", "Additional responsibilities of clinicians"],
          ["14", "Privacy, data protection and communications"],
          ["15", "Acceptable use"],
          ["16", "Intellectual property and content"],
          ["17", "Availability, updates and third parties"],
          ["18", "Responsibility and limits of liability"],
          ["19", "Suspension and termination"],
          ["20", "Complaints and dispute resolution"],
          ["21", "Changes to these Terms"],
          ["22", "General provisions"],
          ["23", "Contact"],
        ],
      };
      const lgKey = s.page === "privacy" ? "privacy" : "terms";
      Object.assign(spVals, {
        isPrivacy: s.page === "privacy",
        isTerms: s.page === "terms",
        lgToc: LGT[lgKey].map((x) => ({
          n: x[0],
          t: x[1],
          href: "#lg-" + lgKey + "-" + x[0],
          go: (e) => {
            e.preventDefault();
            const el = document.getElementById("lg-" + lgKey + "-" + x[0]);
            if (el) {
              const d = e.currentTarget.closest("details");
              if (d) d.open = false;
              window.scrollTo({
                top: el.getBoundingClientRect().top + window.scrollY - 96,
                behavior: "smooth",
              });
            }
          },
        })),
      });
      spVals.isHome =
        !SP &&
        ["prov", "clin", "blog", "help", "privacy", "terms", "about"].indexOf(
          s.page,
        ) < 0;

      const SV = [
        "MRI",
        "CT scan",
        "Ultrasound",
        "X-ray",
        "Lab test",
        "Health screening",
      ];
      const BD = [
        "Head and brain",
        "Neck",
        "Spine",
        "Chest",
        "Abdomen",
        "Pelvis",
        "Shoulder",
        "Knee",
        "Hand and wrist",
        "Foot and ankle",
      ];
      const noBody = s.sv === "Lab test" || s.sv === "Health screening";
      const svOptions = SV.map((label) => ({
        label,
        pick: () =>
          this.setState({
            sv: label,
            bd:
              label === "Lab test" || label === "Health screening" ? "" : s.bd,
            pk: "",
            msg: "",
          }),
      }));
      const bdOptions = BD.map((label) => ({
        label,
        pick: () => this.setState({ bd: label, pk: "", msg: "" }),
      }));
      const PRE = [
        ["auto", "Auto", "Fit window", "au", ""],
        ["wide", "Wide", "1920 × 1080", "tv", "1920px"],
        ["desktop", "Desktop", "1440 × 900", "pc", "1440px"],
        ["tablet", "Tablet", "820 × 1180", "ph", "820px"],
        ["lg", "Large mobile", "430 × 932", "ph", "430px"],
        ["sm", "Small mobile", "375 × 667", "ph", "375px"],
      ];
      const cur = PRE.find((p) => p[0] === s.vp) || PRE[0];
      const vpItems = PRE.map((p) => ({
        name: p[1],
        dims: p[2],
        cls: "k-" + p[3] + (p[0] === s.vp ? " act" : ""),
        pick: () => this.setState({ vp: p[0], vpOpen: false }),
      }));
      const on = (t) => "tab" + (s.tab === t ? " on" : "");
      return Object.assign({}, spVals, {
        menuOpen: s.menu,
        svcOpen: s.svc,
        bizOpen: s.biz,
        vpOpen: s.vpOpen,
        vpCls: s.vpOpen ? "open" : "",
        vpItems,
        vpNow: cur[2],
        vpW: cur[4] || "100%",
        wrapCls: s.vp === "auto" ? "" : "on",
        toggleVp: () => this.setState({ vpOpen: !s.vpOpen }),
        resetVp: () => this.setState({ vp: "auto", vpOpen: false }),
        menuClass: "mnav" + (s.menu ? " open" : ""),
        svcClass: "dd-panel" + (s.svc ? " open" : ""),
        bizClass: "dd-panel" + (s.biz ? " open" : ""),
        toggleMenu: () =>
          this.setState({ menu: !s.menu, svc: false, biz: false }),
        toggleSvc: () => this.setState({ svc: !s.svc, biz: false, mg: "scan" }),
        mgScan: s.mg === "scan",
        mgTest: s.mg === "test",
        ddOpen: s.svc || s.biz,
        mgTabs: [
          ["scan", "I need a scan", "MRI, CT, heart, breast and more"],
          ["test", "I need a test", "Lab tests and health screening"],
        ].map((o) => ({
          t: o[1],
          d: o[2],
          cls: s.mg === o[0] ? "on" : "",
          on: s.mg === o[0],
          go: () => {
            if (s.mg !== o[0]) this.setState({ mg: o[0] });
          },
        })),
        toggleBiz: () => this.setState({ biz: !s.biz, svc: false }),
        closeAll: () =>
          this.setState({
            menu: false,
            svc: false,
            biz: false,
            msv: false,
            mbz: false,
          }),
        msvOpen: s.msv,
        mbzOpen: s.mbz,
        mvCls: "",
        msvCls: "m-sub" + (s.msv ? " open" : ""),
        mbzCls: "m-sub" + (s.mbz ? " open" : ""),
        togMsv: () => this.setState({ msv: !s.msv, mbz: false }),
        togMbz: () => this.setState({ mbz: !s.mbz, msv: false }),
        isFind: s.tab === "find",
        isHelp: s.tab === "help",
        tabFindCls: on("find"),
        tabHelpCls: on("help"),
        goFind: () => this.setState({ tab: "find", pk: "", msg: "" }),
        goHelp: () => this.setState({ tab: "help", pk: "", msg: "" }),
        pkOpen: s.pk !== "",
        svcOpen2: s.pk === "sv",
        bodyOpen2: s.pk === "bd",
        closePk: () => this.setState({ pk: "" }),
        togSv: () => this.setState({ pk: s.pk === "sv" ? "" : "sv" }),
        togBd: () => {
          if (!noBody) this.setState({ pk: s.pk === "bd" ? "" : "bd" });
        },
        svLabel: s.sv || "Choose a service",
        svCls: s.sv ? "" : "ph",
        bdLabel: noBody ? "Not needed" : s.bd || "Choose a body part",
        bdCls: s.bd && !noBody ? "" : "ph",
        bdOff: noBody ? "off" : "",
        svOptions,
        goSv0: () =>
          this.setState({
            tab: "find",
            sv: SV[0],
            bd:
              SV[0] === "Lab test" || SV[0] === "Health screening" ? "" : s.bd,
            pk: "",
            msg: "",
          }),
        goSv1: () =>
          this.setState({
            tab: "find",
            sv: SV[1],
            bd:
              SV[1] === "Lab test" || SV[1] === "Health screening" ? "" : s.bd,
            pk: "",
            msg: "",
          }),
        goSv2: () =>
          this.setState({
            tab: "find",
            sv: SV[2],
            bd:
              SV[2] === "Lab test" || SV[2] === "Health screening" ? "" : s.bd,
            pk: "",
            msg: "",
          }),
        goSv3: () =>
          this.setState({
            tab: "find",
            sv: SV[3],
            bd:
              SV[3] === "Lab test" || SV[3] === "Health screening" ? "" : s.bd,
            pk: "",
            msg: "",
          }),
        goSv4: () =>
          this.setState({
            tab: "find",
            sv: SV[4],
            bd:
              SV[4] === "Lab test" || SV[4] === "Health screening" ? "" : s.bd,
            pk: "",
            msg: "",
          }),
        goSv5: () =>
          this.setState({
            tab: "find",
            sv: SV[5],
            bd:
              SV[5] === "Lab test" || SV[5] === "Health screening" ? "" : s.bd,
            pk: "",
            msg: "",
          }),
        bdOptions,
        loc: s.loc,
        exam: s.exam,
        msg: s.msg,
        onLoc: (e) => this.setState({ loc: e.target.value }),
        onExam: (e) => this.setState({ exam: e.target.value, msg: "" }),
        keys: (e) => {
          if (e.key === "Escape")
            this.setState({
              pk: "",
              svc: false,
              biz: false,
              menu: false,
              hand: "",
            });
        },
        useLoc: () => {
          if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
              () => this.setState({ loc: "My current location", msg: "" }),
              () =>
                this.setState({
                  msg: "We couldn't get your location. Type a city or area instead.",
                }),
              { timeout: 8000 },
            );
          } else {
            this.setState({
              msg: "Location isn't available on this device. Type a city or area instead.",
            });
          }
        },
        submit: (e) => {
          e.preventDefault();
          const url = new URL("https://resq-patient.vercel.app/search");
          if (s.sv) url.searchParams.set("service", s.sv);
          if (!noBody && s.bd) url.searchParams.set("body", s.bd);
          if (locTxt) url.searchParams.set("location", locTxt);
          window.location.assign(url.href);
        },
      });
    }
  }

  comp = new Component();
  comp.state = Object.assign({}, comp.state, {
    page: pageFromPath(location.pathname),
  });
  if (
    comp.state.page === "home" &&
    new URLSearchParams(location.search).get("finder") === "help"
  ) {
    comp.state.tab = "help";
  }
  if (location.hash && comp.state.page === "home") {
    /* anchor handled by the browser after first render */
  }
  render();
  document.addEventListener("resq:request-render", render);
  if (location.hash) {
    setTimeout(function () {
      var el = document.querySelector(location.hash);
      if (el) el.scrollIntoView();
    }, 50);
  }
})();
