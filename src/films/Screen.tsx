"use client";

import React, { useEffect, useRef, useState } from "react";
import { calm, Film, pace } from "./curves";

/** What the film shows now, for everybody who wants to show the same moment (the layers of the river). */
export type Clock = { t: number };

/**
 * A small player for a film that is drawn while somebody looks. It rests when nobody sees it. The line below is a real slider:
 * a finger, a mouse or the arrow keys move the playhead.
 */
export function Screen({ film, name, clock }: { film: Film; name: string; clock?: Clock }) {
  const canvas = useRef<HTMLCanvasElement>(null), line = useRef<HTMLInputElement>(null), time = useRef<HTMLSpanElement>(null), now = useRef(0), pull = useRef<(t: number) => void>(() => {});
  const [playing, setPlaying] = useState(true); const run = useRef(true); run.current = playing;

  useEffect(() => {
    const el = canvas.current, slider = line.current, code = time.current; if (!el || !slider || !code) return;
    const c = el.getContext("2d"); if (!c) return;
    let id = 0, last = 0, seen = false, told = "";
    const size = () => { const w = Math.round(el.clientWidth * Math.min(2, window.devicePixelRatio || 1) * pace.sharp); if (w && el.width !== w) { el.width = w; el.height = Math.round((w * film.height) / film.width); } };
    const show = () => {
      const t = now.current; if (clock) clock.t = t; c.setTransform(el.width / film.width, 0, 0, el.height / film.height, 0, 0); film.draw(c, t);
      const k = t / film.seconds; slider.style.setProperty("--k", k.toFixed(4)); const s = `${t.toFixed(1)} s`; if (s !== told) { told = s; code.textContent = s; if (document.activeElement !== slider || run.current) slider.value = String(Math.round(k * 200)); slider.setAttribute("aria-valuetext", s.replace("s", "seconds")); }
    };
    const loop = (ms: number) => { id = 0; if (!seen || document.hidden || !run.current) { last = 0; return; } if (last) { pace.late(ms - last); size(); } now.current = (now.current + (last ? Math.min(0.05, (ms - last) / 1000) : 0)) % film.seconds; last = ms; show(); id = requestAnimationFrame(loop); };
    const wake = () => { if (!id) id = requestAnimationFrame(loop); };
    pull.current = (t) => { now.current = Math.min(film.seconds - 0.001, Math.max(0, t)); size(); show(); wake(); };
    const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }, { threshold: 0.12 }), room = new ResizeObserver(() => { size(); show(); }); eye.observe(el); room.observe(el); document.addEventListener("visibilitychange", wake);
    if (calm()) { setPlaying(false); now.current = film.seconds * 0.56; } size(); document.fonts?.ready.then(show); show();
    return () => { cancelAnimationFrame(id); eye.disconnect(); room.disconnect(); document.removeEventListener("visibilitychange", wake); };
  }, [film, clock]);

  useEffect(() => { if (playing) pull.current(now.current); }, [playing]);
  const scrub = (e: React.FormEvent<HTMLInputElement>) => { setPlaying(false); run.current = false; pull.current((Number(e.currentTarget.value) / 200) * film.seconds); };

  return (
    <div className="screen notranslate" translate="no">
      <canvas ref={canvas} role="img" aria-label={name} style={{ aspectRatio: `${film.width} / ${film.height}` }} />
      <div className="screen-line">
        <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? `Stop the film: ${name}` : `Play the film: ${name}`}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">{playing ? <path d="M7 5h3.6v14H7zM13.400 5H17v14h-3.600z" /> : <path d="M8 4.800v14.400L19.500 12z" />}</svg>
        </button>
        <div className="screen-track">
          {film.keys.map((k) => <i key={k} style={{ left: `${(k / film.seconds) * 100}%` }} />)}
          <input ref={line} type="range" min={0} max={200} defaultValue={0} aria-label={`Playhead: ${name}`} onInput={scrub} />
        </div>
        <span ref={time} aria-hidden="true">0.0 s</span>
      </div>
    </div>
  );
}
