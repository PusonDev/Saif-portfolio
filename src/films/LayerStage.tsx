"use client";

import React, { useEffect, useRef } from "react";
import { calm, pace } from "./curves";
import { layers, river } from "./river";
import { Clock } from "./Screen";

/** The third frame: the film of the river taken apart. Five sheets of glass, each with one layer, all at the same moment as the film beside it. */
export function LayerStage({ clock }: { clock: Clock }) {
  const box = useRef<HTMLDivElement>(null), slider = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const el = box.current, s = slider.current; if (!el || !s) return; const list = Array.from(el.querySelectorAll("canvas")), pens = list.map((c) => c.getContext("2d")); let id = 0, seen = false, shown = -1, open = 0, goal = 0, own = false, last = 0;
    const size = () => list.forEach((c) => { const w = Math.round(c.clientWidth * Math.min(2, window.devicePixelRatio || 1) * pace.sharp); if (w && c.width !== w) { c.width = w; c.height = Math.round((w * river.height) / river.width); shown = -1; } });
    const loop = (ms: number) => { id = 0; if (!seen || document.hidden) { last = 0; return; } const dt = last ? Math.min(0.4, (ms - last) / 1000) : 0.016; last = ms; open += (goal - open) * (1 - Math.exp(-dt * 5.4)); if (Math.abs(goal - open) < 0.002) open = goal; el.style.setProperty("--open", open.toFixed(3)); if (!own) s.value = String(Math.round(open * 100)); if (clock.t !== shown) { size(); shown = clock.t; pens.forEach((c, i) => { if (!c) return; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height); c.setTransform(c.canvas.width / river.width, 0, 0, c.canvas.height / river.height, 0, 0); layers[i].draw(c, shown); }); } id = requestAnimationFrame(loop); };
    const wake = () => { if (!id) id = requestAnimationFrame(loop); };
    // it opens by itself when it comes into the picture, after that it belongs to the visitor
    const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { wake(); if (!own) goal = e.intersectionRatio > 0.45 ? 1 : 0; } }, { threshold: [0, 0.2, 0.45, 0.6] }), room = new ResizeObserver(() => { size(); wake(); });
    const pull = () => { own = true; goal = Number(s.value) / 100; if (calm()) open = goal; wake(); }; s.addEventListener("input", pull); eye.observe(el); room.observe(el); document.addEventListener("visibilitychange", wake); size(); if (calm()) open = goal = 1;
    return () => { cancelAnimationFrame(id); eye.disconnect(); room.disconnect(); s.removeEventListener("input", pull); document.removeEventListener("visibilitychange", wake); };
  }, [clock]);
  return (
    <div ref={box} className="glass notranslate" translate="no">
      <div className="glass-room" role="img" aria-label="The film of the river in five layers: sky, sun, boat, water and words">
        <div className="glass-stack">{layers.map((l, i) => <div key={l.name} style={{ "--i": i } as React.CSSProperties}><canvas aria-hidden="true" style={{ aspectRatio: `${river.width} / ${river.height}` }} /><b>{l.name}</b></div>)}</div>
      </div>
      <label className="glass-pull"><span>Together</span><input ref={slider} type="range" min={0} max={100} defaultValue={0} aria-label="Take the picture apart" /><span>Apart</span></label>
    </div>
  );
}
