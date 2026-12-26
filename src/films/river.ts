import { AMBER, arrive, clamp, DEEP, FACE, Film, GREEN, INK, leave, mix, over, PAPER, part, softly } from "./curves";

/**
 * The upright film: an evening on the river. It asks for three seconds, the ring around the sun counts them, then it says thank you.
 * It is built in five layers like a composition in After Effects, so the third frame can take it apart (LayerStage.tsx).
 */
const W = 900, H = 1600, LINE = 1010, SUN = 470;
type C = CanvasRenderingContext2D;
/** Always the same "chance", so every picture of the film can be drawn again. */
const luck = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
const height = (t: number) => mix(LINE + 190, 700, softly(part(t, 0.2, 2.6)));

function sky(c: C, t: number) {
  const g = c.createLinearGradient(0, 0, 0, LINE); g.addColorStop(0, INK); g.addColorStop(0.55, "#0f2229"); g.addColorStop(1, "#1d4a4b"); c.fillStyle = g; c.fillRect(0, 0, W, LINE + 4); c.fillStyle = "#1c4547"; c.fillRect(0, LINE + 2, W, 130); // the far water, the boat floats before it
  c.fillStyle = PAPER; for (let i = 0; i < 34; i++) { const y = luck(i + 40) * 620, k = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * (1 + luck(i) * 2) * 1.57 + i)); c.globalAlpha = k * (1 - y / 760); c.beginPath(); c.arc(luck(i) * W, y, 1.6 + luck(i + 9) * 2.2, 0, 7); c.fill(); } c.globalAlpha = 1;
  // long flat clouds, the near ones faster
  for (const [y, w, x, v, a] of [[560, 420, 90, 14, 0.1], [642, 560, 480, 22, 0.13], [742, 380, 120, 34, 0.12], [830, 640, 420, 44, 0.16]]) { c.globalAlpha = a; c.fillStyle = "#bfe9dc"; const cx = x + Math.sin((t / 8) * Math.PI * 2) * v; c.beginPath(); c.roundRect(cx, y, w, 24, 12); c.roundRect(cx + w * 0.22, y - 20, w * 0.44, 24, 12); c.fill(); } c.globalAlpha = 1;
}

function sun(c: C, t: number) {
  const y = height(t), r = 168, gone = leave(part(t, 7.3, 8)), wait = part(t, 0.95, 3.95), thanks = over(part(t, 3.95, 4.5)); c.save(); c.beginPath(); c.rect(0, 0, W, LINE); c.clip();
  const halo = c.createRadialGradient(SUN, y, r * 0.6, SUN, y, r * 3.1); halo.addColorStop(0, "rgb(255 198 92 / .5)"); halo.addColorStop(1, "rgb(255 198 92 / 0)"); c.fillStyle = halo; c.fillRect(0, y - r * 3.1, W, r * 6.2);
  c.fillStyle = AMBER; c.beginPath(); c.arc(SUN, y, r * (1 + Math.max(0, thanks - 1) * 0.7) * (1 - gone * 0.06), 0, 7); c.fill();
  // the ring counts three seconds, then it opens like a wave
  c.lineCap = "round"; c.lineWidth = 11; c.strokeStyle = "rgb(246 244 238 / .2)"; if (wait > 0 && wait < 1) { c.beginPath(); c.arc(SUN, y, r + 52, 0, 7); c.stroke(); }
  c.strokeStyle = PAPER; if (wait > 0 && wait < 1) { c.beginPath(); c.arc(SUN, y, r + 52, -Math.PI / 2, -Math.PI / 2 + wait * Math.PI * 2); c.stroke(); }
  for (let i = 0; i < 3; i++) { const k = part(t, 3.95 + i * 0.13, 5.15 + i * 0.13); if (!k || k === 1) continue; c.globalAlpha = (1 - k) * 0.9; c.lineWidth = 11 * (1 - k) + 1; c.beginPath(); c.arc(SUN, y, r + 52 + arrive(k) * (190 + i * 60), 0, 7); c.stroke(); } c.globalAlpha = 1; c.restore();
}

