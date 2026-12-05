import Link from "next/link";
import Hero from "@/components/Hero";
import NextChapter from "@/components/NextChapter";
import ProjectsBoard from "@/components/ProjectsBoard";
import Rail from "@/components/Rail";
import Resume from "@/components/Resume";
import SmsToast from "@/components/SmsToast";
import Stats, { Marquee } from "@/components/Stats";
import Story from "@/components/Story";
import Tiles from "@/components/Tiles";
import { Faq, Testimonials } from "@/components/Voices";

export default function Home() {
  return (
    <>
      <Rail />
      <SmsToast />
      <main className="page">
        <Hero />
        <Marquee />
        <Tiles />
        <Stats />
        <Story />
        <Resume />

        <section className="projects" aria-labelledby="home-projects-title">
          <div className="grid-lines grid-lines--dark" aria-hidden="true" />
          <div className="projects-hero projects-hero--short">
            <span className="eyebrow" style={{ color: "#aaa" }}>
              فصل سوم
            </span>
            <h2 id="home-projects-title">پروژه‌های منتخب</h2>
            <div className="projects-hero-detail">
              <p>منتخب یعنی اونایی که از بقیه کمتر نصفه‌کاره موندن.</p>
            </div>
          </div>
          <ProjectsBoard limit={3} />
          <div className="projects-more">
            <Link href="/projects" className="btn">
              همه‌ی پروژه‌ها (۸ تا از ۱۴ تا، بقیه خجالتی‌ان)
              <span className="arrow" aria-hidden="true">
                ↖
              </span>
            </Link>
          </div>
        </section>

        <Testimonials />
        <Faq />
        <NextChapter />
      </main>
    </>
  );
}
