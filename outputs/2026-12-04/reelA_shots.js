// PAPER TRAP #2 (Zeta main feed, 4 Dec 2026): Hinglish notebook-doodle brain-teaser. Pure 2D canvas (no 3D blit).
import { L, Le, Wd } from './core/timing.js';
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
function header(t, k = 1) { // taped label top-left: PAPER TRAP #2 + Zeta badge
  ctx.save(); ctx.globalAlpha = k; ctx.translate(320, 300); ctx.rotate(-0.03);
  ctx.fillStyle = IND; ctx.beginPath(); ctx.roundRect(-190, -48, 380, 96, 18); ctx.fill(); T('PAPER TRAP #2', 0, 2, 44, '#fff');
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

// fishing hook with a dangling price-tag bait (NEW HOOK for #2)
function fishHook(x, y, sw, tag = '₹10', tagCol = YEL, k = 1) {
  ctx.save(); ctx.globalAlpha = k; scrib(lineP(x, -20, x, y - 90, 30), INK, 6, 1, 201, 1.2);
  ctx.translate(x, y - 90); ctx.rotate(sw);
  ctx.strokeStyle = '#7C8597'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 150); ctx.arc(-50, 150, 50, 0, Math.PI * 0.95); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 150); ctx.arc(-50, 150, 58, 0, Math.PI * 0.95); ctx.stroke();
  ctx.fillStyle = '#7C8597'; ctx.beginPath(); ctx.moveTo(-104, 140); ctx.lineTo(-128, 108); ctx.lineTo(-92, 122); ctx.fill();
  ctx.translate(-20, 250); ctx.rotate(-sw * 1.6); ctx.fillStyle = tagCol; ctx.beginPath(); ctx.moveTo(-110, -50); ctx.lineTo(80, -50); ctx.lineTo(130, 0); ctx.lineTo(80, 50); ctx.lineTo(-110, 50); ctx.closePath(); ctx.fill(); scrib([[-110, -50], [80, -50], [130, 0], [80, 50], [-110, 50], [-110, -50]], INK, 6, 1, 202, 1.2);
  ctx.fillStyle = PAPER; ctx.beginPath(); ctx.arc(85, 0, 12, 0, 7); ctx.fill(); T(tag, -12, 4, 64, INK);
  ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.6 + 0.4 * Math.sin(sw * 30); [[-80, -30], [40, 30]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a, b, 7, 0, 7); ctx.fill(); });
  ctx.restore();
}
function pen(x, y, s, rot = 0.5) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = BLUE; ctx.beginPath(); ctx.roundRect(-150, -22, 260, 44, 14); ctx.fill(); ctx.fillStyle = '#F4D7A8'; ctx.beginPath(); ctx.moveTo(110, -22); ctx.lineTo(170, 0); ctx.lineTo(110, 22); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(152, -7); ctx.lineTo(170, 0); ctx.lineTo(152, 7); ctx.fill(); ctx.fillStyle = '#C9D0DC'; ctx.fillRect(-120, -32, 90, 12); scrib(boxP(-150, -22, 260, 44), INK, 5, 1, 211, 1.2); ctx.restore(); }
function gbox(x, y, s, rot = -0.06) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = '#2E9E6B'; ctx.beginPath(); ctx.roundRect(-170, -100, 340, 200, 16); ctx.fill(); ctx.fillStyle = '#E8F7EF'; ctx.beginPath(); ctx.roundRect(-140, -70, 280, 90, 10); ctx.fill(); T('GEOMETRY', 0, -40, 34, INK); T('BOX', 0, -2, 30, INK); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-120, 70); ctx.lineTo(-40, 40); ctx.lineTo(-40, 70); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.arc(80, 70, 34, Math.PI, 0); ctx.stroke(); scrib(boxP(-170, -100, 340, 200), INK, 6, 1, 212, 1.4); ctx.restore(); }
function tagChip(s, x, y, p, bg = YEL, size = 58) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const k = eob(clamp(p)); ctx.scale(k, k); ctx.font = font(size); const w = ctx.measureText(s).width + 50; ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -size * 0.75, w, size * 1.5, 18); ctx.fill(); scrib(boxP(-w / 2, -size * 0.75, w, size * 1.5), INK, 5, 1, 220 + size, 1.3); T(s, 0, 3, size, INK); ctx.restore(); }
function stopwatch(x, y, s, a, col = RED) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 120, 0, 7); ctx.fill(); scrib(circP(0, 0, 120, 120), INK, 9, 1, 231); ctx.fillStyle = INK; ctx.fillRect(-22, -160, 44, 34); ctx.fillRect(-40, -176, 80, 20);
  for (let i = 0; i < 12; i++) { const b = i / 12 * 6.283; ctx.fillRect(Math.cos(b) * 96 - 4, Math.sin(b) * 96 - 4, 8, 8); }
  ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * 90, -Math.cos(a) * 90); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill(); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +Math.max(0, t).toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.05);
  const qCard = (k = 1) => { // the question, pinned at top during the puzzle
    ctx.save(); ctx.globalAlpha = k; ctx.translate(540, 470); ctx.rotate(-0.012); ctx.fillStyle = '#FFFDF6'; ctx.beginPath(); ctx.roundRect(-430, -95, 860, 190, 24); ctx.fill(); scrib(boxP(-430, -95, 860, 190), INK, 6, 1, 41, 2);
    T('Pen + Box = ₹110', -400, -40, 50, INK, 'left'); T('Box = Pen + ₹100', -400, 30, 50, RED, 'left'); T('Pen = ?', 400, -4, 64, IND, 'right'); ctx.restore(); };

  // 0 · HOOK: a doodle fishing hook drops onto the page with a shiny ₹10 bait tag
  { const st = cut(0), wp = Wd('Pen', 0), we = Wd('ek', 0);
    add({ id: 'A00', at: st, note: 'NEW HOOK: doodle fishing hook drops from the top with a glinting ₹10 bait tag, swings; pen + geometry box doodles pop in, "= ₹110"', draw(lt, d, t) {
      paper(t); header(t);
      const drop = eob(seg(t, -0.2, 0.3)), sw = Math.sin(t * 3.2) * 0.22 * (1 - seg(t, 0.3, 3)) + Math.sin(t * 2) * 0.05;
      fishHook(560, lerp(-300, 620, drop), sw, '₹?');
      stopwatch(870, 470, 0.55, t * 6.283 / 1.0);
      if (t > wp + 0.1) pen(330, 1020, 1.0 * eob(seg(t, wp + 0.1, wp + 0.4)), -0.25);
      if (t > Wd('geometry', 0)) gbox(760, 1040, 0.95 * eob(seg(t, Wd('geometry', 0), Wd('geometry', 0) + 0.3)));
      if (t > Wd('kitne', 0)) T('PEN = ?', 300, 470, 72, IND, 'center', 900, -0.04);
      if (t > we - 0.1) tagChip('PEN + BOX = ₹110', 540, 1165, seg(t, we - 0.1, we + 0.2), YEL, 62);
    } });
    cue(0.02, 'zip', { gain: 0.6 }); cue(0.33, 'boing', { gain: 0.8 }); cue(0.4, 'sparkle', { dur: 0.6, gain: 0.5 }); cue(wp, 'pop'); cue(wp + 0.3, 'plop'); cue(we, 'ding', { gain: 0.5 }); }

  // 1 · box costs ₹100 more than the pen; pen = ?
  { const st = cut(1), wm = Wd('mehnga', 1), wk = Le(1) - 0.3;
    add({ id: 'A01', at: st, note: 'scale doodle: box side heavier, "+₹100" arrow from pen to box; PEN = ? with pulsing ?', draw(lt, d, t) {
      paper(t); header(t);
      const tilt = 0.16 * eio(seg(t, st + 0.3, wm)); ctx.save(); ctx.translate(540, 880); scrib(lineP(0, 0, 0, 320), INK, 10, 1, 241); ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(-90, 330); ctx.lineTo(90, 330); ctx.lineTo(0, 290); ctx.fill(); ctx.rotate(tilt); scrib(lineP(-360, 0, 360, 0), INK, 10, 1, 242); ctx.restore();
      const ly = 880 - Math.sin(tilt) * 300, ry = 880 + Math.sin(tilt) * 300;
      pen(230, ly - 70, 0.8, 0); gbox(850, ry - 110, 0.75, 0);
      if (t > wm - 0.4) { scrib([[300, ly - 180], [540, ly - 320], [780, ry - 260]], RED, 9, eo(seg(t, wm - 0.4, wm)), 243); tagChip('+ ₹100', 560, 560, seg(t, wm - 0.1, wm + 0.2), '#FFE3E5', 64); }
      if (t > wk) T('PEN = ?', 540 + Math.sin(t * 10) * 4, 1150, 100, IND);
    } });
    cue(st, 'slide', { gain: 0.5 }); cue(wm - 0.1, 'thud', { gain: 0.6 }); cue(wk, 'boing', { gain: 0.6 }); }

  // 2 · comment your answer, 3-2-1 (stopwatch countdown)
  { const st = cut(2), nums = [['Teen', '3'], ['do', '2'], ['ek', '1']];
    add({ id: 'A02', at: st, note: 'question card + COMMENT KARO pill + stopwatch countdown 3-2-1', draw(lt, d, t) {
      paper(t); header(t); qCard();
      const wc = Wd('comment', 2); const p = eob(seg(t, wc - 0.1, wc + 0.2)); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.fillStyle = IND; ctx.beginPath(); ctx.roundRect(-300, -80, 600, 160, 80); ctx.fill(); T('SIRF EK NUMBER', 0, 4, 58, '#fff'); ctx.restore();
      let cur = null; nums.forEach(([w, n]) => { const ws = Wd(w, 2); if (t >= ws) cur = [n, ws]; });
      if (cur) { const k = eob(seg(t, cur[1], cur[1] + 0.25)); stopwatch(540, 1030, lerp(1.4, 1.05, k), (t - cur[1]) * 12); T(cur[0], 540, 1030, 110 * k, RED); }
    } });
    cue(Wd('comment', 2), 'pop'); ['Teen', 'do', 'ek'].forEach((w) => cue(Wd(w, 2), 'tock', { gain: 1 })); }

  // 3 · Golu bites the bait: "Easy! ₹10"
  { const st = cut(3), we = Wd('Easy', 3), wd = Wd('das', 3);
    add({ id: 'A03', at: st, note: 'Golu arms up, shouts ₹10; the hook swings in and its ₹10 bait tag hooks onto his cap', draw(lt, d, t) {
      paper(t); header(t);
      const grab = eo(seg(t, wd, wd + 0.4)); golu(540, 880 - grab * 40, 1.3, { t, mood: 'happy', armsUp: 1 });
      fishHook(lerp(820, 600, grab), lerp(520, 610, grab), Math.sin(t * 4) * 0.15 * (1 - grab), '₹10', YEL);
      bubble('Easy! Pen = ₹10!', 540, 1140, seg(t, we, we + 0.25), 640, '#fff', INK, 52);
    } });
    cue(we, 'pop'); cue(wd + 0.2, 'boing', { gain: 0.6 }); }

  // 4 · check: 10 + 110 = 120, not 110 → PHAS GAYE
  { const st = cut(4), wp = Wd('Phas', 4), wb = Wd('box', 4), wt = Wd('Total', 4), w120 = Wd('bees', 4);
    add({ id: 'A04', at: st, note: 'hook YANKS Golu up off the page (PHAS GAYE stamp); handwritten check 10 + 110 = 120 ≠ 110 crossed red', draw(lt, d, t) {
      paper(t); header(t);
      const yank = eio(seg(t, wp, wp + 0.5)); if (yank < 1) { golu(540, lerp(880, -400, yank), 0.9, { t, mood: 'shock' }); }
      stamp('PHAS GAYE!', 540, 560, seg(t, wp + 0.1, wp + 0.35), RED, 100);
      const row = (s, y, t0, col = INK) => { const p = seg(t, t0, t0 + 0.3); if (p <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(150, y - 70, 860 * eo(p), 140); ctx.clip(); T(s, 180, y, 76, col, 'left', 800); ctx.restore(); };
      row('Pen = ₹10', 760, wp + 0.6); row('Box = ₹110', 880, wb); row('Total = ₹120', 1020, wt, RED);
      if (t > w120) { T('≠ ₹110', 880, 1150, 70, RED, 'center', 900); scrib(lineP(170, 1060, 760, 980), RED, 16, eo(seg(t, w120, w120 + 0.2)), 251); }
    } });
    cue(wp, 'zip', { gain: 0.9 }); cue(wp + 0.1, 'stamp'); cue(wb, 'pop'); cue(wt, 'pop'); cue(w120, 'thud', { gain: 0.7 }); }

  // 5 · real answer: ₹5
  { const st = cut(5), w5 = Wd('paanch', 5), wb = Wd('Box', 5), wt = Wd('Total', 5), wf = Wd('farak', 5);
    add({ id: 'A05', at: st, note: 'handwritten solution: Pen ₹5, Box ₹105, total ₹110 tick, farak ₹100 tick; ₹5 circled mint + sparkles', draw(lt, d, t) {
      paper(t); header(t);
      if (t > w5) { T('Pen = ₹5', 540, 560, 130, MINT, 'center', 900, -0.03); scrib(circP(540, 560, 330, 110), MINT, 12, eo(seg(t, w5 + 0.05, w5 + 0.45)), 261);
        for (let i = 0; i < 8; i++) { const a = i * 0.785 + t * 2, r = 380 + Math.sin(t * 8 + i) * 14; ctx.fillStyle = YEL; ctx.beginPath(); ctx.arc(540 + Math.cos(a) * r, 560 + Math.sin(a) * r * 0.42, 11, 0, 7); ctx.fill(); } }
      const row = (s, y, t0, ok) => { const p = seg(t, t0, t0 + 0.3); if (p <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(150, y - 70, 860 * eo(p), 140); ctx.clip(); T(s, 170, y, 58, INK, 'left', 800); ctx.restore(); if (ok && p >= 1) { ctx.save(); ctx.fillStyle = MINT; ctx.beginPath(); ctx.arc(930, y, 40, 0, 7); ctx.fill(); scrib([[910, y + 2], [925, y + 18], [952, y - 16]], '#fff', 9, 1, 262 + y); ctx.restore(); } };
      row('Box = 5 + 100 = ₹105', 820, wb, 1); row('Total = 5 + 105 = ₹110', 960, wt, 1); row('Farak = 105 − 5 = ₹100', 1100, wf, 1);
    } });
    cue(w5, 'ding'); cue(w5 + 0.05, 'sparkle', { dur: 1 }); cue(wb, 'pop'); cue(wt + 0.3, 'pop'); cue(wf + 0.3, 'pop'); }

  // 6 · the trap is speed, not maths
  { const st = cut(6), wj = Wd('Jaldi', 6);
    add({ id: 'A06', at: st, note: 'a giant doodle stopwatch races on a darkening page; MATHS crossed, JALDI glows red', draw(lt, d, t) {
      paper(t, 0.75 * eo(seg(lt, 0, 0.4))); header(t);
      stopwatch(540, 820, 1.7, t * 9);
      T('MATHS', 540, 480, 90, '#E9E2D0'); if (lt > 0.5) scrib(lineP(330, 500, 750, 460), RED, 16, eo(seg(lt, 0.5, 0.7)), 271);
      if (t > wj) { ctx.save(); ctx.shadowColor = RED; ctx.shadowBlur = 40 * (0.7 + 0.3 * Math.sin(t * 9)); T('JALDI = TRAP', 540, 1150, 110, RED, 'center', 900, -0.03); ctx.restore(); }
    } });
    cue(st, 'inhale', { gain: 0.5 }); cue(st + 0.5, 'zip', { gain: 0.5 }); cue(wj, 'heartbeat'); }

  // 7 · Golu: "par mujhe toh pakka lag raha tha!"
  { const st = cut(7), wp = Wd('pakka', 7);
    add({ id: 'A07', at: st, note: 'Golu dangling upside-down from the hook line, sweating; "100% PAKKA" confidence bar cracks', draw(lt, d, t) {
      paper(t); header(t);
      ctx.save(); ctx.translate(540, 760); ctx.rotate(Math.PI + Math.sin(t * 3) * 0.12); golu(0, 0, 1.05, { t, mood: 'worried', sweat: 1 }); ctx.restore();
      scrib(lineP(540, -20, 540, 640), INK, 6, 1, 281, 1.2);
      bubble('Pakka lag raha tha!', 540, 1120, seg(lt, 0.05, 0.3), 700, '#fff', INK, 50);
      if (t > wp) { ctx.save(); ctx.translate(540, 430); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-300, -45, 600, 90, 20); ctx.fill(); ctx.fillStyle = MINT; ctx.fillRect(-290, -35, 580 * (1 - 0.7 * seg(t, wp + 0.3, wp + 0.8)), 70); scrib(boxP(-300, -45, 600, 90), INK, 5, 1, 282); T('CONFIDENCE', 0, -80, 34, INK);
        if (t > wp + 0.3) scrib([[-20, -45], [10, -10], [-15, 15], [20, 45]], RED, 8, 1, 283); ctx.restore(); }
    } });
    cue(st, 'boing', { gain: 0.4 }); cue(Wd('pakka', 7) + 0.3, 'thud', { gain: 0.5 }); }

  // 8 · board paper: easy-looking questions → silly mistakes
  { const st = cut(8), wa = Wd('aasaan', 8), ws = Wd('silly', 8);
    add({ id: 'A08', at: st, note: 'board paper doodle; Q3 tagged (easy) gets a red SILLY MISTAKE stamp', draw(lt, d, t) {
      paper(t); header(t);
      const p = eob(seg(lt, 0, 0.3)); ctx.save(); ctx.translate(540, 760); ctx.scale(p, p); ctx.rotate(0.02); ctx.fillStyle = '#fff'; ctx.fillRect(-330, -300, 660, 600); scrib(boxP(-330, -300, 660, 600), INK, 6, 1, 291);
      T('BOARD EXAM 2027', 0, -245, 40, INK); scrib(lineP(-290, -210, 290, -210), INK, 4, 1, 292);
      ['Q1.', 'Q2.', 'Q3.'].forEach((q, i) => { const y = -140 + i * 150; T(q, -280, y, 46, i === 2 ? RED : INK, 'left'); for (let j = 0; j < 2; j++) scrib(lineP(-190, y + j * 50, 260 - j * 80, y + j * 50), '#8A90A8', 6, 1, 293 + i * 3 + j); });
      if (t > wa) { ctx.fillStyle = YEL; ctx.beginPath(); ctx.roundRect(110, 120, 170, 60, 14); ctx.fill(); T('(easy)', 195, 152, 34, INK); scrib(circP(-50, 185, 280, 80), RED, 7, eo(seg(t, wa, wa + 0.4)), 299); }
      ctx.restore();
      stamp('SILLY MISTAKE', 540, 1150, seg(t, ws, ws + 0.25), RED, 62, -0.05);
    } });
    cue(st, 'slide', { gain: 0.5 }); cue(wa, 'pop'); cue(ws, 'stamp', { gain: 0.8 }); }

  // 9 · mid CTA: comment TRAP + follow
  { const st = cut(9), wk = Wd('karo', 9), wf = Wd('follow', 9);
    add({ id: 'A09', at: st, note: 'COMMENT "TRAP" button (free practice plan DM mein) + big FOLLOW button pulse; Golu points', draw(lt, d, t) {
      paper(t); header(t); golu(250, 900, 0.7, { t, mood: 'happy', armsUp: 0 });
      const p1 = eob(seg(t, wk - 0.15, wk + 0.15)); ctx.save(); ctx.translate(540, 560); ctx.scale(p1, p1); ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-360, -85, 720, 170, 85); ctx.fill(); T('COMMENT "TRAP"', 0, 4, 66, '#fff'); ctx.restore();
      if (t > wk + 0.3) T('free practice plan → DM', 540, 700, 42, IND, 'center', 800);
      const p2 = eob(seg(t, wf - 0.1, wf + 0.2)); ctx.save(); ctx.translate(640, 960); ctx.scale(p2 * (1 + 0.04 * Math.sin(t * 10)), p2 * (1 + 0.04 * Math.sin(t * 10))); ctx.fillStyle = BLUE; ctx.beginPath(); ctx.roundRect(-250, -75, 500, 150, 75); ctx.fill(); T('+ FOLLOW', 0, 4, 70, '#fff'); ctx.restore();
    } });
    cue(wk - 0.15, 'pop'); cue(wk + 0.3, 'ding', { gain: 0.5 }); cue(wf, 'pop'); }

  // 10 · Zeta Mock Test (recreated UI)
  const phone = (x, y, draw) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.02); ctx.fillStyle = '#0B0E18'; ctx.beginPath(); ctx.roundRect(-270, -440, 540, 880, 64); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.roundRect(-246, -416, 492, 832, 48); ctx.clip(); ctx.fillStyle = '#0E1530'; ctx.fillRect(-246, -416, 492, 832); draw(); ctx.restore(); scrib(boxP(-270, -440, 540, 880), INK, 6, 1, 150, 1.5); ctx.restore(); };
  { const st = cut(10), wz = Wd('Zeta', 10), wp = Wd('paper', 10), wg = Wd('galti', 10);
    add({ id: 'A10', at: st, note: 'phone with recreated Zeta Mock Test: design your paper (MCQ / True-False / Fill / Match, difficulty), then "Weak spot" card', draw(lt, d, t) {
      paper(t); header(t);
      phone(540, lerp(1250, 790, eo(seg(lt, 0, 0.3))), () => {
        ctx.fillStyle = '#3DE0B0'; ctx.beginPath(); ctx.roundRect(-210, -370, 60, 60, 14); ctx.fill(); T('Z', -180, -338, 40, '#0E1530'); T('Mock Test', -130, -340, 40, '#fff', 'left');
        T('Apna paper design karo', -210, -275, 28, '#C9D1FF', 'left', 600);
        [['MCQ', 1], ['True / False', 1], ['Fill blanks', 0], ['Match', 1]].forEach(([s, on], i) => { const y = -200 + i * 78, p = eo(seg(t, wp - 0.3 + i * 0.12, wp + i * 0.12)); ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * p; ctx.fillStyle = on && p > 0.9 ? 'rgba(61,224,176,0.28)' : 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.roundRect(-210, y - 32, 420, 64, 16); ctx.fill(); T(s, -180, y, 28, '#fff', 'left', 700); if (on && p > 0.9) T('✓', 180, y, 34, '#3DE0B0', 'right'); ctx.restore(); });
        T('Difficulty', -210, 125, 26, '#9AA3BF', 'left', 700); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(-210, 160, 420, 12); ctx.fillStyle = '#FF6B5A'; ctx.fillRect(-210, 160, 420 * lerp(0.3, 0.75, seg(t, wp, wp + 0.8)), 12);
        if (t > wg - 0.1) { const p = eob(seg(t, wg - 0.1, wg + 0.25)); ctx.save(); ctx.translate(0, 290); ctx.scale(p, p); ctx.fillStyle = 'rgba(255,107,90,0.3)'; ctx.beginPath(); ctx.roundRect(-210, -70, 420, 140, 20); ctx.fill(); T('Weak spot', -180, -30, 26, '#FF9A8A', 'left', 800); T('Linear Equations', -180, 20, 34, '#fff', 'left', 800); ctx.restore(); }
      });
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(wz, 'sparkle', { dur: 0.8, gain: 0.6 }); cue(wp, 'pop'); cue(wg, 'ding'); }

  // 11 · next episode + SM40 till 7 Dec
  { const st = cut(11), wc = Wd('SM40', 11);
    add({ id: 'A11', at: st, note: 'PAPER TRAP #3 → KAL label, then SM40 coupon ticket "40% OFF · 7 DEC tak"', draw(lt, d, t) {
      paper(t); header(t);
      const p1 = eob(seg(lt, 0, 0.3)); ctx.save(); ctx.translate(540, 500); ctx.scale(p1, p1); ctx.rotate(-0.03); ctx.fillStyle = YEL; ctx.beginPath(); ctx.roundRect(-380, -70, 760, 140, 24); ctx.fill(); scrib(boxP(-380, -70, 760, 140), INK, 6, 1, 160); T('PAPER TRAP #3 → KAL', 0, 4, 56, INK); ctx.restore();
      if (t > wc - 0.2) { const p3 = eob(seg(t, wc - 0.2, wc + 0.15)); ctx.save(); ctx.translate(540, 900); ctx.scale(p3, p3); ctx.rotate(0.03); ctx.fillStyle = IND; ctx.beginPath(); ctx.roundRect(-400, -150, 800, 300, 30); ctx.fill();
        ctx.setLineDash([16, 14]); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(150, -150); ctx.lineTo(150, 150); ctx.stroke(); ctx.setLineDash([]);
        T('CODE', -120, -80, 40, '#C9D1FF'); T('SM40', -120, 10, 120, '#fff'); T('zetagalaxy.com', -120, 100, 34, '#3DE0B0', 'center', 800); T('40%', 275, -20, 86, YEL); T('OFF', 275, 60, 52, YEL); ctx.restore();
        T('7 DEC tak', 540, 1130, 52, RED, 'center', 900); }
    } });
    cue(st, 'slide', { gain: 0.5 }); cue(wc - 0.2, 'zip'); cue(wc, 'ding', { gain: 0.7 }); }

  // 12 · end: ₹10 or ₹5? (hard cut)
  { const st = cut(12);
    add({ id: 'A12', at: st, note: 'Golu holds up two answer chips ₹10 (red) / ₹5 (mint) + yellow bubble "Pehle kya bola tha?", hard cut', draw(lt, d, t) {
      paper(t); header(t); golu(540, 560, 0.8, { t, mood: 'happy', armsUp: 1 });
      [['₹10', RED], ['₹5', MINT]].forEach(([s, c], i) => { const p = eob(seg(lt, 0.15 + i * 0.15, 0.45 + i * 0.15)); ctx.save(); ctx.translate(330 + i * 420, 960); ctx.scale(p, p); ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-150, -90, 300, 180, 40); ctx.fill(); T(s, 0, 6, 110, '#fff'); ctx.restore(); });
      T('Dost ko bhejo jo ₹10 bolega', 540, 1076, 36, IND, 'center', 800); bubble('Pehle kya bola tha?', 540, 1155, seg(lt, 0.5, 0.75), 760, YEL, INK, 50);
    } });
    cue(st, 'pop'); cue(st + 0.3, 'pop'); }

  return { shots: S, cues: CUES };
}
