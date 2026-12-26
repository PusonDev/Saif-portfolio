import { arrive, clamp, FACE, Film, GREEN, INK, leave, mix, over, PAPER, part, softly, swing } from "./curves";

/**
 * The wide film: a ball writes three words. It hops over the ground and kicks up the letters of EASING, grows until it fills the picture,
 * becomes the ground for RHYTHM and comes back as the O of STORY. The last picture is the first one, so the film has no end.
 */
const W = 1600, H = 900, FLOOR = 575;
type Letter = { l: string; x: number; w: number };
const wide = new Map<string, Letter[]>();
/** Where the letters of a word stand, measured once for each size. */
function set(c: CanvasRenderingContext2D, word: string, size: number, gap: number): Letter[] {
  const key = `${word}${size}`; const known = wide.get(key); if (known) return known;
  c.font = `800 ${size}px ${FACE}`; const ws = word.split("").map((l) => c.measureText(l).width), all = ws.reduce((a, w) => a + w, 0) + gap * (word.length - 1); let x = (W - all) / 2;
  const list = ws.map((w, i) => { const e = { l: word[i], x: x + w / 2, w }; x += w + gap; return e; });
  if (document.fonts.check(`800 20px "Plus Jakarta Sans"`)) wide.set(key, list); return list;
}
const ball = (c: CanvasRenderingContext2D, x: number, y: number, r: number, sx = 1, sy = 1, turn = 0) => { c.save(); c.translate(x, y); c.rotate(turn); c.scale(sx, sy); c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.restore(); };
const letter = (c: CanvasRenderingContext2D, l: string, x: number, y: number, size: number, sx = 1, sy = 1, lean = 0) => { c.save(); c.translate(x, y); c.transform(1, 0, lean, 1, 0, 0); c.scale(sx, sy); c.font = `800 ${size}px ${FACE}`; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillText(l, 0, 0); c.restore(); };

const HOP = 0.34, FIRST = 0.72, R = 36, FULL = 1120;
/** 0 to 4 seconds: the ball hops from letter to letter. */
function easing(c: CanvasRenderingContext2D, t: number) {
  const size = 268, word = set(c, "EASING", size, 10), lands = word.map((_, i) => FIRST + i * HOP), last = lands[5], start = -120;
  c.fillStyle = INK; c.fillRect(0, 0, W, H);
  // where the ball is now, and the ground it has touched
  let x = start, y = FLOOR - R, sx = 1, sy = 1, turn = 0, r = R;
  if (t < last) {
    const i = lands.findIndex((l) => t < l), from = i ? word[i - 1].x : start, begin = i ? lands[i - 1] : FIRST - HOP * 1.5, k = part(t, begin, lands[i]), high = i ? 330 : 300;
    x = mix(from, word[i].x, k); y = FLOOR - R - 4 * high * k * (1 - k); const down = (8 * k - 4) * high, along = word[i].x - from, fast = clamp(Math.hypot(down, along) / 1500);
    turn = Math.atan2(down, along); sx = 1 + fast * 0.42; sy = 1 / sx; const press = i ? clamp(1 - (t - lands[i - 1]) / 0.07) : 0; if (press > 0) { turn = 0; sx = 1 + press * 0.5; sy = 1 - press * 0.42; y = FLOOR - R * sy; }
  } else {
    // one long jump to the middle, there it grows until it is the whole picture
    const k = part(t, last, last + 0.72), press = clamp(1 - (t - last) / 0.08), up = arrive(k); x = mix(word[5].x, W / 2, softly(k)); y = mix(FLOOR - R, 330, up); if (press > 0) { sx = 1 + press * 0.55; sy = 1 - press * 0.45; y = FLOOR - R * sy; }
    r = mix(R, FULL, leave(part(t, last + 0.62, last + 1.08)) ** 0.8);
  }
  if (t < 0.42) { const k = arrive(part(t, 0, 0.42)); r = mix(FULL, R, k); x = mix(W / 2, start, softly(k)); y = mix(H / 2, FLOOR - R, softly(k)); }
  c.strokeStyle = "rgb(246 244 238 / .34)"; c.lineWidth = 3; c.beginPath(); c.moveTo(0, FLOOR + 2); c.lineTo(Math.min(W, Math.max(0, t > last ? W * part(t, last, last + 0.4) + word[5].x : x)), FLOOR + 2); c.stroke();
  c.fillStyle = PAPER; c.save(); c.beginPath(); c.rect(0, 0, W, FLOOR); c.clip();
  word.forEach((e, i) => { const k = part(t, lands[i] + 0.02, lands[i] + 0.5); if (!k) return; const next = lands[i + 1] ?? 99, bump = swing(part(t, next, next + 0.5)) * 0.05; letter(c, e.l, e.x, FLOOR, size, 1 + (1 - over(k)) * 0.5, over(k), (1 - arrive(k)) * -0.3 + bump); }); c.restore();
  c.fillStyle = GREEN; ball(c, x, y, r, sx, sy, turn);
}

