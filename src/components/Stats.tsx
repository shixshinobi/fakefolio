import { stats } from "@/data/content";

const ticker = [
  "در دسترس برای پروژه‌های جدید",
  "از هفته‌ی بعد",
  "یا هفته‌ی بعدش",
  "قول می‌دم",
  "ددلاین فقط یه پیشنهاده",
  "اول چای، بعد کار، بعد چای",
];

export function Marquee() {
  const items = [...ticker, ...ticker];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="stats" aria-label="آمار کاملاً دقیق">
      {stats.map((s) => (
        <div className="stat" key={s.label}>
          <span className="stat-value">{s.value}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
