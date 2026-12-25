"use client";

import { useEffect, useRef } from "react";

/**
 * The end of the page is a timeline. Five layers, one for each letter of the name, with their keyframes. The playhead runs by itself while somebody
 * sees it, and whoever moves the pointer or a finger over the timeline scrubs through the film.
 */
const LETTERS = ["S", "a", "i", "f", "."], FPS = 24, SECONDS = 5;
/** in from, in until, out from, out until, all between 0 and 1 of the film */
const KEYS = LETTERS.map((_, i) => [0.05 + i * 0.055, 0.27 + i * 0.055, 0.8 + i * 0.022, 0.92 + i * 0.016]);
const clamp = (v: number) => Math.min(1, Math.max(0, v)), back = (t: number) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2, away = (t: number) => t * t * t;
const code = (t: number) => { const f = Math.round(t * SECONDS * FPS); return `00:00:${String(Math.floor(f / FPS)).padStart(2, "0")}:${String(f % FPS).padStart(2, "0")}`; };

export function TimelineFoot() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current; if (!el) return; const stage = Array.from(el.querySelectorAll<HTMLElement>(".tl-stage b")), head = el.querySelector<HTMLElement>(".tl-head")!, clock = el.querySelector<HTMLElement>(".tl-code")!, tracks = el.querySelector<HTMLElement>(".tl-tracks")!, still = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("calm");
    let t = still ? 0.6 : 0, id = 0, before = 0, seen = false, held = false, wide = tracks.clientWidth, told = "";
    const pose = () => {
      stage.forEach((b, i) => { const [a, z, o, e] = KEYS[i], come = clamp((t - a) / (z - a)), go = clamp((t - o) / (e - o)), k = back(come), g = away(go), side = i % 2 ? 1 : -1; b.style.transform = `translate3d(0, ${((1 - k) * 105 - g * 110).toFixed(2)}%, 0) rotate(${((1 - k) * 16 * side + g * 10 * side).toFixed(2)}deg)`; b.style.opacity = String(come > 0 && go < 1 ? 1 : 0); });
      head.style.transform = `translateX(${(t * wide).toFixed(1)}px)`; const now = code(t); if (now !== told) clock.textContent = told = now;
    };
    const loop = (time: number) => { id = 0; if (!seen || document.hidden || held || still) return; const dt = before ? Math.min(0.05, (time - before) / 1000) : 0; before = time; t += dt / SECONDS; if (t > 1.06) t = 0; pose(); id = requestAnimationFrame(loop); }, wake = () => { if (!id) { before = 0; id = requestAnimationFrame(loop); } };
    const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }, { threshold: 0.15 }), size = new ResizeObserver(() => { wide = tracks.clientWidth; pose(); }); eye.observe(el); size.observe(tracks);
    const scrub = (e: PointerEvent) => { const b = tracks.getBoundingClientRect(); held = true; t = clamp((e.clientX - b.left) / b.width); pose(); }, free = () => { held = false; wake(); }; const panel = el.querySelector<HTMLElement>(".tl-panel")!; panel.addEventListener("pointermove", scrub); panel.addEventListener("pointerdown", scrub); panel.addEventListener("pointerleave", free); panel.addEventListener("pointerup", (e) => { if (e.pointerType === "touch") free(); }); panel.addEventListener("pointercancel", free); document.addEventListener("visibilitychange", wake); pose();
    return () => { cancelAnimationFrame(id); eye.disconnect(); size.disconnect(); document.removeEventListener("visibilitychange", wake); };
  }, []);
  return (
    <div ref={box} className="tl notranslate" translate="no" dir="ltr" aria-hidden="true">
      <div className="tl-stage">{LETTERS.map((l, i) => <span key={i}><b className={l === "." ? "is-dot" : undefined}>{l}</b></span>)}</div>
      <div className="tl-panel">
        <p className="tl-code">00:00:00:00</p>
        <div className="tl-ruler">{Array.from({ length: SECONDS + 1 }, (_, i) => <span key={i} style={{ left: `${(i / SECONDS) * 100}%` }}>{i}s</span>)}</div>
        <div className="tl-names">{LETTERS.map((l, i) => <span key={i}>{l}</span>)}</div>
        <div className="tl-tracks">
          {KEYS.map(([a, z, o, e], i) => <div key={i}><i style={{ left: `${a * 100}%`, width: `${(e - a) * 100}%` }} />{[a, z, o, e].map((k) => <u key={k} style={{ left: `${k * 100}%` }} />)}</div>)}
          <em className="tl-head" />
        </div>
      </div>
    </div>
  );
}
