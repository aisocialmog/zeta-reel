// PAPER TRAP #3 (Zeta main feed, 5 Dec 2026): Hinglish notebook-doodle brain-teaser. Pure 2D canvas (no 3D blit).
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
function header(t, k = 1) { // taped label top-left: PAPER TRAP #3 + Zeta badge
  ctx.save(); ctx.globalAlpha = k; ctx.translate(320, 300); ctx.rotate(-0.03);
  ctx.fillStyle = IND; ctx.beginPath(); ctx.roundRect(-190, -48, 380, 96, 18); ctx.fill(); T('PAPER TRAP #3', 0, 2, 44, '#fff');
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


// ── NEW HOOK for #3: a doodle chapter-train (engine + 8 coaches numbered 5..12) chugs onto the page on a U-shaped track ──
const CW = 140, CHT = 104, GAP = 26, ROW1 = 780, ROW2 = 1010;
// coach k (0..7) = chapter 5+k. Row 1 left->right after the engine: 5,6,7,8 ; row 2 right->left: 9,10,11,12
const coachXY = (k) => (k < 4 ? [316 + k * (CW + GAP) + CW / 2, ROW1] : [316 + (7 - k) * (CW + GAP) + CW / 2, ROW2]);
function coach(k, dx, dy, fill = '#FFFFFF', numCol = INK, bob = 0) {
  const [cx, cy] = coachXY(k); const x = cx + dx, y = cy + dy + bob; ctx.save();
  ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(x - CW / 2, y - CHT / 2, CW, CHT, 14); ctx.fill(); scrib(boxP(x - CW / 2, y - CHT / 2, CW, CHT), INK, 6, 1, 300 + k, 1.6);
  ctx.fillStyle = INK; [x - CW / 2 + 32, x + CW / 2 - 32].forEach((wx) => { ctx.beginPath(); ctx.arc(wx, y + CHT / 2 + 4, 14, 0, 7); ctx.fill(); });
  T(String(5 + k), x, y - 4, 58, numCol); ctx.restore();
}
// coupling between coach k and k+1 (7 of them)
function coupling(k, dx, dy, col = INK, w = 7) {
  const [ax, ay] = coachXY(k), [bx, by] = coachXY(k + 1);
  if (k === 3) { scrib([[ax + CW / 2 + dx, ay + dy], [ax + CW / 2 + 34 + dx, ay + dy], [bx + CW / 2 + 34 + dx, by + dy], [bx + CW / 2 + dx, by + dy]], col, w, 1, 320 + k, 1.2); return [ax + CW / 2 + 40 + dx, (ay + by) / 2 + dy]; }
  const x0 = k < 4 ? ax + CW / 2 : ax - CW / 2, x1 = k < 4 ? bx - CW / 2 : bx + CW / 2; scrib(lineP(x0 + dx, ay + dy, x1 + dx, by + dy, 6), col, w, 1, 320 + k, 1.2); return [(x0 + x1) / 2 + dx, ay + dy];
}
function engine(dx, dy, t, puff = 1) {
  const x = 210 + dx, y = ROW1 + dy; ctx.save(); ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(x - 75, y - 40, 150, 92, 14); ctx.fill(); ctx.fillStyle = IND; ctx.beginPath(); ctx.roundRect(x + 5, y - 95, 70, 70, 10); ctx.fill();
  ctx.fillStyle = INK; ctx.fillRect(x - 60, y - 90, 30, 52); scrib(boxP(x - 75, y - 40, 150, 92), INK, 6, 1, 330, 1.6); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x + 18, y - 82, 44, 36, 8); ctx.fill();
  ctx.fillStyle = INK; [x - 45, x + 45].forEach((wx) => { ctx.beginPath(); ctx.arc(wx, y + 56, 18, 0, 7); ctx.fill(); }); T('Z', x - 15, y + 6, 46, '#fff');
  for (let i = 0; i < 3; i++) { const a = ((t * 1.6 + i / 3) % 1); ctx.globalAlpha = (1 - a) * 0.8 * puff; ctx.fillStyle = '#C9CFE0'; ctx.beginPath(); ctx.arc(x - 45 - a * 40, y - 110 - a * 120, 18 + a * 30, 0, 7); ctx.fill(); }
  ctx.restore();
}
function track(dx, dy) { ctx.save(); ctx.globalAlpha = 0.5; scrib(lineP(120 + dx, ROW1 + 64 + dy, 980 + dx, ROW1 + 64 + dy, 20), '#8A90A8', 5, 1, 340, 1); scrib(lineP(300 + dx, ROW2 + 64 + dy, 980 + dx, ROW2 + 64 + dy, 20), '#8A90A8', 5, 1, 341, 1); ctx.restore(); }
function train(t, dx = 0, dy = 0, o = {}) {
  const { fills = [], nums = [], couple = null, puff = 1 } = o; track(dx, dy);
  for (let k = 0; k < 7; k++) coupling(k, dx, dy, couple && couple[k] ? couple[k] : INK, couple && couple[k] ? 11 : 7);
  engine(dx, dy, t, puff); for (let k = 0; k < 8; k++) coach(k, dx, dy, fills[k] || '#FFFFFF', nums[k] || INK, Math.sin(t * 14 + k) * (o.bob || 0));
}

