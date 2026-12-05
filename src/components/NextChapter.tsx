"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { person } from "@/data/content";

const hireLabels = [
  "استخدامم کن",
  "اِ، کجا؟",
  "یه لحظه، آماده نیستم",
  "باشه بابا، بیا کلیک کن",
];

export default function NextChapter() {
  const [tries, setTries] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const dialogRef = useRef<HTMLDialogElement>(null);

  function dodge() {
    if (tries >= 3) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dir = tries % 2 === 0 ? -1 : 1;
    setPos({ x: dir * (90 + Math.random() * 80), y: (Math.random() - 0.5) * 50 });
    setTries((t) => t + 1);
  }

  function hire() {
    setPos({ x: 0, y: 0 });
    setTries(3);
    dialogRef.current?.showModal();
  }

  return (
    <footer className="next" id="contact">
      <div className="grid-lines grid-lines--dark" aria-hidden="true" />

      <div className="next-grid">
        <div>
          <span className="eyebrow" style={{ color: "#aaa" }}>
            فصل آخر (فعلاً)
          </span>
          <h2>بیا با هم کار کنیم.</h2>
          <p className="next-sub">یا حداقل درباره‌اش حرف بزنیم، بعد کنسلش کنیم.</p>
          <div className="next-actions">
            <button
              className="btn btn--solid hire"
              onPointerEnter={dodge}
              onClick={hire}
              style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
            >
              {hireLabels[tries]}
              <span className="arrow" aria-hidden="true">
                ↖
              </span>
            </button>
            <a className="btn" href={`mailto:${person.email}`}>
              بعداً بهم ایمیل بزن
            </a>
          </div>
        </div>

        <figure className="pointing">
          <Image
            src="/taha/laugh.png"
            alt="طاها در حال خندیدن و اشاره به بیننده"
            width={1254}
            height={1254}
            sizes="(min-width: 960px) 400px, 90vw"
          />
          <figcaption className="bubble">
            آره، با توام! هنوز داری اسکرول می‌کنی؟ تو هم کار داری‌ها.
          </figcaption>
        </figure>
      </div>

      <div>
        <div className="contact-row">
          <a className="email latin" href={`mailto:${person.email}`}>
            {person.email}
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          <div className="socials">
            <a href="#contact" title="لینکدین (آخرین آپدیت: ۱۳۹۸)" aria-label="لینکدین">
              in
            </a>
            <a href="#contact" title="گیت‌هاب (۳ ریپوی خالی)" aria-label="گیت‌هاب">
              gh
            </a>
            <a href="#contact" title="اینستاگرام (فقط استوری گربه)" aria-label="اینستاگرام">
              ig
            </a>
          </div>
        </div>
        <div className="signature" style={{ marginTop: 40 }}>
          {person.name}
          <span>© ۱۴۰۵ · همه‌ی حقوق محفوظه، به‌جز حقِ تحویل به‌موقع</span>
        </div>
        <p className="disclaimer">
          این سایت یه شوخیه. «طاها حسین‌پور» این‌جا یه شخصیت ساختگیه و هر شباهتی به آدم
          واقعی کاملاً تصادفیه (و احتمالاً تقصیر خودشه). هیچ پروژه‌ای آسیب ندید، چون هیچ
          پروژه‌ای شروع نشد.
        </p>
      </div>

      <dialog
        ref={dialogRef}
        className="sheet"
        aria-labelledby="hire-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div className="sheet-body">
          <span className="eyebrow">درخواست همکاری</span>
          <h2 id="hire-title">درخواستت ثبت شد.</h2>
          <p className="sheet-lead">
            طاها معمولاً ظرف ۳ تا ۵ سال کاری جواب می‌ده. اگه عجله داری، احتمالاً آدم
            اشتباهی رو انتخاب کردی.
          </p>
          <div className="sheet-section">
            <h3>شماره‌ی پیگیری</h3>
            <p className="latin" style={{ textAlign: "right" }}>
              LATER-0000-MAYBE
            </p>
          </div>
          <div className="sheet-actions">
            <span className="eyebrow">تا اون موقع یه چای بخور.</span>
            <button className="btn" onClick={() => dialogRef.current?.close()} autoFocus>
              باشه، منتظر می‌مونم
            </button>
          </div>
        </div>
      </dialog>
    </footer>
  );
}
