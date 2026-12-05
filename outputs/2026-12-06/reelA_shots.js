// PAPER TRAP #4 (Zeta main feed, 6 Dec 2026): Hinglish notebook-doodle brain-teaser. Pure 2D canvas (no 3D blit).
import { L, Le, Wd, lineWords } from './core/timing.js';
import { ctx, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';

const INK = '#1F2440', RED = '#E8333F', BLUE = '#3B6FE0', MINT = '#18B98A', IND = '#4B3FD8', PAPER = '#FBF7EC', YEL = '#FFD43B';
const font = (s, w = 900) => `${w} ${s}px Inter`;
function T(s, x, y, size, col = INK, align = 'center', w = 900, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = font(size, w); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 0); ctx.restore(); }
// wobbly hand-drawn stroke through points, drawn up to fraction p
function scrib(pts, col, w, p = 1, seed = 1, wob = 2.2) {
  if (p <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  const n = Math.max(2, Math.floor(pts.length * clamp(p)));
  for (let i = 0; i < n; i++) { const [x, y] = pts[i]; const jx = (rnd(seed * 31 + i) - 0.5) * wob, jy = (rnd(seed * 17 + i * 3) - 0.5) * wob; i ? ctx.lineTo(x + jx, y + jy) : ctx.moveTo(x + jx, y + jy); }
  ctx.stroke(); ctx.restore();
}
const lineP = (x0, y0, x1, y1, n = 24) => Array.from({ length: n }, (_, i) => [lerp(x0, x1, i / (n - 1)), lerp(y0, y1, i / (n - 1))]);
const circP = (cx, cy, rx, ry, n = 48, a0 = -1.7) => Array.from({ length: n + 4 }, (_, i) => [cx + Math.cos(a0 + (i / n) * 6.5) * rx, cy + Math.sin(a0 + (i / n) * 6.5) * ry]);
const boxP = (x, y, w, h) => [...lineP(x, y, x + w, y, 10), ...lineP(x + w, y, x + w, y + h, 10), ...lineP(x + w, y + h, x, y + h, 10), ...lineP(x, y + h, x, y, 10)];

function paper(t, dark = 0) {
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, 1080, 1920);
  ctx.strokeStyle = 'rgba(80,120,220,0.22)'; ctx.lineWidth = 3; for (let y = 140; y < 1920; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1080, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(232,51,63,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(120, 0); ctx.lineTo(120, 1920); ctx.stroke();
  for (let i = 0; i < 3; i++) { ctx.fillStyle = '#E9E2D0'; ctx.beginPath(); ctx.arc(60, 420 + i * 520, 22, 0, 7); ctx.fill(); }
  if (dark > 0) { ctx.fillStyle = `rgba(14,16,34,${0.82 * dark})`; ctx.fillRect(0, 0, 1080, 1920); }
}
function header(t, k = 1) { // taped label top-left: PAPER TRAP #4 + Zeta badge
  ctx.save(); ctx.globalAlpha = k; ctx.translate(320, 300); ctx.rotate(-0.03);
  ctx.fillStyle = IND; ctx.beginPath(); ctx.roundRect(-190, -48, 380, 96, 18); ctx.fill(); T('PAPER TRAP #4', 0, 2, 44, '#fff');
  ctx.fillStyle = 'rgba(255,230,140,0.75)'; ctx.save(); ctx.rotate(0.2); ctx.fillRect(-230, -40, 70, 36); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.globalAlpha = k; ctx.translate(900, 300); ctx.fillStyle = MINT; ctx.beginPath(); ctx.roundRect(-40, -40, 80, 80, 20); ctx.fill(); T('Z', 0, 3, 52, '#fff'); ctx.restore();
}
// Golu: doodle kid with a mint Z cap
function golu(x, y, s, o = {}) {
  const { mood = 'happy', t = 0, sweat = 0, books = 0 } = o; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const bob = Math.sin(t * 6) * 4; ctx.translate(0, bob);
  scrib(lineP(0, 60, 0, 230), INK, 9, 1, 3); scrib(lineP(0, 230, -50, 330), INK, 9, 1, 4); scrib(lineP(0, 230, 50, 330), INK, 9, 1, 5);
  const arm = o.armsUp ? -60 : 40; scrib(lineP(0, 110, -70, 110 + arm), INK, 9, 1, 6); scrib(lineP(0, 110, 70, 110 + arm), INK, 9, 1, 7);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 78, 0, 7); ctx.fill(); scrib(circP(0, 0, 78, 78), INK, 8, 1, 8);
  ctx.fillStyle = MINT; ctx.beginPath(); ctx.ellipse(0, -52, 82, 40, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(-20, -60, 120, 16); T('Z', 0, -68, 34, '#fff');
  ctx.fillStyle = INK; const eh = mood === 'shock' ? 14 : 10; ctx.beginPath(); ctx.ellipse(-26, 6, 8, eh, 0, 0, 7); ctx.ellipse(26, 6, 8, eh, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath();
  if (mood === 'happy') ctx.arc(0, 30, 20, 0.15 * Math.PI, 0.85 * Math.PI); else if (mood === 'worried') { ctx.moveTo(-18, 44); ctx.quadraticCurveTo(0, 32, 18, 44); } else ctx.ellipse(0, 42, 10, 13, 0, 0, 7);
  ctx.stroke();
  if (mood === 'worried') { ctx.beginPath(); ctx.moveTo(-40, -16); ctx.lineTo(-14, -8); ctx.moveTo(40, -16); ctx.lineTo(14, -8); ctx.stroke(); }
  if (sweat > 0) for (let i = 0; i < 2; i++) { const yy = -20 + ((t * 120 + i * 40) % 60); ctx.fillStyle = BLUE; ctx.beginPath(); ctx.moveTo(92 + i * 16, yy); ctx.quadraticCurveTo(104 + i * 16, yy + 22, 92 + i * 16, yy + 26); ctx.quadraticCurveTo(80 + i * 16, yy + 22, 92 + i * 16, yy); ctx.fill(); }
  ctx.restore();
}
function book(x, y, s, col, rot = 0, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-40, -54, 80, 108, 8); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillRect(-26, -30, 52, 10); ctx.fillRect(-26, -12, 36, 8); scrib(boxP(-40, -54, 80, 108), INK, 5, 1, 9, 1.4); ctx.restore(); }
function stamp(s, x, y, p, col = RED, size = 120, rot = -0.12) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const k = lerp(2.4, 1, eob(clamp(p))); ctx.scale(k, k); ctx.globalAlpha = clamp(p * 2);
  ctx.font = font(size); const w = ctx.measureText(s).width + 60; ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.beginPath(); ctx.roundRect(-w / 2, -size * 0.7, w, size * 1.4, 18); ctx.stroke(); T(s, 0, 4, size, col); ctx.restore(); }
function bubble(s, x, y, p, w = 520, col = '#fff', tc = INK, size = 46) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const k = eob(clamp(p)); ctx.scale(k, k); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -60, w, 120, 40); ctx.fill(); ctx.beginPath(); ctx.moveTo(-40, 58); ctx.lineTo(-70, 110); ctx.lineTo(0, 58); ctx.fill(); scrib(boxP(-w / 2, -60, w, 120), INK, 5, 1, 21, 1.5); T(s, 0, 2, size, tc); ctx.restore(); }

