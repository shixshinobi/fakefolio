import type { Metadata } from "next";
import Link from "next/link";
import NextChapter from "@/components/NextChapter";
import ProjectsBoard from "@/components/ProjectsBoard";
import Rail from "@/components/Rail";

export const metadata: Metadata = {
  title: "پروژه‌ها · طاها حسین‌پور",
  description: "۱۴ پروژه شروع‌شده، ۸ تاش این‌جاست، هیچ‌کدوم تموم نشده.",
};

export default function ProjectsPage() {
  return (
    <>
      <Rail />
      <main className="page">
        <section className="projects" aria-labelledby="projects-title">
          <div className="grid-lines grid-lines--dark" aria-hidden="true" />
          <div className="projects-hero">
            <header className="topnav">
              <Link href="/" className="topnav-logo">
                ط.ح
              </Link>
              <nav className="topnav-links" aria-label="منوی اصلی">
                <Link href="/">خونه</Link>
                <Link href="/#story">داستان من</Link>
                <Link href="/#resume">رزومه</Link>
                <a href="#contact">تماس</a>
              </nav>
              <span className="status-chip">
                <span className="status-dot" aria-hidden="true" />
                ۰ پروژه‌ی تموم‌شده
              </span>
            </header>
            <h1 id="projects-title" className="rise">
              پروژه‌ها
            </h1>
            <div className="projects-hero-detail rise" style={{ "--i": 2 } as React.CSSProperties}>
              <p>
                ۱۴ پروژه شروع کردم. این ۸ تا همونایی‌ان که خجالت نمی‌کشم نشونشون بدم. روی
                هر کدوم کلیک کنی کیس استادیش باز می‌شه، که از خود پروژه کامل‌تره.
              </p>
              <a href="#board" className="btn" style={{ justifySelf: "start" }}>
                برو پایین، ببین چی نساختم
                <span className="arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
            </div>
          </div>
          <div id="board">
            <ProjectsBoard />
          </div>
        </section>
        <NextChapter />
      </main>
    </>
  );
}
