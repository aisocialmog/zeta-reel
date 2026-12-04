// "Maine kuch nahi padha" (Zeta trial reel, 4 Dec 2026): Hinglish, blocky 3D. That-one-friend trope + night-vision "caught" reveal.
import { L, Le, Wd } from './core/timing.js';
import * as K from './core/zkit.js';
const { V3, Z, blink, clamp, lerp, seg, eo, eio, eob, THREE, txt, pill, slam, tick, cross, phoneUI, dim } = K;

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +Math.max(0, t).toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const scene = new THREE.Scene();
  const sun = K.WD.sunlight(scene, E, { pos: [-6, 9, 8], target: [0, 1, -1], box: 8, i: 2.3, hemi: 1.0 });
  const lamp = new THREE.PointLight('#FFC27A', 0, 9, 1.6); scene.add(lamp);
  const R = K.room(scene, E, { wall: '#E6DDFF', side: '#D2C6F7', calText: 'TEST KAL', day: 1, rug: Z.mint, blanket: Z.coral });
  const C = K.classroom(scene, { origin: [40, 0, 0], board: 'UNIT TEST · MATHS' });
  const kabir = K.person('kabir'), vivek = K.person({ ...K.LOOKS.sharma, name: 'Vivek' }), bot = new K.ZetaBot();
  const kids = K.extras.slice(0, 4).map((l) => K.person(l));
  const all = [kabir, vivek, ...kids]; all.forEach((a) => scene.add(a.group)); scene.add(bot.group);
  const only = (...xs) => { all.forEach((a) => (a.group.visible = xs.includes(a))); bot.group.visible = xs.includes(bot); };
  const mood = (night, lampOn = 0) => { sun.key.intensity = night ? 0.25 : 2.3; sun.group.children.forEach((c) => { if (c.isHemisphereLight) c.intensity = night ? 0.25 : 1.0; }); lamp.intensity = night ? 12 * lampOn : 0; lamp.position.set(3.7, 2.7, 1.0); R.setNight(night); scene.background = new THREE.Color(night ? '#0B1030' : '#BFE6FF'); };
  const sunAt = (v) => { sun.key.target.position.copy(v); sun.key.position.copy(v).add(V3(-6, 9, 8)); };
  const { shoot } = K.makeShoot(E, scene);
  const talk = (t, i) => (t >= L(i) && t <= Le(i) ? t : null);
  const ctx = () => K.ctx;
  const atDesk = (a) => a.at(2.95, 0.12, 0.7, Math.PI / 2);
  // NEW HOOK LOOK: night-vision "leaked footage" overlay (green tint, scanlines, REC, timestamp)
  const nv = (t, stamp = '11:42 PM', label = 'CAM 01') => {
    const c = ctx(); c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = '#2BFF6A'; c.fillRect(0, 0, 1080, 1920); c.restore();
    c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(20,90,40,0.35)'; c.fillRect(0, 0, 1080, 1920); c.restore();
    c.save(); for (let y = (t * 120) % 8; y < 1920; y += 8) { c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(0, y, 1080, 3); }
    for (let i = 0; i < 90; i++) { const x = (Math.sin(i * 91.3 + t * 37) * 0.5 + 0.5) * 1080, y = (Math.sin(i * 47.7 + t * 53) * 0.5 + 0.5) * 1920; c.fillStyle = 'rgba(200,255,200,0.25)'; c.fillRect(x, y, 3, 3); }
    const g = c.createRadialGradient(540, 960, 400, 540, 960, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.75)'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920);
    c.strokeStyle = 'rgba(190,255,190,0.85)'; c.lineWidth = 6; [[130, 300, 1, 1], [950, 300, -1, 1], [130, 1500, 1, -1], [950, 1500, -1, -1]].forEach(([x, y, sx, sy]) => { c.beginPath(); c.moveTo(x, y + sy * 70); c.lineTo(x, y); c.lineTo(x + sx * 70, y); c.stroke(); });
    if (Math.sin(t * 6) > 0) { c.fillStyle = '#FF3B3B'; c.beginPath(); c.arc(185, 360, 16, 0, 7); c.fill(); }
    txt('REC', 215, 362, 40, 'rgba(220,255,220,0.95)', 'left', 800); txt(label, 895, 362, 40, 'rgba(220,255,220,0.95)', 'right', 800);
    txt(stamp, 895, 1450, 44, 'rgba(220,255,220,0.95)', 'right', 800); c.restore();
  };
  const timer = (s, x, y, col = '#FFFFFF') => { const c = ctx(); c.save(); c.translate(x, y); c.fillStyle = 'rgba(7,11,30,0.85)'; c.beginPath(); c.roundRect(-170, -70, 340, 140, 30); c.fill(); txt(s, 0, 4, 84, col, 'center'); c.restore(); };
  const zHead = (title, sub) => { const c = ctx(); c.fillStyle = Z.navy; c.fillRect(-250, -480, 500, 960); c.fillStyle = Z.mint; c.beginPath(); c.roundRect(-210, -420, 60, 60, 14); c.fill(); txt('Z', -180, -390, 40, Z.navy, 'center'); txt(title, -130, -390, 38, '#fff'); if (sub) txt(sub, -210, -320, 26, '#C9D1FF', 'left', 600); };
  const flame = (x, y, s) => { const c = ctx(); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#FF8A3D'; c.beginPath(); c.moveTo(0, -60); c.quadraticCurveTo(50, -10, 36, 26); c.quadraticCurveTo(20, 60, 0, 60); c.quadraticCurveTo(-20, 60, -36, 26); c.quadraticCurveTo(-50, -10, 0, -60); c.fill(); c.fillStyle = '#FFD43B'; c.beginPath(); c.moveTo(0, -10); c.quadraticCurveTo(24, 20, 14, 40); c.quadraticCurveTo(0, 56, -14, 40); c.quadraticCurveTo(-24, 20, 0, -10); c.fill(); c.restore(); };

  // 0a · HOOK: night-vision leaked footage of Vivek studying at 11:42 PM
  { const st = cut(0), wp = Wd('pehle', 0);
    add({ id: 'B00', at: st, note: 'NEW HOOK: night-vision "LEAKED FOOTAGE" CCTV look, REC dot, 11:42 PM: Vivek secretly studying under a desk lamp', draw(lt, d, t, blit) {
      only(vivek); mood(true, 1); sunAt(V3(3, 1, 0.7)); atDesk(vivek); vivek.set({ sit: 1, mood: 'neutral', pad: 0, blink: blink(t), nod: 0.25 + Math.sin(t * 3) * 0.05 });
      shoot(V3(4.75, 4.4, 4.4), V3(4.6, 4.1, 3.9), V3(3.0, 2.5, 0.7), null, eio(clamp(lt / 2)), { t, f: 1, fov: 46 }); blit();
      nv(t, '11:08 PM'); slam(['LEAKED FOOTAGE'], 520, seg(t, 0.08, 0.35), '#FF4D4D', 100, -0.05);
      if (t > wp - 0.3) slam(['"MAINE KUCH NAHI PADHA"'], 1150, seg(t, wp - 0.3, wp), '#FFFFFF', 70, 0.02);
    } });
    cue(0.02, 'zip', { gain: 0.7 }); cue(0.1, 'slam', { gain: 0.9 }); cue(wp - 0.3, 'pop'); }
  // 0b · classroom: Vivek tops anyway → "kaise?"
  { const st = Wd('Phir', 0) - 0.08, wt = Wd('top', 0), wk = Wd('kaise', 0);
    add({ id: 'B00b', at: st, note: 'daylight classroom: Vivek holds his test sheet, RANK 1 ribbon; big ? pops on "kaise"', draw(lt, d, t, blit) {
      only(vivek, ...kids); mood(false); sunAt(C.p(0, 1, 2)); vivek.at(...C.p(0, 0.04, 2.6).toArray()).face(C.p(0, 2, 9)); vivek.set({ mood: 'smug', thumbs: 1, blink: blink(t) });
      kids.forEach((k, i) => { const p = C.desks[[0, 2, 3, 5][i]]; k.at(p.x, 0.04, p.z + 0.9).face(vivek.group.position); k.set({ mood: 'shock', blink: blink(t, i) }); });
      shoot(C.p(0, 2.8, 6.4), C.p(0, 2.7, 5.6), C.p(0, 2.2, 2.6), null, eo(clamp(lt / d)), { t, f: 1.25, fov: 46 }); blit();
      if (t > wt) { const c = ctx(), p = eob(seg(t, wt, wt + 0.3)); c.save(); c.translate(540, 420); c.scale(p, p); c.fillStyle = '#F2C230'; c.beginPath(); c.roundRect(-230, -75, 460, 150, 30); c.fill(); txt('RANK 1', 0, 4, 90, '#1F2440', 'center'); c.restore(); }
      if (t > wk) slam(['KAISE?'], 1185, seg(t, wk, wk + 0.25), '#3DE0B0', 130);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(wt, 'ding'); cue(wk, 'boing', { gain: 0.6 }); }

  // 1 · Vivek: "sach mein yaar, kuch nahi padha"
  { const st = cut(1);
    add({ id: 'B01', at: st, note: 'close-up Vivek, innocent shrug-smile; pill: (test se 1 din pehle)', draw(lt, d, t, blit) {
      only(vivek); mood(false); sunAt(C.p(0, 1, 2)); vivek.at(...C.p(0, 0.04, 2.6).toArray()).face(C.p(0, 2, 9)); vivek.set({ mood: 'happy', talk: talk(t, 1), blink: blink(t), turn: Math.sin(t * 2) * 0.1 });
      shoot(C.p(0, 2.6, 5.2), C.p(0.3, 2.6, 4.7), C.p(0, 2.4, 2.6), null, eo(clamp(lt / d)), { t, f: 1.25, fov: 42 }); blit();
      pill('TEST SE 1 DIN PEHLE', 400, '#FFFFFF', 'rgba(14,21,48,0.85)', 46);
    } });
    cue(st, 'slide', { gain: 0.4 }); }

  // 2 · sleepover night: Kabir whispers from the bed
  { const st = cut(2), wd = Wd('dekha', 2);
    add({ id: 'B02', at: st, note: 'Vivek ka ghar, night: Kabir sits up on the bed, whispering to camera; Vivek asleep-ish on the rug side', draw(lt, d, t, blit) {
      only(kabir); mood(true, 0); sunAt(V3(-3.7, 1, -1)); kabir.at(-3.4, 0.62, -0.6).face(V3(0, 2, 8)); kabir.set({ sit: 1, mood: 'worried', talk: talk(t, 2), blink: blink(t) });
      shoot(V3(-2.2, 2.9, 3.0), V3(-2.6, 2.9, 2.2), V3(-3.4, 2.7, -0.6), null, eio(clamp(lt / d)), { t, f: 1.25, fov: 44 }); blit();
      pill('SLEEPOVER · VIVEK KA GHAR', 360, '#FFFFFF', 'rgba(75,63,216,0.9)', 44);
      if (t > wd) slam(['...'], 1120, seg(t, wd, wd + 0.2), '#FFFFFF', 140);
    } });
    cue(st, 'inhale', { gain: 0.5 }); cue(wd, 'heartbeat', { gain: 0.6 }); }

  // 3 · 11 PM: Vivek gets up and sits to study (night vision again)
  { const st = cut(3), wg = Wd('Gyarah', 3), wu = Wd('uth', 3);
    add({ id: 'B03', at: st, note: 'night-vision POV from the bed: 11:00 PM; desk lamp clicks on, Vivek sits down with the book', draw(lt, d, t, blit) {
      const on = t > wu; only(vivek); mood(true, on ? 1 : 0); sunAt(V3(3, 1, 0.7));
      if (on) { atDesk(vivek); vivek.set({ sit: 1, mood: 'neutral', blink: blink(t), nod: 0.25 }); } else { vivek.at(1.6, 0.04, 1.6).face(V3(4, 0, 0.7)); vivek.set({ walk: t * 8, mood: 'neutral', blink: 0 }); }
      shoot(V3(4.75, 3.7, 4.2), V3(4.6, 3.6, 3.9), V3(2.6, 2.4, 0.9), null, eio(clamp(lt / d)), { t, f: 1, fov: 46 }); blit();
      nv(t, '11:00 PM', 'KABIR KI AANKH');
      if (t > wg) slam(['11:00 PM'], 520, seg(t, wg, wg + 0.25), '#FFFFFF', 120);
      if (on) pill('SAB SO GAYE... YE NAHI', 1120, '#0E1530', '#3DE0B0', 46);
    } });
    cue(wg, 'tock', { gain: 0.8 }); cue(wu, 'pop', { gain: 0.7 }); }

  // 4 · 20 minutes, then a self-quiz on the phone
  { const st = cut(4), wb = Wd('bees', 4), wq = Wd('Phir', 4);
    add({ id: 'B04', at: st, note: 'Vivek at desk under lamp; 20:00 timer counts down fast; then phone with recreated Zeta Quiz Me (Q 3/10)', draw(lt, d, t, blit) {
      const ph = t > wq; only(vivek); mood(true, 1); sunAt(V3(3, 1, 0.7)); atDesk(vivek); vivek.set({ sit: 1, mood: 'neutral', phone: ph ? 1 : 0, blink: blink(t), nod: ph ? 0 : 0.25 });
      shoot(V3(4.75, 3.3, 3.9), V3(4.6, 3.2, 3.5), V3(3.0, 2.45, 0.7), null, eio(clamp(lt / d)), { t, f: 1, fov: 44 }); blit();
      if (!ph && t > wb) { const left = Math.max(0, 1200 - Math.floor((t - wb) * 700)); timer(`${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`, 540, 310, '#3DE0B0'); }
      if (ph) { dim(0.45); phoneUI(540, lerp(1100, 800, eo(seg(t, wq, wq + 0.3))), 0.82, () => { zHead('Quiz Me', 'Trigonometry · 10 sawaal'); const c = ctx();
        txt('Q 3/10', -210, -230, 34, Z.mint, 'left', 800); txt('sin 30° = ?', -210, -150, 52, '#fff', 'left', 800);
        [['1/2', 1], ['1', 0], ['√3/2', 0]].forEach(([s, ok], i) => { const y = -30 + i * 120, sel = ok && t > wq + 0.9; c.fillStyle = sel ? 'rgba(61,224,176,0.35)' : 'rgba(255,255,255,0.08)'; c.beginPath(); c.roundRect(-210, y - 45, 420, 90, 20); c.fill(); txt(s, -170, y, 40, '#fff', 'left', 800); if (sel) tick(160, y, 1.1); });
        for (let i = 0; i < 10; i++) { c.fillStyle = i < 2 ? Z.mint : i === 2 ? '#FFFFFF' : 'rgba(255,255,255,0.2)'; c.beginPath(); c.arc(-180 + i * 40, 380, 12, 0, 7); c.fill(); } }); }
    } });
    cue(wb, 'tock'); cue(wq, 'whoosh', { gain: 0.5 }); cue(wq + 0.9, 'ding', { gain: 0.6 }); }

  // 5 · streak 120 days
  { const st = cut(5), ws = Wd('streak', 5), w120 = Wd('sau', 5), wm = Wd('miss', 5);
    add({ id: 'B05', at: st, note: 'phone close-up: recreated Zeta dashboard, streak flame counts up to 120 din; Today\'s mission ticked', draw(lt, d, t, blit) {
      only(vivek); mood(true, 1); sunAt(V3(3, 1, 0.7)); atDesk(vivek); vivek.set({ sit: 1, mood: 'neutral', phone: 1, blink: blink(t) });
      shoot(V3(4.6, 3.2, 3.5), null, V3(3.0, 2.45, 0.7), null, 0, { t, f: 1, fov: 44 }); blit(); dim(0.55);
      phoneUI(540, 800, 0.86, () => { zHead('Dashboard', 'Vivek · Class 10'); const c = ctx();
        const n = Math.round(lerp(1, 120, eo(seg(t, ws, w120 + 0.6)))); flame(-120, -150, 1.6); txt(String(n), 40, -160, 110, '#FFFFFF', 'center'); txt('DIN STREAK', 40, -70, 34, '#FF8A3D', 'center');
        c.fillStyle = 'rgba(255,255,255,0.08)'; c.beginPath(); c.roundRect(-210, 40, 420, 230, 24); c.fill(); txt("Today's mission", -180, 85, 32, '#fff', 'left', 800);
        [['Notes 20 min', 0.3], ['Quiz Me 10 Q', 0.7]].forEach(([s, k], i) => { txt(s, -180, 150 + i * 70, 30, '#C9D1FF', 'left', 700); if (t > ws + k) tick(150, 150 + i * 70, 0.8); }); });
      if (t > wm) slam(['0 DIN MISS'], 1150, seg(t, wm, wm + 0.25), '#3DE0B0', 100);
    } });
    cue(ws, 'sparkle', { dur: 1, gain: 0.6 }); cue(w120, 'pop'); cue(wm, 'slam', { gain: 0.6 }); }

  // 6 · caught: Vivek turns around
  { const st = cut(6);
    add({ id: 'B06', at: st, note: 'Vivek spins round on the chair, lamp in his face, shocked; camera snap-zoom + shake', draw(lt, d, t, blit) {
      only(vivek); mood(true, 1); sunAt(V3(3, 1, 0.7)); vivek.at(2.95, 0.12, 0.7).face(V3(-3, 0, 0)); vivek.set({ sit: 1, mood: 'shock', talk: talk(t, 6), blink: 0 });
      shoot(V3(-0.6, 2.7, 0.7), V3(0.6, 2.6, 0.7), V3(2.95, 2.3, 0.7), null, eo(seg(lt, 0, 0.25)), { t, f: 1.0, fov: 42, shake: lt < 0.4 ? 0.05 : 0 }); blit();
      slam(['!!'], 430, seg(lt, 0, 0.2), '#FF4D4D', 160);
    } });
    cue(st, 'zip', { gain: 0.9 }); cue(st + 0.05, 'slam', { gain: 0.7 }); }

  // 7 · Kabir: "matlab tu jhooth bolta hai?"
  { const st = cut(7), wj = Wd('jhooth', 7);
    add({ id: 'B07', at: st, note: 'Kabir on the bed points accusingly, lamp-lit; JHOOTH? slams', draw(lt, d, t, blit) {
      only(kabir); mood(true, 1); sunAt(V3(-3.7, 1, -1)); kabir.at(-3.4, 0.62, -0.6).face(V3(3, 0, 0.7)); kabir.set({ sit: 1, mood: 'angry', point: 1, talk: talk(t, 7), blink: blink(t) });
      shoot(V3(-0.8, 2.8, 1.6), V3(-1.2, 2.8, 1.2), V3(-3.4, 2.6, -0.6), null, eo(clamp(lt / d)), { t, f: 1.15, fov: 42 }); blit();
      if (t > wj) slam(['JHOOTH?'], 1110, seg(t, wj, wj + 0.25), '#FF4D4D', 130);
    } });
    cue(wj, 'stamp', { gain: 0.7 }); }

  // 8 · twist: "test ke liye kuch nahi padha. main roz padhta hoon"
  { const st = cut(8), wt = Wd('Test', 8), wr = Wd('roz', 8);
    add({ id: 'B08', at: st, note: 'Vivek turns smug, then COOL shades on "roz"; 2D: TEST KE LIYE 0 crossed vs ROZ 20 MIN ticked', draw(lt, d, t, blit) {
      const cool = t > wr; only(vivek); mood(true, 1); sunAt(V3(3, 1, 0.7)); vivek.at(2.95, 0.12, 0.7).face(V3(-3, 0, 0)); vivek.set({ sit: 1, mood: cool ? 'cool' : 'smug', talk: talk(t, 8), blink: blink(t) });
      shoot(V3(-0.2, 2.7, 1.4), V3(0.3, 2.6, 1.2), V3(2.95, 2.3, 0.7), null, eo(clamp(lt / d)), { t, f: 1.0, fov: 42 }); blit();
      if (t > wt) { pill('TEST KE LIYE: 0 MIN', 400, '#FFFFFF', 'rgba(232,51,63,0.92)', 50); }
      { const pf = seg(t, wt + 0.2, wt + 0.5) * (t < wr ? 1 : 1 - seg(t, wr, wr + 0.2)); if (pf > 0) { const c = ctx(), s = eob(pf) * (1 + 0.04 * Math.sin(t * 10)); c.save(); c.translate(540, 1080); c.scale(s, s); c.fillStyle = '#3B6FE0'; c.beginPath(); c.roundRect(-170, -55, 340, 110, 55); c.fill(); txt('+ FOLLOW', 0, 3, 50, '#fff', 'center'); c.restore(); } }
      if (cool) { slam(['ROZ: 20 MIN'], 1185, seg(t, wr, wr + 0.25), '#3DE0B0', 100); tick(900, 1185, 1.6 * eob(seg(t, wr + 0.2, wr + 0.45))); }
    } });
    cue(wt, 'pop'); cue(wt + 0.2, 'pop', { gain: 0.6 }); cue(wr, 'sparkle', { dur: 0.8 }); cue(wr + 0.05, 'slam', { gain: 0.6 }); }

  // 9 · narrator: toppers don't cram all night
  { const st = cut(9), wr = Wd('Roz', 9), wk = Wd('khud', 9);
    add({ id: 'B09', at: st, note: 'Zeta Bot floats in the morning room; split card: RAAT BHAR (cross) vs ROZ THODA + KHUD KA TEST (tick)', draw(lt, d, t, blit) {
      only(bot); mood(false); sunAt(V3(0, 1, 0)); bot.at(0.4, 2.4, 0.6).face(V3(0, 2, 8)); bot.set({ t, mood: 'happy', scale: eob(seg(lt, 0, 0.35)) });
      shoot(V3(0.4, 2.6, 5.4), V3(0.4, 2.6, 4.6), V3(0.4, 2.3, 0.6), null, eio(clamp(lt / d)), { t, fov: 42 }); blit();
      const row = (s, y, ok, t0) => { const p = eob(seg(t, t0, t0 + 0.3)); if (p <= 0) return; const c = ctx(); c.save(); c.translate(540, y); c.scale(p, p); c.fillStyle = ok ? 'rgba(14,21,48,0.9)' : 'rgba(14,21,48,0.75)'; c.beginPath(); c.roundRect(-420, -70, 840, 140, 36); c.fill(); txt(s, -300, 2, 52, ok ? '#3DE0B0' : '#FF8A8A', 'left'); c.restore(); ok ? tick(-350 + 540, y, 1.4 * p) : cross(-350 + 540, y, 1.4 * p); };
      row('RAAT BHAR PADHAI', 360, 0, L(9) + 0.1); row('ROZ THODA', 1060, 1, wr); row('+ KHUD KA TEST', 1200 - 10, 1, wk);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(L(9) + 0.1, 'thud', { gain: 0.5 }); cue(wr, 'pop'); cue(wk, 'ding', { gain: 0.6 }); }

  // 10 · Zeta: daily mission + Quiz Me (recreated UI)
  { const st = cut(10), wm = Wd('mission', 10), wq = Wd('Quiz', 10);
    add({ id: 'B10', at: st, note: 'phone (recreated Zeta UI): Ace My Exams Today\'s mission card, then Quiz Me button pulses', draw(lt, d, t, blit) {
      only(bot); mood(false); bot.at(1.6, 3.2, 0.6).face(V3(0, 2, 8)); bot.set({ t });
      shoot(V3(0.4, 2.6, 5.4), null, V3(0.4, 2.3, 0.6), null, 0, { t, fov: 42 }); blit(); dim(0.5);
      phoneUI(540, lerp(1150, 800, eo(seg(lt, 0, 0.3))), 0.9, () => { zHead('Home', 'Roz ek mission · Ace My Exams'); const c = ctx();
        const p = eo(seg(t, wm - 0.2, wm + 0.2)); c.save(); c.globalAlpha = p; c.fillStyle = 'rgba(255,107,90,0.25)'; c.beginPath(); c.roundRect(-210, -260, 420, 260, 24); c.fill(); txt("Today's mission", -180, -215, 32, Z.coral, 'left', 800);
        [['Notes', '20m'], ['Revise', '15m'], ['Quiz', '10m']].forEach(([a, b], i) => { txt(a, -180, -150 + i * 55, 30, '#fff', 'left', 700); txt(b, 180, -150 + i * 55, 30, '#C9D1FF', 'right', 700); }); c.restore();
        if (t > wq - 0.1) { const s = 1 + 0.05 * Math.sin(t * 10); c.save(); c.translate(0, 140); c.scale(s, s); c.fillStyle = Z.mint; c.beginPath(); c.roundRect(-200, -60, 400, 120, 60); c.fill(); txt('Quiz Me', 0, 4, 52, Z.navy, 'center'); c.restore(); } });
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(wm, 'pop'); cue(wq, 'ding', { gain: 0.6 }); }

  // 11 · CTA: comment PLAN + follow
  { const st = cut(11), wc = Wd('Comment', 11), wk = Wd('karo', 11), wf = Wd('Follow', 11);
    add({ id: 'B11', at: st, note: 'Kabir in daylight room points at viewer: COMMENT "PLAN" button, then + FOLLOW', draw(lt, d, t, blit) {
      only(kabir, bot); mood(false); sunAt(V3(0, 1, 0)); kabir.at(0, 0.04, 0.6).face(V3(0, 2, 8)); kabir.set({ mood: 'happy', point: 1, talk: talk(t, 11), blink: blink(t) }); bot.at(1.5, 3.0, 0.4).face(V3(0, 2, 8)); bot.set({ t });
      shoot(V3(0.3, 3.0, 4.6), V3(0.3, 2.9, 3.9), V3(0.3, 2.9, 0.6), null, eio(clamp(lt / d)), { t, fov: 44 }); blit();
      const p = seg(t, wc - 0.1, wc + 0.25); if (p > 0) { const c = ctx(), s = lerp(0.4, 1, eob(p)); c.save(); c.translate(540, 400); c.scale(s, s); c.fillStyle = Z.coral; c.beginPath(); c.roundRect(-330, -80, 660, 160, 80); c.fill(); txt('COMMENT "PLAN"', 0, 2, 66, '#fff', 'center'); c.restore(); }
      if (t > wk + 0.3) pill('roz ka plan, link DM mein', 560, Z.navy, Z.mint, 44);
      if (t > wf) { const c = ctx(), s = eob(seg(t, wf, wf + 0.25)); c.save(); c.translate(540, 1150); c.scale(s, s); c.fillStyle = '#3B6FE0'; c.beginPath(); c.roundRect(-230, -70, 460, 140, 70); c.fill(); txt('+ FOLLOW', 0, 4, 64, '#fff', 'center'); c.restore(); }
    } });
    cue(wc, 'pop'); cue(wk + 0.3, 'ding', { gain: 0.5 }); cue(wf, 'pop'); }

  // 12 · end: who is YOUR class's Vivek? tag them (hard cut)
  { const st = cut(12), wv = Wd('Vivek', 12), wt = Wd('tag', 12);
    add({ id: 'B12', at: st, note: 'classroom: Kabir points at Vivek (cool shades); card "TUMHARI CLASS KA VIVEK? @____" + TAG KARO; hard cut', draw(lt, d, t, blit) {
      only(kabir, vivek); mood(false); sunAt(C.p(0, 1, 2)); kabir.at(...C.p(-0.7, 0.04, 2.5).toArray()).face(C.p(1.6, 0, 6)); kabir.set({ mood: 'laugh', point: 1, talk: talk(t, 12), blink: blink(t) });
      vivek.at(...C.p(0.8, 0.04, 2.2).toArray()).face(C.p(0, 2, 9)); vivek.set({ mood: 'cool', blink: 0 });
      shoot(C.p(0, 2.9, 7.4), C.p(0, 2.8, 6.8), C.p(0, 2.3, 2.6), null, eo(clamp(lt / d)), { t, f: 1.5, fov: 46 }); blit();
      if (t > wv - 0.2) { const c = ctx(), p = eob(seg(t, wv - 0.2, wv + 0.1)); c.save(); c.translate(540, 410); c.scale(p, p); c.rotate(-0.02); c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(-410, -100, 820, 200, 30); c.fill(); txt('TUMHARI CLASS KA VIVEK?', 0, -35, 50, '#1F2440', 'center'); txt('@ __________', 0, 40, 52, '#4B3FD8', 'center', 800); c.restore(); }
      if (t > wt) slam(['TAG KARO'], 1130, seg(t, wt, wt + 0.25), '#F2C230', 120);
    } });
    cue(wv - 0.2, 'pop'); cue(wt, 'slam', { gain: 0.6 }); }

  return { shots: S, cues: CUES };
}
