// "December ke 4 students" (Zeta trial reel, 5 Dec 2026): Hinglish blocky 3D type-casting lineup. Tests the "every X student" format + a 1-4 comment ask.
import { L, Le, Wd, lineWords } from './core/timing.js';
import * as K from './core/zkit.js';
const { V3, Z, blink, clamp, lerp, seg, eo, eio, eob, THREE, txt, pill, slam, tick, cross, phoneUI, dim, panel } = K;

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +Math.max(0, t).toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const W = (i, k) => lineWords(i)[k].s;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#BFE6FF');
  const C = K.classroom(scene, { origin: [40, 0, 0], board: 'BOARDS 2027' });
  const sun = K.WD.sunlight(scene, E, { pos: [-6, 9, 8], target: C.p(0, 1, -2).toArray(), box: 10, i: 2.3, hemi: 1.0 });
  const hemis = sun.group.children.filter((c) => c.isHemisphereLight);
  const lamp = new THREE.PointLight('#FFC27A', 0, 7, 1.6); scene.add(lamp);
  const night = (on) => { scene.environmentIntensity = on ? 0.05 : 0.45; sun.key.intensity = on ? 0.2 : 2.3; hemis.forEach((h) => (h.intensity = on ? 0.18 : 1.0)); lamp.intensity = on ? 14 : 0; scene.background = new THREE.Color(on ? '#0B1030' : '#BFE6FF'); };
  const sunAt = (v) => { sun.key.target.position.copy(v); sun.key.position.copy(v).add(V3(-6, 9, 8)); };
  // the 3x3 desks (tops at y 1.2, legs at y 0.58): hidden for the lineup so they don't block the kids
  const deskMeshes = C.G.children.filter((m) => Math.abs(m.position.y - 1.2) < 1e-6 || Math.abs(m.position.y - 0.58) < 1e-6);
  const desks = (on) => deskMeshes.forEach((m) => (m.visible = on));
  // height-chart wall for the lineup (covers the blackboard)
  const chart = panel(12, 4.6, (g, w, h) => { g.fillStyle = '#E9EEF8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7A86A8'; g.fillStyle = '#4A5578'; g.font = `700 ${h * 0.035}px Inter`;
    for (let i = 0; i <= 10; i++) { const y = h - (i / 10) * h; g.lineWidth = i % 2 ? 3 : 6; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); if (i % 2 === 0 && i) { g.fillText(`${(i * 0.46).toFixed(1)}`, 12, y + h * 0.04); } }
    g.fillStyle = '#1F2440'; g.font = `900 ${h * 0.07}px Inter`; g.textAlign = 'center'; g.fillText('CLASS 10 · DECEMBER LINEUP', w / 2, h * 0.09); }, 1536);
  chart.position.copy(C.p(0, 2.3, -4.84)); scene.add(chart);

  const kabir = K.person('kabir'), pari = K.person('mishti'), vivek = K.person({ ...K.LOOKS.sharma, name: 'Vivek' }), topper = K.person(K.extras[4]), bot = new K.ZetaBot();
  const four = [kabir, pari, vivek, topper]; four.forEach((a) => scene.add(a.group)); scene.add(bot.group);
  const only = (...xs) => { four.forEach((a) => (a.group.visible = xs.includes(a))); bot.group.visible = xs.includes(bot); };
  const { cam, shoot } = K.makeShoot(E, scene);
  const talk = (t, i) => (t >= L(i) && t <= Le(i) ? t : null);
  const ctx = () => K.ctx;
  const LX = [-1.9, -0.63, 0.63, 1.9], LZ = -3.9;
  const lineup = (t, moods = []) => four.forEach((a, i) => { a.at(...C.p(LX[i], 0.04, LZ).toArray()).face(C.p(LX[i], 2, 9)); a.set({ mood: moods[i] || 'neutral', blink: blink(t, i * 0.7) }); });
  const scr = (v) => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * 1080, (1 - p.y) / 2 * 1920]; };
  const tagCols = ['#FF6B5A', '#C7A6F5', '#4CC9F0', '#F2C230'];
  const numTag = (i, p, hi = 0, grey = 0) => { if (p <= 0) return; const [x, y] = scr(C.p(LX[i], 3.55, LZ)); const c = ctx(), s = eob(clamp(p)) * (1 + hi * 0.12); c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = grey ? 'rgba(60,66,90,0.85)' : tagCols[i]; c.beginPath(); c.roundRect(-58, -50, 116, 100, 22); c.fill(); c.strokeStyle = '#070B1E'; c.lineWidth = 6; c.stroke(); txt(`#${i + 1}`, 0, 4, 58, grey ? '#9AA3BF' : '#0E1530', 'center'); c.restore(); };
  const chip = (s, x, y, p, bg = '#FFFFFF', col = '#1F2440', size = 54) => { if (p <= 0) return; const c = ctx(); c.save(); c.translate(x, y); const k = eob(clamp(p)); c.scale(k, k); c.font = `900 ${size}px Inter`; const w = c.measureText(s).width + 60; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -size * 0.8, w, size * 1.6, 26); c.fill(); txt(s, 0, 3, size, col, 'center'); c.restore(); };
  const lineCam = (t, lt, d, o = {}) => shoot(C.p(0.2, 2.7, 7.4), C.p(0, 2.6, 6.4), C.p(0, 1.95, LZ), null, eio(clamp(lt / d)), { t, f: 1.0, fov: 50, ...o });
  // single-character shot: character at (x, z), camera 5.2 in front; face ~y 870 px
  const solo = (a, x, z, t, lt, d, o = {}) => shoot(C.p(x + 0.5, 2.5, z + 5.4), C.p(x + 0.2, 2.45, z + 5.0), C.p(x, 2.2, z), null, eio(clamp(lt / d)), { t, f: 1.0, fov: 44, ...o });
  const zHead = (title, sub) => { const c = ctx(); c.fillStyle = Z.navy; c.fillRect(-250, -480, 500, 960); c.fillStyle = Z.mint; c.beginPath(); c.roundRect(-210, -420, 60, 60, 14); c.fill(); txt('Z', -180, -390, 40, Z.navy, 'center'); txt(title, -130, -390, 38, '#fff'); if (sub) txt(sub, -210, -320, 26, '#C9D1FF', 'left', 600); };
  const flash = (p) => { if (p <= 0 || p >= 1) return; const c = ctx(); c.save(); c.fillStyle = `rgba(255,255,255,${0.9 * (1 - p)})`; c.fillRect(0, 0, 1080, 1920); c.restore(); };
  const typeCard = (n, title, p, col) => { if (p <= 0) return; const c = ctx(), k = eob(clamp(p)); c.save(); c.translate(540, 360); c.scale(k, k); c.rotate(-0.02); c.fillStyle = 'rgba(14,21,48,0.92)'; c.beginPath(); c.roundRect(-400, -80, 800, 160, 34); c.fill();
    c.fillStyle = col; c.beginPath(); c.roundRect(-385, -62, 124, 124, 26); c.fill(); txt(`#${n}`, -323, 4, 64, '#0E1530', 'center'); txt(title, -235, 4, 60, '#FFFFFF', 'left'); c.restore(); };

  // 0 · HOOK: police-lineup flash: 4 students against a height chart, #1-#4 tags pop
  { const st = cut(0), wc = Wd('chaar', 0), wt = Wd('Tum', 0);
    add({ id: 'B00', at: st, note: 'NEW HOOK: camera-flash "lineup" of 4 students in front of a height-chart wall (CLASS 10 · DECEMBER LINEUP); #1-#4 tags pop over their heads; TUM KAUNSE HO?', draw(lt, d, t, blit) {
      only(...four); night(false); desks(false); sunAt(C.p(0, 1, LZ)); lineup(t, ['smug', 'happy', 'worried', 'neutral']);
      lineCam(t, lt, d); blit(); flash(seg(t, 0, 0.35)); flash(seg(t, wc, wc + 0.3));
      for (let i = 0; i < 4; i++) numTag(i, seg(t, 0.15 + i * 0.12, 0.4 + i * 0.12));
      if (t > wt) slam(['TUM KAUNSE HO?'], 1140, seg(t, wt, wt + 0.25), '#F2C230', 104);
    } });
    cue(0.0, 'slam', { gain: 0.8 }); for (let i = 0; i < 4; i++) cue(0.15 + i * 0.12, 'pop', { gain: 0.6 }); cue(wc, 'zip', { gain: 0.6 }); cue(wt, 'boing', { gain: 0.6 }); }

  // 1-2 · #1 KAL SE PAKKA: Kabir on his phone, MATCH counter keeps going
  { const st = cut(1), wm = Wd('match', 2), wk = Wd('kal', 2);
    add({ id: 'B01', at: st, note: '#1 card KAL SE PAKKA; Kabir grinning on his phone by a desk; MATCH counter 1 → 7 ticks up; KAL SE stamp', draw(lt, d, t, blit) {
      only(kabir); night(false); desks(true); sunAt(C.p(-2, 1, 0.2)); kabir.at(...C.p(-2.0, 0.04, 0.2).toArray()).face(C.p(-1.5, 2, 9)); kabir.set({ mood: 'happy', phone: 1, talk: talk(t, 2), blink: blink(t), nod: 0.15 });
      solo(kabir, -2.0, 0.2, t, t - st, Le(2) - st); blit();
      typeCard(1, 'KAL SE PAKKA', seg(t, st, st + 0.3), '#FF6B5A');
      if (t > wm) { const n = Math.min(7, 1 + Math.floor((t - wm) * 2.6)); chip(`MATCH #${n}`, 540, 1160, 1, '#FFFFFF', '#1F2440', 58); }
    } });
    cue(st, 'slide', { gain: 0.5 }); cue(wm, 'pop'); for (let k = 1; k < 7; k++) cue(wm + k / 2.6, 'tock', { gain: 0.45 }); cue(wk, 'boing', { gain: 0.4 }); }

  // 3-4 · #2 NOTES KI ARTIST: Pari with notebook, 5 highlighter swipes, PADHA? 0%
  { const st = cut(3), wp = Wd('Paanch', 4), wpd = Wd('Padha', 4), wn = Wd('nahi', 4);
    const HL = ['#FFE14D', '#FF8AD8', '#7CF29A', '#7CC8FF', '#FFB36B'];
    add({ id: 'B03', at: st, note: '#2 card NOTES KI ARTIST; Pari proudly holds her notebook; 5 neon highlighter swipes paint across the top; PADHA? → 0% REVISION', draw(lt, d, t, blit) {
      only(pari); night(false); desks(true); sunAt(C.p(2, 1, 0.2)); pari.at(...C.p(2.0, 0.04, 0.2).toArray()).face(C.p(1.5, 2, 9)); pari.set({ mood: t > wpd ? 'worried' : 'happy', pad: 1, talk: talk(t, 4), blink: blink(t) });
      solo(pari, 2.0, 0.2, t, t - st, Le(4) - st); blit();
      typeCard(2, 'NOTES KI ARTIST', seg(t, st, st + 0.3), '#C7A6F5');
      const c = ctx(); HL.forEach((col, i) => { const p = eo(seg(t, wp + i * 0.12, wp + i * 0.12 + 0.3)); if (p <= 0) return; c.save(); c.globalAlpha = 0.85; c.fillStyle = col; c.translate(120, 480 + i * 34); c.rotate(-0.03); c.fillRect(0, 0, 840 * p, 26); c.restore(); });
      if (t > wpd) chip('PADHA? 0%', 540, 1160, seg(t, wpd, wpd + 0.25), '#E8333F', '#FFFFFF', 60);
      if (t > wn) cross(840, 1160, 1.2 * eob(seg(t, wn, wn + 0.25)));
    } });
    cue(st, 'slide', { gain: 0.5 }); for (let i = 0; i < 5; i++) cue(wp + i * 0.12, 'zip', { gain: 0.35 }); cue(wpd, 'boing', { gain: 0.5 }); cue(wn, 'thud', { gain: 0.5 }); }

  // 5-6 · #3 EK RAAT KA HERO: Vivek at night, 2:00 AM, Trig 0%
  { const st = cut(5), wd = Wd('Do', 6), wtr = Wd('Trigonometry', 6);
    add({ id: 'B05', at: st, note: '#3 card EK RAAT KA HERO; classroom at night, desk-lamp light; Vivek clutches his book in panic, shaking; 2:00 AM clock; TRIGONOMETRY 0/2 bar', draw(lt, d, t, blit) {
      only(vivek); night(true); desks(true); lamp.position.copy(C.p(0.8, 3.2, 1.6)); sunAt(C.p(0, 1, 0.4)); vivek.at(...C.p(0, 0.04, 0.4).toArray()).face(C.p(0.3, 2, 9)); vivek.set({ mood: 'shock', pad: 1, talk: talk(t, 6), blink: 0, turn: Math.sin(t * 9) * 0.04 });
      solo(vivek, 0, 0.4, t, t - st, Le(6) - st, { shake: t > wd ? 0.012 : 0 }); blit();
      { const c = ctx(); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#6474B4'; c.fillRect(0, 0, 1080, 1920); c.restore(); const g = c.createRadialGradient(560, 820, 120, 560, 820, 900); g.addColorStop(0, 'rgba(255,190,110,0.28)'); g.addColorStop(1, 'rgba(5,8,25,0.55)'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); }
      typeCard(3, 'EK RAAT KA HERO', seg(t, st, st + 0.3), '#4CC9F0');
      if (t > wd) { const c = ctx(), p = eob(seg(t, wd, wd + 0.25)); c.save(); c.translate(540, 520); c.scale(p, p); c.fillStyle = 'rgba(7,11,30,0.9)'; c.beginPath(); c.roundRect(-180, -60, 360, 120, 28); c.fill(); txt(Math.sin(t * 6) > -0.3 ? '2:00 AM' : '2 00 AM', 0, 4, 70, '#FF4D4D', 'center'); c.restore(); }
      if (t > wtr) { const c = ctx(), p = eob(seg(t, wtr, wtr + 0.25)); c.save(); c.translate(540, 1160); c.scale(p, p); c.fillStyle = 'rgba(7,11,30,0.9)'; c.beginPath(); c.roundRect(-380, -70, 760, 140, 30); c.fill(); txt('TRIGONOMETRY', -340, -20, 42, '#FFFFFF', 'left'); c.fillStyle = 'rgba(255,255,255,0.15)'; c.fillRect(-340, 22, 680, 20); txt('0%', 340, -20, 42, '#FF4D4D', 'right'); c.restore(); }
    } });
    cue(st, 'inhale', { gain: 0.5 }); cue(wd, 'heartbeat', { gain: 0.7 }); cue(wtr, 'thud', { gain: 0.6 }); }

  // 7 · #4 CHUP CHAAP: calm topper, roz thoda + khud ka test
  { const st = cut(7), wr = Wd('Roz', 7), wk = Wd('khud', 7);
    add({ id: 'B07', at: st, note: '#4 card CHUP CHAAP (gold); calm student by the window on a phone quiz, small smile; ROZ THODA tick, KHUD KA TEST tick', draw(lt, d, t, blit) {
      only(topper); night(false); desks(true); sunAt(C.p(-4, 1, 1.1)); topper.at(...C.p(-4.6, 0.04, 2.4).toArray()).face(C.p(-4, 2, 9)); topper.set({ mood: 'happy', phone: t > wk - 0.2 ? 1 : 0, pad: t > wk - 0.2 ? 0 : 1, blink: blink(t) });
      solo(topper, -4.6, 2.4, t, lt, d); blit();
      typeCard(4, 'CHUP CHAAP', seg(t, st, st + 0.3), '#F2C230');
      const row = (s, y, t0) => { const p = eob(seg(t, t0, t0 + 0.25)); if (p <= 0) return; const c = ctx(); c.save(); c.translate(540, y); c.scale(p, p); c.fillStyle = 'rgba(14,21,48,0.9)'; c.beginPath(); c.roundRect(-330, -55, 660, 110, 30); c.fill(); txt(s, -250, 3, 50, Z.mint, 'left'); c.restore(); tick(240, y, 1.2 * p); };
      row('ROZ THODA', 1110, wr); row('KHUD KA TEST', 525, wk);
    } });
    cue(st, 'sparkle', { dur: 0.6, gain: 0.5 }); cue(wr, 'pop'); cue(wk, 'ding', { gain: 0.6 }); }

  // 8 · mid CTA: lineup, #4 glows, others grey; COMMENT PLAN + FOLLOW
  { const st = cut(8), wc = Wd('Comment', 8), wf = Wd('follow', 8);
    add({ id: 'B08', at: st, note: 'lineup again: #4 tag glows gold, #1-#3 grey; COMMENT "PLAN" button + FOLLOW button', draw(lt, d, t, blit) {
      only(...four); night(false); desks(false); sunAt(C.p(0, 1, LZ)); lineup(t, ['worried', 'worried', 'worried', 'happy']);
      shoot(C.p(1.4, 2.6, 4.2), C.p(1.2, 2.5, 3.6), C.p(1.0, 1.85, LZ), null, eio(clamp(lt / d)), { t, f: 1.0, fov: 50 }); blit();
      for (let i = 0; i < 4; i++) numTag(i, 1, i === 3 ? 1 : 0, i < 3 ? 1 : 0);
      const p = seg(t, wc - 0.1, wc + 0.25); if (p > 0) { const c = ctx(), s = lerp(0.4, 1, eob(p)); c.save(); c.translate(540, 330); c.scale(s, s); c.fillStyle = Z.coral; c.beginPath(); c.roundRect(-330, -80, 660, 160, 80); c.fill(); txt('COMMENT "PLAN"', 0, 2, 66, '#fff', 'center'); c.restore(); }
      if (t > wc + 0.4) pill('roz ka plan → DM', 1240 - 120, Z.navy, Z.mint, 42);
      if (t > L(8) + 0.1) { const c = ctx(), s = eob(seg(t, L(8) + 0.1, L(8) + 0.4)) * (1 + 0.04 * Math.sin(t * 10)); c.save(); c.translate(540, 1000); c.scale(s, s); c.fillStyle = '#3B6FE0'; c.beginPath(); c.roundRect(-230, -70, 460, 140, 70); c.fill(); txt('+ FOLLOW', 0, 4, 64, '#fff', 'center'); c.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(wc, 'pop'); cue(wc + 0.4, 'ding', { gain: 0.5 }); cue(L(8) + 0.1, 'pop'); }

  // 9 · Zeta: today's mission + Quiz Me (recreated UI)
  { const st = cut(9), wm = Wd('mission', 9), wq = Wd('Quiz', 9);
    add({ id: 'B09', at: st, note: 'phone (recreated Zeta UI) over the classroom with Zeta Bot: Today\'s mission card (25 min), then Quiz Me Q 3/10 with the right option ticked', draw(lt, d, t, blit) {
      only(bot); night(false); desks(true); sunAt(C.p(0, 1, 0)); bot.at(...C.p(1.4, 3.2, -0.4).toArray()).face(C.p(0, 2, 9)); bot.set({ t, mood: 'happy' });
      shoot(C.p(0.4, 2.6, 5.4), null, C.p(0.4, 2.3, -0.4), null, 0, { t, fov: 44 }); blit(); dim(0.5);
      const quiz = t > wq - 0.1;
      phoneUI(540, lerp(1150, 800, eo(seg(lt, 0, 0.3))), 0.9, () => { const c = ctx();
        if (!quiz) { zHead('Home', "Today's mission"); const p = eo(seg(lt, 0.2, 0.5)); c.save(); c.globalAlpha = p; c.fillStyle = 'rgba(255,107,90,0.25)'; c.beginPath(); c.roundRect(-210, -260, 420, 300, 24); c.fill(); txt("Today's mission", -180, -215, 32, Z.coral, 'left', 800);
            [['Notes: Triangles', '15m'], ['Revise: Ch 6', '5m'], ['Quiz Me', '5m']].forEach(([a, b], i) => { txt(a, -180, -145 + i * 60, 28, '#fff', 'left', 700); txt(b, 180, -145 + i * 60, 28, '#C9D1FF', 'right', 700); }); txt('Total 25 min', -180, 20, 28, Z.mint, 'left', 800); c.restore(); }
        else { zHead('Quiz Me', 'Triangles · 10 sawaal'); txt('Q 3/10', -210, -230, 34, Z.mint, 'left', 800); txt('Similar triangles:', -210, -160, 34, '#fff', 'left', 800); txt('sides ka ratio?', -210, -110, 34, '#fff', 'left', 800);
          [['Barabar', 1], ['Ulta', 0], ['Koi rule nahi', 0]].forEach(([s, ok], i) => { const y = 10 + i * 110, sel = ok && t > wq + 0.6; c.fillStyle = sel ? 'rgba(61,224,176,0.35)' : 'rgba(255,255,255,0.08)'; c.beginPath(); c.roundRect(-210, y - 42, 420, 84, 20); c.fill(); txt(s, -175, y, 34, '#fff', 'left', 800); if (sel) tick(160, y, 1.0); }); }
      });
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(wm, 'pop'); cue(wq - 0.1, 'slide', { gain: 0.5 }); cue(wq + 0.6, 'ding', { gain: 0.6 }); }

  // 10 · SM40 till 7 Dec
  { const st = cut(10), wc = Wd('SM40', 10);
    add({ id: 'B10', at: st, note: 'coupon ticket over the lineup: CODE SM40 · 40% OFF · zetagalaxy.com · 7 DEC TAK', draw(lt, d, t, blit) {
      only(...four); night(false); desks(false); sunAt(C.p(0, 1, LZ)); lineup(t, ['happy', 'happy', 'happy', 'happy']); lineCam(t, lt, d); blit(); dim(0.4);
      const p = eob(seg(t, wc - 0.25, wc + 0.15)); const c = ctx(); c.save(); c.translate(540, 410); c.scale(p, p); c.rotate(0.02); c.fillStyle = Z.indigo; c.beginPath(); c.roundRect(-400, -150, 800, 300, 30); c.fill();
      c.setLineDash([16, 14]); c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 5; c.beginPath(); c.moveTo(150, -150); c.lineTo(150, 150); c.stroke(); c.setLineDash([]);
      txt('CODE', -120, -80, 40, '#C9D1FF', 'center'); txt('SM40', -120, 10, 120, '#fff', 'center'); txt('zetagalaxy.com', -120, 100, 34, Z.mint, 'center', 800); txt('40%', 275, -20, 86, '#F2C230', 'center'); txt('OFF', 275, 60, 52, '#F2C230', 'center'); c.restore();
      if (t > wc + 0.3) chip('7 DEC TAK', 540, 1150, seg(t, wc + 0.3, wc + 0.55), '#E8333F', '#FFFFFF', 54);
    } });
    cue(wc - 0.25, 'zip'); cue(wc, 'ding', { gain: 0.7 }); }

  // 11 · end: which number are you? tags pulse 1-2-3-4 (hard cut)
  { const st = cut(11), ks = [6, 7, 8, 10];
    add({ id: 'B11', at: st, note: 'lineup: each #tag pulses as Kabir says ek, do, teen, chaar; COMMENT KARO 1 / 2 / 3 / 4 card; hard cut', draw(lt, d, t, blit) {
      only(...four); night(false); desks(false); sunAt(C.p(0, 1, LZ)); lineup(t, ['laugh', 'happy', 'shock', 'cool']); kabir.set({ mood: 'laugh', point: 1, talk: talk(t, 11), blink: blink(t) });
      lineCam(t, lt, d); blit();
      for (let i = 0; i < 4; i++) { const w0 = W(11, ks[i]); numTag(i, 1, t > w0 && t < w0 + 0.6 ? 1 : 0); }
      chip('TUM KAUNSE NUMBER?', 540, 330, seg(lt, 0.05, 0.3), '#FFFFFF', '#1F2440', 56);
      if (t > W(11, 6)) chip('COMMENT: 1 / 2 / 3 / 4', 540, 1130, seg(t, W(11, 6), W(11, 6) + 0.25), '#F2C230', '#1F2440', 58);
    } });
    [6, 7, 8, 10].forEach((k) => cue(W(11, k), 'pop', { gain: 0.6 })); }

  return { shots: S, cues: CUES };
}
