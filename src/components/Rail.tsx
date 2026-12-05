"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clock } from "@/lib/fa";

/** Vertical side rail + a live "time you've wasted here" counter. */
export default function Rail() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <aside className="rail" aria-label="نوار کناری">
        <Link href="/" className="rail-logo" aria-label="صفحه‌ی اصلی">
          ط.ح
        </Link>
        <span className="rail-name">طاها حسین‌پور · نسخه‌ی بتا از ۱۳۸۰</span>
        <span className="rail-bottom" aria-live="off">
          وقتی که این‌جا تلف کردی: <b>{clock(seconds)}</b>
        </span>
      </aside>
      <div className="waste-chip" aria-hidden="true">
        وقت تلف‌شده: <b>{clock(seconds)}</b>
      </div>
    </>
  );
}
