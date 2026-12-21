import React, { useEffect, useRef, useState } from "react";

const PASS = "974";
const TTL = 5 * 60 * 1000;

/*
  PasswordGate: shows the password screen until the right number is entered,
  then renders children. `scope` keeps one unlock per area; the layout uses "site". children is a function so it can receive { lock } to re-lock.
*/
function PasswordGate({ scope, children }) {
  const [unlocked, setUnlocked] = useState(false);
  const [digits, setDigits] = useState(["", "", ""]);
  const [error, setError] = useState("");
  const digitRefs = useRef([]);

  const sessionKey = `dearSubhashiniUnlocked-${scope}`;
  const activityKey = `dearSubhashiniLastActivity-${scope}`;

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
    // Keys are scope-specific and stable for this mounted gate.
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

  const lock = () => {
    sessionStorage.removeItem(sessionKey);
    sessionStorage.removeItem(activityKey);
    setUnlocked(false);
    setDigits(["", "", ""]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (unlocked) return children({ lock });

  return (
    <div className="password-screen is-visible">
      <div className="password-heart">✧</div>
      <h2>I solemnly swear...</h2>
      <p>
        This letter is meant for someone special. Enter the three-digit number
        to open it. The clue: what 3 digit number we have in common?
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
                const value = event.target.value.replace(/\D/g, "").slice(-1);
                const nextDigits = [...digits];
                nextDigits[index] = value;
                setDigits(nextDigits);
                if (value && index < 2) digitRefs.current[index + 1]?.focus();
              }}
              onKeyDown={(event) => {
                if (event.key === "Backspace" && !digits[index] && index > 0) {
                  digitRefs.current[index - 1]?.focus();
                }
              }}
            />
          ))}
        </div>
        <button type="submit">I am up to no good</button>
      </form>
      <p className="error-message" style={{ display: error ? "block" : "none" }}>
        {error}
      </p>
    </div>
  );
}

export default PasswordGate;
