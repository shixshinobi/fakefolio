"use client";

import { useEffect, useRef, useState } from "react";
import { projects as allProjects, type Project } from "@/data/content";

export default function ProjectsBoard({ limit }: { limit?: number }) {
  const projects = limit ? allProjects.slice(0, limit) : allProjects;
  const boardRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Project | null>(null);

  // cards drop in as they scroll into view
  useEffect(() => {
    const cards = boardRef.current?.querySelectorAll<HTMLElement>(".project-card");
    if (!cards) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  function open(p: Project) {
    setActive(p);
    dialogRef.current?.showModal();
  }

  return (
    <>
      <div className="projects-board" ref={boardRef}>
        {projects.map((p, i) => (
          <button
            key={p.id}
            className="project-card"
            onClick={() => open(p)}
            style={
              {
                "--angle": p.angle,
                "--offset": p.offset,
                "--delay": `${(i % 3) * 90}ms`,
              } as React.CSSProperties
            }
          >
            <span
              className="project-cover"
              style={{ "--cover": p.cover, "--cover-ink": p.ink } as React.CSSProperties}
            >
              <span className="project-glyph" aria-hidden="true">
                {p.glyph}
              </span>
              <span className="project-stamp">تموم نشده</span>
            </span>
            <span className="project-meta">
              <span className="project-title">{p.title}</span>
              <span className="project-year">{p.year}</span>
            </span>
            <span className="project-tagline">{p.tagline}</span>
            <span className="project-status">
              <i aria-hidden="true" />
              {p.status}
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="sheet"
        aria-labelledby="sheet-title"
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        {active && (
          <>
            <div
              className="sheet-cover"
              style={{ "--cover": active.cover, "--cover-ink": active.ink } as React.CSSProperties}
            >
              <span className="project-glyph" aria-hidden="true">
                {active.glyph}
              </span>
            </div>
            <div className="sheet-body">
              <span className="eyebrow">کیس استادی · خوندنش ۳ دقیقه، نوشتنش ۲ سال</span>
              <h2 id="sheet-title">{active.title}</h2>
              <p className="sheet-lead">{active.tagline}</p>
              <dl className="sheet-meta">
                <div>
                  <dt>نقش</dt>
                  <dd>{active.role}</dd>
                </div>
                <div>
                  <dt>سال</dt>
                  <dd>{active.year}</dd>
                </div>
                <div>
                  <dt>وضعیت</dt>
                  <dd>{active.status}</dd>
                </div>
              </dl>
              <div className="sheet-section">
                <h3>مسئله</h3>
                <p>{active.problem}</p>
              </div>
              <div className="sheet-section">
                <h3>راه‌حل</h3>
                <p>{active.solution}</p>
              </div>
              <div className="sheet-section">
                <h3>نتیجه</h3>
                <p>{active.result}</p>
              </div>
              <div className="sheet-actions">
                <div className="sheet-tags">
                  {active.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <button className="btn" onClick={() => dialogRef.current?.close()} autoFocus>
                  بستن (یا بعداً)
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
