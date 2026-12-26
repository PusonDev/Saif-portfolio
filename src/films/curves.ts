/** The small tools of an animator. Every film is a function of the time, so it can be stopped, pulled back and shown at any moment. */
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** How far a part of the film is: 0 before it begins, 1 after its end. */
export const part = (t: number, from: number, until: number) => clamp((t - from) / (until - from));
export const softly = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
export const arrive = (x: number) => 1 - (1 - x) ** 4;
export const leave = (x: number) => x ** 3;
/** Goes a little too far and comes back. */
export const over = (x: number, s = 1.9) => 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2;
/** Swings out like something that was hit. */
export const swing = (x: number, turns = 2.4) => (x <= 0 || x >= 1 ? 0 : Math.exp(-4.2 * x) * Math.sin(x * Math.PI * 2 * turns));

/** The same curve as cubic-bezier() in CSS: gives the way for a moment. */
export function bezier(x1: number, y1: number, x2: number, y2: number) {
  const at = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return (x: number) => {
    if (x <= 0 || x >= 1) return clamp(x);
    let lo = 0, hi = 1, t = x;
    for (let i = 0; i < 22; i++) { t = (lo + hi) / 2; if (at(x1, x2, t) < x) lo = t; else hi = t; }
    return at(y1, y2, t);
  };
}

export type Film = { seconds: number; width: number; height: number; keys: number[]; draw: (c: CanvasRenderingContext2D, t: number) => void };
export const INK = "#0b0b10", PAPER = "#f6f4ee", GREEN = "#00e599", AMBER = "#ffc65c", DEEP = "#10333b";
export const FACE = '"Plus Jakarta Sans", "Jakarta Stand-in", system-ui, sans-serif';
/**
 * How sharp the films are drawn. A computer without a graphics chip needs long for a large picture, so every film gets smaller pictures when they come too slowly.
 */
export const pace = { sharp: 1, slow: 0, late(ms: number) { this.slow = ms > 48 ? this.slow + 1 : Math.max(0, this.slow - 1); if (this.slow > 10 && this.sharp > 0.4) { this.sharp = Math.max(0.36, this.sharp * 0.7); this.slow = 0; } } };
export const calm = () => typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("calm");
