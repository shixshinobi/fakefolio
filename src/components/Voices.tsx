import { faqs, testimonials } from "@/data/content";

const tilts = ["-2deg", "1.5deg", "-1deg", "2.5deg"];

export function Testimonials() {
  return (
    <section className="testimonials" aria-labelledby="t-title">
      <span className="eyebrow">فصل چهارم</span>
      <h2 className="section-title" id="t-title">
        بقیه درباره‌م چی می‌گن
      </h2>
      <div className="quotes">
        {testimonials.map((t, i) => (
          <figure className="quote" key={t.who} style={{ "--r": tilts[i] } as React.CSSProperties}>
            {t.who === "میرزا" && <span className="stars">★★★★★ ۵ از ۵ چرت</span>}
            <blockquote>«{t.quote}»</blockquote>
            <figcaption>
              {t.who}
              <span>{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="faq" aria-labelledby="faq-title">
      <div>
        <span className="eyebrow">فصل پنجم</span>
        <h2 className="section-title" id="faq-title">
          سؤال‌های متداول
        </h2>
        <p className="faq-note">که هیچ‌کس نپرسیده.</p>
      </div>
      <div>
        {faqs.map((f) => (
          <details key={f.q} name="faq">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
