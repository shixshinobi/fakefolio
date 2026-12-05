"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { chapters, type Chapter } from "@/data/content";
import { toFa } from "@/lib/fa";
import Reveal from "./Reveal";

function Win({ file, children }: { file: string; children: React.ReactNode }) {
  return (
    <div className="win">
      <div className="winbar">
        <i />
        <i />
        <i />
        <span className="latin">{file}</span>
      </div>
      {children}
    </div>
  );
}

function StandupBoard() {
  const [state, setState] = useState<"idle" | "moving" | "back">("idle");

  function tryIt() {
    setState("moving");
    window.setTimeout(() => setState("back"), 1300);
  }

  return (
    <Win file="sprint_42_final_v3.board">
      <div className="kanban">
        <div className="kanban-col">
          <p>باید انجام بشه</p>
          <div className="kanban-card">آپدیت رزومه</div>
        </div>
        <div className="kanban-col">
          <p>در حال انجام</p>
          <div className={`kanban-card ${state === "moving" ? "moving" : ""}`}>
            صفحه‌ی لاگین
          </div>
          <div className="kanban-card">رفع باگ ۲۰۲</div>
          <div className="kanban-card">جواب‌دادن به ایمیل‌ها</div>
        </div>
        <div className="kanban-col">
          <p>انجام شد</p>
          <span className="kanban-empty">خالی از ۱۴۰۱</span>
        </div>
      </div>
      <button className="try" onClick={tryIt} disabled={state === "moving"}>
        <span>یه تسک رو ببر به «انجام شد»</span>
        <span aria-hidden="true">←</span>
      </button>
      <span className="try-result" aria-live="polite">
        {state === "back" &&
          "تسک تا لب ستون رفت و برگشت. سیستم طاها رو شناخت و اجازه نداد."}
      </span>
    </Win>
  );
}

function Visual({ kind }: { kind: Chapter["visual"] }) {
  switch (kind) {
    case "baby":
      return (
        <Win file="arrival_eta.log">
          <div className="win-row">
            <span>زمان تخمینی ورود</span>
            <b>۹ ماه</b>
          </div>
          <div className="win-row">
            <span>زمان واقعی ورود</span>
            <b className="late">۹ ماه و ۲ هفته</b>
          </div>
          <div className="eta-track">
            <div className="eta-plan" />
            <div className="eta-real" />
          </div>
          <div className="eta-legend">
            <span>برنامه</span>
            <span>تأخیر (اولین مورد ثبت‌شده)</span>
          </div>
        </Win>
      );
    case "homework":
      return (
        <Win file="mashgh_eid.docx">
          <div className="check">
            <i /> ریاضی، صفحه‌ی ۱ تا ۴۰ <small>فردا</small>
          </div>
          <div className="check">
            <i /> فارسی، رونویسی درس ۳ <small>پس‌فردا</small>
          </div>
          <div className="check">
            <i /> علوم، آزمایش لوبیا <small>لوبیا خشک شد</small>
          </div>
          <div className="check done">
            <i /> جلد کردن کتاب‌ها <small>۳ بار</small>
          </div>
        </Win>
      );
    case "thesis":
      return (
        <Win file="payan_name_FINAL_final2.docx">
          {[
            ["فصل ۱: مقدمه", "100%", "تموم"],
            ["فصل ۲: پیشینه", "12%", "در حال مطالعه"],
            ["فصل ۳: «بعد»", "0%", "بعد"],
            ["فهرست مطالب", "100%", "۱۴ بار فرمت شد"],
          ].map(([name, v, note]) => (
            <div key={name} style={{ marginBottom: 14 }}>
              <div className="win-row" style={{ border: 0, padding: 0 }}>
                <span>{name}</span>
                <small style={{ color: "#8b8194" }}>{note}</small>
              </div>
              <div className="bar">
                <div style={{ "--v": v } as React.CSSProperties} />
              </div>
            </div>
          ))}
        </Win>
      );
    case "standup":
      return <StandupBoard />;
    case "now":
      return (
        <Win file="status_now.json">
          <div className="win-row">
            <span>در حال انجام</span>
            <b>هیچی</b>
          </div>
          <div className="win-row">
            <span>مدت</span>
            <b>از ۱۴۰۱</b>
          </div>
          <div className="win-row">
            <span>حال</span>
            <b>عالی</b>
          </div>
          <div className="win-row">
            <span>گربه‌ها</span>
            <b>۲ عدد، هر دو خواب</b>
          </div>
          <div className="win-row" style={{ border: 0 }}>
            <span>تاج</span>
            <b>روی سر، طلایی، پس داده نشد</b>
          </div>
        </Win>
      );
  }
}

export default function Story() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const journey = journeyRef.current;
    const thread = threadRef.current;
    if (!journey || !thread) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = journey.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      thread.style.setProperty("--thread-progress", String(p));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="story" aria-labelledby="story-title">
      <div className="story-hero">
        <div className="grid-lines grid-lines--dark" aria-hidden="true" />
        <div className="story-hero-grid">
          <div>
            <span className="eyebrow">فصل اول</span>
            <h2 id="story-title">داستان من</h2>
            <p className="story-intro">
              از روزی که دو هفته دیر به دنیا اومدم تا همین الان که دارم این متن رو
              می‌نویسم و قراره تا آخر هفته تمومش کنم. کدوم هفته؟ بعداً مشخص می‌شه.
            </p>
            <div className="story-begin">
              شروع کن (اگه تو هم مثل من نیستی)
              <span aria-hidden="true">↓</span>
            </div>
          </div>
          <figure className="portrait">
            <Image
              src="/taha/king.png"
              alt="طاها با تاج «King of Procrastination»، لیوان «Later… Maybe!» و ریموت، روی کاناپه کنار دو گربه‌ی خواب"
              width={1254}
              height={1254}
              sizes="(min-width: 900px) 460px, 90vw"
            />
            <figcaption>عکس رسمی پرسنلی</figcaption>
          </figure>
        </div>
      </div>

      <div className="journey" ref={journeyRef}>
        <div className="thread" aria-hidden="true">
          <div ref={threadRef} />
        </div>

        {chapters.map((c, i) => (
          <Reveal
            as="article"
            key={c.year}
            className={`chapter ${i % 2 ? "chapter--flip" : ""}`}
          >
            <span className="node" aria-hidden="true">
              {toFa(String(i + 1).padStart(2, "0"))}
            </span>
            <div className="chapter-copy">
              <span className="chapter-year">{c.year}</span>
              <h3>{c.title}</h3>
              <p className="chapter-role">
                {c.role}
                <span>{c.place}</span>
              </p>
              <p className="chapter-body">{c.body}</p>
              <div className="learned">
                <p>چیزهایی که یاد گرفتم</p>
                <ul>
                  {c.learned.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
              {c.note && <p className="chapter-note">{c.note}</p>}
            </div>
            <div className="chapter-visual">
              <Visual kind={c.visual} />
            </div>
          </Reveal>
        ))}

        <p className="continuing">ادامه دارد… یعنی بعداً ادامه‌اش می‌دم.</p>
      </div>
    </section>
  );
}
