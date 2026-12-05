"use client";

import { useState } from "react";
import { experience, languages, skills, tools } from "@/data/content";
import Reveal from "./Reveal";

const downloadReplies = [
  "فایل هنوز آماده نیست. طاها گفته فردا.",
  "گفتم که، فردا.",
  "الان فردا نیست، امروزه.",
  "باشه، یه نسخه‌ی خالی برات فرستادیم. شوخی کردیم. هیچی نفرستادیم.",
];

function DownloadButton() {
  const [clicks, setClicks] = useState(0);
  return (
    <div>
      <button className="btn" onClick={() => setClicks((c) => c + 1)}>
        دانلود رزومه (۰ کیلوبایت)
        <span className="arrow" aria-hidden="true">
          ↓
        </span>
      </button>
      <span className="download-msg" aria-live="polite">
        {clicks > 0 && downloadReplies[Math.min(clicks, downloadReplies.length) - 1]}
      </span>
    </div>
  );
}

export default function Resume() {
  return (
    <section className="resume" id="resume" aria-labelledby="resume-title">
      <div className="resume-head">
        <div>
          <span className="eyebrow">فصل دوم</span>
          <h2 className="section-title" id="resume-title">
            رزومه
          </h2>
          <p>
            همه‌ی موارد زیر واقعی‌ان، به‌جز اونایی که واقعی نیستن. آخرین به‌روزرسانی:
            قرار بود دیروز باشه.
          </p>
        </div>
        <DownloadButton />
      </div>

      <div className="resume-grid">
        <div>
          <h3>سابقه‌ی کار</h3>
          {experience.map((job) => (
            <div className="job" key={job.title}>
              <div className="job-top">
                <span className="job-title">{job.title}</span>
                <span className="job-period">{job.period}</span>
              </div>
              <span className="job-company">{job.company}</span>
              <ul>
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}

          <h3 style={{ marginTop: 16 }}>تحصیلات</h3>
          <div className="edu">
            <b>کارشناسی مهندسی تعویق</b>
            <br />
            دانشگاه آزاد کاناپه، واحد وسطی
            <br />
            معدل: بعداً اعلام می‌شه · پایان‌نامه: در حال نوشتن (از ۱۳۹۸)
          </div>
        </div>

        <div>
          <h3>مهارت‌ها</h3>
          <Reveal threshold={0.2}>
            {skills.map((s) => (
              <div className="skill" key={s.name}>
                <div className="skill-top">
                  <span>{s.name}</span>
                  <span>{s.label}</span>
                </div>
                <div className="skill-track">
                  <div
                    className={`skill-fill ${s.loading ? "skill-fill--loading" : ""}`}
                    style={{ "--v": s.value } as React.CSSProperties}
                  />
                </div>
              </div>
            ))}
          </Reveal>

          <h3 style={{ marginTop: 40 }}>ابزارها</h3>
          <div className="chips">
            {tools.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>

          <h3 style={{ marginTop: 40 }}>زبان‌ها</h3>
          <div className="langs">
            {languages.map((l) => (
              <div key={l.name}>
                <b>{l.name}</b>
                <span>{l.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
