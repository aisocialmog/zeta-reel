// "Paper se ek raat pehle..." (Zeta trial reel): Hinglish, blocky 3D. Night-before-exam panic → twist: this night hasn't come yet.
import { L, Le, Wd } from './core/timing.js';
import * as K from './core/zkit.js';
const { V3, Z, blink, clamp, lerp, seg, eo, eio, eob, THREE, txt, pill, slam, cross, phoneUI, dim, rewind, abCard } = K;

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +Math.max(0, t).toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const scene = new THREE.Scene();
  const sun = K.WD.sunlight(scene, E, { pos: [-6, 9, 8], target: [0, 1, -1], box: 8, i: 2.3, hemi: 1.0 });
  const lamp = new THREE.PointLight('#FFC27A', 0, 9, 1.6); scene.add(lamp);
  const red = new THREE.PointLight('#FF3B3B', 0, 8, 1.6); scene.add(red);
  const R = K.room(scene, E, { wall: '#DDE3FF', side: '#C9D1FF', calText: 'BOARDS', day: 77, rug: Z.coral, blanket: Z.indigo });
  const C = K.classroom(scene, { origin: [40, 0, 0], board: 'BOARD EXAM · MATHS' });
  const kabir = K.person('kabir'), mummy = K.person('mummy'), bot = new K.ZetaBot();
  const kids = K.extras.slice(0, 4).map((l) => K.person(l));
  const all = [kabir, mummy, ...kids]; all.forEach((a) => scene.add(a.group)); scene.add(bot.group);
  const only = (...xs) => { all.forEach((a) => (a.group.visible = xs.includes(a))); bot.group.visible = xs.includes(bot); red.intensity = 0; };
  const mood = (night) => { sun.key.intensity = night ? 0.3 : 2.3; sun.group.children.forEach((c) => { if (c.isHemisphereLight) c.intensity = night ? 0.3 : 1.0; }); lamp.intensity = night ? 10 : 0; lamp.position.set(3.6, 2.8, 1.2); R.setNight(night); scene.background = new THREE.Color(night ? '#0B1030' : '#BFE6FF'); };
  const sunAt = (v) => { sun.key.target.position.copy(v); sun.key.position.copy(v).add(V3(-6, 9, 8)); };
  const { shoot } = K.makeShoot(E, scene);
  const talk = (t, i) => (t >= L(i) && t <= Le(i) ? t : null);
  const ctx = () => K.ctx;
  const atDesk = () => kabir.at(2.95, 0.12, 0.7, Math.PI / 2);
  const clock = (s, y, col = '#FF4D4D', size = 150) => { const c = ctx(); c.save(); c.translate(540, y); c.font = `900 ${size}px Inter`; const w = c.measureText(s).width + 80; c.fillStyle = 'rgba(7,11,30,0.88)'; c.beginPath(); c.roundRect(-w / 2, -size * 0.7, w, size * 1.4, 30); c.fill(); c.shadowColor = col; c.shadowBlur = 30; txt(s, 0, 6, size, col, 'center'); c.restore(); };
  const chapters = ['Real Numbers', 'Polynomials', 'Linear Eq.', 'Quadratic', 'AP', 'Triangles', 'Coordinate', 'Trigonometry', 'Heights & Dist.', 'Circles', 'Areas', 'Surface Areas', 'Statistics', 'Probability'];
  const scroll = (t0, t, x0 = 540, w = 760) => { // giant syllabus scroll unrolling from the top
    const c = ctx(), p = eo(seg(t, t0, t0 + 1.1)), h = lerp(0, w < 600 ? 900 : 1050, p); if (p <= 0) return; c.save(); c.translate(x0, 250);
    c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(-w / 2 + 14, 14, w, h); c.fillStyle = '#FFF3D6'; c.fillRect(-w / 2, 0, w, h);
    c.save(); c.beginPath(); c.rect(-w / 2, 0, w, h); c.clip(); txt('SYLLABUS · MATHS', 0, 60, 52, '#B5372E', 'center');
    chapters.forEach((ch, i) => { const y = 130 + i * 66; c.strokeStyle = '#3B4A7A'; c.lineWidth = 5; c.strokeRect(-w / 2 + 50, y - 22, 44, 44); txt(ch, -w / 2 + 120, y, w < 600 ? 34 : 40, '#1F2440', 'left', 800); }); c.restore();
    c.fillStyle = '#C9A56A'; c.beginPath(); c.roundRect(-w / 2 - 30, h - 30, w + 60, 60, 30); c.fill(); c.fillStyle = '#8A6A3A'; c.fillRect(-w / 2 - 44, h - 18, 22, 36); c.fillRect(w / 2 + 22, h - 18, 22, 36); c.restore();
  };

  // 0 · HOOK: 11 PM, giant syllabus scroll unrolls over Kabir
  { const st = cut(0), wg = Wd('gyarah', 0), wd = Wd('das', 0);
    add({ id: 'B00', at: st, note: 'NEW HOOK: night room, a giant syllabus scroll crashes down from the ceiling over Kabir; 11:00 PM clock', draw(lt, d, t, blit) {
      only(kabir); mood(true); sunAt(V3(0, 1, 0)); kabir.at(0.9, 0.04, 0.6).face(V3(0, 2, 8)); kabir.set({ mood: t > 0.6 ? 'shock' : 'worried', talk: talk(t, 0), armsUp: t > 0.6 ? 0.7 : 0, blink: blink(t) });
      shoot(V3(0.4, 2.4, 5.6), V3(0.4, 2.4, 4.6), V3(0.4, 1.9, 0.6), null, eio(clamp(lt / d)), { t, f: 1.15, fov: 46, shake: t > 0.55 && t < 0.9 ? 0.04 : 0 });
      blit(); scroll(0.05, t, 330, 520);
      if (t > wd - 0.1) pill('KAL 10 AM · BOARD PAPER', 1190, '#FFFFFF', 'rgba(232,51,63,0.92)', 44);
      if (t > wg - 0.1) clock('11:00 PM', 1060, '#FF4D4D', 110);
    } });
    cue(0.05, 'zip', { gain: 0.8 }); cue(0.55, 'slam', { gain: 1 }); cue(wd, 'tock'); cue(wg, 'heartbeat', { gain: 0.7 }); }

  // 1 · 14 chapters, read: zero
  { const st = cut(1), w14 = Wd('Chaudah', 1), w0 = Wd('Zero', 1);
    add({ id: 'B01', at: st, note: 'scroll close-up: 14 empty checkboxes tick... none; PADHE 0/14 slams red', draw(lt, d, t, blit) {
      only(kabir); mood(true); kabir.at(0, 0.04, 0.6).face(V3(0, 2, 8)); kabir.set({ mood: 'worried', talk: talk(t, 1), blink: blink(t) });
      kabir.at(0.9, 0.04, 0.6); shoot(V3(0.4, 2.4, 4.6), null, V3(0.4, 1.9, 0.6), null, 0, { t, f: 1.15, fov: 46 }); blit(); dim(0.25);
      scroll(st - 1.2, t, 330, 520);
      if (t > w14) slam(['14 CHAPTERS'], 1060, seg(t, w14, w14 + 0.25), '#FFFFFF', 90, 0.03);
      if (t > w0) slam(['PADHE: 0 / 14'], 1180, seg(t, w0, w0 + 0.25), '#FF4D4D', 110);
    } });
    cue(w14, 'pop'); cue(w0, 'slam', { gain: 0.8 }); }

  // 2 · Mummy at the door
  { const st = cut(2);
    add({ id: 'B02', at: st, note: 'Mummy peeks in at the door with a sweet smile; Kabir at the desk freezes', draw(lt, d, t, blit) {
      only(mummy, kabir); mood(true); sunAt(V3(1, 1, -2));
      mummy.at(3.3, 0.04, -3.0).face(V3(-1, 0, 1)); mummy.set({ mood: 'happy', talk: talk(t, 2), blink: blink(t) });
      kabir.at(-0.6, 0.04, 0.2).face(V3(3.3, 0, -3)); kabir.set({ mood: 'shock', blink: blink(t, 1) });
      shoot(V3(-1.2, 2.6, 2.4), V3(-0.8, 2.6, 1.6), V3(2.6, 2.2, -2.4), null, eo(clamp(lt / d)), { t, f: 1.25, fov: 46 });
      blit();
    } });
    cue(st, 'slide', { gain: 0.4 }); }

  // 3 · "Haan mummy, bas revision" + JHOOTH meter
  { const st = cut(3), wr = Wd('revision', 3);
    add({ id: 'B03', at: st, note: 'Kabir thumbs-up fake smile; 2D JHOOTH METER needle swings to max', draw(lt, d, t, blit) {
      only(kabir); mood(true); kabir.at(0, 0.04, 0.6).face(V3(0, 2, 8)); kabir.set({ mood: 'happy', thumbs: true, talk: talk(t, 3), blink: blink(t) });
      shoot(V3(0, 2.6, 3.2), V3(0, 2.6, 2.7), V3(0, 2.3, 0.6), null, eo(clamp(lt / d)), { t, f: 1.45, fov: 44 }); blit();
      const c = ctx(), a = lerp(-1.3, 1.25, eob(seg(t, wr - 0.2, wr + 0.3))) + (t > wr ? Math.sin(t * 40) * 0.05 : 0);
      c.save(); c.translate(540, 520); c.fillStyle = 'rgba(7,11,30,0.85)'; c.beginPath(); c.roundRect(-300, -210, 600, 290, 40); c.fill();
      [['#3DE0B0', -1.57, -0.52], ['#F2C230', -0.52, 0.52], ['#FF4D4D', 0.52, 1.57]].forEach(([col, a0, a1]) => { c.strokeStyle = col; c.lineWidth = 34; c.beginPath(); c.arc(0, 40, 190, a0 - 1.57, a1 - 1.57); c.stroke(); });
      c.save(); c.translate(0, 40); c.rotate(a); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-10, 0); c.lineTo(0, -180); c.lineTo(10, 0); c.fill(); c.restore(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 40, 20, 0, 7); c.fill();
      txt('JHOOTH METER', 0, -170, 40, '#FFFFFF', 'center'); c.restore();
      if (t > wr + 0.3) slam(['100% JHOOTH'], 860, seg(t, wr + 0.3, wr + 0.55), '#FF4D4D', 100);
    } });
    cue(wr - 0.2, 'zip'); cue(wr + 0.3, 'alarm', { dur: 0.6, gain: 0.5 }); }

  // 4 · the plan: 10 min per chapter
  { const st = cut(4), wd = Wd('das', 4);
    add({ id: 'B04', at: st, note: 'Kabir at desk, smug; sticky note 14 x 10 MIN = DONE; clock hands spin', draw(lt, d, t, blit) {
      only(kabir); mood(true); sunAt(V3(-2, 1, -1)); kabir.at(-2.8, -0.16, -1.2, Math.PI / 2 - 0.4); kabir.set({ sit: 1, mood: 'smug', talk: talk(t, 4), blink: blink(t) });
      shoot(V3(-1.0, 2.5, 2.2), V3(-1.3, 2.4, 1.6), V3(-2.7, 1.6, -1.2), null, eio(clamp(lt / d)), { t, f: 1.3, fov: 44 }); blit();
      const c = ctx(); c.save(); c.translate(760, 1060); c.rotate(-0.06); const p = eob(seg(lt, 0.1, 0.4)) * 0.75; c.scale(p, p); c.fillStyle = '#FFE066'; c.fillRect(-260, -150, 520, 300); txt('PLAN', 0, -90, 50, '#B5372E', 'center'); txt('14 × 10 MIN', 0, -10, 66, '#1F2440', 'center'); if (t > wd) txt('= DONE 😎'.replace(' 😎', ''), 0, 80, 66, '#18B98A', 'center'); c.restore();
      c.save(); c.translate(260, 1080); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 110, 0, 7); c.fill(); c.strokeStyle = '#1F2440'; c.lineWidth = 10; c.stroke(); const h = t * 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(h) * 80, -Math.cos(h) * 80); c.stroke(); c.lineWidth = 7; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(h * 12) * 95, -Math.cos(h * 12) * 95); c.stroke(); c.restore();
    } });
    cue(st + 0.1, 'pop'); cue(wd, 'ding', { gain: 0.5 }); }

  // 5 · falls asleep → 7 AM alarm
  { const st = cut(5), wa = Wd('aankh', 5), ws = Wd('saat', 5);
    add({ id: 'B05', at: st, note: 'Kabir dozes on the open book, Zzz floats; at "aankh khuli" white flash, sunlight, 7:00 AM alarm', draw(lt, d, t, blit) {
      const day = t > wa; only(kabir); mood(!day); sunAt(V3(-2, 1, -1)); kabir.at(-2.8, -0.16, -1.2, Math.PI / 2 - 0.4); kabir.set({ sit: 1, mood: day ? 'shock' : 'neutral', blink: day ? blink(t) : 1, lean: day ? 0 : 0.5, nod: day ? 0 : 0.4 });
      shoot(V3(-1.2, 2.3, 1.8), V3(-1.5, 2.2, 1.3), V3(-2.7, 1.5, -1.2), null, eio(clamp(lt / d)), { t, f: 1.3, fov: 44, shake: day && t < wa + 0.4 ? 0.05 : 0 }); blit();
      if (!day) for (let i = 0; i < 3; i++) { const k = ((t * 0.6 + i / 3) % 1); txt('Z', 640 + k * 120 + i * 20, 760 - k * 300, 60 + k * 40, `rgba(255,255,255,${1 - k})`, 'center'); }
      if (day) { const f = 1 - seg(t, wa, wa + 0.35); if (f > 0) { const c = ctx(); c.fillStyle = `rgba(255,255,255,${f})`; c.fillRect(0, 0, 1080, 1920); } clock('7:00 AM', 1060, '#FF4D4D', 120); }
      if (t > ws) slam(['PAPER: 10 AM'], 330, seg(t, ws, ws + 0.25), '#FFFFFF', 90);
    } });
    cue(st + 0.2, 'inhale', { gain: 0.4 }); cue(wa, 'alarm', { dur: 1.6, gain: 0.9 }); cue(ws, 'slam', { gain: 0.6 }); }

  // 6 · exam hall: Q1 from the chapter he never opened
  { const st = cut(6), wq = Wd('sawaal', 6), wn = Wd('nahi', 6);
    add({ id: 'B06', at: st, note: 'exam hall, red heartbeat tint; question paper Q1: TRIGONOMETRY with NEVER OPENED stamp', draw(lt, d, t, blit) {
      only(kabir, ...kids); mood(false); const dk = C.desks[4]; sunAt(dk);
      kabir.at(dk.x, 0.04, dk.z + 0.9).face(V3(dk.x, 0, dk.z - 6)); kabir.set({ mood: 'shock', blink: blink(t) });
      kids.forEach((k, i) => { const p = C.desks[[0, 2, 6, 8][i]]; k.at(p.x, 0.04, p.z + 0.9).face(V3(p.x, 0, p.z - 6)); k.set({ mood: 'neutral', blink: blink(t, i) }); });
      shoot(C.p(0, 3.2, 4.8), C.p(0, 2.9, 3.6), V3(dk.x, 2.0, dk.z), null, eio(clamp(lt / d)), { t, f: 1.2, fov: 50, shake: 0.015 }); blit();
      const c = ctx(), hb = Math.pow(Math.max(0, Math.sin(t * 7)), 6); c.fillStyle = `rgba(200,20,30,${0.12 + hb * 0.18})`; c.fillRect(0, 0, 1080, 1920);
      const p = eo(seg(lt, 0.15, 0.5)); c.save(); c.translate(540, lerp(1500, 520, p)); c.rotate(-0.03); c.scale(0.72, 0.72); c.fillStyle = '#FFFFFF'; c.fillRect(-380, -320, 760, 640);
      txt('BOARD EXAM · MATHS', 0, -260, 42, '#1F2440', 'center'); c.fillStyle = '#1F2440'; c.fillRect(-340, -225, 680, 4);
      txt('Q1.', -340, -160, 52, '#E8333F', 'left'); txt('Trigonometry:', -250, -160, 46, '#1F2440', 'left', 800); txt('Prove that…', -250, -95, 42, '#5A6080', 'left', 700);
      for (let i = 0; i < 3; i++) { c.fillStyle = '#C9CEDF'; c.fillRect(-340, -20 + i * 60, 680 - i * 120, 10); }
      c.restore();
      if (t > wq) { const q = seg(t, wq, wq + 0.25); c.save(); c.translate(540, 1150); c.rotate(-0.06); c.scale(lerp(2.2, 1, eob(q)), lerp(2.2, 1, eob(q))); c.globalAlpha = clamp(q * 2); c.strokeStyle = '#E8333F'; c.lineWidth = 14; c.beginPath(); c.roundRect(-330, -80, 660, 160, 18); c.stroke(); txt('KABHI KHOLA HI NAHI', 0, 4, 56, '#E8333F', 'center'); c.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + 0.3, 'heartbeat'); cue(wq, 'stamp', { gain: 0.9 }); cue(wn, 'heartbeat'); }

  // 7 · freeze + rewind: Zeta Bot "Ruko"
  { const st = cut(7), wr = Wd('Ruko', 7);
    add({ id: 'B07', at: st, note: 'VHS rewind lines, back to tonight; Zeta Bot zooms in: RUKO', draw(lt, d, t, blit) {
      only(bot, kabir); mood(false); sunAt(V3(0, 1, 0)); kabir.at(-0.6, 0.04, 0.4).face(V3(0.9, 2, 1)); kabir.set({ mood: 'shock', blink: blink(t) });
      bot.at(0.9, 2.6, 0.9).face(V3(0, 2, 6)); bot.set({ t, mood: 'happy', scale: eob(seg(lt, 0.4, 0.8)), tag: true });
      shoot(V3(0.2, 2.7, 5.0), V3(0.4, 2.7, 4.0), V3(0.4, 2.3, 0.7), null, eio(clamp(lt / d)), { t, fov: 42, look: { bloom: 0.45 } }); blit();
      rewind(seg(lt, 0, 0.5));
      if (lt > 0.45) slam(['RUKO.'], 420, seg(lt, 0.45, 0.7), '#3DE0B0', 150);
      if (t > Wd('aayi', 7)) pill('ye raat abhi aayi NAHI', 1170, '#FFFFFF', 'rgba(14,21,48,0.9)', 46);
    } });
    cue(st, 'zip', { gain: 0.9 }); cue(st + 0.45, 'sparkle', { dur: 0.8 }); cue(st + 0.5, 'pop'); }

  // 8 · "Matlab?"
  { const st = cut(8);
    add({ id: 'B08', at: st, note: 'Kabir close-up, confused, big ? pops', draw(lt, d, t, blit) {
      only(kabir); mood(false); kabir.at(0, 0.04, 0.6).face(V3(0, 2, 8)); kabir.set({ mood: 'worried', talk: talk(t, 8), blink: blink(t) });
      shoot(V3(0, 2.6, 2.9), null, V3(0, 2.35, 0.6), null, 0, { t, f: 1.5, fov: 42 }); blit();
      slam(['?'], 420, seg(lt, 0, 0.2), '#F2C230', 220);
    } });
    cue(st, 'boing', { gain: 0.5 }); }

  // 9 · calendar: boards are ~2.5 months away
  { const st = cut(9), wm = Wd('mahine', 9), wa = Wd('aaj', 9);
    add({ id: 'B09', at: st, note: 'calendar pages fly Dec → Jan → Feb; BOARDS ~2.5 MAHINE; then AAJ circle', draw(lt, d, t, blit) {
      only(kabir, bot); mood(false); kabir.at(-0.6, 0.04, 0.4).face(V3(0, 2, 8)); kabir.set({ mood: 'worried', blink: blink(t) }); bot.at(1.0, 2.7, 0.8).face(V3(0, 2, 6)); bot.set({ t });
      shoot(V3(0.2, 2.6, 4.8), null, V3(0.2, 2.2, 0.6), null, 0, { t, fov: 42 }); blit(); dim(0.4);
      const c = ctx(), months = ['DEC', 'JAN', 'FEB'], k = clamp((t - L(9)) / 1.4) * 2; const mi = Math.min(2, Math.floor(k));
      c.save(); c.translate(540, 620); c.rotate(0.02); c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-260, -240, 520, 480, 30); c.fill(); c.fillStyle = mi === 2 ? '#E8333F' : '#4B3FD8'; c.beginPath(); c.roundRect(-260, -240, 520, 130, [30, 30, 0, 0]); c.fill();
      txt(months[mi], 0, -175, 80, '#FFFFFF', 'center'); txt(mi === 2 ? 'BOARDS' : mi === 0 ? 'AAJ' : '…', 0, 40, mi === 2 ? 100 : 120, '#1F2440', 'center'); c.restore();
      if (t > wm) pill('~ DHAI MAHINE BAAKI', 980, '#0E1530', '#3DE0B0', 52);
      if (t > wa) slam(['AAJ SHURU = NO RAAT'], 1180, seg(t, wa, wa + 0.25), '#FFFFFF', 76);
    } });
    for (let i = 0; i < 3; i++) cue(L(9) + i * 0.7, 'whoosh', { gain: 0.4 }); cue(wm, 'ding', { gain: 0.5 }); cue(wa, 'slam', { gain: 0.6 }); }

  // 10 · "Toh aaj kya karun?"
  { const st = cut(10);
    add({ id: 'B10', at: st, note: 'Kabir turns to the bot, hopeful, hands together', draw(lt, d, t, blit) {
      only(kabir, bot); mood(false); kabir.at(-0.4, 0.04, 0.5).face(V3(0.9, 2, 1)); kabir.set({ mood: 'happy', talk: talk(t, 10), pad: 0, blink: blink(t) }); bot.at(0.9, 2.6, 0.9).face(V3(-0.4, 2, 0.5)); bot.set({ t });
      shoot(V3(-1.6, 2.7, 3.4), V3(-1.3, 2.6, 2.8), V3(0.3, 2.4, 0.7), null, eo(clamp(lt / d)), { t, fov: 42 }); blit();
    } });
    cue(st, 'pop', { gain: 0.4 }); }

  // 11 · Ace My Exams plan (recreated UI)
  const plan = [['Day 1', 'Trigonometry'], ['Day 2', 'Triangles'], ['Day 3', 'Circles'], ['Day 4', 'Quadratic'], ['Day 5', 'Revision']];
  { const st = cut(11), wm = Wd('mission', 11), wh = Wd('mushkil', 11);
    add({ id: 'B11', at: st, note: 'phone (recreated Zeta UI): Ace My Exams, chapters ticked → day-by-day missions, hardest first', draw(lt, d, t, blit) {
      only(kabir, bot); mood(false); kabir.at(-0.5, 0.04, 0.4, 0.4); kabir.set({ mood: 'happy', phone: 1 }); bot.at(0.9, 2.6, 0.9).face(V3(0, 2, 6)); bot.set({ t });
      shoot(V3(0.2, 2.6, 4.6), null, V3(0.2, 2.2, 0.6), null, 0, { t, fov: 42 }); blit(); dim(0.45);
      phoneUI(540, lerp(1000, 760, eo(seg(lt, 0, 0.3))), 1.0, () => { const c = ctx(); c.fillStyle = Z.navy; c.fillRect(-250, -480, 500, 960);
        c.fillStyle = Z.mint; c.beginPath(); c.roundRect(-210, -420, 60, 60, 14); c.fill(); txt('Z', -180, -390, 40, Z.navy, 'center'); txt('Ace My Exams', -130, -390, 38, '#fff');
        txt('Hardest first · roz ek mission', -210, -320, 26, '#C9D1FF', 'left', 600);
        plan.forEach(([dd, ch], i) => { const y = -230 + i * 100, p = eo(seg(t, L(11) + 0.6 + i * 0.25, L(11) + 0.9 + i * 0.25)); c.save(); c.globalAlpha = p; c.translate((1 - p) * 60, 0);
          c.fillStyle = i === 0 ? 'rgba(255,107,90,0.25)' : 'rgba(255,255,255,0.07)'; c.beginPath(); c.roundRect(-210, y - 38, 420, 76, 18); c.fill(); txt(dd, -185, y, 28, i === 0 ? Z.coral : '#9AA3BF', 'left', 800); txt(ch, -60, y, 32, '#fff', 'left', 700); c.restore(); });
        if (t > wm) { c.fillStyle = Z.coral; c.beginPath(); c.roundRect(-210, 300, 420, 90, 45); c.fill(); txt("Today's mission →", 0, 345, 32, '#fff', 'center'); }
      });
      if (t > wh) pill('SABSE MUSHKIL PEHLE', 290, '#0E1530', '#3DE0B0', 46);
    } });
    cue(st, 'whoosh', { gain: 0.4 }); for (let i = 0; i < 5; i++) cue(L(11) + 0.6 + i * 0.25, 'pop', { gain: 0.3 }); cue(wm, 'ding'); }

  // 12 · CTA: comment PLAN
  { const st = cut(12), wc = Wd('Comment', 12), wp = Wd('PLAN', 12);
    add({ id: 'B12', at: st, note: 'Kabir points at the viewer: COMMENT "PLAN" button + link DM mein', draw(lt, d, t, blit) {
      only(kabir, bot); mood(false); kabir.at(0, 0.04, 0.6).face(V3(0, 2, 8)); kabir.set({ mood: 'happy', point: 1, talk: talk(t, 12), blink: blink(t) }); bot.at(1.3, 3.0, 0.6).face(V3(0, 2, 8)); bot.set({ t });
      shoot(V3(0.3, 2.6, 4.2), V3(0.3, 2.5, 3.4), V3(0.3, 2.2, 0.6), null, eio(clamp(lt / d)), { t, fov: 44 }); blit();
      const p = seg(t, wc - 0.1, wc + 0.25); if (p > 0) { const c = ctx(), s = lerp(0.4, 1, eob(p)); c.save(); c.translate(540, 470); c.scale(s, s); c.fillStyle = Z.coral; c.beginPath(); c.roundRect(-330, -80, 660, 160, 80); c.fill(); txt('COMMENT "PLAN"', 0, 2, 66, '#fff', 'center'); c.restore(); }
      if (t > wp) pill('free plan link DM mein', 620, Z.mint);
    } });
    cue(wc, 'pop'); cue(wp, 'ding', { gain: 0.6 }); }

  // 13 · A/B: aaj se vs kal se pakka (hard cut)
  { const st = cut(13), wa = Wd('A', 13);
    add({ id: 'B13', at: st, note: 'A/B buttons over a dim room: A aaj se shuru / B kal se pakka; hard cut', draw(lt, d, t, blit) {
      only(kabir); mood(true); kabir.at(0, 0.04, 0.6).face(V3(0, 2, 8)); kabir.set({ mood: 'smug', talk: talk(t, 13), blink: blink(t) });
      shoot(V3(0, 2.6, 3.6), null, V3(0, 2.2, 0.6), null, 0, { t, f: 1.4, fov: 44 }); blit(); dim(0.35);
      abCard(wa - 0.1, t, 'Aaj se shuru', 'Kal se pakka 😴'.replace(' 😴', ''), null);
      txt('SACH BATAO 👇'.replace(' 👇', ''), 540, 430, 70, '#FFFFFF', 'center');
    } });
    cue(wa - 0.1, 'pop'); cue(Wd('kal', 13), 'pop'); }

  return { shots: S, cues: CUES };
}