export function buildShots() {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +Math.max(0, t).toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.05);
  const W = (i, k) => lineWords(i)[k].s;   // k-th word of line i (exact, avoids prefix clashes)
  const qCard = (k = 1) => { ctx.save(); ctx.globalAlpha = k; ctx.translate(540, 470); ctx.rotate(-0.012); ctx.fillStyle = '#FFFDF6'; ctx.beginPath(); ctx.roundRect(-430, -95, 860, 190, 24); ctx.fill(); scrib(boxP(-430, -95, 860, 190), INK, 6, 1, 41, 2);
    T('Chapter 5 se 12 tak', -400, -40, 50, INK, 'left'); T('Roz 1 chapter', -400, 30, 50, BLUE, 'left'); T('Din = ?', 400, -4, 64, IND, 'right'); ctx.restore(); };

  // 0 · HOOK: the chapter-train chugs in from the right, whistle puffs; 5 and 12 get circled
  { const st = cut(0), w5 = Wd('paanch', 0), w12 = Wd('barah', 0), wr = Wd('roz', 0);
    add({ id: 'A00', at: st, note: 'NEW HOOK: doodle chapter-train (Z engine + 8 coaches numbered 5..12 on a U-track) chugs in from the right with steam puffs; KITNE DIN? label; 5 and 12 circled', draw(lt, d, t) {
      paper(t); header(t);
      const inK = eo(seg(t, 0, 0.7)), dx = lerp(900, 0, inK);
      train(t, dx, 0, { bob: t < 0.8 ? 3 : 1.2, nums: [t > w5 ? RED : INK, , , , , , , t > w12 ? RED : INK] });
      T('KITNE DIN?', 540, 520, 96, IND, 'center', 900, -0.03); scrib(lineP(300, 590, 780, 580), RED, 8, eo(seg(t, 0.3, 0.6)), 401);
      if (t > w5) { const [x, y] = coachXY(0); scrib(circP(x, y, 96, 80), RED, 8, eo(seg(t, w5, w5 + 0.3)), 402); }
      if (t > w12) { const [x, y] = coachXY(7); scrib(circP(x, y, 96, 80), RED, 8, eo(seg(t, w12, w12 + 0.3)), 403); }
      if (t > wr) tagChip('ROZ 1 CHAPTER', 540, 1170, seg(t, wr, wr + 0.25), YEL, 58);
    } });
    cue(0.0, 'whoosh', { gain: 0.8 }); cue(0.05, 'zip', { gain: 0.5 }); cue(0.65, 'boing', { gain: 0.6 }); cue(w5, 'pop'); cue(w12, 'pop'); cue(wr, 'ding', { gain: 0.5 }); }

  // 1 · comment one number, 3-2-1
  { const st = cut(1), wc = Wd('comment', 1), cnt = [[5, '3'], [6, '2'], [7, '1']];
    add({ id: 'A01', at: st, note: 'question card + SIRF EK NUMBER pill + stopwatch 3-2-1', draw(lt, d, t) {
      paper(t); header(t); qCard();
      const p = eob(seg(t, wc - 0.1, wc + 0.2)); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.fillStyle = IND; ctx.beginPath(); ctx.roundRect(-300, -80, 600, 160, 80); ctx.fill(); T('SIRF EK NUMBER', 0, 4, 58, '#fff'); ctx.restore();
      let cur = null; cnt.forEach(([k, n]) => { const ws = W(1, k); if (t >= ws) cur = [n, ws]; });
      if (cur) { const k = eob(seg(t, cur[1], cur[1] + 0.25)); stopwatch(540, 1030, lerp(1.4, 1.05, k), (t - cur[1]) * 12); T(cur[0], 540, 1030, 110 * k, RED); }
    } });
    cue(wc, 'pop'); [5, 6, 7].forEach((k) => cue(W(1, k), 'tock', { gain: 1 })); }

  // 2 · Golu: "Easy! 12 minus 5, 7 din!"
  { const st = cut(2), we = Wd('Easy', 2), wm = Wd('minus', 2), ws = Wd('saat', 2);
    add({ id: 'A02', at: st, note: 'Golu arms up next to a mini train sketch; he writes 12 − 5 = 7 big; bubble Easy!', draw(lt, d, t) {
      paper(t); header(t); golu(300, 820, 1.05, { t, mood: 'happy', armsUp: 1 });
      bubble('Easy!', 300, 540, seg(t, we, we + 0.25), 300, '#fff', INK, 56);
      const row = (s, x, t0, col) => { if (t > t0) T(s, x, 1060, 120 * eob(seg(t, t0, t0 + 0.25)), col); };
      row('12', 640, wm - 0.3, INK); row('−', 750, wm, INK); row('5', 840, wm + 0.25, INK);
      if (t > ws) { T('= 7 DIN', 740, 1180, 96 * eob(seg(t, ws, ws + 0.25)), BLUE); }
      scrib(lineP(560, 1120, 920, 1120), INK, 6, eo(seg(t, ws - 0.1, ws + 0.1)), 410);
    } });
    cue(we, 'pop'); cue(wm, 'plop'); cue(ws, 'ding', { gain: 0.5 }); }

  // 3 · PHAS GAYE. dibbe gino. (train back, coaches pulse)
  { const st = cut(3), wp = Wd('Phas', 3), wd = Wd('Dibbe', 3);
    add({ id: 'A03', at: st, note: 'PHAS GAYE stamp; the train slides back in; DIBBE GINO arrow points at the coaches', draw(lt, d, t) {
      paper(t); header(t);
      train(t, lerp(-900, 0, eo(seg(t, st, st + 0.4))), 0, { bob: 1 });
      stamp('PHAS GAYE!', 540, 500, seg(t, wp + 0.05, wp + 0.3), RED, 100);
      if (t > wd) tagChip('DIBBE GINO', 540, 1165, seg(t, wd, wd + 0.25), YEL, 64);
    } });
    cue(wp, 'stamp'); cue(st, 'whoosh', { gain: 0.6 }); cue(wd, 'pop'); }

  // 4 · counting: each coach fills mint as its number is said; counter 1..8; AATH!
  { const st = cut(4), lw = lineWords(4), wA = lw[8].s;
    add({ id: 'A04', at: st, note: 'each coach turns mint as it is counted (5..12), big counter 1→8 above; AATH! stamp', draw(lt, d, t) {
      paper(t); header(t);
      let n = 0; for (let k = 0; k < 8; k++) if (t >= lw[k].s) n = k + 1;
      const fills = Array.from({ length: 8 }, (_, k) => (k < n ? MINT : '#FFFFFF')), nums = Array.from({ length: 8 }, (_, k) => (k < n ? '#fff' : INK));
      train(t, 0, 0, { fills, nums, bob: 0.6 });
      if (n > 0) { const k0 = lw[n - 1].s; T(String(n), 540, 500, 170 * lerp(0.6, 1, eob(seg(t, k0, k0 + 0.2))), MINT); T('DIBBE', 540, 610, 44, INK); }
      if (t > wA) stamp('AATH!', 540, 1150, seg(t, wA, wA + 0.25), MINT, 96, -0.06);
    } });
    for (let k = 0; k < 8; k++) cue(lw[k].s, 'pop', { gain: 0.55 + k * 0.04 }); cue(wA, 'ding'); cue(wA + 0.05, 'sparkle', { dur: 0.8 }); }

  // 5 · minus counts the gaps (couplings, 7), not the coaches (8): formula
  { const st = cut(5), wg = Wd('gap', 5), wf = Wd('Formula', 5), wpl = Wd('plus', 5);
    add({ id: 'A05', at: st, note: 'train shrinks up; the 7 couplings flash red with GAP = 7, coaches mint CHAPTER = 8; formula card aakhri − pehla + 1 = 12 − 5 + 1 = 8', draw(lt, d, t) {
      paper(t); header(t);
      const red = t > wg; ctx.save(); ctx.translate(540, 520); ctx.scale(0.72, 0.72); ctx.translate(-540, -900);
      train(t, 0, 0, { fills: Array(8).fill(MINT), nums: Array(8).fill('#fff'), couple: red ? Array(7).fill(RED) : null, bob: 0 });
      if (red) for (let k = 0; k < 7; k++) { if (t < wg + k * 0.08) continue; const [cx, cy] = coupling(k, 0, 0, RED, 11); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(cx, cy - 52, 32, 0, 7); ctx.fill(); T(String(k + 1), cx, cy - 50, 40, '#fff'); }
      ctx.restore();
      if (red) { tagChip('GAP = 7', 300, 850, seg(t, wg + 0.3, wg + 0.6), '#FFE3E5', 54); tagChip('CHAPTER = 8', 760, 850, seg(t, wg + 0.6, wg + 0.9), '#D8F6EA', 54); }
      if (t > wf - 0.1) { const p = eob(seg(t, wf - 0.1, wf + 0.2)); ctx.save(); ctx.translate(540, 1060); ctx.scale(p, p); ctx.rotate(-0.015); ctx.fillStyle = '#FFFDF6'; ctx.beginPath(); ctx.roundRect(-430, -110, 860, 220, 26); ctx.fill(); scrib(boxP(-430, -110, 860, 220), INK, 6, 1, 420, 2);
        T('aakhri − pehla + 1', 0, -45, 60, INK); if (t > wpl) T('12 − 5 + 1 = 8', 0, 50, 70, MINT); ctx.restore(); }
    } });
    cue(wg, 'thud', { gain: 0.6 }); cue(wg + 0.6, 'pop'); cue(wf - 0.1, 'slide', { gain: 0.5 }); cue(wpl, 'ding'); }

  // 6 · Golu: "mera plan ek din chhota pad jaata!"
  { const st = cut(6), wc = Wd('chhota', 6);
    add({ id: 'A06', at: st, note: 'Golu worried + sweating holds a 7-box plan strip; coach 12 left off the end with a red ?', draw(lt, d, t) {
      paper(t); header(t); golu(540, 620, 0.85, { t, mood: 'worried', sweat: 1 });
      for (let i = 0; i < 7; i++) { const x = 170 + i * 104, y = 1020, p = eob(seg(lt, 0.05 + i * 0.05, 0.3 + i * 0.05)); if (p <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = '#fff'; ctx.fillRect(-46, -46, 92, 92); scrib(boxP(-46, -46, 92, 92), INK, 5, 1, 430 + i, 1.2); T(`D${i + 1}`, 0, -18, 26, '#8A90A8'); T(String(5 + i), 0, 18, 40, INK); ctx.restore(); }
      if (t > wc - 0.2) { const p = eob(seg(t, wc - 0.2, wc + 0.1)); ctx.save(); ctx.translate(910, 1150); ctx.rotate(0.2 + Math.sin(t * 6) * 0.05); ctx.scale(p, p); ctx.fillStyle = '#FFE3E5'; ctx.fillRect(-50, -50, 100, 100); scrib(boxP(-50, -50, 100, 100), RED, 6, 1, 440, 1.4); T('12', 0, 0, 44, RED); ctx.restore(); T('?', 910, 1060, 70 * p, RED); }
    } });
    cue(st, 'boing', { gain: 0.4 }); cue(wc, 'thud', { gain: 0.5 }); }

  // 7 · mid CTA: comment TRAP + follow
  { const st = cut(7), wk = Wd('TRAP', 7), wcm = Wd('Comment', 7), wf = Wd('follow', 7);
    add({ id: 'A07', at: st, note: 'COMMENT "TRAP" button (free revision plan DM mein) + big FOLLOW button; Golu points', draw(lt, d, t) {
      paper(t); header(t); golu(250, 900, 0.7, { t, mood: 'happy', armsUp: 0 });
      if (t < wcm + 0.1) tagChip('FREE REVISION PLAN?', 540, 600, seg(lt, 0, 0.25), YEL, 56);
      const p1 = eob(seg(t, wcm - 0.1, wcm + 0.2)); ctx.save(); ctx.translate(540, 560); ctx.scale(p1, p1); ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-360, -85, 720, 170, 85); ctx.fill(); T('COMMENT "TRAP"', 0, 4, 66, '#fff'); ctx.restore();
      if (t > wk + 0.2) T('free revision plan → DM', 540, 700, 42, IND, 'center', 800);
      const p2 = eob(seg(t, wf - 0.1, wf + 0.2)); const s = p2 * (1 + 0.04 * Math.sin(t * 10)); ctx.save(); ctx.translate(640, 960); ctx.scale(s, s); ctx.fillStyle = BLUE; ctx.beginPath(); ctx.roundRect(-250, -75, 500, 150, 75); ctx.fill(); T('+ FOLLOW', 0, 4, 70, '#fff'); ctx.restore();
    } });
    cue(wcm - 0.1, 'pop'); cue(wk + 0.2, 'ding', { gain: 0.5 }); cue(wf, 'pop'); }

  // 8-9 · Zeta Ace My Exams (recreated UI): pick chapters 5..12 → 8-day plan; Day 3 missed → plan adjusts
  const phone = (x, y, draw) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.02); ctx.fillStyle = '#0B0E18'; ctx.beginPath(); ctx.roundRect(-270, -440, 540, 880, 64); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.roundRect(-246, -416, 492, 832, 48); ctx.clip(); ctx.fillStyle = '#0E1530'; ctx.fillRect(-246, -416, 492, 832); draw(); ctx.restore(); scrib(boxP(-270, -440, 540, 880), INK, 6, 1, 150, 1.5); ctx.restore(); };
  { const st = cut(8), wc = Wd('Chapters', 8), wp = Wd('plan', 8), wm = Wd('miss', 9), wa = Wd('adjust', 9);
    add({ id: 'A08', at: st, note: 'phone with recreated Zeta Ace My Exams: chapter chips 5..12 get ticked, then the 8-day plan; on "miss" Day 3 turns red and the days shift, ADJUSTED tag', draw(lt, d, t) {
      paper(t); header(t);
      phone(540, lerp(1250, 790, eo(seg(lt, 0, 0.3))), () => {
        ctx.fillStyle = '#3DE0B0'; ctx.beginPath(); ctx.roundRect(-210, -370, 60, 60, 14); ctx.fill(); T('Z', -180, -338, 40, '#0E1530'); T('Ace My Exams', -130, -340, 38, '#fff', 'left');
        if (t < wp) { T('Chapters chuno', -210, -270, 28, '#C9D1FF', 'left', 600);
          for (let k = 0; k < 8; k++) { const x = -150 + (k % 3) * 150, y = -180 + Math.floor(k / 3) * 110, on = t > wc + k * 0.1; ctx.fillStyle = on ? 'rgba(61,224,176,0.3)' : 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.roundRect(x - 62, y - 40, 124, 80, 18); ctx.fill(); T(`Ch ${5 + k}`, x, y, 30, '#fff', 'center', 800); } }
        else { const miss = t > wm, sh = eio(seg(t, wm + 0.2, wm + 0.8)); T(miss ? 'Plan · adjusted' : 'Plan · 8 din', -210, -270, 28, miss ? '#FFD43B' : '#C9D1FF', 'left', 700);
          for (let i = 0; i < 9; i++) { const y = -205 + i * 64; let dayLab, ch;
            if (!miss || i < 2) { if (i > 7) continue; dayLab = `Day ${i + 1}`; ch = `Ch ${5 + i}`; }
            else if (i === 2) { dayLab = 'Day 3'; ch = 'missed'; }
            else { dayLab = `Day ${i + 1}`; ch = `Ch ${5 + i - 1}`; }
            const p = eo(seg(t, wp + i * 0.06, wp + i * 0.06 + 0.25)); if (p <= 0) continue; const dy = miss && i > 2 ? (1 - sh) * -64 : 0;
            ctx.save(); ctx.globalAlpha = p; ctx.fillStyle = miss && i === 2 ? 'rgba(255,107,90,0.35)' : 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.roundRect(-210, y - 26 + dy, 420, 52, 12); ctx.fill(); T(dayLab, -185, y + dy, 26, '#C9D1FF', 'left', 800); T(ch, 185, y + dy, 28, miss && i === 2 ? '#FF9A8A' : '#fff', 'right', 800); ctx.restore(); }
          if (t > wa) { const q = eob(seg(t, wa, wa + 0.25)); ctx.save(); ctx.translate(0, 375); ctx.scale(q, q); ctx.fillStyle = '#3DE0B0'; ctx.beginPath(); ctx.roundRect(-150, -26, 300, 52, 26); ctx.fill(); T('ADJUSTED ✓', 0, 2, 28, '#0E1530'); ctx.restore(); } }
      });
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(Wd('Zeta', 8), 'sparkle', { dur: 0.8, gain: 0.6 }); for (let k = 0; k < 8; k++) cue(wc + k * 0.1, 'pop', { gain: 0.35 }); cue(wp, 'slide', { gain: 0.5 }); cue(wm, 'thud', { gain: 0.5 }); cue(wa, 'ding'); }

  // 10 · next episode + SM40 till 7 Dec
  { const st = cut(10), wc = Wd('SM40', 10);
    add({ id: 'A10', at: st, note: 'PAPER TRAP #4 → KAL label, then SM40 coupon ticket "40% OFF · 7 DEC tak"', draw(lt, d, t) {
      paper(t); header(t);
      const p1 = eob(seg(lt, 0, 0.3)); ctx.save(); ctx.translate(540, 500); ctx.scale(p1, p1); ctx.rotate(-0.03); ctx.fillStyle = YEL; ctx.beginPath(); ctx.roundRect(-380, -70, 760, 140, 24); ctx.fill(); scrib(boxP(-380, -70, 760, 140), INK, 6, 1, 160); T('PAPER TRAP #4 → KAL', 0, 4, 56, INK); ctx.restore();
      if (t > wc - 0.2) { const p3 = eob(seg(t, wc - 0.2, wc + 0.15)); ctx.save(); ctx.translate(540, 900); ctx.scale(p3, p3); ctx.rotate(0.03); ctx.fillStyle = IND; ctx.beginPath(); ctx.roundRect(-400, -150, 800, 300, 30); ctx.fill();
        ctx.setLineDash([16, 14]); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(150, -150); ctx.lineTo(150, 150); ctx.stroke(); ctx.setLineDash([]);
        T('CODE', -120, -80, 40, '#C9D1FF'); T('SM40', -120, 10, 120, '#fff'); T('zetagalaxy.com', -120, 100, 34, '#3DE0B0', 'center', 800); T('40%', 275, -20, 86, YEL); T('OFF', 275, 60, 52, YEL); ctx.restore();
        T('7 DEC tak', 540, 1130, 52, RED, 'center', 900); }
    } });
    cue(st, 'slide', { gain: 0.5 }); cue(wc - 0.2, 'zip'); cue(wc, 'ding', { gain: 0.7 }); }

  // 11 · end: 7 or 8? (hard cut)
  { const st = cut(11);
    add({ id: 'A11', at: st, note: 'Golu holds up two answer chips 7 (red) / 8 (mint) + yellow bubble "Pehle kya bola tha?"; hard cut', draw(lt, d, t) {
      paper(t); header(t); golu(540, 560, 0.8, { t, mood: 'happy', armsUp: 1 });
      [['7 DIN', RED], ['8 DIN', MINT]].forEach(([s, c], i) => { const p = eob(seg(lt, 0.15 + i * 0.15, 0.45 + i * 0.15)); ctx.save(); ctx.translate(330 + i * 420, 960); ctx.scale(p, p); ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-170, -90, 340, 180, 40); ctx.fill(); T(s, 0, 6, 90, '#fff'); ctx.restore(); });
      T('Dost ko bhejo jo 7 bolega', 540, 1072, 46, IND, 'center', 800); bubble('Pehle kya bola tha?', 540, 1155, seg(lt, 0.5, 0.75), 760, YEL, INK, 50);
    } });
    cue(st, 'pop'); cue(st + 0.3, 'pop'); }

  return { shots: S, cues: CUES };
}
