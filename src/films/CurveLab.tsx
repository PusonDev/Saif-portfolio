"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { bezier, calm } from "./curves";

type Curve = [number, number, number, number];
const PRESETS: { id: string; name: string; curve: Curve; time: number; note: string }[] = [
  { id: "cinema", name: "Cinema", curve: [0.16, 1, 0.3, 1], time: 1.1, note: "It starts at full speed and settles slowly. Good for titles and cameras." },
  { id: "snappy", name: "Snappy", curve: [0.34, 1.56, 0.64, 1], time: 0.7, note: "It goes a little too far and comes back. Good for buttons and short reels." },
  { id: "smooth", name: "Smooth", curve: [0.65, 0, 0.35, 1], time: 1.3, note: "It leaves softly and arrives softly. Good for long moves from one place to another." },
];
const PHRASES = [["Rhythm in", "motion"], ["Timing creates", "meaning"], ["Easing shapes", "weight"]];
/** The drawing of the curve: 0 to 1 on both sides with room above and below for curves that go too far. */
const S = 260, L = 34, T = 92, px = (x: number) => L + x * S, py = (y: number) => T + (1 - y) * S, round = (v: number) => Math.round(v * 100) / 100;

/**
 * The curve laboratory. Two handles bend the curve with a finger, a mouse or the arrow keys. A dot, a word and a square move with it, a second dot
 * runs without any curve, so everybody sees the difference. The dots on the way are the pictures of a film with 24 pictures a second.
 */