/** 3.4 to 6.6 seconds: six columns, a letter in each. They fall on the beat and jump on the beat. */
const BEAT = 0.2, B0 = 3.52;
function rhythm(c: CanvasRenderingContext2D, t: number) {
  const n = 6, w = W / n, size = 300, word = "RHYTHM", away = 6.02;
  for (let i = 0; i < n; i++) {
    const go = leave(part(t, away + i * 0.05, away + 0.42 + i * 0.05)), side = i % 2 ? 1 : -1; c.save(); c.translate(0, go * side * (H + 40)); c.beginPath(); c.rect(i * w - 1, 0, w + 2, H); c.clip();
    c.fillStyle = i % 2 ? "#00d68f" : GREEN; c.fillRect(i * w - 1, 0, w + 2, H); const k = part(t, B0 + i * BEAT * 0.62, B0 + i * BEAT * 0.62 + 0.36);
    if (k) { const beat = Math.floor((t - B0 - 1.35) / BEAT), into = part(((t - B0 - 1.35) / BEAT) % 1, 0, 1), jump = t > B0 + 1.35 && t < away && (i + beat * 2) % 3 === 0 ? 1 - arrive(into) : 0; c.fillStyle = INK; letter(c, word[i], i * w + w / 2, 556 + (1 - over(k, 1.2)) * -side * 760 - jump * 70, size, 1 - jump * 0.1, 1 + jump * 0.5); }
    c.restore();
  }
}

/** 6.1 to 10 seconds: the ball rolls in and is the O of STORY. */
function story(c: CanvasRenderingContext2D, t: number) {
  const size = 300, word = set(c, "STORY", size, 8), o = word[2], ro = size * 0.352, mid = FLOOR - size * 0.352; c.fillStyle = INK; c.fillRect(0, 0, W, H);
  const hit = 7.62, zoom = leave(part(t, 9.1, 9.98)), s = mix(1, 11.5, zoom ** 0.85), cx = mix(W / 2, o.x, softly(part(t, 9.0, 9.9))), cy = mix(H / 2, mid, softly(part(t, 9.0, 9.9))); c.save(); c.translate(W / 2, H / 2); c.scale(s, s); c.translate(-cx, -cy);
  c.fillStyle = PAPER; [0, 1, 3, 4].forEach((i, n) => { const e = word[i], left = i < 2, k = arrive(part(t, 6.5 + n * 0.09, 7.15 + n * 0.09)); if (!k) return; const from = left ? -520 : 520, shaken = swing(part(t, hit, hit + 1.1), 2.2) * (i === 1 ? 0.2 : i === 0 ? 0.09 : i === 3 ? -0.05 : 0); for (let g = 3; g >= 0; g--) { const kk = arrive(part(t - g * 0.035, 6.5 + n * 0.09, 7.15 + n * 0.09)); if (g && Math.abs(kk - k) < 0.004) continue; c.globalAlpha = g ? 0.13 : 1; letter(c, e.l, e.x + (1 - kk) * from, FLOOR, size, 1, 1, shaken); } c.globalAlpha = 1; });
  // it rolls, touches the T and rolls back a little
  const roll = part(t, 6.75, hit), x = t < hit ? mix(W + 260, o.x - 14, roll ** 0.92) : o.x - 14 * (1 - arrive(part(t, hit, hit + 0.5))) + swing(part(t, hit, hit + 1), 1.4) * 26; if (roll > 0) { c.fillStyle = GREEN; ball(c, x, mid, ro); c.fillStyle = INK; const hole = 1 - part(t, 9.0, 9.35), a = (x - o.x) / ro - 0.6; if (hole > 0) { ball(c, x, mid, ro * 0.47 * softly(hole)); if (t < hit + 0.9) { c.globalAlpha = 1 - part(t, hit, hit + 0.8); ball(c, x + Math.cos(a) * ro * 0.74, mid + Math.sin(a) * ro * 0.74, ro * 0.11); c.globalAlpha = 1; } } }
  c.restore(); if (zoom >= 0.97) { c.fillStyle = GREEN; c.fillRect(0, 0, W, H); }
}

export const words: Film = {
  seconds: 10, width: W, height: H, keys: [0.72, 2.42, 3.5, 4.8, 6.1, 7.62, 9.1],
  draw(c, t) { if (t < B0 - 0.02) easing(c, t); else { if (t > 6.0) story(c, t); if (t < 6.75) rhythm(c, t); } },
};