/** The far bank with its palms, and the boat with its patched sail. */
function boat(c: C, t: number) {
  const drift = (t / 8) * 70; c.fillStyle = "#0c1b1f"; c.beginPath(); c.moveTo(-60, LINE + 6); for (let x = -60; x <= W + 120; x += 30) c.lineTo(x, LINE - 26 - 15 * Math.sin((x + drift) * 0.0098) - 8 * Math.sin((x + drift) * 0.031)); c.lineTo(W + 120, LINE + 6); c.fill();
  for (const [x0, h, lean] of [[86, 190, 0.1], [158, 240, -0.07], [722, 210, 0.12], [806, 160, -0.1]]) { const x = x0 - drift * 0.6 + 20, sway = Math.sin(t * 1.57 + x0) * 0.02; c.save(); c.translate(x, LINE - 22); c.rotate(lean + sway); c.lineWidth = 7; c.strokeStyle = "#0c1b1f"; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(9, -h / 2, 0, -h); c.stroke(); for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.02 + i * 0.16) + sway * 4, l = 62; c.beginPath(); c.moveTo(0, -h); c.quadraticCurveTo(Math.cos(a) * l * 0.7, -h + Math.sin(a) * l - 14, Math.cos(a) * l * 1.12, -h + Math.sin(a) * l * 0.7 + 18); c.lineWidth = 6; c.stroke(); } c.restore(); }
  const come = arrive(part(t, 1.0, 3.8)), go = leave(part(t, 6.6, 8)), x = mix(W + 330, 455, come) - part(t, 3.0, 8) * 60 - go * 820, y = LINE + 74 + Math.sin(t * 2.36) * 9, wind = 34 + Math.sin(t * 1.57 + 1) * 13; c.save(); c.translate(x, y); c.rotate(Math.sin(t * 2.36 - 0.9) * 0.028);
  c.strokeStyle = "#0a1215"; c.lineWidth = 9; c.lineCap = "round"; c.beginPath(); c.moveTo(-14, -20); c.lineTo(-20, -372); c.stroke();
  // the sail: a square of cloth with patches, the wind makes it round
  const sail = new Path2D(); sail.moveTo(-170, -342); sail.quadraticCurveTo(-10, -372, 134, -338); sail.quadraticCurveTo(134 - wind, -220, 122, -112); sail.quadraticCurveTo(-20, -92 + wind * 0.4, -158, -104); sail.quadraticCurveTo(-158 - wind, -224, -170, -342); c.fillStyle = PAPER; c.fill(sail); c.save(); c.clip(sail); c.fillStyle = GREEN; c.fillRect(-214, -270, 130, 84); c.fillStyle = AMBER; c.fillRect(30, -196, 120, 110); c.fillStyle = "rgb(11 11 16 / .13)"; c.fillRect(40, -380, 130, 330); c.strokeStyle = "rgb(11 11 16 / .3)"; c.lineWidth = 3; c.setLineDash([10, 9]); c.beginPath(); c.moveTo(-84, -380); c.lineTo(-84, -80); c.moveTo(30, -380); c.lineTo(30, -80); c.moveTo(-220, -186); c.lineTo(160, -196); c.stroke(); c.setLineDash([]); c.restore();
  c.fillStyle = "#0a1215"; c.beginPath(); c.moveTo(-286, -74); c.quadraticCurveTo(-150, 24, 20, 30); c.quadraticCurveTo(190, 26, 300, -92); c.quadraticCurveTo(190, -20, 20, -16); c.quadraticCurveTo(-150, -20, -286, -74); c.fill(); c.strokeStyle = GREEN; c.lineWidth = 5; c.beginPath(); c.moveTo(-262, -62); c.quadraticCurveTo(-140, 4, 20, 8); c.quadraticCurveTo(180, 4, 276, -76); c.stroke();
  // the round roof and the man at the oar
  c.fillStyle = "#13272b"; c.beginPath(); c.moveTo(38, -18); c.quadraticCurveTo(44, -86, 112, -86); c.quadraticCurveTo(178, -84, 182, -28); c.fill(); c.strokeStyle = "rgb(246 244 238 / .28)"; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(62 + i * 32, -26); c.quadraticCurveTo(62 + i * 32, -66, 72 + i * 25, -82); c.stroke(); }
  const pull = Math.sin(t * 2.36) * 0.16; c.save(); c.translate(-198, -46); c.rotate(-0.06 + pull * 0.4); c.fillStyle = "#0a1215"; c.beginPath(); c.roundRect(-13, -62, 28, 64, 12); c.fill(); c.beginPath(); c.arc(3, -78, 14, 0, 7); c.fill(); c.strokeStyle = "#0a1215"; c.lineWidth = 7; c.beginPath(); c.moveTo(20, -58); c.lineTo(-62 + pull * 120, 88); c.stroke(); c.restore(); c.restore();
}