export function CurveLab() {
  const [curve, setCurve] = useState<Curve>(PRESETS[0].curve), [time, setTime] = useState(PRESETS[0].time), [phrase, setPhrase] = useState(0), [copied, setCopied] = useState(false);
  const stage = useRef<HTMLDivElement>(null), graph = useRef<SVGSVGElement>(null), latest = useRef({ curve, time }); latest.current = { curve, time };
  const text = `cubic-bezier(${curve.join(", ")})`, preset = PRESETS.find((p) => p.curve.every((v, i) => v === curve[i])), way = useMemo(() => bezier(...curve), [curve]);

  /** Everything runs once. The browser itself moves the parts, so it stays smooth. */
  const play = useCallback(() => {
    const el = stage.current; if (!el) return; const { curve: c, time: t } = latest.current, easing = `cubic-bezier(${c.join(",")})`, ms = t * 1000;
    el.querySelectorAll<HTMLElement>("[data-move]").forEach((e) => {
      e.getAnimations().forEach((a) => a.cancel()); if (calm()) return; const kind = e.dataset.move, room = (e.parentElement?.clientWidth ?? 0) - e.offsetWidth;
      const frames: Keyframe[] = kind === "word" ? [{ transform: "translateY(108%)" }, { transform: "none" }] : kind === "square" ? [{ transform: "rotate(0deg) scale(.55)" }, { transform: "rotate(90deg) scale(1)" }] : [{ transform: "none" }, { transform: `translateX(${room}px)` }];
      e.animate(frames, { duration: ms, easing: kind === "even" ? "linear" : easing, fill: "both", delay: 120 });
    });
    graph.current?.querySelector("[data-run]")?.getAnimations().forEach((a) => a.cancel());
    if (!calm()) graph.current?.querySelector("[data-run]")?.animate([{ transform: `translateX(0px)` }, { transform: `translateX(${S}px)` }], { duration: ms, delay: 120, fill: "both" });
  }, []);

  // It plays when somebody sees it, again and again until the visitor takes a handle.
  useEffect(() => {
    const el = stage.current; if (!el) return; let timer: ReturnType<typeof setInterval> | undefined; const eye = new IntersectionObserver(([e]) => { clearInterval(timer); if (e.isIntersecting) { play(); if (!calm()) timer = setInterval(() => { if (!document.hidden) play(); }, 2600); } }, { threshold: 0.35 }); eye.observe(el);
    return () => { clearInterval(timer); eye.disconnect(); };
  }, [play]);
  useEffect(() => { play(); }, [curve, time, phrase, play]);

  const bend = (n: 0 | 1, x: number, y: number) => setCurve((c) => { const next = [...c] as Curve; next[n * 2] = round(Math.min(1, Math.max(0, x))); next[n * 2 + 1] = round(Math.min(1.7, Math.max(-0.7, y))); return next; });
  const drag = (n: 0 | 1) => (e: React.PointerEvent<SVGGElement>) => {
    if (e.type === "pointerdown") { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); e.currentTarget.focus(); }
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return; const b = graph.current!.getBoundingClientRect(), k = (S + L * 2) / b.width; bend(n, ((e.clientX - b.left) * k - L) / S, 1 - ((e.clientY - b.top) * k - T) / S);
  };
  const keys = (n: 0 | 1) => (e: React.KeyboardEvent) => { const d = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] } as Record<string, [number, number]>)[e.key]; if (!d) return; e.preventDefault(); const s = e.shiftKey ? 0.1 : 0.02; bend(n, curve[n * 2] + d[0] * s, curve[n * 2 + 1] + d[1] * s); };
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* without permission the text can still be marked by hand */ } };
  const steps = Math.max(2, Math.round(time * 24)), [a, b, c, d] = curve;

  return (
    <div className="lab">
      <div className="lab-graph">
        <svg ref={graph} viewBox={`0 0 ${S + L * 2} ${S + T * 2}`} role="group" aria-label="The curve. Its two handles can be moved.">
          <path className="lab-grid" d={[0, 0.25, 0.5, 0.75, 1].map((v) => `M${px(v)} ${py(0)}V${py(1)}M${px(0)} ${py(v)}H${px(1)}`).join("")} />
          <path className="lab-even" d={`M${px(0)} ${py(0)}L${px(1)} ${py(1)}`} />
          <path className="lab-arm" d={`M${px(0)} ${py(0)}L${px(a)} ${py(b)}M${px(1)} ${py(1)}L${px(c)} ${py(d)}`} />
          <g data-run><path className="lab-run" d={`M${px(0)} ${T - 70}V${T + S + 70}`} /></g>
          <path className="lab-line" d={`M${px(0)} ${py(0)}C${px(a)} ${py(b)} ${px(c)} ${py(d)} ${px(1)} ${py(1)}`} />
          {([0, 1] as const).map((n) => (
            <g key={n} className="lab-handle" role="slider" tabIndex={0} aria-label={n ? "Second handle, how it arrives" : "First handle, how it starts"} aria-valuemin={0} aria-valuemax={1} aria-valuenow={curve[n * 2]} aria-valuetext={`${curve[n * 2]} across, ${curve[n * 2 + 1]} up`} onPointerDown={drag(n)} onPointerMove={drag(n)} onKeyDown={keys(n)}>
              <circle cx={px(curve[n * 2])} cy={py(curve[n * 2 + 1])} r="24" /><circle cx={px(curve[n * 2])} cy={py(curve[n * 2 + 1])} r="9" />
            </g>
          ))}
        </svg>
        <button type="button" className="lab-copy" onClick={copy}><code>{text}</code><span aria-live="polite">{copied ? "Copied" : "Copy"}</span></button>
      </div>

      <div className="lab-side">
        <div className="lab-presets" role="group" aria-label="Three curves to begin with">
          {PRESETS.map((p) => <button key={p.id} type="button" aria-pressed={preset?.id === p.id} onClick={() => { setCurve(p.curve); setTime(p.time); }}>{p.name}</button>)}
        </div>
        <p className="lab-note">{preset?.note ?? "Your own curve. Pull a handle up over the edge and it goes too far, pull it down and it takes a run."}</p>

        <div ref={stage} className="lab-stage">
          <p className="lab-words"><span><b data-move="word">{PHRASES[phrase][0]} <em>{PHRASES[phrase][1]}</em></b></span></p>
          <div className="lab-square"><i data-move="square" /></div>
          <div className="lab-track"><small>With your curve</small><div>{Array.from({ length: steps + 1 }, (_, i) => <u key={i} style={{ left: `calc(${(way(i / steps) * 100).toFixed(2)}% + ${(12 - way(i / steps) * 24).toFixed(1)}px)` }} />)}<i data-move="dot" /></div></div>
          <div className="lab-track is-even"><small>Without a curve</small><div>{Array.from({ length: steps + 1 }, (_, i) => <u key={i} style={{ left: `calc(${((i / steps) * 100).toFixed(2)}% + ${(12 - (i / steps) * 24).toFixed(1)}px)` }} />)}<i data-move="even" /></div></div>
        </div>

        <div className="lab-tools">
          <label>Time <input type="range" min={0.2} max={2.4} step={0.1} value={time} onChange={(e) => setTime(Number(e.target.value))} aria-valuetext={`${time} seconds`} /> <output>{time.toFixed(1)} s</output></label>
          <button type="button" onClick={() => setPhrase((phrase + 1) % PHRASES.length)}>Other words</button>
          <button type="button" onClick={play}>Play again</button>
        </div>
      </div>
    </div>
  );
}
