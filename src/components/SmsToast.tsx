"use client";

import { useEffect, useState } from "react";

const messages = {
  first: "سلام! ممنون که اومدی. سایت ۸۰٪ آماده‌ست، بقیه‌اش رو بعداً می‌سازم.",
  later: "دیدی؟ تو هم گفتی «بعداً». به تیم خوش اومدی.",
};

/** A fake text-message notification that slides in from the top. */
export default function SmsToast() {
  const [show, setShow] = useState(false);
  const [phase, setPhase] = useState<"first" | "later" | "done">("first");

  useEffect(() => {
    const id = window.setTimeout(() => setShow(true), 2600);
    return () => window.clearTimeout(id);
  }, []);

  function close() {
    setShow(false);
    setPhase("done");
  }

  function later() {
    setShow(false);
    if (phase === "first") {
      window.setTimeout(() => {
        setPhase("later");
        setShow(true);
      }, 15000);
    } else {
      setPhase("done");
    }
  }

  if (phase === "done" && !show) return null;
  const text = phase === "later" ? messages.later : messages.first;

  return (
    <div className={`sms ${show ? "show" : ""}`} role="status" aria-live="polite" aria-hidden={!show}>
      <div className="sms-head">
        <span className="sms-icon" aria-hidden="true">
          ط
        </span>
        پیامک · طاها · همین الان
      </div>
      <p>{text}</p>
      <div className="sms-actions">
        <button onClick={close} tabIndex={show ? 0 : -1}>
          باشه
        </button>
        {phase === "first" && (
          <button onClick={later} tabIndex={show ? 0 : -1}>
            بعداً می‌خونم
          </button>
        )}
      </div>
    </div>
  );
}