function tagChip(s, x, y, p, bg = YEL, size = 58) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const k = eob(clamp(p)); ctx.scale(k, k); ctx.font = font(size); const w = ctx.measureText(s).width + 50; ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -size * 0.75, w, size * 1.5, 18); ctx.fill(); scrib(boxP(-w / 2, -size * 0.75, w, size * 1.5), INK, 5, 1, 220 + size, 1.3); T(s, 0, 3, size, INK); ctx.restore(); }
function stopwatch(x, y, s, a, col = RED) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 120, 0, 7); ctx.fill(); scrib(circP(0, 0, 120, 120), INK, 9, 1, 231); ctx.fillStyle = INK; ctx.fillRect(-22, -160, 44, 34); ctx.fillRect(-40, -176, 80, 20);
  for (let i = 0; i < 12; i++) { const b = i / 12 * 6.283; ctx.fillRect(Math.cos(b) * 96 - 4, Math.sin(b) * 96 - 4, 8, 8); }
  ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * 90, -Math.cos(a) * 90); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill(); ctx.restore(); }



// ── NEW HOOK for #4: a doodle roller-coaster. Golu's cart "50" plunges down a "−20%" drop, climbs a "+20%" hill, and stops LOWER than it started ──
const bez = (a, b, c, d, u) => { const v = 1 - u; return [v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1]]; };
const DROP = [[170, 700], [380, 700], [360, 1090], [540, 1090]], CLIMB = [[540, 1090], [720, 1090], [700, 760], [900, 760]];
const TRACK = [...Array.from({ length: 30 }, (_, i) => bez(...DROP, i / 29)), ...Array.from({ length: 30 }, (_, i) => bez(...CLIMB, i / 29))];
const START = [[110, 700], [170, 700]], END = [[900, 760], [975, 760]];
const posAt = (u) => { u = clamp(u); const f = u * (TRACK.length - 1), i = Math.min(TRACK.length - 2, Math.floor(f)), k = f - i, a = TRACK[i], b = TRACK[i + 1]; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
function coaster(t, o = {}) {
  const { draw = 1, u = 0, label = '50', labCol = INK, tags = 1, gap = 0, preU = null } = o;
  ctx.save(); ctx.globalAlpha = 0.55; for (let i = 0; i < TRACK.length; i += 3) { const [x, y] = TRACK[i]; scrib(lineP(x, y, x, 1220, 4), '#8A90A8', 4, draw, 500 + i, 1); } ctx.restore();
  scrib([...START, ...TRACK, ...END], INK, 9, draw, 501, 1.6); scrib([...START, ...TRACK, ...END].map(([x, y]) => [x, y + 18]), INK, 5, draw, 502, 1.6);
  if (tags) { tagChip('−20%', 300, 960, seg(t, o.t1 ?? -1, (o.t1 ?? -1) + 0.25), '#FFE3E5', 50); tagChip('+20%', 800, 1010, seg(t, o.t2 ?? -1, (o.t2 ?? -1) + 0.25), '#D8F6EA', 50); }
  if (gap > 0) { ctx.save(); ctx.setLineDash([14, 12]); ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.globalAlpha = clamp(gap); ctx.beginPath(); ctx.moveTo(110, 700); ctx.lineTo(990, 700); ctx.stroke(); ctx.restore();
    scrib(lineP(950, 708, 950, 752, 6), RED, 6, gap, 503); T('KAM!', 950, 650, 44 * eob(gap), RED); }
  let x, y, a; if (preU != null) { x = lerp(150, 170, clamp(preU)); y = 700; a = 0; } else if (u >= 1) { x = 905; y = 760; a = 0; } else [x, y, a] = posAt(u);
  ctx.save(); ctx.translate(x, y - 50); ctx.rotate(a * 0.9); ctx.fillStyle = MINT; ctx.beginPath(); ctx.roundRect(-70, -40, 140, 80, 16); ctx.fill(); scrib(boxP(-70, -40, 140, 80), INK, 6, 1, 510, 1.4);
  ctx.fillStyle = INK; [-40, 40].forEach((wx) => { ctx.beginPath(); ctx.arc(wx, 44, 14, 0, 7); ctx.fill(); }); T(label, 0, 2, 54, labCol); ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +Math.max(0, t).toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.05);
  const W = (i, k) => lineWords(i)[k].s;
  const qCard = (k = 1) => { ctx.save(); ctx.globalAlpha = k; ctx.translate(540, 470); ctx.rotate(-0.012); ctx.fillStyle = '#FFFDF6'; ctx.beginPath(); ctx.roundRect(-430, -95, 860, 190, 24); ctx.fill(); scrib(boxP(-430, -95, 860, 190), INK, 6, 1, 41, 2);
    T('50 marks', -400, -40, 50, INK, 'left'); T('−20%  phir  +20%', -400, 30, 50, BLUE, 'left'); T('= ?', 400, -4, 72, IND, 'right'); ctx.restore(); };
  // marks grid: n cells of 50 (10 x 5); state per cell
  const grid = (cells, y0 = 760) => { for (let i = 0; i < 50; i++) { const c = cells(i); if (!c) continue; const x = 160 + (i % 10) * 84, y = y0 + Math.floor(i / 10) * 84; ctx.save(); ctx.translate(x + c.dx || x, y + (c.dy || 0)); if (c.dx) ctx.translate(-x, 0); ctx.globalAlpha = c.a ?? 1;
    if (c.dash) { ctx.setLineDash([8, 8]); ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.strokeRect(-34, -34, 68, 68); } else { ctx.fillStyle = c.col; ctx.fillRect(-34, -34, 68, 68); scrib(boxP(-34, -34, 68, 68), INK, 3, 1, 600 + i, 1); } ctx.restore(); } };

  // 0 · HOOK: track draws in, cart "50" bounces onto the platform, plunges at GIRE, climbs at BADHE, stops lower: "?"
  { const wg = Wd('gire', 0), wb = Wd('badhe', 0), wk = Wd('kitne', 0);
    add({ id: 'A00', at: 0, note: 'NEW HOOK: doodle roller-coaster draws itself; mint cart "50" drops in and bounces; at GIRE it plunges down the −20% drop, at BADHE climbs the +20% hill and stops on a platform LOWER than the start; label turns "?"; KITNE MARKS? title', draw(lt, d, t) {
      paper(t); header(t);
      const u = t < wg ? 0 : t < wb ? 0.5 * eio(seg(t, wg, wg + 0.7)) : 0.5 + 0.5 * eio(seg(t, wb, wb + 0.9));
      ctx.save(); ctx.translate(0, t < 0.35 ? -lerp(400, 0, eob(seg(t, 0, 0.35))) * 0 : 0); ctx.restore();
      const drop = eob(seg(t, 0.05, 0.4));
      ctx.save(); if (t < 0.4) ctx.translate(0, lerp(-25, 0, drop));
      coaster(t, { draw: 1, u, preU: t < wg ? 1 : null, label: t > wk ? '?' : '50', labCol: t > wk ? RED : INK, t1: wg, t2: wb }); ctx.restore();
      T('KITNE MARKS?', 540, 440, 96, IND, 'center', 900, -0.03); scrib(lineP(260, 505, 820, 495), RED, 8, eo(seg(t, 0.1, 0.4)), 401); T('50 → −20% → +20% = ?', 610, 575, 50, INK, 'center', 900);
    } });
    cue(0.0, 'whoosh', { gain: 0.8 }); cue(0.38, 'boing', { gain: 0.7 }); cue(wg, 'zip', { gain: 0.7 }); cue(wg + 0.6, 'thud', { gain: 0.5 }); cue(wb, 'slide', { gain: 0.6 }); cue(wk, 'pop'); }

  // 1 · comment one number, 3-2-1
  { const st = cut(1), wc = Wd('comment', 1), cnt = [[5, '3'], [6, '2'], [7, '1']];
    add({ id: 'A01', at: st, note: 'question card (50 marks, −20% phir +20% = ?) + SIRF EK NUMBER pill + stopwatch 3-2-1', draw(lt, d, t) {
      paper(t); header(t); qCard();
      const p = eob(seg(t, wc - 0.1, wc + 0.2)); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.fillStyle = IND; ctx.beginPath(); ctx.roundRect(-300, -80, 600, 160, 80); ctx.fill(); T('SIRF EK NUMBER', 0, 4, 58, '#fff'); ctx.restore();
      let cur = null; cnt.forEach(([k, n]) => { const ws = W(1, k); if (t >= ws) cur = [n, ws]; });
      if (cur) { const k = eob(seg(t, cur[1], cur[1] + 0.25)); stopwatch(540, 1030, lerp(1.4, 1.05, k), (t - cur[1]) * 12); T(cur[0], 540, 1030, 110 * k, RED); }
    } });
    cue(wc, 'pop'); [5, 6, 7].forEach((k) => cue(W(1, k), 'tock', { gain: 1 })); }

  // 2 · Golu: "Simple! Bees gaya, bees aaya. Wapas pachaas!"
  { const st = cut(2), wg = Wd('gaya', 2), wa = Wd('aaya', 2), ww = Wd('Wapas', 2);
    add({ id: 'A02', at: st, note: 'Golu arms up; writes −20 then +20 then = 50 in blue; bubble Simple!', draw(lt, d, t) {
      paper(t); header(t); golu(300, 820, 1.05, { t, mood: 'happy', armsUp: 1 });
      bubble('Simple!', 300, 540, seg(lt, 0.05, 0.3), 330, '#fff', INK, 56);
      if (t > wg) T('− 20%', 760, 760, 100 * eob(seg(t, wg, wg + 0.25)), RED);
      if (t > wa) T('+ 20%', 760, 900, 100 * eob(seg(t, wa, wa + 0.25)), MINT);
      scrib(lineP(580, 980, 940, 980), INK, 6, eo(seg(t, ww - 0.1, ww + 0.1)), 410);
      if (t > ww) T('= 50', 760, 1080, 110 * eob(seg(t, ww, ww + 0.25)), BLUE);
    } });
    cue(st, 'pop'); cue(wg, 'plop'); cue(wa, 'plop'); cue(ww, 'ding', { gain: 0.5 }); }

  // 3 · PHAS GAYE: two "20%" tags pinned to different numbers
  { const st = cut(3), wp = Wd('Phas', 3), wal = Wd('alag', 3);
    add({ id: 'A03', at: st, note: 'PHAS GAYE stamp; two 20% tags with arrows: one to 50, one to 40 (different base)', draw(lt, d, t) {
      paper(t); header(t);
      stamp('PHAS GAYE!', 540, 520, seg(t, wp + 0.05, wp + 0.3), RED, 100);
      if (t > wal - 0.2) { const p = seg(t, wal - 0.2, wal + 0.2);
        tagChip('20% of 50', 300, 850, p, '#FFE3E5', 52); tagChip('20% of 40', 780, 850, seg(t, wal, wal + 0.3), '#D8F6EA', 52);
        T('VS', 540, 850, 90 * eob(seg(t, wal + 0.2, wal + 0.45)), RED); tagChip('ALAG NUMBER KA %', 540, 1110, seg(t, wal + 0.3, wal + 0.55), YEL, 56); }
    } });
    cue(wp, 'stamp'); cue(wal - 0.2, 'pop'); cue(wal, 'pop'); cue(wal + 0.3, 'ding', { gain: 0.5 }); }

  // 4 · 50 cells, 20% of 50 = 10 fall out -> 40
  { const st = cut(4), wd = Wd('das', 4), wc = Wd('chaalees', 4);
    add({ id: 'A04', at: st, note: 'grid of 50 mark-boxes (10 x 5); on DAS the last row (10 boxes) turns red and falls off; counter 50 → 40', draw(lt, d, t) {
      paper(t); header(t);
      const fall = seg(t, wd + 0.1, wd + 0.8);
      grid((i) => (i < 40 ? { col: '#CFE0FF' } : { col: t > wd ? RED : '#CFE0FF', dy: 600 * fall * fall, a: 1 - fall }), 700);
      T('20% of 50 = 10', 540, 520, 64, RED); const n = t > wc ? '40' : '50'; T(n, 540, 1180, 120 * (t > wc ? eob(seg(t, wc, wc + 0.25)) : 1), t > wc ? IND : INK);
    } });
    cue(wd, 'thud', { gain: 0.6 }); cue(wd + 0.3, 'whoosh', { gain: 0.4 }); cue(wc, 'pop'); }

  // 5 · 40 cells, 20% of 40 = 8 added -> 48, 2 dashed holes stay empty
  { const st = cut(5), wa = Wd('aath', 5), wr = Wd('artaalees', 5);
    add({ id: 'A05', at: st, note: 'grid shows 40 boxes; 20% of 40 = 8: 8 mint boxes pop into the empty row one by one; 2 dashed red holes stay empty; 48! stamp', draw(lt, d, t) {
      paper(t); header(t);
      grid((i) => { if (i < 40) return { col: '#CFE0FF' }; const k = i - 40; if (k < 8) { const p = seg(t, wa + k * 0.09, wa + k * 0.09 + 0.2); return p > 0 ? { col: MINT, a: p } : null; } return t > wr - 0.3 ? { dash: 1 } : null; }, 700);
      T('20% of 40 = 8', 540, 520, 64, MINT);
      if (t > wr) { stamp('48!', 540, 1150, seg(t, wr, wr + 0.25), MINT, 110, -0.06); T('2 kam', 900, 1110, 44 * eob(seg(t, wr + 0.2, wr + 0.4)), RED); }
    } });
    for (let k = 0; k < 8; k++) cue(Wd('aath', 5) + k * 0.09, 'pop', { gain: 0.45 + k * 0.03 }); cue(wr, 'ding'); cue(wr + 0.05, 'sparkle', { dur: 0.8 }); }

  // 6 · Golu: girna aasaan, chadhna mushkil (coaster: end platform below start, KAM gap)
  { const st = cut(6), wm = Wd('mushkil', 6);
    add({ id: 'A06', at: st, note: 'coaster again: cart "48" on the end platform, red dashed START line above it with KAM!; Golu worried + sweating small top-left', draw(lt, d, t) {
      paper(t); header(t);
      coaster(t, { u: 1, label: '48', labCol: IND, tags: 0, gap: seg(t, st + 0.2, st + 0.6) });
      golu(250, 1000, 0.55, { t, mood: 'worried', sweat: 1 });
      if (t > wm - 0.2) tagChip('CHADHNA MUSHKIL', 640, 470, seg(t, wm - 0.2, wm + 0.1), YEL, 56);
    } });
    cue(st, 'boing', { gain: 0.4 }); cue(st + 0.3, 'thud', { gain: 0.5 }); cue(wm, 'pop'); }

  // 7 · mid CTA: comment TRAP + follow
  { const st = cut(7), wk = Wd('TRAP', 7), wcm = Wd('Comment', 7), wf = Wd('follow', 7);
    add({ id: 'A07', at: st, note: 'COMMENT "TRAP" button (free revision plan DM mein) + big FOLLOW button; Golu', draw(lt, d, t) {
      paper(t); header(t); golu(250, 900, 0.7, { t, mood: 'happy', armsUp: 0 });
      if (t < wcm - 0.12) tagChip('FREE REVISION PLAN?', 540, 600, seg(lt, 0, 0.25), YEL, 56);
      const p1 = eob(seg(t, wcm - 0.1, wcm + 0.2)); ctx.save(); ctx.translate(540, 560); ctx.scale(p1, p1); ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-360, -85, 720, 170, 85); ctx.fill(); T('COMMENT "TRAP"', 0, 4, 66, '#fff'); ctx.restore();
      if (t > wk + 0.2) T('free revision plan → DM', 540, 700, 42, IND, 'center', 800);
      const p2 = eob(seg(t, wf - 0.1, wf + 0.2)); const s = p2 * (1 + 0.04 * Math.sin(t * 10)); ctx.save(); ctx.translate(640, 960); ctx.scale(s, s); ctx.fillStyle = BLUE; ctx.beginPath(); ctx.roundRect(-250, -75, 500, 150, 75); ctx.fill(); T('+ FOLLOW', 0, 4, 70, '#fff'); ctx.restore();
    } });
    cue(wcm - 0.1, 'pop'); cue(wk + 0.2, 'ding', { gain: 0.5 }); cue(wf, 'pop'); }

  // 8 · Zeta Today's mission + streak (recreated UI); 9 · Ace My Exams adjust
  const phone = (x, y, draw) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.02); ctx.fillStyle = '#0B0E18'; ctx.beginPath(); ctx.roundRect(-270, -440, 540, 880, 64); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.roundRect(-246, -416, 492, 832, 48); ctx.clip(); ctx.fillStyle = '#0E1530'; ctx.fillRect(-246, -416, 492, 832); draw(); ctx.restore(); scrib(boxP(-270, -440, 540, 880), INK, 6, 1, 150, 1.5); ctx.restore(); };
  const flame = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#FF8A3D'; ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(34, -6, 22, 22); ctx.quadraticCurveTo(0, 44, -22, 22); ctx.quadraticCurveTo(-30, -4, 0, -40); ctx.fill(); ctx.fillStyle = '#FFD43B'; ctx.beginPath(); ctx.moveTo(0, -6); ctx.quadraticCurveTo(14, 10, 8, 24); ctx.quadraticCurveTo(0, 32, -8, 24); ctx.quadraticCurveTo(-12, 10, 0, -6); ctx.fill(); ctx.restore(); };
  { const st = cut(8), wg = Wd('gap', 8), wm = Wd('mission', 8), ws = Wd('streak', 8), wc = Wd('chhoota', 9), wad = Wd('adjust', 9);
    add({ id: 'A08', at: st, note: 'phone with recreated Zeta Home: Today\'s mission card (3 small tasks, 25 min) + streak flame counter ticking 11 → 12; then (line 9) Ace My Exams plan: Day 3 missed → days shift, ADJUSTED tag', draw(lt, d, t) {
      paper(t); header(t);
      if (t < wg + 0.2) tagChip('GAP = GIRAWAT', 540, 560, seg(lt, 0, 0.25), '#FFE3E5', 60);
      phone(540, lerp(860, 800, eo(seg(t, wg + 0.2, wg + 0.5))), () => {
        ctx.fillStyle = '#3DE0B0'; ctx.beginPath(); ctx.roundRect(-210, -370, 60, 60, 14); ctx.fill(); T('Z', -180, -338, 40, '#0E1530');
        if (t < wc - 0.1) { T('Home', -130, -340, 38, '#fff', 'left');
          const p = eo(seg(t, wg + 0.45, wg + 0.75)); ctx.save(); ctx.globalAlpha = p; ctx.fillStyle = 'rgba(255,107,90,0.25)'; ctx.beginPath(); ctx.roundRect(-210, -260, 420, 300, 24); ctx.fill(); T("Today's mission", -180, -215, 32, '#FF6B5A', 'left', 800);
            [['Notes: Triangles', '15m'], ['Revise: Ch 6', '5m'], ['Quiz Me', '5m']].forEach(([a, b], i) => { T(a, -180, -145 + i * 60, 28, '#fff', 'left', 700); T(b, 180, -145 + i * 60, 28, '#C9D1FF', 'right', 700); }); T('Total 25 min', -180, 20, 28, '#3DE0B0', 'left', 800); ctx.restore();
          if (t > ws - 0.2) { const q = eob(seg(t, ws - 0.2, ws + 0.1)); ctx.save(); ctx.translate(0, 190); ctx.scale(q, q); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.roundRect(-210, -70, 420, 140, 24); ctx.fill(); flame(-140, 0, 1.2); T('Streak', -60, -24, 30, '#C9D1FF', 'left', 800); T(`${t > ws + 0.5 ? 12 : 11} din`, -60, 26, 46, '#fff', 'left'); ctx.restore(); } }
        else { const sh = eio(seg(t, wc + 0.2, wc + 0.8)); T('Ace My Exams', -130, -340, 38, '#fff', 'left'); T(t > wc + 0.2 ? 'Plan · adjusted' : 'Plan', -210, -270, 28, t > wc + 0.2 ? '#FFD43B' : '#C9D1FF', 'left', 700);
          for (let i = 0; i < 6; i++) { const y = -205 + i * 70; let lab = `Ch ${5 + i}`; if (i === 2) lab = t > wc ? 'missed' : 'Ch 7'; if (i > 2 && t > wc) lab = `Ch ${5 + i - 1}`;
            const dy = t > wc && i > 2 ? (1 - sh) * -70 : 0; ctx.fillStyle = i === 2 && t > wc ? 'rgba(255,107,90,0.35)' : 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.roundRect(-210, y - 28 + dy, 420, 56, 12); ctx.fill(); T(`Day ${i + 1}`, -185, y + dy, 26, '#C9D1FF', 'left', 800); T(lab, 185, y + dy, 28, i === 2 && t > wc ? '#FF9A8A' : '#fff', 'right', 800); }
          if (t > wad) { const q = eob(seg(t, wad, wad + 0.25)); ctx.save(); ctx.translate(0, 300); ctx.scale(q, q); ctx.fillStyle = '#3DE0B0'; ctx.beginPath(); ctx.roundRect(-150, -28, 300, 56, 28); ctx.fill(); T('ADJUSTED', 0, 2, 30, '#0E1530'); ctx.restore(); } }
      });
    } });
    cue(wg, 'thud', { gain: 0.4 }); cue(wg + 0.2, 'whoosh', { gain: 0.5 }); cue(Wd('Zeta', 8), 'sparkle', { dur: 0.8, gain: 0.6 }); cue(wm, 'pop'); cue(ws, 'ding', { gain: 0.5 }); cue(wc, 'thud', { gain: 0.5 }); cue(wad, 'ding'); }

  // 10 · next episode + SM40 till 7 Dec
  { const st = cut(10), wc = Wd('SM40', 10);
    add({ id: 'A10', at: st, note: 'PAPER TRAP #5 → KAL label, then SM40 coupon ticket "40% OFF · 7 DEC tak"', draw(lt, d, t) {
      paper(t); header(t);
      const p1 = eob(seg(lt, 0, 0.3)); ctx.save(); ctx.translate(540, 500); ctx.scale(p1, p1); ctx.rotate(-0.03); ctx.fillStyle = YEL; ctx.beginPath(); ctx.roundRect(-380, -70, 760, 140, 24); ctx.fill(); scrib(boxP(-380, -70, 760, 140), INK, 6, 1, 160); T('PAPER TRAP #5 → KAL', 0, 4, 56, INK); ctx.restore();
      if (t > wc - 0.2) { const p3 = eob(seg(t, wc - 0.2, wc + 0.15)); ctx.save(); ctx.translate(540, 900); ctx.scale(p3, p3); ctx.rotate(0.03); ctx.fillStyle = IND; ctx.beginPath(); ctx.roundRect(-400, -150, 800, 300, 30); ctx.fill();
        ctx.setLineDash([16, 14]); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(150, -150); ctx.lineTo(150, 150); ctx.stroke(); ctx.setLineDash([]);
        T('CODE', -120, -80, 40, '#C9D1FF'); T('SM40', -120, 10, 120, '#fff'); T('zetagalaxy.com', -120, 100, 34, '#3DE0B0', 'center', 800); T('40%', 275, -20, 86, YEL); T('OFF', 275, 60, 52, YEL); ctx.restore();
        T('7 DEC tak', 540, 1130, 52, RED, 'center', 900); }
    } });
    cue(st, 'slide', { gain: 0.5 }); cue(wc - 0.2, 'zip'); cue(wc, 'ding', { gain: 0.7 }); }

  // 11 · end: 50 or 48? (hard cut)
  { const st = cut(11);
    add({ id: 'A11', at: st, note: 'Golu holds up two answer chips 50 (red) / 48 (mint) + yellow bubble "Pehle kya bola tha?"; hard cut', draw(lt, d, t) {
      paper(t); header(t); golu(540, 560, 0.8, { t, mood: 'happy', armsUp: 1 });
      [['50', RED], ['48', MINT]].forEach(([s, c], i) => { const p = eob(seg(lt, 0.15 + i * 0.15, 0.45 + i * 0.15)); ctx.save(); ctx.translate(330 + i * 420, 920); ctx.scale(p, p); ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-170, -90, 340, 180, 40); ctx.fill(); T(s, 0, 6, 100, '#fff'); ctx.restore(); });
      bubble('Pehle kya bola tha?', 540, 1120, seg(lt, 0.5, 0.75), 760, YEL, INK, 50);
    } });
    cue(st, 'pop'); cue(st + 0.3, 'pop'); }

  return { shots: S, cues: CUES };
}
