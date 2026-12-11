import type { AuthView } from './view';

export function ClinicianSignIn({ view }: { view: AuthView }) {
  return (
    <div className="vpw">
    <div className="rq vpf" style={{ width: "100%" }}>{Boolean(view.notApp) && (<>
    <div className="shell">
    <div className="col">
    <header className="top"><a className="logo"  aria-label="ResQ Health home" href="/"><img src="/assets/img/resq-logo.svg" alt="ResQ Health" /></a>
    </header>
    <main className="main">
    <div className="wrap">{Boolean(view.hasBanner) && (<>
    <div className={`banner show ${view.bannerCls}`} role="alert">{view.banner}</div></>)}
    {Boolean(view.s_entry) && (<>
    <div>
    {Boolean(view.hasResume) && (<>
    <div className="resume"><b>Pick up where you left off</b><p>You already verified {view.resumeDest}. Finish setting up your account.</p>
    <div className="row"><button type="button" className="btn primary" onClick={view.resume}>Continue setup</button><button type="button" className="btn sec" onClick={view.discard}>Use a different number</button>
    </div>
    </div></>)}
    <span className="ax-kick">REFBYRESQ FOR CLINICIANS</span><h1 id="h-entry" tabIndex={-1}>Welcome to RefByResQ.</h1><p className="lede">Sign in or create your clinician account to manage diagnostic referrals.</p><p className="ax-line">Your referrals, easier to follow.</p>
    <div className="card"><form onSubmit={view.onPhone} noValidate>
    <div className={`field ${view.fc_phone}`}><label htmlFor="phone">Phone number</label>
    <div className="phone">
    <div className="cc"><select id="cc" name="cc" aria-label="Country code"><option value="+234">🇳🇬 Nigeria +234</option><option value="+233">🇬🇭 Ghana +233</option><option value="+27">🇿🇦 South Africa +27</option><option value="+44">🇬🇧 United Kingdom +44</option></select><span className="cc-face" aria-hidden="true"><i className="fl"></i><b></b><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
    </div><input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="0801 234 5678" onInput={view.cl_phone} />
    </div>{Boolean(view.fc_phone) && (<>
    <div className="err" role="alert">{view.er_phone}</div></>)}</div><button className="btn primary" type="submit" disabled={view.isBusy}>{Boolean(view.idlePhone) && (<>Continue</>)}{Boolean(view.busyPhone) && (<><span className="spin" aria-hidden="true"></span>Sending code…</>)}</button></form>
    <div className="or"><span>or</span>
    </div>
    <div className="stack"><button type="button" className="btn sec" disabled={view.isBusy} onClick={view.goEmail}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 6 8-6"/></svg>Continue with email</button><button type="button" className="btn sec" disabled={view.isBusy} onClick={view.goGoogle}><svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6C12.3 13.5 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.4 28.8a14.5 14.5 0 0 1 0-9.6l-7.8-6a24 24 0 0 0 0 21.6l7.8-6z"/><path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.5-5.8c-2.1 1.4-4.7 2.3-7.7 2.3-6.3 0-11.7-4-13.6-9.8l-7.8 6C6.5 42.6 14.6 48 24 48z"/></svg>Continue with Google</button>
    </div>
    <p className="small center" style={{ margin: "18px 0 0" }}>By continuing you agree to the <a  target="_blank" rel="noopener" href="/terms">Terms of Use</a> and <a  target="_blank" rel="noopener" href="/privacy">Privacy Policy</a>.</p>
    </div>
    <p className="links"><button type="button" className="linkbtn" onClick={view.goPassword}>Sign in with a password</button></p>
    </div></>)}
    {Boolean(view.s_email) && (<>
    <div><h1 id="h-email" tabIndex={-1}>Continue with email</h1><p className="lede">We will send a 6-digit code to your email address.</p>
    <div className="card"><form onSubmit={view.onEmail} noValidate>
    <div className={`field ${view.fc_email} `}><label htmlFor="email">Email address</label><input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" onInput={view.cl_email}  />{Boolean(view.fc_email) && (<>
    <div className="err" role="alert">{view.er_email}</div></>)}</div>{Boolean(view.hasFix) && (<><p className="fixrow"><button type="button" className="linkbtn" onClick={view.useFix}>Use {view.fix}</button></p></>)}<button className="btn primary" type="submit" disabled={view.isBusy}>{Boolean(view.idleEmail) && (<>Send code</>)}{Boolean(view.busyEmail) && (<><span className="spin" aria-hidden="true"></span>Sending code…</>)}</button></form>
    </div><p className="links"><button type="button" className="linkbtn" onClick={view.goEntry}>Use my phone number instead</button></p>
    </div></>)}
    {Boolean(view.s_google) && (<>
    <div><h1 id="h-google" tabIndex={-1}>Continue with Google</h1><p className="lede">Enter the Google account you want to use with ResQ.</p>
    <div className="card"><form onSubmit={view.onGoogle} noValidate>
    <div className={`field ${view.fc_gm} `}><label htmlFor="gm">Google email address</label><input id="gm" name="gm" type="email" placeholder="you@gmail.com" autoComplete="email" onInput={view.cl_gm}  />{Boolean(view.fc_gm) && (<>
    <div className="err" role="alert">{view.er_gm}</div></>)}</div><button className="btn primary" type="submit" disabled={view.isBusy}>{Boolean(view.idleGoogle) && (<>Continue</>)}{Boolean(view.busyGoogle) && (<><span className="spin" aria-hidden="true"></span>Connecting…</>)}</button></form>
    </div><p className="links"><button type="button" className="linkbtn" onClick={view.goEntry}>Back</button></p>
    </div></>)}
    {Boolean(view.s_addphone) && (<>
    <div><h1 id="h-addphone" tabIndex={-1}>Add your phone number</h1><p className="lede">We use it to keep your account safe and to send booking updates. We will send a code to confirm it.</p>
    <div className="card"><form onSubmit={view.onAddPhone} noValidate>
    <div className={`field ${view.fc_phone}`}><label htmlFor="phone">Phone number</label>
    <div className="phone">
    <div className="cc"><select id="cc" name="cc" aria-label="Country code"><option value="+234">🇳🇬 Nigeria +234</option><option value="+233">🇬🇭 Ghana +233</option><option value="+27">🇿🇦 South Africa +27</option><option value="+44">🇬🇧 United Kingdom +44</option></select><span className="cc-face" aria-hidden="true"><i className="fl"></i><b></b><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
    </div><input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="0801 234 5678" onInput={view.cl_phone} />
    </div>{Boolean(view.fc_phone) && (<>
    <div className="err" role="alert">{view.er_phone}</div></>)}</div><button className="btn primary" type="submit" disabled={view.isBusy}>{Boolean(view.idlePhone) && (<>Send code</>)}{Boolean(view.busyPhone) && (<><span className="spin" aria-hidden="true"></span>Sending code…</>)}</button></form>
    </div><p className="links"><button type="button" className="linkbtn" onClick={view.goEntry}>Back</button></p>
    </div></>)}
    {Boolean(view.s_code) && (<>
    <div><h1 id="h-code" tabIndex={-1}>Enter your code</h1><p className="lede">{view.codeLede}<strong>{view.dest}</strong>{view.codeTail}</p>
    <div className="card"><form onSubmit={view.onCode} noValidate>
    <div className={`field ${view.fc_code}`}><label htmlFor="code">6-digit code</label><input id="code" name="code" className="codebox" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={8} placeholder="••••••" onInput={view.cl_code} />{Boolean(view.fc_code) && (<>
    <div className="err" role="alert">{view.er_code}</div></>)}</div>
    {Boolean(view.showRemember) && (<><label className="check"><input type="checkbox" checked={view.remember} onChange={view.setRemember} /><span>Remember this device<br /><span className="small">Leave this off on a shared phone or computer.</span></span></label></>)}
    <button className="btn primary" type="submit" disabled={view.isBusy}>{Boolean(view.idleCode) && (<>Verify</>)}{Boolean(view.busyCode) && (<><span className="spin" aria-hidden="true"></span>Verifying…</>)}</button></form>
    <div className="resend">{Boolean(view.waiting) && (<><p className="small">{view.waitText}</p></>)}{Boolean(view.canResend) && (<><p><button type="button" className="linkbtn" onClick={view.onResend}>Send a new code</button></p></>)}{Boolean(view.noMore) && (<><p className="small">You have used all your resends. Use the last code we sent.</p></>)}</div>
    <details className="help">
    <summary>Didn’t get a code?</summary>
    <ul>
    <li>It can take a minute to arrive.</li>{Boolean(view.isEmailFlow) && (<>
    <li>Check your inbox and your spam folder.</li></>)}{Boolean(view.notEmailFlow) && (<>
    <li>Check both SMS and WhatsApp.</li></>)}<li>Check the details, or <button type="button" className="linkbtn" onClick={view.change}>{view.changeLabel}</button>.</li>{Boolean(view.showAlt) && (<>
    <li><button type="button" className="linkbtn" onClick={view.goPassword}>Try another way to sign in</button>
    </li></>)}</ul>
    </details>
    </div>
    </div></>)}
    {Boolean(view.s_second) && (<>
    <div><h1 id="h-second" tabIndex={-1}>One more step</h1><p className="lede">{view.secondLede}<strong>{view.dest}</strong> to confirm it is you.</p>
    <div className="card"><form onSubmit={view.onCode} noValidate>
    <div className={`field ${view.fc_code}`}><label htmlFor="code">6-digit code</label><input id="code" name="code" className="codebox" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={8} placeholder="••••••" onInput={view.cl_code} />{Boolean(view.fc_code) && (<>
    <div className="err" role="alert">{view.er_code}</div></>)}</div>
    {Boolean(view.showRemember) && (<><label className="check"><input type="checkbox" checked={view.remember} onChange={view.setRemember} /><span>Trust this device for 30 days<br /><span className="small">Leave this off on a shared phone or computer.</span></span></label></>)}
    <button className="btn primary" type="submit" disabled={view.isBusy}>{Boolean(view.idleCode) && (<>Verify</>)}{Boolean(view.busyCode) && (<><span className="spin" aria-hidden="true"></span>Verifying…</>)}</button></form>
    <div className="resend">{Boolean(view.waiting) && (<><p className="small">{view.waitText}</p></>)}{Boolean(view.canResend) && (<><p><button type="button" className="linkbtn" onClick={view.onResend}>Send a new code</button></p></>)}{Boolean(view.noMore) && (<><p className="small">You have used all your resends. Use the last code we sent.</p></>)}</div><p className="links" style={{ marginTop: "18px" }}><button type="button" className="linkbtn" onClick={view.goBackup}>Use a backup code instead</button></p>
    </div><p className="links"><button type="button" className="linkbtn" onClick={view.goEntry}>Cancel and start again</button></p>
    </div></>)}
    {Boolean(view.s_backup) && (<>
    <div><h1 id="h-backup" tabIndex={-1}>Use a backup code</h1><p className="lede">Enter one of the 8-digit codes you saved when you turned on 2-step verification. Each code works once.</p>
    <div className="card"><form onSubmit={view.onBackup} noValidate>
    <div className={`field ${view.fc_bk} `}><label htmlFor="bk">Backup code</label><input id="bk" name="bk" type="text" placeholder="1234-5678" autoComplete="off" onInput={view.cl_bk} inputMode="numeric" maxLength={9} />{Boolean(view.fc_bk) && (<>
    <div className="err" role="alert">{view.er_bk}</div></>)}</div><button className="btn primary" type="submit" disabled={view.isBusy}>{Boolean(view.idleBk) && (<>Verify</>)}{Boolean(view.busyBk) && (<><span className="spin" aria-hidden="true"></span>Verifying…</>)}</button></form>
    </div><p className="links"><button type="button" className="linkbtn" onClick={view.goSecond}>Send me a code instead</button></p>
    </div></>)}
    {Boolean(view.s_password) && (<>
    <div><h1 id="h-password" tabIndex={-1}>Sign in with a password</h1><p className="lede">Use the phone number or email on your account.</p>
    <div className="card"><form onSubmit={view.onPassword} noValidate>
    <div className={`field ${view.fc_ident} `}><label htmlFor="ident">Phone number or email</label><input id="ident" name="ident" type="text" placeholder="0801 234 5678 or you@example.com" autoComplete="username" onInput={view.cl_ident}  />{Boolean(view.fc_ident) && (<>
    <div className="err" role="alert">{view.er_ident}</div></>)}</div>
    <div className={`field ${view.fc_pw}`}><label htmlFor="pw">Password</label>
    <div className="rel"><input id="pw" name="pw" type={view.pwType} autoComplete="current-password" onInput={view.cl_pw} style={{ paddingRight: "76px" }} /><button type="button" className="eye" onClick={view.togglePw}>{view.pwLabel}</button>
    </div>{Boolean(view.fc_pw) && (<>
    <div className="err" role="alert">{view.er_pw}</div></>)}</div><button className="btn primary" type="submit" disabled={view.isBusy}>{Boolean(view.idlePw) && (<>Sign in</>)}{Boolean(view.busyPw) && (<><span className="spin" aria-hidden="true"></span>Signing in…</>)}</button></form><p className="links" style={{ marginTop: "18px" }}><button type="button" className="linkbtn" onClick={view.goForgot}>Forgot your password?</button></p>
    </div><p className="links"><button type="button" className="linkbtn" onClick={view.goEntry}>Use a code instead</button></p>
    </div></>)}
    {Boolean(view.s_forgot) && (<>
    <div><h1 id="h-forgot" tabIndex={-1}>Reset your password</h1><p className="lede">Enter the phone number or email on your account. We will send you a code.</p>
    <div className="card"><form onSubmit={view.onForgot} noValidate>
    <div className={`field ${view.fc_ident} `}><label htmlFor="ident">Phone number or email</label><input id="ident" name="ident" type="text" placeholder="0801 234 5678 or you@example.com" autoComplete="username" onInput={view.cl_ident}  />{Boolean(view.fc_ident) && (<>
    <div className="err" role="alert">{view.er_ident}</div></>)}</div><button className="btn primary" type="submit" disabled={view.isBusy}>{Boolean(view.idleForgot) && (<>Send code</>)}{Boolean(view.busyForgot) && (<><span className="spin" aria-hidden="true"></span>Sending code…</>)}</button></form>
    </div><p className="links"><button type="button" className="linkbtn" onClick={view.goPassword}>Back to sign in</button></p>
    </div></>)}
    {Boolean(view.s_newpass) && (<>
    <div><h1 id="h-newpass" tabIndex={-1}>Choose a new password</h1><p className="lede">You will be signed in as soon as you save it.</p>
    <div className="card"><form onSubmit={view.onNewPass} noValidate>
    <div className={`field ${view.fc_pw}`}><label htmlFor="pw">New password</label>
    <div className="rel"><input id="pw" name="pw" type={view.pwType} autoComplete="new-password" onInput={view.cl_pw} style={{ paddingRight: "76px" }} /><button type="button" className="eye" onClick={view.togglePw}>{view.pwLabel}</button>
    </div>{Boolean(view.fc_pw) && (<>
    <div className="err" role="alert">{view.er_pw}</div></>)}</div>
    <div className={`field ${view.fc_pw2}`}><label htmlFor="pw2">Confirm new password</label>
    <div className="rel"><input id="pw2" name="pw2" type={view.pwType} autoComplete="new-password" onInput={view.cl_pw2} style={{ paddingRight: "76px" }} />
    </div>{Boolean(view.fc_pw2) && (<>
    <div className="err" role="alert">{view.er_pw2}</div></>)}</div>
    <ul className="pwlist">
    <li className={view.pwLen}>At least 8 characters</li>
    <li className={view.pwMatch}>Both passwords match</li>{Boolean(view.hasPwRule) && (<>
    <li className="no">{view.pwRule}</li></>)}</ul><button className="btn primary" type="submit" disabled={view.isBusy}>{Boolean(view.idleNp) && (<>Save password and sign in</>)}{Boolean(view.busyNp) && (<><span className="spin" aria-hidden="true"></span>Saving…</>)}</button></form>
    </div>
    </div></>)}
    {Boolean(view.s_setup) && (<>
    <div><h1 id="h-setup" tabIndex={-1}>Set up your doctor account</h1><p className="lede">Tell us who you are to start sending referrals. You can add your licence now or later.</p>
    <div className="card"><form onSubmit={view.onSetup} noValidate>
    <div className="two">
    <div className={`field ${view.fc_fn} `}><label htmlFor="fn">First name</label><input id="fn" name="fn" type="text" placeholder="" autoComplete="given-name" onInput={view.cl_fn}  />{Boolean(view.fc_fn) && (<>
    <div className="err" role="alert">{view.er_fn}</div></>)}</div>
    <div className={`field ${view.fc_ln} `}><label htmlFor="ln">Last name</label><input id="ln" name="ln" type="text" placeholder="" autoComplete="family-name" onInput={view.cl_ln}  />{Boolean(view.fc_ln) && (<>
    <div className="err" role="alert">{view.er_ln}</div></>)}</div>
    </div>
    {Boolean(view.setupPhoneKind) && (<>
    <div className="field"><label htmlFor="lp">Phone number</label>
    <div className="rel"><input id="lp" type="text" value={view.lockedPhone} readOnly aria-readonly="true" /><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
    </div>
    <div className="hint">Verified.</div>
    </div></>)}
    {Boolean(view.setupEmailKind) && (<>
    <div className={`field ${view.fc_sphone} `}><label htmlFor="sphone">Phone number <span className="opt">(optional)</span></label><input id="sphone" name="sphone" type="tel" placeholder="0801 234 5678" autoComplete="tel" onInput={view.cl_sphone}  />{Boolean(view.fc_sphone) && (<>
    <div className="err" role="alert">{view.er_sphone}</div></>)}<div className="hint">We will not verify this now.</div>
    </div></>)}
    {Boolean(view.emailOpen) && (<>
    <div className={`field ${view.fc_semail} `}><label htmlFor="semail">Email address <span className="opt">(optional)</span></label><input id="semail" name="semail" type="email" placeholder="you@example.com" autoComplete="email" onInput={view.cl_semail}  />{Boolean(view.fc_semail) && (<>
    <div className="err" role="alert">{view.er_semail}</div></>)}</div>{Boolean(view.hasFix) && (<><p className="fixrow" style={{ marginTop: "-10px" }}><button type="button" className="linkbtn" onClick={view.useFix}>Use {view.fix}</button></p></>)}</>)}
    {Boolean(view.emailLocked) && (<>
    <div className="field"><label htmlFor="le">Email address</label>
    <div className="rel"><input id="le" type="text" value={view.lockedEmail} readOnly aria-readonly="true" /><svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
    </div>
    <div className="hint">{Boolean(view.setupGoogle) && (<>From your Google account.</>)}{Boolean(view.setupEmailKind) && (<>Verified.</>)}</div>
    </div></>)}
    <div className="two">
    <div className={`field ${view.fc_lic} `}><label htmlFor="lic">Licence number <span className="opt">(optional)</span></label><input id="lic" name="lic" type="text" placeholder="" autoComplete="off" onInput={view.cl_lic}  />{Boolean(view.fc_lic) && (<>
    <div className="err" role="alert">{view.er_lic}</div></>)}</div>
    <div className={`field ${view.fc_body} `}><label htmlFor="body">Issuing body <span className="opt">(optional)</span></label><input id="body" name="body" type="text" placeholder="e.g. MDCN" autoComplete="off" onInput={view.cl_body}  />{Boolean(view.fc_body) && (<>
    <div className="err" role="alert">{view.er_body}</div></>)}</div>
    </div><p className="hint" style={{ margin: "-6px 0 18px" }}>Optional. You will need it confirmed by ResQ before you can complete a referral.</p>
    <div className={`field ${view.fc_agree}`}><label className="check" style={{ margin: "0" }}><input type="checkbox" checked={view.agree} onChange={view.onAgree} /><span>I agree to the <a  target="_blank" rel="noopener" href="/terms">Terms of Use</a> and <a  target="_blank" rel="noopener" href="/privacy">Privacy Policy</a>.</span></label>{Boolean(view.fc_agree) && (<>
    <div className="err" role="alert">{view.er_agree}</div></>)}</div><button className="btn primary" type="submit" disabled={view.isBusy}>{Boolean(view.idleSetup) && (<>Create account</>)}{Boolean(view.busySetup) && (<><span className="spin" aria-hidden="true"></span>Creating account…</>)}</button></form>
    </div>
    </div></>)}
    {Boolean(view.s_notice) && (<>
    <div><h1 id="h-notice" tabIndex={-1}>{view.nTitle}</h1><p className="lede" aria-live="polite">{view.nBody}</p>
    <div className="card stack"><button type="button" className="btn primary" disabled={view.nPd} onClick={view.nPa}>{view.nP}</button>{Boolean(view.hasNS) && (<><button type="button" className="btn sec" onClick={view.nSa}>{view.nS}</button></>)}</div><p className="links">Need help? <a href="/help-centre">Visit the Help Centre</a></p>
    </div></>)}
    </div>
    </main>
    <footer className="foot"><a  target="_blank" rel="noopener" href="/terms">Terms of Use</a><a  target="_blank" rel="noopener" href="/privacy">Privacy Policy</a><a href="/help-centre">Help</a><a href="/sign-in">Patient sign in</a>
    </footer>
    </div>
    <aside className="ax ax-dr" aria-label="About RefByResQ for clinicians">
    <div className="ax-in">
    <div className="ax-head"><span className="ax-ey"><i></i>Meet RefByResQ</span><h2>Better referrals. <mark className="ax-mk">A clearer path</mark> for your patients.</h2><p>Create diagnostic referrals, connect patients with available centres and follow their progress.</p>
    </div><figure className="ax-demo" role="img" aria-label="Illustration of a RefByResQ referral: a CT scan referral with a choice of centre, and a tracker of its progress."><svg className="ax-sk ax-sk1" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3c1.6 10 5 17 21 21-16 4-19.4 11-21 21-1.6-10-5-17-21-21C19 20 22.4 13 24 3z" fill="var(--hi)" stroke="#181962" strokeWidth="2.5" strokeLinejoin="round"/></svg><svg className="ax-sk ax-sk3" viewBox="0 0 30 30" aria-hidden="true"><path d="M15 4v22M4 15h22" stroke="#181962" strokeWidth="4" strokeLinecap="round"/></svg>
    <div className="ax-frame ax-tilt ax-p2">
    <div className="ax-fh"><span className="ax-tl sm"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg></span><b>New referral</b>
    </div>
    <div className="ax-fb">
    <div className="ax-fl"><small>Patient</small>
    <div className="ax-fld"><span className="ax-av"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-5.5 7-5.5s6 1.5 7 5.5"/></svg></span>Select a patient</div>
    </div>
    <div className="ax-fl"><small>Examination</small>
    <div className="ax-fld">CT scan · Abdomen &amp; Pelvis<span className="ax-ch prog">With contrast</span>
    </div>
    </div>
    <div className="ax-fl"><small>Centre</small>
    <div className="ax-seg"><span className="on">Patient chooses</span><span>Choose a centre</span>
    </div>
    </div>
    <div className="ax-go">Send referral <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
    </div>
    </div>
    </div>
    <div className="ax-upd ax-u1"><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/></svg></span>
    <div><b>Referral sent</b><span>Waiting for the centre</span>
    </div><time>Just now</time>
    </div>
    <div className="ax-upd ax-u2 ax-prog">
    <div className="ax-pt1"><small>Referral progress</small>
    <ol className="ax-trk">
    <li className="done">Sent</li>
    <li className="now">Seen by centre</li>
    <li className="">Booked</li>
    </ol>
    </div>
    </div><figcaption className="ax-cap">Illustrative composition, not live data.</figcaption></figure>
    <ul className="ax-pts">
    <li><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg></span><b>Create referrals</b><span>Send a clear referral without the paperwork.</span>
    </li>
    <li><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg></span><b>Choose a centre</b><span>Pick a centre yourself, or let your patient choose.</span>
    </li>
    <li><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></span><b>Follow progress</b><span>Know where every referral stands, without calling.</span>
    </li>
    </ul>
    </div>
    </aside>
    </div></>)}
    {Boolean(view.inApp) && (<>
    <div className="app">
    <header className="top app-top"><a className="logo"  aria-label="ResQ Health home" href="/"><img src="/assets/img/resq-logo.svg" alt="ResQ Health" /></a><a className="btn sec compact"  onClick={view.signOutKeep} href="/sign-in/clinician">Sign out</a>
    </header>
    <main className="app-main"><span className="tag"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12h4l2-6 4 12 2-6h6"/></svg>{view.acctRole}</span><h1 id="h-welcome" tabIndex={-1}>Welcome, {view.welcomeName}</h1><p className="lede">{view.welcomeSub}</p>
    <div className="card wide">
    <ul className="sum">
    <li><span>Account type</span><span>{view.acctRole}</span>
    </li>
    <li><span>Phone</span><span>{view.acctPhone}</span>
    </li>
    <li><span>Email</span><span>{view.acctEmail}</span>
    </li>{Boolean(view.isDoctor) && (<>
    <li><span>Licence</span><span>{view.licStatus}</span>
    </li></>)}</ul>
    {Boolean(view.hasLicNudge) && (<>
    <div className="banner info-b show">{view.licNudge}</div></>)}{Boolean(view.isProvider) && (<>
    <div className="banner info-b show">{view.provNudge}</div></>)}
    </div>
    </main>
    </div></>)}</div>
    </div>
  );
}