function water(c: C, t: number) {
  const g = c.createLinearGradient(0, LINE, 0, H); g.addColorStop(0, "#1c4547"); g.addColorStop(0.3, DEEP); g.addColorStop(1, "#0a1216"); c.save(); c.beginPath(); c.moveTo(0, LINE + 96); for (let x = 0; x <= W; x += 18) c.lineTo(x, LINE + 96 + Math.sin(x * 0.013 + t * 1.57) * 9 + Math.sin(x * 0.029 - t * 3.14) * 4); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fillStyle = g; c.fill();
  // the light of the sun lies on the water in short strokes
  const lit = 1 - part(height(t), 760, LINE + 150); c.fillStyle = AMBER; for (let i = 0; i < 17; i++) { const y = LINE + 116 + i * 25, w = (250 - i * 9) * (0.62 + 0.38 * Math.sin(i * 1.9 + t * 3.14)), x = SUN + Math.sin(i * 2.3 + t * 1.57) * 24; c.globalAlpha = lit * (0.86 - i * 0.043); c.beginPath(); c.roundRect(x - w / 2, y, Math.max(8, w), 9, 5); c.fill(); }
  c.globalAlpha = 1; c.lineCap = "round"; for (let b = 0; b < 9; b++) { const y0 = LINE + 150 + b * b * 5.6 + b * 26; c.strokeStyle = b % 3 === 1 ? GREEN : "#bfe9dc"; c.globalAlpha = b % 3 === 1 ? 0.75 : 0.16 + b * 0.022; c.lineWidth = 2.5 + b * 0.75; c.beginPath(); const from = ((luck(b + 3) * W + (b % 2 ? 1 : -1) * (t / 8) * W) % W + W) % W; for (const off of [-W, 0]) { const l = 230 + luck(b) * 330; for (let x = 0; x <= l; x += 16) { const px = from + off + x, py = y0 + Math.sin(px * 0.017 + t * 1.57 * (1 + (b % 3))) * (6 + b); if (x) c.lineTo(px, py); else c.moveTo(px, py); } } c.stroke(); } c.restore(); c.globalAlpha = 1;
}

/** Words come up from behind a line and go up behind another one. */
function words(c: C, t: number) {
  const say = (text: string, y: number, size: number, from: number, until: number, colour: string, i = 0) => { const k = arrive(part(t, from, from + 0.55)), o = leave(part(t, until, until + 0.4)); if (!k || o === 1) return; c.save(); c.beginPath(); c.rect(0, y - size * 0.86, W, size * 1.14); c.clip(); c.font = `800 ${size}px ${FACE}`; c.textAlign = "center"; c.fillStyle = colour; c.translate(W / 2, y + (1 - k) * size * 1.15 - o * size * 1.15); c.rotate((1 - k) * 0.06 * (i % 2 ? -1 : 1)); c.fillText(text, 0, 0); c.restore(); };
  say("Stay", 262, 176, 0.15, 3.72, PAPER); say("three seconds.", 392, 104, 0.42, 3.78, PAPER, 1); say("Thank", 262, 176, 4.1, 7.35, GREEN); say("you.", 424, 176, 4.22, 7.42, GREEN, 1);
}

/** From the back to the front. */
export const layers: { name: string; draw: (c: C, t: number) => void }[] = [{ name: "Sky", draw: sky }, { name: "Sun", draw: sun }, { name: "Boat", draw: boat }, { name: "Water", draw: water }, { name: "Words", draw: words }];

export const river: Film = {
  seconds: 8, width: W, height: H, keys: [0.15, 0.95, 3.95, 5.4, 7.3],
  draw(c, t) { layers.forEach((l) => l.draw(c, t)); const dark = Math.max(1 - part(t, 0, 0.35), clamp(part(t, 7.65, 8))); if (dark) { c.globalAlpha = dark; c.fillStyle = INK; c.fillRect(0, 0, W, H); c.globalAlpha = 1; } },
};
