import { useState } from "react";

const storageKey = "resq-cookies";

export function CookieNotice() {
  const [visible, setVisible] = useState(() => {
    try {
      return !localStorage.getItem(storageKey);
    } catch {
      return true;
    }
  });
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  function save(acceptAnalytics: boolean) {
    try {
      localStorage.setItem(storageKey, acceptAnalytics ? "all" : "essential");
    } catch {
      // Closing still works in browsers that block local storage.
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className="ck"
      role="dialog"
      aria-labelledby="ck-t"
      aria-describedby="ck-d"
    >
      <button type="button" className="ck-x" onClick={() => save(false)}>
        Continue without accepting
      </button>
      <h2 id="ck-t">A quick note on cookies</h2>
      <p id="ck-d">
        We use essential cookies to make ResQ Health work. With your permission
        we also use analytics cookies to see which pages help and which do not,
        so we can improve them. <a href="/privacy">Privacy Policy</a>
      </p>
      {settings && (
        <ul className="ck-l">
          <li>
            <div>
              <b>Essential</b>
              <small>Needed for the site to work. Always on.</small>
            </div>
            <span className="ck-on">Always on</span>
          </li>
          <li>
            <label htmlFor="ck-an">
              <b>Analytics</b>
              <small>Helps us understand how the site is used.</small>
            </label>
            <input
              id="ck-an"
              type="checkbox"
              className="ck-sw"
              checked={analytics}
              onChange={(event) => setAnalytics(event.target.checked)}
            />
          </li>
        </ul>
      )}
      <div className="ck-b">
        {settings ? (
          <button
            type="button"
            className="ck-s"
            onClick={() => save(analytics)}
          >
            Save choices
          </button>
        ) : (
          <button
            type="button"
            className="ck-s"
            onClick={() => setSettings(true)}
          >
            Cookie settings
          </button>
        )}
        <span className="ck-sp" />
        <button type="button" className="ck-d" onClick={() => save(false)}>
          Reject all
        </button>
        <button type="button" className="ck-d" onClick={() => save(true)}>
          Accept all
        </button>
      </div>
    </div>
  );
}
