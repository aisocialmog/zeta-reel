// PAPER TRAP #1 (Zeta main feed + notes page): Hinglish notebook-doodle brain-teaser. Pure 2D canvas (no 3D blit).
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
function header(t, k = 1) { // taped label top-left: PAPER TRAP #1 + Zeta badge
  ctx.save(); ctx.globalAlpha = k; ctx.translate(320, 300); ctx.rotate(-0.03);
  ctx.fillStyle = IND; ctx.beginPath(); ctx.roundRect(-190, -48, 380, 96, 18); ctx.fill(); T('PAPER TRAP #1', 0, 2, 44, '#fff');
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

export function buildShots() {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +Math.max(0, t).toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.05);
  const qCard = (t, k = 1) => { // the question, pinned at top for the puzzle part
    ctx.save(); ctx.globalAlpha = k; ctx.translate(540, 470); ctx.rotate(-0.012); ctx.fillStyle = '#FFFDF6'; ctx.beginPath(); ctx.roundRect(-430, -95, 860, 190, 24); ctx.fill(); scrib(boxP(-430, -95, 860, 190), INK, 6, 1, 41, 2);
    T('Roz +2 chapter', -400, -40, 50, INK, 'left'); T('Har 3rd din −1', -400, 30, 50, RED, 'left'); T('30 din = ?', 400, -4, 64, IND, 'right'); ctx.restore(); };

  // 0 · HOOK: a doodled bear-trap snaps shut on the page + stamp
  { const st = cut(0), snap = 0.32;
    add({ id: 'A00', at: st, note: 'NEW HOOK: doodle bear-trap SNAPS shut, ink splat, PAPER TRAP stamp', draw(lt, d, t) {
      const shake = t > snap && t < snap + 0.25 ? Math.sin(t * 90) * 14 * (1 - seg(t, snap, snap + 0.25)) : 0; ctx.translate(shake, 0);
      paper(t); header(t, seg(t, 0.5, 0.8));
      const close = eio(seg(t, 0.12, snap)), cx = 540, cy = 820, jaw = lerp(1.0, 0.0, close);
      ctx.save(); ctx.translate(cx, cy);
      ctx.fillStyle = '#8B95A8'; ctx.beginPath(); ctx.ellipse(0, 150, 300, 46, 0, 0, 7); ctx.fill(); scrib(circP(0, 150, 300, 46), INK, 7, 1, 50);
      [-1, 1].forEach((sd) => { ctx.save(); ctx.translate(0, 140); ctx.rotate(sd * jaw * 1.25); ctx.fillStyle = '#C9D0DC';
        ctx.beginPath(); ctx.moveTo(-280, 0); for (let i = 0; i <= 10; i++) ctx.lineTo(-280 + i * 56, -sd * (i % 2 ? 190 : 150)); ctx.lineTo(280, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.stroke(); ctx.restore(); });
      ctx.restore();
      if (t > snap) { const p = seg(t, snap, snap + 0.2); ctx.save(); ctx.globalAlpha = 1 - seg(t, snap + 0.5, snap + 1.2); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28, r = lerp(40, 260 + rnd(i) * 120, eo(p)); ctx.fillStyle = i % 3 ? INK : RED; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + 60 + Math.sin(a) * r * 0.7, 10 + rnd(i + 4) * 16, 0, 7); ctx.fill(); } ctx.restore(); }
      stamp('TRAP', 540, 560, seg(t, snap + 0.05, snap + 0.3), RED, 150);
      if (t > Wd('sahi', 0)) bubble('Pehli baar mein sahi?', 540, 1110, seg(t, Wd('sahi', 0), Wd('sahi', 0) + 0.25), 700, YEL, INK, 52);
    } });
    cue(0.12, 'zip', { gain: 0.6 }); cue(snap, 'slam', { gain: 1 }); cue(snap + 0.05, 'stamp', { gain: 0.8 }); cue(Wd('sahi', 0), 'pop'); }

  // 1 · Golu reads 2 chapters a day
  { const st = cut(1), w2 = Wd('do', 1);
    add({ id: 'A01', at: st, note: 'Golu doodle draws in; two books drop on his desk: +2 / DIN', draw(lt, d, t) {
      paper(t); header(t); golu(330, 820, 1.25, { t, mood: 'happy' });
      scrib(lineP(560, 1000, 980, 1000), INK, 9, eo(seg(lt, 0, 0.3)), 61);
      [0, 1].forEach((i) => { const p = eob(seg(t, w2 + i * 0.15, w2 + 0.3 + i * 0.15)); book(700 + i * 120, lerp(500, 940, p), 1.2, i ? BLUE : RED, i ? 0.08 : -0.06, clamp(p * 3)); });
      stamp('+2 / DIN', 780, 650, seg(t, w2 + 0.3, w2 + 0.55), MINT, 76, -0.06);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(w2, 'plop'); cue(w2 + 0.15, 'plop'); cue(w2 + 0.3, 'pop'); }

  // 2 · every 3rd day he forgets one
  { const st = cut(2), wb = Wd('bhool', 2), wt = Wd('teesre', 2);
    add({ id: 'A02', at: st, note: 'calendar strip Day 1-2-3; on Day 3 one book turns to smoke and flies off: −1', draw(lt, d, t) {
      paper(t); header(t);
      ['1', '2', '3'].forEach((n, i) => { const x = 300 + i * 240, y = 560, on = i < 2 || t > wt; ctx.save(); ctx.globalAlpha = on ? 1 : 0.35; ctx.fillStyle = i === 2 && t > wt ? '#FFE3E5' : '#fff'; ctx.beginPath(); ctx.roundRect(x - 95, y - 95, 190, 190, 20); ctx.fill(); scrib(boxP(x - 95, y - 95, 190, 190), INK, 6, 1, 70 + i, 1.6); ctx.fillStyle = i === 2 ? RED : IND; ctx.fillRect(x - 95, y - 95, 190, 44); T('DAY', x, y - 73, 26, '#fff'); T(n, x, y + 22, 96, INK); ctx.restore(); });
      golu(250, 960, 0.85, { t, mood: t > wb ? 'shock' : 'happy' });
      const fl = seg(t, wb, wb + 0.9); book(720, lerp(980, 700, eo(fl)), 1.25, RED, fl * 1.5, 1 - fl);
      if (fl > 0) for (let i = 0; i < 6; i++) { ctx.save(); ctx.globalAlpha = (1 - fl) * 0.8; ctx.fillStyle = '#B9BCC8'; ctx.beginPath(); ctx.arc(720 + Math.sin(i * 2 + t * 4) * 50, 960 - fl * 300 - i * 30, 24 + i * 4, 0, 7); ctx.fill(); ctx.restore(); }
      book(860, 980, 1.25, BLUE, 0.06);
      stamp('−1', 780, 760, seg(t, wb + 0.2, wb + 0.45), RED, 120);
    } });
    cue(wt, 'tock'); cue(wb, 'whoosh', { gain: 0.7 }); cue(wb + 0.2, 'stamp', { gain: 0.6 }); }

  // 3 · the question
  { const st = cut(3), wt = Wd('Tees', 3), wy = Wd('yaad', 3);
    add({ id: 'A03', at: st, note: 'question card slams in + 30-box calendar fills fast', draw(lt, d, t) {
      paper(t); header(t); qCard(t, eo(seg(lt, 0, 0.25)));
      for (let i = 0; i < 30; i++) { const c = i % 6, r = Math.floor(i / 6), x = 250 + c * 116, y = 700 + r * 104, p = seg(t, wt + i * 0.03, wt + 0.1 + i * 0.03); ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * p; ctx.fillStyle = (i + 1) % 3 === 0 ? '#FFE3E5' : '#fff'; ctx.fillRect(x - 48, y - 42, 96, 84); scrib(boxP(x - 48, y - 42, 96, 84), INK, 4, 1, 90 + i, 1.2); T(String(i + 1), x, y, 34, (i + 1) % 3 === 0 ? RED : INK); ctx.restore(); }
      if (t > wy) T('?', 900 + Math.sin(t * 10) * 6, 1110, 150, IND);
    } });
    cue(st, 'slide', { gain: 0.5 }); for (let i = 0; i < 30; i += 3) cue(wt + i * 0.03, 'tock', { gain: 0.35 }); cue(wy, 'boing', { gain: 0.5 }); }

  // 4 · comment your answer, 3-2-1
  { const st = cut(4), nums = [['Teen', '3'], ['do', '2'], ['ek', '1']];
    add({ id: 'A04', at: st, note: 'big comment icon: LIKHO; giant 3-2-1 countdown with ring', draw(lt, d, t) {
      paper(t); header(t); qCard(t);
      const wc = Wd('comment', 4); const p = eob(seg(t, wc - 0.1, wc + 0.2)); ctx.save(); ctx.translate(540, 760); ctx.scale(p, p); ctx.fillStyle = IND; ctx.beginPath(); ctx.roundRect(-300, -90, 600, 180, 90); ctx.fill(); T('COMMENT KARO', 0, 4, 58, '#fff'); ctx.restore();
      let cur = null; nums.forEach(([w, n]) => { const ws = Wd(w, 4); if (t >= ws) cur = [n, ws]; });
      if (cur) { const k = seg(t, cur[1], cur[1] + 0.25); ctx.save(); ctx.translate(540, 1040); ctx.scale(lerp(1.6, 1, eob(k)), lerp(1.6, 1, eob(k))); ctx.strokeStyle = RED; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, 0, 120, -1.57, -1.57 + 6.28 * (1 - seg(t, cur[1], cur[1] + 0.45))); ctx.stroke(); T(cur[0], 0, 8, 170, RED); ctx.restore(); }
    } });
    cue(Wd('comment', 4), 'pop'); ['Teen', 'do', 'ek'].forEach((w) => cue(Wd(w, 4), 'tock', { gain: 1 })); }

  // 5 · "60? Galat."
  { const st = cut(5), wg = Wd('Galat', 5);
    add({ id: 'A05', at: st, note: 'big handwritten 60 circled, then crossed out: GALAT stamp; Golu laughs', draw(lt, d, t) {
      paper(t); header(t); qCard(t);
      T('60', 540, 830, 300, INK, 'center', 900, -0.05); scrib(circP(540, 830, 240, 170), BLUE, 10, eo(seg(lt, 0.05, 0.4)), 101);
      if (t > wg) { scrib(lineP(330, 660, 760, 1010), RED, 22, eo(seg(t, wg, wg + 0.15)), 102); scrib(lineP(760, 660, 330, 1010), RED, 22, eo(seg(t, wg + 0.1, wg + 0.25)), 103); }
      stamp('GALAT!', 560, 1130, seg(t, wg + 0.15, wg + 0.4), RED, 96, 0.05);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(wg, 'zip'); cue(wg + 0.15, 'stamp'); }

  // 6 · working out: 6 - 1 = 5, x10 = 50
  { const st = cut(6), w6 = Wd('chhe', 6), w1 = Wd('ek', 6), w5 = Wd('paanch', 6), w10 = Wd('das', 6), w50 = Wd('Pachaas', 6);
    add({ id: 'A06', at: st, note: 'handwritten maths appears line by line, 50 circled green with sparkle', draw(lt, d, t) {
      paper(t); header(t);
      const row = (s, y, t0, col = INK) => { const p = seg(t, t0, t0 + 0.3); if (p <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(150, y - 70, 860 * eo(p), 140); ctx.clip(); T(s, 180, y, 84, col, 'left', 800); ctx.restore(); };
      row('3 din: +6', 520, w6 - 0.1); row('−1  →  5', 650, w1, RED); row('5 × 10 baar', 800, w10 - 0.2, IND);
      if (t > w50) { T('= 50', 540, 1030, 190, MINT, 'center', 900, -0.04); scrib(circP(540, 1030, 280, 130), MINT, 12, eo(seg(t, w50 + 0.05, w50 + 0.45)), 111);
        for (let i = 0; i < 8; i++) { const a = i * 0.785 + t * 2, r = 330 + Math.sin(t * 8 + i) * 16; (ctx.fillStyle = YEL, ctx.beginPath(), ctx.arc(540 + Math.cos(a) * r, 1030 + Math.sin(a) * r * 0.5, 12, 0, 7), ctx.fill()); } }
      if (t > w5) T('bache 5', 830, 650, 44, INK, 'center', 700);
    } });
    cue(w6, 'pop'); cue(w1, 'pop'); cue(w5, 'tock'); cue(w10, 'pop'); cue(w50, 'ding'); cue(w50 + 0.05, 'sparkle', { dur: 1 }); }

  // 7 · "the real trap" - ink floods the page
  { const st = cut(7), wt = Wd('trap', 7);
    add({ id: 'A07', at: st, note: 'ink blot floods the page dark; ASLI TRAP glows red', draw(lt, d, t) {
      paper(t, eo(seg(lt, 0, 0.5)));
      const p = seg(lt, 0, 0.6); ctx.save(); ctx.fillStyle = 'rgba(10,12,30,0.9)'; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.28, r = (200 + rnd(i) * 80) * eo(p) * 4; ctx.lineTo(540 + Math.cos(a) * r, 860 + Math.sin(a) * r); } ctx.fill(); ctx.restore();
      if (t > wt) { ctx.save(); ctx.shadowColor = RED; ctx.shadowBlur = 40 * (0.7 + 0.3 * Math.sin(t * 9)); T('ASLI TRAP', 540, 820, 140, RED, 'center', 900, -0.03); ctx.restore(); }
    } });
    cue(st, 'inhale', { gain: 0.6 }); cue(wt, 'heartbeat'); }

  // 8 · Golu worried
  { const st = cut(8);
    add({ id: 'A08', at: st, note: 'Golu alone in a spotlight on the dark page, sweating; bubble', draw(lt, d, t) {
      paper(t, 0.85); ctx.save(); const g = ctx.createRadialGradient(540, 860, 60, 540, 860, 460); g.addColorStop(0, 'rgba(251,247,236,1)'); g.addColorStop(1, 'rgba(251,247,236,0)'); ctx.fillStyle = g; ctx.fillRect(0, 300, 1080, 1100); ctx.restore();
      golu(540, 800, 1.35, { t, mood: 'worried', sweat: 1 });
      bubble('Main bhi bhool raha hoon?', 540, 470, seg(lt, 0.1, 0.35), 760, '#fff', INK, 48);
    } });
    cue(st, 'boing', { gain: 0.4 }); }

  // 9 · forgetting: words fly off the page
  { const st = cut(9), wu = Wd('udd', 9);
    const lines = ['Triangles: AA similarity', 'sin²θ + cos²θ = 1', 'Ohm’s law: V = IR', 'Photosynthesis', 'Nationalism in Europe'];
    add({ id: 'A09', at: st, note: 'notes page; letters peel off and drift away like ash (no numbers claimed)', draw(lt, d, t) {
      paper(t); header(t); T('MERE NOTES', 540, 450, 60, IND);
      lines.forEach((s, i) => { const y = 580 + i * 120; [...s].forEach((ch, j) => { const st2 = st + 0.3 + j * 0.02 + i * 0.1, p = seg(t, Math.max(st2, wu - 0.6 + j * 0.015), wu + 0.6 + j * 0.02 + i * 0.12); ctx.font = font(52, 700); const x = 180 + ctx.measureText(s.slice(0, j)).width; ctx.save(); ctx.globalAlpha = 1 - p; ctx.translate(x + p * (200 + rnd(j + i * 9) * 300), y - p * (300 + rnd(j * 3 + i) * 300)); ctx.rotate(p * 3 * (rnd(j) - 0.5)); T(ch, 0, 0, 52, INK, 'left', 700); ctx.restore(); }); });
    } });
    cue(wu, 'whoosh', { gain: 0.8, dur: 0.8 }); cue(wu + 0.3, 'bubbles', { gain: 0.4, dur: 1 }); }

  // 10 · exam paper asks what you read 3 weeks ago
  { const st = cut(10), wp = Wd('paper', 10), wh = Wd('teen', 10);
    add({ id: 'A10', at: st, note: 'exam question paper doodle Q1 → arrow back to calendar 3 HAFTE PEHLE', draw(lt, d, t) {
      paper(t); header(t);
      const p = eob(seg(lt, 0, 0.3)); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(0.03); ctx.fillStyle = '#fff'; ctx.fillRect(-300, -260, 600, 520); scrib(boxP(-300, -260, 600, 520), INK, 6, 1, 130);
      T('BOARD EXAM 2027', 0, -205, 40, INK); scrib(lineP(-260, -170, 260, -170), INK, 4, 1, 131); T('Q1.', -250, -100, 50, RED, 'left'); for (let i = 0; i < 4; i++) scrib(lineP(-170, -100 + i * 70, 250 - i * 40, -100 + i * 70), '#8A90A8', 6, 1, 132 + i); ctx.restore();
      if (t > wh) { scrib([[700, 1020], [820, 1100], [900, 1060], [960, 960]], RED, 10, eo(seg(t, wh, wh + 0.3)), 140); stamp('3 HAFTE PEHLE', 600, 1120, seg(t, wh + 0.2, wh + 0.45), RED, 64, -0.05); }
    } });
    cue(wp, 'slide', { gain: 0.5 }); cue(wh + 0.2, 'stamp', { gain: 0.6 }); }

  // 11 · Zeta Ace My Exams: revision auto-scheduled (recreated UI)
  const plan = [['Day 1', 'Triangles', 0], ['Day 2', 'Trigonometry', 0], ['Day 3', 'Revision: Triangles', 1], ['Day 4', 'Circles', 0], ['Day 5', 'Revision: Trigo', 1]];
  const phone = (t, x, y, draw) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.02); ctx.fillStyle = '#0B0E18'; ctx.beginPath(); ctx.roundRect(-270, -440, 540, 880, 64); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.roundRect(-246, -416, 492, 832, 48); ctx.clip(); ctx.fillStyle = '#0E1530'; ctx.fillRect(-246, -416, 492, 832); draw(); ctx.restore(); scrib(boxP(-270, -440, 540, 880), INK, 6, 1, 150, 1.5); ctx.restore(); };
  { const st = cut(11), wr = Wd('revision', 11), wz = Wd('Zeta', 11);
    add({ id: 'A11', at: st, note: 'doodle hand holds phone with recreated Zeta Ace My Exams plan; REVISION rows slot in', draw(lt, d, t) {
      paper(t); header(t);
      phone(t, 540, lerp(1200, 800, eo(seg(lt, 0, 0.3))), () => {
        ctx.fillStyle = '#3DE0B0'; ctx.beginPath(); ctx.roundRect(-210, -370, 60, 60, 14); ctx.fill(); T('Z', -180, -338, 40, '#0E1530'); T('Ace My Exams', -130, -340, 38, '#fff', 'left');
        T('Plan + revision, auto', -210, -270, 28, '#C9D1FF', 'left', 600);
        plan.forEach(([dd, c, rev], i) => { const y = -180 + i * 100, p = rev ? eob(seg(t, wr + 0.1 + (i > 3 ? 0.3 : 0), wr + 0.4 + (i > 3 ? 0.3 : 0))) : eo(seg(t, wz + i * 0.12, wz + 0.3 + i * 0.12)); ctx.save(); ctx.globalAlpha = clamp(p); ctx.translate(rev ? (1 - p) * 300 : 0, 0);
          ctx.fillStyle = rev ? 'rgba(61,224,176,0.28)' : 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.roundRect(-210, y - 38, 420, 76, 18); ctx.fill(); T(dd, -185, y, 26, rev ? '#3DE0B0' : '#9AA3BF', 'left', 800); T(c, -80, y, 28, '#fff', 'left', 700); ctx.restore(); });
      });
      if (t > wr + 0.5) stamp('AUTO REVISION', 540, 1200, seg(t, wr + 0.5, wr + 0.75), MINT, 60, -0.04);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(wz, 'sparkle', { dur: 0.8, gain: 0.6 }); cue(wr + 0.1, 'pop'); cue(wr + 0.4, 'pop'); cue(wr + 0.5, 'stamp', { gain: 0.5 }); }

  // 12 · missed day → plan adjusts
  { const st = cut(12), wm = Wd('miss', 12), wa = Wd('adjust', 12);
    add({ id: 'A12', at: st, note: 'phone: Day 4 MISSED turns red, rows slide down, PLAN ADJUSTED tick', draw(lt, d, t) {
      paper(t); header(t);
      const sh = eio(seg(t, wa - 0.2, wa + 0.3));
      phone(t, 540, 800, () => {
        T('Ace My Exams', -210, -340, 38, '#fff', 'left');
        [['Day 4', 'Circles'], ['Day 5', 'Revision: Trigo'], ['Day 6', 'Quadratic']].forEach(([dd, c], i) => { const missed = i === 0 && t > wm; const y = -200 + i * 110 + (i > 0 ? sh * 110 : 0);
          ctx.fillStyle = missed ? 'rgba(232,51,63,0.35)' : 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.roundRect(-210, y - 40, 420, 80, 18); ctx.fill(); T(missed ? 'MISSED' : dd, -185, y, 26, missed ? '#FF8A8A' : '#9AA3BF', 'left', 800); T(c, -60, y, 28, '#fff', 'left', 700); });
        if (sh > 0) { ctx.save(); ctx.globalAlpha = sh; ctx.fillStyle = 'rgba(61,224,176,0.28)'; ctx.beginPath(); ctx.roundRect(-210, -90 - 40, 420, 80, 18); ctx.fill(); T('Day 5', -185, -90, 26, '#3DE0B0', 'left', 800); T('Circles (moved)', -60, -90, 28, '#fff', 'left', 700); ctx.restore(); }
      });
      if (t > wa) stamp('PLAN ADJUSTED', 540, 1180, seg(t, wa, wa + 0.25), MINT, 62, 0.03);
    } });
    cue(wm, 'thud', { gain: 0.6 }); cue(wa - 0.2, 'slide', { gain: 0.5 }); cue(wa, 'ding'); }

  // 13 · CTA: follow for Trap #2 + SM40 code
  { const st = cut(13), wf = Wd('Follow', 13), wc = Wd('SM40', 13);
    add({ id: 'A13', at: st, note: 'NEXT: PAPER TRAP #2 KAL + big FOLLOW button; then SM40 coupon ticket tears in', draw(lt, d, t) {
      paper(t); header(t);
      const p1 = eob(seg(lt, 0, 0.3)); ctx.save(); ctx.translate(540, 470); ctx.scale(p1, p1); ctx.rotate(-0.03); ctx.fillStyle = YEL; ctx.beginPath(); ctx.roundRect(-380, -70, 760, 140, 24); ctx.fill(); scrib(boxP(-380, -70, 760, 140), INK, 6, 1, 160); T('PAPER TRAP #2 → KAL', 0, 4, 56, INK); ctx.restore();
      const p2 = eob(seg(t, wf - 0.1, wf + 0.2)); ctx.save(); ctx.translate(540, 680); ctx.scale(p2 * (1 + 0.04 * Math.sin(t * 10)), p2 * (1 + 0.04 * Math.sin(t * 10))); ctx.fillStyle = BLUE; ctx.beginPath(); ctx.roundRect(-250, -75, 500, 150, 75); ctx.fill(); T('+ FOLLOW', 0, 4, 70, '#fff'); ctx.restore();
      if (t > wc - 0.2) { const p3 = eob(seg(t, wc - 0.2, wc + 0.15)); ctx.save(); ctx.translate(540, 990); ctx.scale(p3, p3); ctx.rotate(0.03); ctx.fillStyle = IND; ctx.beginPath(); ctx.roundRect(-400, -150, 800, 300, 30); ctx.fill();
        ctx.setLineDash([16, 14]); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(150, -150); ctx.lineTo(150, 150); ctx.stroke(); ctx.setLineDash([]);
        T('CODE', -120, -80, 40, '#C9D1FF'); T('SM40', -120, 10, 120, '#fff'); T('zetagalaxy.com', -120, 100, 34, '#3DE0B0', 'center', 800); T('40%', 275, -20, 86, YEL); T('OFF', 275, 60, 52, YEL); ctx.restore();
        T('sirf is hafte', 540, 1200, 40, RED, 'center', 800); }
    } });
    cue(st, 'slide', { gain: 0.5 }); cue(wf, 'pop'); cue(wc - 0.2, 'zip'); cue(wc, 'ding', { gain: 0.7 }); }

  // 14 · end: what did you answer? (hard cut)
  { const st = cut(14);
    add({ id: 'A14', at: st, note: 'three answer chips 60 / 50 / 40 + comment bubble, hard cut', draw(lt, d, t) {
      paper(t); header(t); golu(540, 520, 0.8, { t, mood: 'happy', armsUp: 1 });
      [['60', RED], ['50', MINT], ['40', BLUE]].forEach(([s, c], i) => { const p = eob(seg(lt, 0.15 + i * 0.12, 0.45 + i * 0.12)); ctx.save(); ctx.translate(260 + i * 280, 920); ctx.scale(p, p); ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-115, -80, 230, 160, 36); ctx.fill(); T(s, 0, 6, 100, '#fff'); ctx.restore(); });
      bubble('Sach batao, tumne kya bola?', 540, 1130, seg(lt, 0.5, 0.75), 860, YEL, INK, 46);
    } });
    cue(st, 'pop'); cue(st + 0.27, 'pop'); cue(st + 0.39, 'pop'); }

  return { shots: S, cues: CUES };
}
