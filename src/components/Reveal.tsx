"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Adds a `seen` class once the element scrolls into view. */
export default function Reveal({
  as: Tag = "div",
  className = "",
  children,
  threshold = 0.25,
}: {
  as?: "div" | "section" | "article" | "li";
  className?: string;
  children: ReactNode;
  threshold?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("seen");
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}
