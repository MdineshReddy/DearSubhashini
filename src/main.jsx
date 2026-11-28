import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate, NavLink } from "react-router-dom";
import MissContent from "./MissContent.jsx";
import MrContent from "./MrContent.jsx";
import UsContent from "./UsContent.jsx";
import PoemContent from "./PoemContent.jsx";
import "./base.css";
import "./app.css";

const PASS = "974";
const TTL = 5 * 60 * 1000;

function Letter({ kind }) {
  const [unlocked, setUnlocked] = useState(false);
  const [digits, setDigits] = useState(["", "", ""]);
  const [error, setError] = useState("");
  const [poemOpen, setPoemOpen] = useState(false);
  const digitRefs = useRef([]);

  const sessionKey = `dearSubhashiniUnlocked-${kind}`;
  const activityKey = `dearSubhashiniLastActivity-${kind}`;

  const valid = () => {
    const lastActivity = Number(sessionStorage.getItem(activityKey));
    return (
      sessionStorage.getItem(sessionKey) === "true" &&
      Number.isFinite(lastActivity) &&
      Date.now() - lastActivity < TTL
    );
  };

  const recordActivity = () => {
    if (document.hidden) return;
    if (sessionStorage.getItem(sessionKey) === "true" && valid()) {
      sessionStorage.setItem(activityKey, String(Date.now()));
    }
  };

  useEffect(() => {
    if (valid()) setUnlocked(true);
    else {
      sessionStorage.removeItem(sessionKey);
      sessionStorage.removeItem(activityKey);
    }
    // Keys are route-specific and stable for this mounted Letter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const checkExpiry = () => {
      if (
        !document.hidden &&
        sessionStorage.getItem(sessionKey) === "true" &&
        !valid()
      ) {
        sessionStorage.removeItem(sessionKey);
        sessionStorage.removeItem(activityKey);
        window.location.reload();
      }
    };
    const events = [
      "pointerdown",
      "pointermove",
      "scroll",
      "keydown",
      "touchstart",
    ];
    events.forEach((event) =>
      document.addEventListener(event, recordActivity, { passive: true }),
    );
    document.addEventListener("visibilitychange", checkExpiry);
    window.addEventListener("focus", checkExpiry);
    window.addEventListener("pageshow", checkExpiry);
    return () => {
      events.forEach((event) =>
        document.removeEventListener(event, recordActivity),
      );
      document.removeEventListener("visibilitychange", checkExpiry);
      window.removeEventListener("focus", checkExpiry);
      window.removeEventListener("pageshow", checkExpiry);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = (event) => {
    event.preventDefault();
    if (digits.join("") === PASS) {
      sessionStorage.setItem(sessionKey, "true");
      sessionStorage.setItem(activityKey, String(Date.now()));
      setError("");
      setUnlocked(true);
    } else {
      setError("That doesn’t seem to be the number. Try again.");
      setDigits(["", "", ""]);
      digitRefs.current[0]?.focus();
    }
  };

  const closeLetter = () => {
    sessionStorage.removeItem(sessionKey);
    sessionStorage.removeItem(activityKey);
    setUnlocked(false);
    setDigits(["", "", ""]);
    setPoemOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {!unlocked && (
        <div className="password-screen is-visible">
          <div className="password-heart">✧</div>
          <h2>I solemnly swear...</h2>
          <p>
            This letter is meant for someone special. Enter the three-digit
            number to open it. The clue: what 3 digit number we have in common?
          </p>
          <form onSubmit={submit}>
            <div
              aria-label="Three digit password"
              className="digit-boxes"
              role="group"
            >
              {digits.map((digit, index) => (
                <input
                  key={index}
                  ref={(element) => (digitRefs.current[index] = element)}
                  aria-label={`${["First", "Second", "Third"][index]} digit`}
                  className="password-digit"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  required
                  onChange={(event) => {
                    const value = event.target.value
                      .replace(/\D/g, "")
                      .slice(-1);
                    const nextDigits = [...digits];
                    nextDigits[index] = value;
                    setDigits(nextDigits);
                    if (value && index < 2)
                      digitRefs.current[index + 1]?.focus();
                  }}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Backspace" &&
                      !digits[index] &&
                      index > 0
                    ) {
                      digitRefs.current[index - 1]?.focus();
                    }
                  }}
                />
              ))}
            </div>
            <button type="submit">I am up to no good</button>
          </form>
          <p
            className="error-message"
            style={{ display: error ? "block" : "none" }}
          >
            {error}
          </p>
        </div>
      )}

      {unlocked && (
        <div className="letter is-visible">
          <div aria-hidden="true" className="footprints">
            ✣ ✣ ✣
          </div>
          <h1>{kind === "s" ? "To Miss. S" : kind === "d" ? "To Mr. D" : "To Us"}</h1>
          <div className="letter-tabs" role="tablist">
            <NavLink className={({ isActive }) => `letter-tab${isActive ? " active" : ""}`} role="tab" to="/to-s">
              To Miss. S
            </NavLink>
            <NavLink className={({ isActive }) => `letter-tab${isActive ? " active" : ""}`} role="tab" to="/to-d">
              To Mr.D
            </NavLink>
            <NavLink className={({ isActive }) => `letter-tab${isActive ? " active" : ""}`} role="tab" to="/to-us">
              To Us
            </NavLink>
          </div>
          <div className="letter-pane active" role="tabpanel">
            {kind === "s" ? (
              <MissContent />
            ) : kind === "d" ? (
              <MrContent />
            ) : (
              <UsContent />
            )}
          </div>
          {kind === "s" && (
            <>
              <div className="poetry-launch-wrap">
                <button
                  className="poetry-open-button"
                  id="openPoemButton"
                  type="button"
                  onClick={() => setPoemOpen(true)}
                >
                  <span aria-hidden="true">☾</span> A little poem for you{" "}
                  <span aria-hidden="true">✦</span>
                </button>
              </div>
            </>
          )}

          <div className="always">
            “After all this time?”
            <br />
            “Always!!!”
          </div>
          <div className="footer">✦ ✦ ✦</div>
          <button className="map-close" type="button" onClick={closeLetter}>
            Mischief Managed
          </button>
        </div>
      )}
      {kind === "s" && poemOpen && (
        <PoemContent onClose={() => setPoemOpen(false)} />
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/to-s" replace />} />
        <Route path="/to-s" element={<Letter kind="s" />} />
        <Route path="/to-d" element={<Letter kind="d" />} />
        <Route path="/to-us" element={<Letter kind="us" />} />
        <Route path="*" element={<Navigate to="/to-s" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(<App />);
