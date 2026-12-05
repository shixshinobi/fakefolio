import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="grid-lines" aria-hidden="true" />

      <header className="topnav rise">
        <Link href="/" className="topnav-logo">
          ط.ح
        </Link>
        <nav className="topnav-links" aria-label="منوی اصلی">
          <Link href="/projects">پروژه‌ها</Link>
          <a href="#story">داستان من</a>
          <a href="#resume">رزومه</a>
          <a href="#contact">تماس</a>
        </nav>
        <span className="status-chip">
          <span className="status-dot" aria-hidden="true" />
          در دسترس برای پروژه‌ی جدید (بعداً)
        </span>
      </header>

      <div className="hero-card">
        <h1 className="hl">
          <span className="intro-row rise" style={{ "--i": 1 } as React.CSSProperties}>
            <span className="intro-muted">سلام، من</span>
            <span className="intro-photo">
              <Image
                src="/taha/laugh.png"
                alt="عکس طاها در حال خندیدن به ددلاین‌ها"
                width={240}
                height={160}
                priority
              />
            </span>
            <span>طاهام</span>
          </span>
          <span className="intro-row rise" style={{ "--i": 2 } as React.CSSProperties}>
            طراح ارشد تعویق
          </span>
          <span className="intro-note rise" style={{ "--i": 3 } as React.CSSProperties}>
            عاشق ساختن بهانه و تمدید ددلاین‌ام.
          </span>
        </h1>

        <p className="st rise" style={{ "--i": 4 } as React.CSSProperties}>
          طراحی‌هایی می‌کنم
          <br />
          که
          <span className="insert">
            <span className="insert-word" aria-hidden="true">
              بعداً
            </span>
            <span className="sr-only">بعداً</span>
            <svg viewBox="0 0 20 12" aria-hidden="true">
              <path d="M2 11 L10 2 L18 11" />
            </svg>
          </span>
          نتیجه می‌دن.
        </p>
      </div>

      <div className="sticky-note rise" style={{ "--i": 5 } as React.CSSProperties} aria-hidden="true">
        فقط یه کم استراحت…
        <small>(از ۱۴۰۱)</small>
      </div>

      <div className="hero-foot rise" style={{ "--i": 6 } as React.CSSProperties}>
        <a href="#tiles" className="scroll-cue" aria-label="برو پایین">
          <svg viewBox="0 0 26 26" fill="currentColor" aria-hidden="true">
            <path d="M23.2 6.4 13 16.2 2.8 6.4 1 8.2l12 11.5L25 8.2z" />
          </svg>
        </a>
        اسکرول کن، اگه حوصله‌شو داری.
      </div>
    </section>
  );
}
