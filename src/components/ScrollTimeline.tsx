"use client";

import { useEffect, useRef } from "react";

/** The bar at the top is a small timeline: the playhead shows how far the page was read, every section is a keyframe on it. */
export function ScrollTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return; const line = el.querySelector<HTMLElement>("i")!, keys = el.querySelector<HTMLElement>("span")!; let end = 1, marks: number[] = [], id = 0, later: ReturnType<typeof setTimeout>;
    const draw = () => { id = 0; const p = Math.min(1, scrollY / end); line.style.transform = `scaleX(${p.toFixed(4)})`; Array.from(keys.children).forEach((k, i) => k.classList.toggle("is-past", marks[i] <= p + 0.002)); }, wake = () => { if (!id) id = requestAnimationFrame(draw); };
    const measure = () => { end = Math.max(1, document.documentElement.scrollHeight - innerHeight); marks = Array.from(document.querySelectorAll<HTMLElement>("section[id]")).map((s) => (s.getBoundingClientRect().top + scrollY - 90) / end).filter((m) => m > 0.02 && m < 0.98); keys.replaceChildren(...marks.map((m) => { const u = document.createElement("u"); u.style.left = `${m * 100}%`; return u; })); wake(); }, again = () => { clearTimeout(later); later = setTimeout(measure, 220); };
    measure(); const size = new ResizeObserver(again); size.observe(document.body); addEventListener("scroll", wake, { passive: true });
    return () => { cancelAnimationFrame(id); clearTimeout(later); size.disconnect(); removeEventListener("scroll", wake); };
  }, []);
  return <div ref={ref} className="scroll-timeline" aria-hidden="true"><i /><span /></div>;
}
