// "Aaj tum examiner ho" (Zeta trial reel, 6 Dec 2026): Hinglish, blocky 3D classroom + 2D answer-sheet close-ups.
// Tests the "copy-checking / examiner POV" pattern (research 6 Dec). 2D copy shots never call blit (fast); 3D for the kids.
import { L, Le, Wd, lineWords } from './core/timing.js';
import * as K from './core/zkit.js';
import { ctx, rnd } from './core/lib.js';
const { V3, Z, blink, clamp, lerp, seg, eo, eio, eob, THREE, txt, phoneUI, dim } = K;

const INK = '#1F2440', BLUEINK = '#22357A', RED = '#E8333F', MINT = '#18B98A', YEL = '#FFD43B', PAPER = '#FBF8F0';
const font = (s, w = 900) => `${w} ${s}px Inter`;
function T(s, x, y, size, col = INK, align = 'center', w = 900, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = font(size, w); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 0); ctx.restore(); }
function scrib(pts, col, w, p = 1, seed = 1, wob = 2.2) {
  if (p <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  const n = Math.max(2, Math.floor(pts.length * clamp(p)));
  for (let i = 0; i < n; i++) { const [x, y] = pts[i]; const jx = (rnd(seed * 31 + i) - 0.5) * wob, jy = (rnd(seed * 17 + i * 3) - 0.5) * wob; i ? ctx.lineTo(x + jx, y + jy) : ctx.moveTo(x + jx, y + jy); }
  ctx.stroke(); ctx.restore();
}
const lineP = (x0, y0, x1, y1, n = 24) => Array.from({ length: n }, (_, i) => [lerp(x0, x1, i / (n - 1)), lerp(y0, y1, i / (n - 1))]);
const circP = (cx, cy, rx, ry, n = 48, a0 = -1.7) => Array.from({ length: n + 4 }, (_, i) => [cx + Math.cos(a0 + (i / n) * 6.5) * rx, cy + Math.sin(a0 + (i / n) * 6.5) * ry]);
const boxP = (x, y, w, h) => [...lineP(x, y, x + w, y, 10), ...lineP(x + w, y, x + w, y + h, 10), ...lineP(x + w, y + h, x, y + h, 10), ...lineP(x, y + h, x, y, 10)];

// wooden examiner desk (top-down)
function deskTop() {
  ctx.fillStyle = '#8A5A36'; ctx.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 26; i++) { ctx.strokeStyle = `rgba(${i % 2 ? '60,35,18' : '160,110,70'},0.25)`; ctx.lineWidth = 2 + (i % 3); ctx.beginPath(); const y = i * 76 + 20; ctx.moveTo(0, y); ctx.bezierCurveTo(300, y + 18, 700, y - 18, 1080, y + 8); ctx.stroke(); }
  const g = ctx.createRadialGradient(540, 760, 200, 540, 760, 1200); g.addColorStop(0, 'rgba(255,230,180,0.12)'); g.addColorStop(1, 'rgba(10,5,0,0.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
}
// a ruled answer-sheet page; content drawn in page space (0..W, 0..H)
const SX = 110, SY = 230, SW = 860, SH = 1010;
function sheet(drawIn, o = {}) {
  const { dx = 0, dy = 0, rot = -0.01, sx = 1 } = o; ctx.save(); ctx.translate(540 + dx, SY + SH / 2 + dy); ctx.rotate(rot); ctx.scale(sx, 1);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-SW / 2 + 14, -SH / 2 + 18, SW, SH);
  ctx.fillStyle = PAPER; ctx.fillRect(-SW / 2, -SH / 2, SW, SH);
  ctx.translate(-SW / 2, -SH / 2);
  ctx.strokeStyle = 'rgba(80,120,220,0.2)'; ctx.lineWidth = 2; for (let y = 120; y < SH - 10; y += 56) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(SW, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(232,51,63,0.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(90, 0); ctx.lineTo(90, SH); ctx.stroke();
  drawIn(); ctx.restore();
}
// handwriting-ish wavy line (fake words) from x0 to x1 at y
function hand(x0, x1, y, seed, col = BLUEINK, p = 1) {
  let x = x0, k = 0; const end = lerp(x0, x1, clamp(p));
  while (x < end - 20) { const w = 40 + rnd(seed * 13 + k) * 80, xe = Math.min(x + w, end); const pts = []; for (let i = 0; i <= 10; i++) { const xx = lerp(x, xe, i / 10); pts.push([xx, y + Math.sin(xx * 0.21 + seed) * 7 - (i % 3 === 1 ? 6 : 0)]); }
    scrib(pts, col, 4, 1, seed * 7 + k, 1.2); x = xe + 18; k++; }
}
function stamp(s, x, y, p, col = RED, size = 70, rot = -0.08) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const k = lerp(2.2, 1, eob(clamp(p))); ctx.scale(k, k); ctx.globalAlpha = clamp(p * 2);
  ctx.font = font(size); const w = ctx.measureText(s).width + 50; ctx.fillStyle = 'rgba(255,250,240,0.92)'; ctx.beginPath(); ctx.roundRect(-w / 2, -size * 0.72, w, size * 1.44, 16); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.stroke(); T(s, 0, 3, size, col); ctx.restore(); }
function redPen(x, y, rot = -0.6, click = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-14, 10, 300, 30);
  ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(0, -16, 260, 32, 14); ctx.fill(); ctx.fillStyle = '#B21E2A'; ctx.fillRect(200, -16, 16, 32); ctx.fillStyle = '#D9D9DF'; ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(-46, 0); ctx.lineTo(0, 14); ctx.fill();
  ctx.fillStyle = '#B21E2A'; ctx.fillRect(260 - click * 10, -8, 24, 16); ctx.restore(); }
