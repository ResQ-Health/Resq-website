import type { AuthView } from './view';

export function ProviderSignIn({ view }: { view: AuthView }) {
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
    <span className="ax-kick">RESQ FOR PROVIDERS</span><h1 id="h-entry" tabIndex={-1}>Your centre, one connected workspace.</h1><p className="lede">Sign in or create a provider account to manage your diagnostic business.</p><p className="ax-line">Your bookings and business, connected.</p>
    <div className="card"><form onSubmit={view.onPhone} noValidate>
    <div className={`field ${view.fc_phone}`}><label htmlFor="phone">Phone number</label>
    <div className="phone">
    <div className="cc"><select id="cc" name="cc" aria-label="Country code"><option value="+234">🇳🇬 Nigeria +234</option><option value="+233">🇬🇭 Ghana +233</option><option value="+27">🇿🇦 South Africa +27</option><option value="+44">🇬🇧 United Kingdom +44</option></select><span className="cc-face" aria-hidden="true"><i className="fl"></i><b></b><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
    </div><input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="0801 234 5678" onInput={view.cl_phone} />
    </div>{Boolean(view.fc_phone) && (<>
    <div className="err" role="alert">{view.er_phone}</div></>)}</div><button className="btn primary" type="submit" disabled={view.isBusy}>{Boolean(view.idlePhone) && (<>Continue</>)}{Boolean(view.busyPhone) && (<><span className="spin" aria-hidden="true"></span>Sending code…</>)}</button></form>
    <div className="or"><span>or</span>
    </div>
    <div className="stack"><button type="button" className="btn sec" disabled={view.isBusy} onClick={view.goEmail}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"></rect><path d="m4 8 8 6 8-6"></path></svg>Continue with email</button><button type="button" className="btn sec" disabled={view.isBusy} onClick={view.goGoogle}><svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6C12.3 13.5 17.7 9.5 24 9.5z"></path><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"></path><path fill="#FBBC05" d="M10.4 28.8a14.5 14.5 0 0 1 0-9.6l-7.8-6a24 24 0 0 0 0 21.6l7.8-6z"></path><path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.5-5.8c-2.1 1.4-4.7 2.3-7.7 2.3-6.3 0-11.7-4-13.6-9.8l-7.8 6C6.5 42.6 14.6 48 24 48z"></path></svg>Continue with Google</button>
    </div>
    <p className="small center" style={{ margin: "18px 0 0" }}>By continuing you agree to the <a  target="_blank" rel="noopener" href="/terms">Terms of Use</a> and <a  target="_blank" rel="noopener" href="/privacy">Privacy Policy</a>.</p>
    </div>
    <p className="links"><button type="button" className="linkbtn" onClick={view.goPassword}>Sign in with a password</button></p>
    </div></>)}
    {Boolean(view.s_email) && (<>
    <div><h1 id="h-email" tabIndex={-1}>Continue with email</h1><p className="lede">We will send a 6-digit code to your email address.</p>
    <div className="card"><form onSubmit={view.onEmail} noValidate>
    <div className={`field ${view.fc_email} `}><label htmlFor="email">Email address</label><input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" onInput={view.cl_email} />{Boolean(view.fc_email) && (<>
    <div className="err" role="alert">{view.er_email}</div></>)}</div>{Boolean(view.hasFix) && (<><p className="fixrow"><button type="button" className="linkbtn" onClick={view.useFix}>Use {view.fix}</button></p></>)}<button className="btn primary" type="submit" disabled={view.isBusy}>{Boolean(view.idleEmail) && (<>Send code</>)}{Boolean(view.busyEmail) && (<><span className="spin" aria-hidden="true"></span>Sending code…</>)}</button></form>
    </div><p className="links"><button type="button" className="linkbtn" onClick={view.goEntry}>Use my phone number instead</button></p>
    </div></>)}
    {Boolean(view.s_google) && (<>
    <div><h1 id="h-google" tabIndex={-1}>Continue with Google</h1><p className="lede">Enter the Google account you want to use with ResQ.</p>
    <div className="card"><form onSubmit={view.onGoogle} noValidate>
    <div className={`field ${view.fc_gm} `}><label htmlFor="gm">Google email address</label><input id="gm" name="gm" type="email" placeholder="you@gmail.com" autoComplete="email" onInput={view.cl_gm} />{Boolean(view.fc_gm) && (<>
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
    <div className={`field ${view.fc_ident} `}><label htmlFor="ident">Phone number or email</label><input id="ident" name="ident" type="text" placeholder="0801 234 5678 or you@example.com" autoComplete="username" onInput={view.cl_ident} />{Boolean(view.fc_ident) && (<>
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
    <div className={`field ${view.fc_ident} `}><label htmlFor="ident">Phone number or email</label><input id="ident" name="ident" type="text" placeholder="0801 234 5678 or you@example.com" autoComplete="username" onInput={view.cl_ident} />{Boolean(view.fc_ident) && (<>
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
    <div><span className="ax-kick">RESQ FOR PROVIDERS</span><h1 id="h-setup" tabIndex={-1}>Let’s set up your centre.</h1><p className="lede">Add your centre’s details and we’ll guide you to your first bookings.</p><p className="ax-line">Your bookings and business, connected.</p>
    <div className="card"><form onSubmit={view.onSetup} noValidate>
    <div className={`field ${view.fc_org} `}><label htmlFor="org">Organisation name</label><input id="org" name="org" type="text" placeholder="Centre or company name" autoComplete="organization" onInput={view.cl_org} />{Boolean(view.fc_org) && (<>
    <div className="err" role="alert">{view.er_org}</div></>)}</div>
    <div className={`field ${view.fc_addr} `}><label htmlFor="addr">Address</label><input id="addr" name="addr" type="text" placeholder="Street and area" autoComplete="street-address" onInput={view.cl_addr} />{Boolean(view.fc_addr) && (<>
    <div className="err" role="alert">{view.er_addr}</div></>)}</div>
    <div className="two">
    <div className={`field ${view.fc_wphone} `}><label htmlFor="wphone">Work phone</label><input id="wphone" name="wphone" type="tel" inputMode="tel" placeholder="0801 234 5678" autoComplete="tel" onInput={view.cl_wphone} />{Boolean(view.fc_wphone) && (<>
    <div className="err" role="alert">{view.er_wphone}</div></>)}</div>
    <div className={`field ${view.fc_wemail} `}><label htmlFor="wemail">Work email</label><input id="wemail" name="wemail" type="email" inputMode="email" autoCapitalize="none" placeholder="name@centre.com" autoComplete="email" onInput={view.cl_wemail} />{Boolean(view.fc_wemail) && (<>
    <div className="err" role="alert">{view.er_wemail}</div></>)}</div>
    </div>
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
    <aside className="ax ax-pv" aria-label="About Rego for diagnostic centres">
    <div className="ax-in">{Boolean(view.s_setup) && (<>
    <div className="ax-sw">
    <div className="ax-head"><span className="ax-ey"><i></i>Getting started</span><h2>Your centre’s next chapter <mark className="ax-mk">starts here.</mark></h2><p>Tell us a little about your facility and take the first step towards making your services available on ResQ.</p>
    </div><figure className="ax-demo ax-su" role="img" aria-label="Illustration of the setup journey: a facility profile, then services and prices, then readiness for bookings."><svg className="ax-sk ax-sk1" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3c1.6 10 5 17 21 21-16 4-19.4 11-21 21-1.6-10-5-17-21-21C19 20 22.4 13 24 3z" fill="var(--hi)" stroke="#181962" strokeWidth="2.5" strokeLinejoin="round"/></svg><svg className="ax-sk ax-sk3" viewBox="0 0 30 30" aria-hidden="true"><path d="M15 4v22M4 15h22" stroke="#181962" strokeWidth="4" strokeLinecap="round"/></svg>
    <ol className="ax-steps">
    <li className="ax-step cur"><b className="ax-n">1</b>
    <div><b>Facility profile</b><span>Organisation and contact details</span>
    </div>
    </li>
    <li className="ax-step "><b className="ax-n">2</b>
    <div><b>Services and prices</b><span>What you offer, and for how much</span>
    </div>
    </li>
    <li className="ax-step "><b className="ax-n">3</b>
    <div><b>Ready for bookings</b><span>Where your first bookings arrive</span>
    </div>
    </li>
    </ol>
    <div className="ax-upd ax-u1"><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg></span>
    <div><b>We guide each step</b><span>Start with your details</span>
    </div>
    </div><figcaption className="ax-cap">Illustrative composition, not live data.</figcaption></figure>
    <ul className="ax-pts">
    <li><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9l1.5-5h13L20 9"/><path d="M4 9a3 3 0 006 0 3 3 0 006 0 3 3 0 004 0v11H4z"/></svg></span><b>Create your facility profile</b><span>Tell patients who you are and where to find you.</span>
    </li>
    <li><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg></span><b>Set up your services and prices</b><span>Show patients exactly what you offer and what it costs.</span>
    </li>
    <li><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M14 4c4-1.5 6-1 6-1s.5 2-1 6l-6 6-4-4z"/><circle cx="14.5" cy="9.5" r="1.5"/></svg></span><b>Prepare to receive bookings</b><span>Start receiving requests from patients near you.</span>
    </li>
    </ul>
    </div></>)}{Boolean(view.notSetup) && (<>
    <div className="ax-sw">
    <div className="ax-head"><span className="ax-ey"><i></i>Meet Rego</span><h2>Be found. <mark className="ax-mk">Get booked.</mark> Keep your business moving.</h2><p>Make your diagnostic services discoverable, receive bookings and manage appointments, payments and service delivery through Rego.</p>
    </div><figure className="ax-demo" role="img" aria-label="Illustration of the Rego workspace: a list of booking requests with their status, and a payment received notice."><svg className="ax-sk ax-sk1" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3c1.6 10 5 17 21 21-16 4-19.4 11-21 21-1.6-10-5-17-21-21C19 20 22.4 13 24 3z" fill="var(--hi)" stroke="#181962" strokeWidth="2.5" strokeLinejoin="round"/></svg><svg className="ax-sk ax-sk2" viewBox="0 0 90 30" aria-hidden="true"><path d="M4 18c8-14 14-14 20 0s12 14 20 0 14-14 20 0 8 10 14 4" fill="none" stroke="#181962" strokeWidth="3.5" strokeLinecap="round"/></svg>
    <div className="ax-frame ax-tilt ax-p2">
    <div className="ax-fh"><span className="ax-tl sm"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg></span><b>Booking requests</b>
    </div>
    <div className="ax-fb ax-bl">
    <div className="ax-seg ax-sgs"><span className="on">Requests</span><span>Calendar</span><span>Services</span>
    </div>
    <div className="ax-li"><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/></svg></span>
    <div><b>MRI scan · Knee</b><small>Thu, 09:00</small>
    </div><span className="ax-ch prog">New</span>
    </div>
    <div className="ax-li"><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/></svg></span>
    <div><b>CT scan · Chest</b><small>Thu, 11:30</small>
    </div><span className="ax-ch done">Confirmed</span>
    </div>
    <div className="ax-li"><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/></svg></span>
    <div><b>Ultrasound · Abdomen</b><small>Fri, 10:00</small>
    </div><span className="ax-ch prog">New</span>
    </div>
    </div>
    </div>
    <div className="ax-upd ax-u1"><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg></span>
    <div><b>New booking request</b><span>MRI scan · Knee</span>
    </div><time>Just now</time>
    </div>
    <div className="ax-upd ax-u2 ax-bl2"><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span>
    <div><b>Payment received</b><span>Booking confirmed</span>
    </div>
    </div><figcaption className="ax-cap">Illustrative composition, not live data.</figcaption></figure>
    <ul className="ax-pts">
    <li><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg></span><b>Be discoverable</b><span>Reach patients who are searching for scans.</span>
    </li>
    <li><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg></span><b>Manage bookings</b><span>Requests and referrals land in one workspace.</span>
    </li>
    <li><span className="ax-tl "><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="3"/><path d="M3 10h18M7 15h4"/></svg></span><b>Track payments</b><span>See what has been paid, without chasing.</span>
    </li>
    </ul>
    </div></>)}</div>
    </aside>
    </div></>)}
    {Boolean(view.inApp) && (<>
    <div className="app">
    <header className="top app-top"><a className="logo"  aria-label="ResQ Health home" href="/"><img src="/assets/img/resq-logo.svg" alt="ResQ Health" /></a><a className="btn sec compact"  onClick={view.signOutKeep} href="/sign-in/provider">Sign out</a>
    </header>
    <main className="app-main"><span className="tag"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12h4l2-6 4 12 2-6h6"></path></svg>{view.acctRole}</span><h1 id="h-welcome" tabIndex={-1}>Welcome, {view.welcomeName}</h1><p className="lede">{view.welcomeSub}</p>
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