function chip(s, x, y, p, bg = YEL, col = INK, size = 54) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const k = eob(clamp(p)); ctx.scale(k, k); ctx.font = font(size); const w = ctx.measureText(s).width + 60;
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -size * 0.8, w, size * 1.6, 24); ctx.fill(); ctx.strokeStyle = '#0E1530'; ctx.lineWidth = 5; ctx.stroke(); T(s, 0, 3, size, col); ctx.restore(); }
function galti(n, s, p) { // red label bottom of the sheet area (above the caption band)
  if (p <= 0) return; ctx.save(); ctx.translate(540, 1180); const k = eob(clamp(p)); ctx.scale(k, k); ctx.rotate(-0.02);
  ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-400, -58, 800, 116, 26); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-330, 0, 40, 0, 7); ctx.fill(); T(String(n), -330, 3, 52, RED); T(s, 40, 3, 56, '#fff'); ctx.restore(); }

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +Math.max(0, t).toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const W = (i, k) => lineWords(i)[k].s;
  // ── 3D set ──
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#BFE6FF');
  const C = K.classroom(scene, { origin: [40, 0, 0], board: 'PRE-BOARDS: CHECKING' });
  const sun = K.WD.sunlight(scene, E, { pos: [-6, 9, 8], target: C.p(0, 1, 0).toArray(), box: 10, i: 2.3, hemi: 1.0 });
  const sunAt = (v) => { sun.key.target.position.copy(v); sun.key.position.copy(v).add(V3(-6, 9, 8)); };
  // hide the two front desk rows (they would block kids standing at z 0.4); keep the back row as set dressing
  C.G.children.filter((m) => (Math.abs(m.position.y - 1.2) < 1e-6 || Math.abs(m.position.y - 0.58) < 1e-6) && m.position.z > -1.0).forEach((m) => (m.visible = false));
  const veer = K.person({ ...K.LOOKS.kabir, name: 'Veer' }), golu = K.person('chhotu'), bot = new K.ZetaBot();
  [veer, golu].forEach((a) => scene.add(a.group)); scene.add(bot.group);
  const only = (...xs) => { [veer, golu].forEach((a) => (a.group.visible = xs.includes(a))); bot.group.visible = xs.includes(bot); };
  const { cam, shoot } = K.makeShoot(E, scene);
  const talk = (t, i) => (t >= L(i) && t <= Le(i) ? t : null);
  const VX = -0.75, GX = 0.75, KZ = 0.4;
  const pose = (t, vm, gm, vo = {}, go = {}) => { veer.at(...C.p(VX, 0.04, KZ).toArray()).face(C.p(VX + 0.6, 2, 9)); golu.at(...C.p(GX, 0.04, KZ).toArray()).face(C.p(GX - 0.6, 2, 9));
    veer.set({ mood: vm, blink: blink(t), ...vo }); golu.set({ mood: gm, blink: blink(t, 1.3), ...go }); };
  const two = (t, lt, d, o = {}) => shoot(C.p(0.3, 2.5, KZ + 6.6), C.p(0.1, 2.4, KZ + 6.0), C.p(0, 2.05, KZ), null, eio(clamp(lt / d)), { t, f: 1.0, fov: 46, ...o });
  const solo = (x, t, lt, d, o = {}) => shoot(C.p(x + 0.5, 2.5, KZ + 5.4), C.p(x + 0.2, 2.45, KZ + 5.0), C.p(x, 2.2, KZ), null, eio(clamp(lt / d)), { t, f: 1.0, fov: 44, ...o });
  const zHead = (title, sub) => { ctx.fillStyle = Z.navy; ctx.fillRect(-250, -480, 500, 960); ctx.fillStyle = Z.mint; ctx.beginPath(); ctx.roundRect(-210, -420, 60, 60, 14); ctx.fill(); txt('Z', -180, -390, 40, Z.navy, 'center'); txt(title, -130, -390, 38, '#fff'); if (sub) txt(sub, -210, -320, 26, '#C9D1FF', 'left', 600); };

  // 0 · HOOK: answer book slams onto the examiner desk, flips open (cover -> inside), red pen clicks; AAJ TUM EXAMINER HO
  { const wA = Wd('Aaj', 0), wc = Wd('copy', 0);
    add({ id: 'B00', at: 0, note: 'NEW HOOK: top-down examiner desk; an ANSWER BOOK slams down and flips open like a card turn (cover -> inside page), red pen clicks in; title EXAMINER KI NAZAR SE, then AAJ TUM EXAMINER HO slam', draw(lt, d, t) {
      deskTop();
      const drop = eob(seg(t, 0, 0.28)), flip = seg(t, 0.55, 0.95), sx = Math.abs(Math.cos(flip * Math.PI)), inside = flip > 0.5;
      sheet(() => {
        if (!inside) { ctx.fillStyle = '#E9E2F7'; ctx.fillRect(0, 0, SW, SH); ctx.fillStyle = '#4B3FD8'; ctx.fillRect(0, 0, SW, 150); T('ANSWER BOOK', SW / 2, 78, 70, '#fff'); T('PRE-BOARD 2026-27', SW / 2, 240, 46, INK); T('Class 10 · Roll No. 10B-17', SW / 2, 320, 40, '#4A5578', 'center', 800);
          scrib(boxP(120, 420, SW - 240, 160), INK, 4, 1, 3, 1); T('Name: GOLU', SW / 2, 500, 54, BLUEINK); }
        else { T('Q1.', 40, 70, 40, INK, 'left'); for (let i = 0; i < 13; i++) hand(110, SW - 40, 176 + i * 56, 10 + i, BLUEINK, 1); }
      }, { dy: lerp(-70, 0, drop), rot: lerp(-0.05, -0.01, drop), sx: Math.max(0.02, sx) });
      if (t > 0.9) redPen(lerp(1200, 760, eo(seg(t, 0.9, 1.2))), 1000, -0.7, Math.sin(t * 20) > 0.7 && t < 1.8 ? 1 : 0);
      if (t < wA) chip('EXAMINER KI NAZAR SE', 540, 330, 1, YEL, INK, 60);
      else { const p = eob(seg(t, wA, wA + 0.25)); ctx.save(); ctx.translate(540, 360); ctx.scale(p, p); ctx.rotate(-0.04); ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-440, -95, 880, 190, 30); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.stroke(); T('AAJ TUM EXAMINER HO', 0, 4, 66, '#fff'); ctx.restore(); }
      if (t > wc && t < wA) scrib(circP(540, 600, 360, 80), RED, 7, eo(seg(t, wc, wc + 0.3)), 5);
    } });
    cue(0.0, 'whoosh', { gain: 0.7 }); cue(0.27, 'slam', { gain: 0.9 }); cue(0.55, 'slide', { gain: 0.6 }); cue(0.95, 'pop', { gain: 0.5 }); cue(1.25, 'tock', { gain: 0.8 }); cue(wA, 'stamp', { gain: 0.8 }); }

  // 1 · 3D: preboard over, copies exchanged; Veer holds Golu's copy
  { const st = cut(1), we = Wd('exchange', 1), wv = Wd('Veer', 1);
    add({ id: 'B01', at: st, note: 'classroom two-shot: Veer (left) holds the answer book (pad), Golu (right) smug; chips PREBOARD KHATAM, then COPY SWAP: GOLU -> VEER', draw(lt, d, t, blit) {
      only(veer, golu); sunAt(C.p(0, 1, KZ)); pose(t, t > wv ? 'smug' : 'happy', t > wv ? 'worried' : 'happy', { pad: t > we ? 1 : 0, talk: null }, { pad: t < we ? 1 : 0 });
      two(t, lt, d); blit();
      chip('PREBOARD KHATAM', 540, 330, seg(lt, 0.05, 0.3), '#FFFFFF', INK, 56);
      if (t > we) chip("GOLU KI COPY -> VEER", 540, 1160, seg(t, we, we + 0.25), YEL, INK, 54);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(we, 'zip', { gain: 0.6 }); cue(wv, 'boing', { gain: 0.5 }); }

  // 2-3 · GALTI 1: wall of text, answer buried; magnifier hunts; the right line glows; ghost heading + underline
  { const st = cut(2), wk = Wd('kahan', 2), ws = Wd('sahi', 3), wh = Wd('heading,', 3), wu = Wd('underline', 3);
    add({ id: 'B02', at: st, note: 'answer page = wall of handwriting (no heading); a magnifier hunts; on SAHI one buried line glows mint + tick; ghost HEADING strip + red underline appear; GALTI 1: NO HEADING label', draw(lt, d, t) {
      deskTop();
      sheet(() => { T('Q1.', 40, 70, 40, INK, 'left'); T('pg 1 / 3', SW - 40, 70, 30, '#8A90A8', 'right', 800);
        for (let i = 0; i < 15; i++) { const y = 176 + i * 56; if (i === 9 && t > ws) { ctx.fillStyle = 'rgba(61,224,176,0.35)'; ctx.fillRect(100, y - 24, (SW - 140) * eo(seg(t, ws, ws + 0.3)), 48); } hand(110, SW - 40, y, 30 + i, BLUEINK, 1);
          if (i === 9 && t > wu) scrib(lineP(110, y + 22, SW - 60, y + 22), RED, 6, eo(seg(t, wu, wu + 0.3)), 41); }
        if (t > wh) { const p = eob(seg(t, wh, wh + 0.25)); ctx.save(); ctx.globalAlpha = 0.92; ctx.translate(SW / 2, 120); ctx.scale(p, p); ctx.fillStyle = MINT; ctx.beginPath(); ctx.roundRect(-300, -34, 600, 68, 14); ctx.fill(); T('HEADING: Balanced Equation', 0, 2, 36, '#fff'); ctx.restore(); }
      });
      if (t < ws) { const a = (t - st) * 2.4, mx = 540 + Math.sin(a) * 230, my = 640 + Math.cos(a * 0.7) * 250; ctx.save(); ctx.strokeStyle = '#2A2F45'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx + 80, my + 80); ctx.lineTo(mx + 170, my + 170); ctx.stroke(); ctx.fillStyle = 'rgba(200,230,255,0.25)'; ctx.beginPath(); ctx.arc(mx, my, 110, 0, 7); ctx.fill(); ctx.strokeStyle = '#2A2F45'; ctx.lineWidth = 14; ctx.stroke(); ctx.restore(); }
      if (t > wk - 0.1 && t < ws) chip('ANSWER KAHAN HAI?', 540, 300, seg(t, wk - 0.1, wk + 0.15), '#FFFFFF', RED, 58);
      if (t > ws) { const [x, y] = [940, 230 + 176 + 9 * 56]; K.tick(x, y, 1.2 * eob(seg(t, ws, ws + 0.25))); }
      galti(1, 'NO HEADING', seg(t, wh + 0.2, wh + 0.45));
    } });
    cue(st, 'slide', { gain: 0.5 }); cue(wk, 'boing', { gain: 0.5 }); cue(ws, 'ding', { gain: 0.6 }); cue(wh, 'pop'); cue(wu, 'zip', { gain: 0.5 }); cue(wh + 0.2, 'thud', { gain: 0.6 }); }

  // 4-5 · GALTI 2: only final answer, no steps -> ghost steps write themselves
  { const st = cut(4), wx = Wd('x', 4), wst = Wd('Steps', 4), ws2 = Wd('samjhe', 5);
    const steps = ['x² − 3x − 2x + 6 = 0', 'x(x − 3) − 2(x − 3) = 0', '(x − 2)(x − 3) = 0'];
    add({ id: 'B04', at: st, note: 'Q2 solve x² − 5x + 6 = 0; only "Ans: x = 2, 3" written; dotted empty box STEPS?; on SAMJHE the 3 factorisation steps ghost-write in grey-blue; GALTI 2: NO STEPS', draw(lt, d, t) {
      deskTop();
      sheet(() => { T('Q2.  Solve:  x² − 5x + 6 = 0', 40, 90, 50, INK, 'left');
        if (t > wst) { ctx.save(); ctx.setLineDash([18, 14]); ctx.strokeStyle = t > ws2 ? 'rgba(24,185,138,0.7)' : RED; ctx.lineWidth = 6; ctx.strokeRect(110, 180, SW - 170, 420); ctx.restore(); if (t < ws2) T('STEPS?', SW / 2, 390, 96 * eob(seg(t, wst, wst + 0.25)), RED); }
        steps.forEach((s, i) => { const p = seg(t, ws2 + i * 0.35, ws2 + i * 0.35 + 0.4); if (p <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(110, 200 + i * 130, (SW - 170) * eo(p), 120); ctx.clip(); T(s, 150, 260 + i * 130, 54, '#5A6BB0', 'left', 800); ctx.restore(); });
        if (t > wx - 0.2) { T('Ans:  x = 2, 3', 110, 720, 72 * eob(seg(t, wx - 0.2, wx + 0.1)), BLUEINK, 'left'); }
      });
      galti(2, 'NO STEPS', seg(t, ws2 - 0.4, ws2 - 0.15));
    } });
    cue(st, 'slide', { gain: 0.5 }); cue(wx - 0.2, 'plop'); cue(wst, 'boing', { gain: 0.6 }); cue(ws2 - 0.4, 'thud', { gain: 0.6 }); [0, 1, 2].forEach((i) => cue(ws2 + i * 0.35, 'zip', { gain: 0.4 })); }

  // 6 · mid CTA (3D Veer solo): follow + comment PLAN
  { const st = cut(6), wf = Wd('Follow', 6), wc = Wd('PLAN', 6);
    add({ id: 'B06', at: st, note: 'Veer solo holding the copy, worried-then-happy; YE GALTIYAN TUM BHI? chip; + FOLLOW button (y 1150); COMMENT "PLAN" button (top) + free plan -> DM', draw(lt, d, t, blit) {
      only(veer); sunAt(C.p(VX, 1, KZ)); veer.at(...C.p(VX, 0.04, KZ).toArray()).face(C.p(VX + 0.4, 2, 9)); veer.set({ mood: t > wf ? 'happy' : 'worried', pad: 1, blink: blink(t) });
      solo(VX, t, lt, d); blit();
      if (t < wc - 0.1) chip('YE GALTIYAN TUM BHI?', 540, 330, seg(lt, 0.05, 0.3), '#FFFFFF', INK, 56);
      else { const p = seg(t, wc - 0.1, wc + 0.2), s = lerp(0.4, 1, eob(p)); ctx.save(); ctx.translate(540, 330); ctx.scale(s, s); ctx.fillStyle = Z.coral; ctx.beginPath(); ctx.roundRect(-340, -80, 680, 160, 80); ctx.fill(); T('COMMENT "PLAN"', 0, 3, 66, '#fff'); ctx.restore();
        if (t > wc + 0.35) chip('free plan -> DM', 540, 470, seg(t, wc + 0.35, wc + 0.6), Z.navy, Z.mint, 40); }
      if (t > wf - 0.1) { const s = eob(seg(t, wf - 0.1, wf + 0.2)) * (1 + 0.04 * Math.sin(t * 10)); ctx.save(); ctx.translate(540, 1150); ctx.scale(s, s); ctx.fillStyle = '#3B6FE0'; ctx.beginPath(); ctx.roundRect(-230, -70, 460, 140, 70); ctx.fill(); T('+ FOLLOW', 0, 4, 64, '#fff'); ctx.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(wf - 0.1, 'pop'); cue(wc - 0.1, 'pop'); cue(wc + 0.35, 'ding', { gain: 0.5 }); }

  // 7 · GALTI 3: diagram with zero labels -> red ? at corners -> ghost labels
  { const st = cut(7), wd = Wd('Diagram', 7), wl = Wd('label', 7);
    const A = [430, 200], B = [170, 700], Cc = [700, 700], D = [300, 450], Ee = [565, 450];
    add({ id: 'B07', at: st, note: 'Q3 page: triangle with a line DE parallel to BC drawn but NO labels; red ? pops at each corner on LABEL, then ghost letters A B C D E in mint; GALTI 3: NO LABELS', draw(lt, d, t) {
      deskTop();
      sheet(() => { T('Q3.  In ΔABC, DE || BC ...', 40, 80, 44, INK, 'left');
        const p = eo(seg(t, st, st + 0.6)); scrib([A, B, Cc, A].flatMap((q, i, arr) => (i ? lineP(arr[i - 1][0], arr[i - 1][1], q[0], q[1], 12) : [])), BLUEINK, 7, p, 61, 1.5); scrib(lineP(D[0], D[1], Ee[0], Ee[1], 12), BLUEINK, 7, eo(seg(t, st + 0.4, st + 0.7)), 62, 1.5);
        const pts = [[A, 'A', 0, -50], [B, 'B', -50, 20], [Cc, 'C', 50, 20], [D, 'D', -50, 0], [Ee, 'E', 50, 0]];
        pts.forEach(([q, s, ox, oy], i) => { const pq = seg(t, wl + i * 0.08, wl + i * 0.08 + 0.2); if (pq <= 0) return; const late = t > wl + 0.45; T(late ? s : '?', q[0] + ox, q[1] + oy, 60 * eob(pq), late ? MINT : RED); });
      });
      galti(3, 'NO LABELS', seg(t, wl + 0.2, wl + 0.45));
    } });
    cue(st, 'slide', { gain: 0.5 }); cue(wd, 'zip', { gain: 0.5 }); for (let i = 0; i < 5; i++) cue(wl + i * 0.08, 'pop', { gain: 0.4 }); cue(wl + 0.2, 'thud', { gain: 0.6 }); cue(wl + 0.45, 'sparkle', { dur: 0.5, gain: 0.4 }); }

  // 8 · TWIST (3D): Golu laughs and points at Veer's own copy
  { const st = cut(8), wa = Wd('apni', 8);
    add({ id: 'B08', at: st, note: 'TWIST: Golu solo laughing, pointing; chip "APNI COPY DEKH!"', draw(lt, d, t, blit) {
      only(golu, veer); sunAt(C.p(GX, 1, KZ)); pose(t, 'shock', 'laugh', { pad: 1 }, { point: 1, talk: talk(t, 8) });
      solo(GX, t, lt, d); blit();
      if (t > wa) chip('APNI COPY DEKH!', 540, 330, seg(t, wa, wa + 0.25), YEL, INK, 62);
    } });
    cue(st, 'boing', { gain: 0.6 }); cue(wa, 'pop'); }

  // 9 · Veer's copy: same 3 mistakes (3D Veer shock + 3 red badges)
  { const st = cut(9), wt = Wd('teen', 9);
    add({ id: 'B09', at: st, note: 'Veer solo in shock (slow push-in, slight shake); VEER KI COPY chip top; three red badges 1 2 3 stamp in a row at y 1160', draw(lt, d, t, blit) {
      only(veer); sunAt(C.p(VX, 1, KZ)); veer.at(...C.p(VX, 0.04, KZ).toArray()).face(C.p(VX + 0.4, 2, 9)); veer.set({ mood: 'shock', pad: 1, blink: 0 });
      solo(VX, t, lt * 1.4, d, { shake: t > wt ? 0.01 : 0 }); blit();
      chip('VEER KI COPY', 540, 330, seg(lt, 0.05, 0.3), '#FFFFFF', INK, 60);
      ['1', '2', '3'].forEach((s, i) => { const p = eob(seg(t, wt + i * 0.15, wt + i * 0.15 + 0.2)); if (p <= 0) return; ctx.save(); ctx.translate(360 + i * 180, 1160); ctx.scale(p, p); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(0, 0, 66, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.stroke(); T(s, 0, 4, 70, '#fff'); ctx.restore(); });
    } });
    cue(st, 'inhale', { gain: 0.5 }); [0, 1, 2].forEach((i) => cue(wt + i * 0.15, 'stamp', { gain: 0.6 })); }

  // 10 · Zeta Mock Test (recreated UI) -> then checklist over the two-shot
  { const st = cut(10), wm = Wd('Mock', 10), wg = Wd('galti', 10), wp = Wd('Phir', 10), wh = Wd('heading,', 10), ws = Wd('steps,', 10), wl = Wd('label.', 10);
    add({ id: 'B10', at: st, note: 'phone (recreated Zeta UI) with Zeta Bot: Mock Test (MCQ / True-False / Fill / Match) -> result card "Galti: Q3, Q7" highlighted; on PHIR the two-shot (both happy) with a checklist card HEADING / STEPS / LABEL ticking', draw(lt, d, t, blit) {
      if (t < wp - 0.05) {
        only(bot); sunAt(C.p(0, 1, 0)); bot.at(...C.p(1.4, 3.2, -0.4).toArray()).face(C.p(0, 2, 9)); bot.set({ t, mood: 'happy' });
        shoot(C.p(0.4, 2.6, 5.4), null, C.p(0.4, 2.3, -0.4), null, 0, { t, fov: 44 }); blit(); dim(0.5);
        const res = t > wg - 0.1;
        phoneUI(430, lerp(1150, 760, eo(seg(lt, 0, 0.3))), 0.88, () => {
          if (!res) { zHead('Mock Test', 'Quadratic Equations · 10 Q'); [['MCQ', 1], ['True / False', 1], ['Fill blanks', 1], ['Match', 0]].forEach(([s, on], i) => { const y = -220 + i * 100, sel = on && t > wm + i * 0.12; ctx.fillStyle = sel ? 'rgba(61,224,176,0.3)' : 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.roundRect(-210, y - 38, 420, 76, 18); ctx.fill(); txt(s, -180, y, 32, '#fff', 'left', 800); if (sel) K.tick(170, y, 0.8); });
            ctx.fillStyle = Z.coral; ctx.beginPath(); ctx.roundRect(-210, 210, 420, 80, 40); ctx.fill(); txt('Start test', 0, 250, 34, '#fff', 'center'); }
          else { zHead('Result', 'Quadratic Equations'); txt('7 / 10', 0, -200, 90, Z.mint, 'center'); txt('Galti yahan hui:', -210, -80, 32, '#C9D1FF', 'left', 800);
            [['Q3', 'factor ka sign'], ['Q7', 'discriminant']].forEach(([q, s], i) => { const y = 0 + i * 100, p = eo(seg(t, wg + i * 0.2, wg + i * 0.2 + 0.25)); ctx.save(); ctx.globalAlpha = p; ctx.fillStyle = 'rgba(255,107,90,0.3)'; ctx.beginPath(); ctx.roundRect(-210, y - 40, 420, 80, 18); ctx.fill(); txt(q, -180, y, 34, '#FF9A8A', 'left'); txt(s, 170, y, 28, '#fff', 'right', 700); ctx.restore(); }); }
        });
      } else {
        only(veer, golu); sunAt(C.p(0, 1, KZ)); pose(t, 'happy', 'happy', { pad: 1 }, {}); two(t, t - wp, Le(10) - wp); blit();
        const p = eob(seg(t, wp, wp + 0.25)); ctx.save(); ctx.translate(540, 400); ctx.scale(p, p); ctx.fillStyle = 'rgba(14,21,48,0.92)'; ctx.beginPath(); ctx.roundRect(-330, -150, 660, 300, 30); ctx.fill();
        [['HEADING', wh], ['STEPS', ws], ['LABEL', wl]].forEach(([s, w0], i) => { const y = -90 + i * 90; txt(s, -230, y, 52, '#fff', 'left'); if (t > w0) K.tick(230, y, 1.1 * eob(seg(t, w0, w0 + 0.2))); }); ctx.restore();
      }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(Wd('Zeta', 10), 'sparkle', { dur: 0.7, gain: 0.5 }); cue(wm, 'pop'); cue(wg - 0.1, 'slide', { gain: 0.5 }); cue(wp, 'whoosh', { gain: 0.5 }); [wh, ws, wl].forEach((w) => cue(w, 'ding', { gain: 0.5 })); }

  // 11 · END: which mistake is yours? 1 / 2 / 3 pulse; hard cut
  { const st = cut(11), ks = [6, 7, 9];
    add({ id: 'B11', at: st, note: 'desk + three cards 1 NO HEADING / 2 NO STEPS / 3 NO LABELS, each pulses on ek / do / teen; TUMHARI GALTI KAUNSI? top; COMMENT 1 / 2 / 3; hard cut', draw(lt, d, t) {
      deskTop(); chip('TUMHARI GALTI KAUNSI?', 540, 330, seg(lt, 0.02, 0.25), '#FFFFFF', INK, 58);
      [['1', 'NO HEADING'], ['2', 'NO STEPS'], ['3', 'NO LABELS']].forEach(([n, s], i) => { const w0 = W(11, ks[i]), hi = t > w0 && t < w0 + 0.5 ? 1 : 0, p = eob(seg(lt, 0.1 + i * 0.1, 0.35 + i * 0.1)); if (p <= 0) return;
        ctx.save(); ctx.translate(540, 560 + i * 190); ctx.scale(p * (1 + hi * 0.08), p * (1 + hi * 0.08)); ctx.rotate((i - 1) * 0.015); ctx.fillStyle = hi ? YEL : PAPER; ctx.beginPath(); ctx.roundRect(-400, -75, 800, 150, 26); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
        ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(-320, 0, 50, 0, 7); ctx.fill(); T(n, -320, 4, 60, '#fff'); T(s, 40, 4, 64, INK); ctx.restore(); });
      if (t > W(11, ks[0])) chip('COMMENT: 1 / 2 / 3', 540, 1160, seg(t, W(11, ks[0]), W(11, ks[0]) + 0.25), Z.coral, '#fff', 58);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); [6, 7, 9].forEach((k) => cue(W(11, k), 'pop', { gain: 0.6 })); }

  return { shots: S, cues: CUES };
}
