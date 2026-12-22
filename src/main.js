// Entry point: wires rules, world, interface and touch together.
import { Game, N, signed, fmt } from './game.js';
import { BUILDINGS, STAT, TECHS } from './data.js';
import { World, renderThumbs } from './render.js';
import { UI, stats } from './ui.js';
import { icon, portrait, STEMMA } from './art.js';
import { sfx, music } from './audio.js';
import { startCloud } from './cloud.js';

const $ = s => document.querySelector(s);
const canvas = $('#c');
const game = new Game();
const resumed = game.load();
const world = new World(canvas, game);
const thumbs = renderThumbs(Object.keys(BUILDINGS));
const centre = (b, y) => { const n = BUILDINGS[b.type].size; return { x: b.x + n / 2, y: y ?? (world.meshes.get(b.uid)?.userData.top ?? 0.6) + 0.15, z: b.z + n / 2 }; };

const app = {
  sfx, busy: false, placing: null, ghost: null, rot: 0,
  music() { music.start(); },

  tab(t) {
    if (this.busy) return;
    sfx.tap();
    const same = ui.sheet === t || t === 'build' && ui.sheet === 'place';
    this.stopPlacing(); this.deselect();
    if (same) return;
    if (t === 'build') ui.openBuild(); else if (t === 'tech') { ui.tsel = null; ui.openTech(); } else if (t === 'art') ui.openArt(); else ui.openDeeds();
  },
  follow(go) {
    if (!go) return;
    sfx.tap();
    if (go.place) this.startPlacing(go.place, true);
    else if (go.tab === 'build') ui.openBuild(go.cat);
    else if (go.tab) this.tab(go.tab);
    else if (go.dome) this.select(game.s.buildings.find(b => b.type === 'duomo'));
    else if (go.find) this.select(game.byUid.get(go.find));
    else if (go.end) this.endTurn();
  },

  // ── placing: the ghost sits where you put it, and a button (or a second tap) builds it ──
  startPlacing(type, best = false) {
    this.deselect();
    sfx.tap();
    this.placing = type;
    ui.openPlacing(type);
    this.heat();
    const spots = this.spots;
    if (!spots.length) { ui.toast('There is no room left for that.', true); this.stopPlacing(); return; }
    let p;
    if (best) p = spots.reduce((a, b) => b.w > a.w ? b : a);
    else {
      const c = world.ground(world.w / 2, world.h * 0.42) ?? { x: 15, z: 13 }, n = BUILDINGS[type].size;
      p = spots.reduce((a, b) => Math.hypot(b.x + n / 2 - c.x, b.z + n / 2 - c.z) < Math.hypot(a.x + n / 2 - c.x, a.z + n / 2 - c.z) ? b : a);
    }
    this.moveGhost(p.x, p.z);
    if (best) world.fly({ tx: p.x + 0.5, tz: p.z + 3.5, dist: Math.min(world.cam.dist, 17) });
  },
  heat() { this.spots = game.spots(this.placing); world.showHeat(this.spots, BUILDINGS[this.placing].size); },
  stopPlacing() { if (!this.placing) return; this.placing = this.ghost = null; world.setGhost(null); world.showHeat(null); ui.setTags([]); ui.close(); },
  rotate() { sfx.tap(); this.rot = (this.rot + 1) % 4; if (this.ghost) this.moveGhost(this.ghost.x, this.ghost.z); },
  faceStreet(type, x, z) {
    const n = BUILDINGS[type].size, dirs = [[0, n], [n, 0], [0, -1], [-1, 0]];
    for (let k = 0; k < 4; k++) { const r = (this.rot + k) % 4; if (world.roadSet?.has((z + dirs[r][1]) * N + x + dirs[r][0])) return r; }
    return this.rot;
  },
  moveGhost(x, z) {
    const type = this.placing, n = BUILDINGS[type].size;
    x = Math.max(0, Math.min(N - n, x)); z = Math.max(0, Math.min(N - n, z));
    const why = game.fits(type, x, z), pv = why ? null : game.preview(type, x, z);
    this.ghost = { x, z, rot: this.faceStreet(type, x, z), why };
    world.setGhost(type, x, z, this.ghost.rot, !why);
    ui.refreshPlacing(type, pv, why);
    const by = new Map(), add = (uid, k, v) => { const key = uid + k; by.set(key, { uid, k, n: (by.get(key)?.n ?? 0) + v }); };
    if (pv) { for (const l of pv.links) add(l.river ? 'river' : l.uid, pv.main, l.n); for (const t of pv.touched) add(t.uid, t.k, t.n); }
    ui.setTags([...by.values()].filter(t => t.n).map(t => ({ ...t, p: t.uid === 'river' ? { x: x + n / 2, y: 0.1, z: z + n / 2 + 1 } : centre(game.byUid.get(t.uid)) })));
  },
  confirm() {
    const type = this.placing, q = this.ghost;
    if (!q || q.why) { sfx.error(); return; }
    const lack = game.lack(type);
    if (lack) { sfx.error(); if (lack.crew) { this.endTurn(); return; } if (lack.fix) this.startPlacing(lack.fix, true); else ui.toast(lack.why, true); return; }
    const pv = game.preview(type, q.x, q.z);
    const b = game.place(type, q.x, q.z, q.rot);
    if (!b) return;
    const d = BUILDINGS[type];
    d.work ? sfx.fanfare() : sfx.place();
    ui.float(centre(b), stats(pv.delta) || '✓', pv.worth > d[d.main] + 4 ? 'big' : '');
    for (const t of pv.touched) ui.float(centre(game.byUid.get(t.uid) ?? b), `${icon(STAT[t.k].icon)}${signed(t.n)}`, '', 140);
    if (d.work) { world.confetti(centre(b)); this.stopPlacing(); world.focus(b, 11); return; }
    if (!game.crews && !d.easy && !game.free) { this.stopPlacing(); ui.update(); return; }
    // stay in building mode: hop to the best open tile close by
    this.heat();
    if (!this.spots.length) { this.stopPlacing(); return; }
    const near = this.spots.filter(p => Math.max(Math.abs(p.x - q.x), Math.abs(p.z - q.z)) <= 2 + d.size);
    const p = (near.length ? near : this.spots).reduce((a, c) => c.w > a.w ? c : a);
    this.moveGhost(p.x, p.z);
  },

  select(b) { if (!b) return; this.stopPlacing(); world.select(b); ui.inspect(b); sfx.tap(); const n = BUILDINGS[b.type].size; world.fly({ tx: b.x + n / 2, tz: b.z + n / 2 + 3 }); },
  deselect() { world.select(null); if (ui.sheet) ui.close(); },
  remove(b) {
    const d = BUILDINGS[b.type], p = centre(b);
    if (!game.remove(b.uid)) { sfx.error(); return; }
    sfx.demolish(); this.deselect();
    if (d.rival) { sfx.claim(); ui.float(p, 'Good riddance!', 'big'); }
    if (d.work) this.startPlacing(b.type);
    ui.update();
  },
  raiseDome() { if (!game.raiseDome()) sfx.error(); },
  research(id) { if (game.research(id)) ui.openTech(id); else sfx.error(); },
  hire(id) { if (game.hire(id)) { sfx.claim(); ui.openArt(); ui.update(); } else sfx.error(); },
  deed(id) { if (game.doDeed(id)) { ui.close(); ui.update(); } else sfx.error(); },

  // ── the hourglass ──
  async endTurn() {
    if (this.busy || ui.modalOpen) return;
    if (game.s.event) { ui.visitor(); return; }
    this.stopPlacing(); this.deselect();
    this.busy = true; $('#advice').hidden = true;
    sfx.bell(); world.fly({ tx: 14.5, tz: 14.5, dist: Math.max(world.cam.dist, 21) });
    const pays = game.s.buildings.filter(b => b._.st.g > 0).sort((a, b) => b._.st.g - a._.st.g).slice(0, 16);
    pays.forEach((b, i) => { ui.float(centre(b), `${icon('florin')}${signed(b._.st.g)}`, '', 150 + i * 45); if (i < 7) setTimeout(() => sfx.coin(), 150 + i * 90); });
    dusk = 0.001;
    await new Promise(r => setTimeout(r, 1050));
    const rep = game.endTurn();
    this.busy = false;
    if (!rep) return;
    ui.update();
    for (const n of rep.news) ui.toast(n.t, !n.good);
    if (rep.exile) ui.later(() => { sfx.error(); ui.say({ pic: `<div class="pic">${portrait(game.chapter.lead)}</div>`, sub: 'Out by the side gate, at night', title: 'Exiled!', body: `<p>${game.chapter.rival} have finally turned the city against you. You spend a miserable winter in Venice, being shown canals.</p><p>Then the money runs dry in Florence, and they remember who had it. <b>You are back, with half your florins and 30 favour.</b></p>`, btns: [{ t: 'Never again' }] }); });
    for (const a of rep.arts ?? []) ui.later(() => { sfx.fanfare(); ui.say({ pic: a.build ? `<img class="big" src="${thumbs[a.build]}" alt="">` : `<div class="pic">${portrait(a.id)}</div>`, sub: `${a.name} has finished`, title: a.title, body: `<p class="centre">${a.build ? BUILDINGS[a.build].desc : a.id === 'ghiberti' ? 'Ten gilded panels on the Baptistery. "Fit to be the gates of Paradise," Michelangelo will say. Go and look at them.' : a.id === 'lippi' ? 'The Virgin looks remarkably like a certain nun. The angel is grinning at you as if he knows.' : 'The Christ child strokes a goldfinch. Everyone who sees it lowers their voice.'}</p>`, btns: a.build ? [{ t: 'Choose where it goes', fn: () => this.startPlacing(a.build) }] : [{ t: 'Bellissimo' }] }); });
    if (rep.end) ui.later(() => { sfx.fanfare(); ui.chapterEnd(); });
    else if (game.s.event) ui.later(() => ui.visitor());
    ui.flush();
  },
  nextChapter() {
    const more = game.nextChapter();
    rebuild(); ui.update();
    if (more) ui.chapterCard(); else ui.toast('The story is told. <b>The city is yours to go on building.</b>');
  },
  replay() { if (game.replayChapter()) { rebuild(); ui.update(); ui.chapterCard(); } },
  begin(mode) { game.slot = mode === 'free' ? 'ideal' : 'story'; game.newGame(mode); game.save(); rebuild(); ui.update(); enter(); if (mode === 'story') ui.chapterCard(); else ui.toast('<b>The Ideal City.</b> Everything is free. Show off.'); },

  menu() {
    if (this.busy) return;
    const opt = (l, id, v) => `<div class="opt">${l}<button class="btn" id="${id}">${v}</button></div>`;
    ui.say({ pic: STEMMA, title: 'Medici Builder', body: opt('Music', 'm-mu', music.on ? 'On' : 'Off') + opt('Sounds', 'm-so', sfx.enabled ? 'On' : 'Off') + opt('Shadows', 'm-sh', world.renderer.shadowMap.enabled ? 'On' : 'Off') + opt('How to play', 'm-he', 'Read') + (game.hasSnapshot() && !game.free ? opt('This chapter', 'm-re', 'Replay') : '') + opt('Title page', 'm-ti', 'Go'), btns: [{ t: 'Back to Florence' }] });
    $('#m-mu').onclick = e => { e.target.textContent = music.toggle() ? 'On' : 'Off'; };
    $('#m-so').onclick = e => { e.target.textContent = sfx.toggle() ? 'On' : 'Off'; };
    $('#m-sh').onclick = e => { const r = world.renderer; r.shadowMap.enabled = !r.shadowMap.enabled; world.scene.traverse(o => { if (o.material) o.material.needsUpdate = true; }); world.shadowDirty = true; e.target.textContent = r.shadowMap.enabled ? 'On' : 'Off'; };
    $('#m-he').onclick = () => help();
    if ($('#m-re')) $('#m-re').onclick = () => ui.say({ title: 'Replay this chapter?', body: '<p>The city goes back to how it stood when the chapter began.</p>', btns: [{ t: 'Keep going', alt: 1 }, { t: 'Replay', fn: () => this.replay() }] });
    $('#m-ti').onclick = () => { game.save(); ui.hide(); title(); };
  },
};
const ui = new UI(game, world, thumbs, app);

function help() {
  ui.say({ pic: STEMMA, title: 'How to Play', body: `<p><b>Build where the ground is greenest.</b> Every building reacts to its neighbours within two tiles. Labels show what each one gives or takes.</p>
    <p>${icon('people')} <b>Homes</b> give people. People run workshops.<br>${icon('bread')} <b>Farms</b> give bread. Bread feeds homes.<br>${icon('florin')} <b>Workshops and banks</b> earn florins.<br>${icon('lamp')} <b>Schools</b> earn ingegno, for inventions.<br>${icon('laurel')} <b>Churches and beauty</b> give splendour.</p>
    <p>${icon('build')} Your <b>masons</b> can raise only a few buildings a turn. Cypresses and piazzas need none.</p>
    <p>${icon('glass')} <b>Turn the hourglass</b> to be paid. Then someone knocks at the door, and wants something.</p>
    <p>${icon('heart')} Keep your <b>favour</b> above zero, or you will be exiled. Win three <b>laurels</b> in each of five chapters.</p>
    <p class="likes">Drag to move, pinch to zoom, twist to turn. Tap anything to meet the people inside.</p>`, btns: [{ t: 'Understood' }] });
}
function rebuild() {
  for (const m of world.meshes.values()) world.scene.remove(m);
  world.meshes.clear(); world.setGhost(null); world.showHeat(null); world.select(null);
  for (const b of game.s.buildings) world.addBuilding(b, false);
  ui.settle();
}

// ── rules → presentation ──
game.on('build', (b, pv) => { world.addBuilding(b); if (pv) ui.update(); });
game.on('remove', b => { world.removeBuilding(b); });
game.on('rival', b => { setTimeout(() => ui.toast(`${icon('tower')} <b>${BUILDINGS[b.type].name}</b> has gone up. Its neighbours suffer. Tap it to buy them out.`, true), 300); });
game.on('goal', g => setTimeout(() => { sfx.gold(); ui.toast(`${icon('laurel')} <b>Laurel won:</b> ${g.text}`); ui.update(); }, 500));
game.on('pattern', (p, b, r) => setTimeout(() => { sfx.gold(); world.confetti(centre(b)); ui.float(centre(b), p.name + '!', 'big'); ui.toast(`<b>${p.name}.</b> A page of the sketchbook, brought to life. ${stats(r)}`); ui.update(); }, 650));
game.on('tech', t => { sfx.research(); ui.update(); });
game.on('dome', (d, n) => {
  const b = game.s.buildings.find(b => b.type === 'duomo');
  world.refreshBuilding(b); world.confetti(centre(b)); world.focus(b, 13); sfx.fanfare();
  ui.close(); world.select(null); ui.float(centre(b), d.name + '!', 'big'); ui.update();
  if (n === 3) setTimeout(() => ui.say({ pic: `<div class="pic">${portrait('brunelleschi')}</div>`, sub: 'No scaffold, no precedent, no explanation', title: 'The Dome Is Closed', body: '<p>Four million bricks, laid in a herringbone, holding each other up out of what looks like sheer spite. Filippo is asked how he did it. "Eggs," he says.</p><p class="note"><b>True story?</b> It is still the largest masonry dome ever built. He left no drawings, and engineers are still arguing.</p>', btns: [{ t: 'Ring every bell' }] }), 1500);
});
game.on('deed', d => { sfx.claim(); const b = game.s.buildings.find(b => b.type === 'palazzoVecchio'); world.confetti(centre(b)); ui.float(centre(b), d.f ? `${icon('heart')} +${d.f}` : d.idea ? icon('lamp') : icon('florin'), 'big'); ui.toast({ calcio: 'Santa Croce wins. Nine broken noses, one engagement.', salon: 'They argued till dawn, and left with your spoons.', prestito: 'The king embraces you. Count your rings.', borse: 'By pure chance, every name drawn is a friend of yours.' }[d.id]); });

// ── touch ──
const ptrs = new Map(); let gest = null;
const tileAt = (px, py) => { const p = world.ground(px, py); if (!p) return null; const n = BUILDINGS[app.placing].size; return [Math.round(p.x - n / 2), Math.round(p.z - n / 2)]; };
const onGhost = (px, py) => { const q = app.ghost; if (!q) return false; const n = BUILDINGS[app.placing].size, s = world.project({ x: q.x + n / 2, y: 0.3, z: q.z + n / 2 }); return !!s && Math.hypot(s.x - px, s.y - py) < 30 + n * 10; };
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('pointerdown', e => {
  sfx.unlock(); try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointer */ }
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); world.goal = null;
  if (ptrs.size === 1) gest = { kind: e.button === 2 ? 'rotate' : 'pending', ghost: app.placing && onGhost(e.clientX, e.clientY), sx: e.clientX, sy: e.clientY, lx: e.clientX, ly: e.clientY };
  else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; gest = { kind: 'multi', d: Math.hypot(a.x - b.x, a.y - b.y), a: Math.atan2(b.y - a.y, b.x - a.x), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; }
});
canvas.addEventListener('pointermove', e => {
  const p = ptrs.get(e.pointerId); if (!p || !gest) return;
  p.x = e.clientX; p.y = e.clientY;
  if (gest.kind === 'multi' && ptrs.size >= 2) {
    const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y), ang = Math.atan2(b.y - a.y, b.x - a.x), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    if (gest.d > 0) world.cam.dist *= gest.d / Math.max(1, d);
    let da = ang - gest.a; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI;
    world.cam.yaw += da; pan(gest.mx, gest.my, mx, my); Object.assign(gest, { d, a: ang, mx, my });
    return;
  }
  if (gest.kind === 'pending' && Math.hypot(e.clientX - gest.sx, e.clientY - gest.sy) > 9) gest.kind = gest.ghost ? 'ghost' : 'pan';
  if (gest.kind === 'pan') pan(gest.lx, gest.ly, e.clientX, e.clientY);
  else if (gest.kind === 'rotate') world.cam.yaw -= (e.clientX - gest.lx) * 0.008;
  else if (gest.kind === 'ghost' && app.placing) { const t = tileAt(e.clientX, e.clientY - (e.pointerType === 'touch' ? 34 : 0)); if (t && (t[0] !== app.ghost.x || t[1] !== app.ghost.z)) app.moveGhost(...t); }
  gest.lx = e.clientX; gest.ly = e.clientY;
});
function endPtr(e) {
  if (!ptrs.delete(e.pointerId)) return;
  if (gest?.kind === 'pending' && e.type === 'pointerup') tap(e.clientX, e.clientY, gest.ghost);
  if (ptrs.size === 1) { const [p] = [...ptrs.values()]; gest = { kind: 'pan', lx: p.x, ly: p.y }; } else if (!ptrs.size) gest = null;
}
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);
canvas.addEventListener('wheel', e => { e.preventDefault(); world.goal = null; world.cam.dist *= 1 + Math.sign(e.deltaY) * Math.min(0.15, Math.abs(e.deltaY) * 0.0012); }, { passive: false });
function pan(x0, y0, x1, y1) { world.updateCamera(); const a = world.ground(x0, y0), b = world.ground(x1, y1); if (!a || !b) return; world.cam.tx += a.x - b.x; world.cam.tz += a.z - b.z; world.updateCamera(); }
function tap(x, y, ghost) {
  if (app.busy || ui.modalOpen) return;
  if (app.placing) { if (ghost) { app.confirm(); return; } const t = tileAt(x, y); if (t) { sfx.tap(); app.moveGhost(...t); } return; }
  const b = world.pickBuilding(x, y);
  if (b) app.select(b); else app.deselect();
}
window.addEventListener('keydown', e => {
  const c = world.cam, s = 0.8, fx = -Math.sin(c.yaw), fz = -Math.cos(c.yaw);
  if (ui.modalOpen) return;
  switch (e.key.toLowerCase()) {
    case 'w': case 'arrowup': c.tx += fx * s; c.tz += fz * s; break;
    case 's': case 'arrowdown': c.tx -= fx * s; c.tz -= fz * s; break;
    case 'a': case 'arrowleft': c.tx += fz * s; c.tz -= fx * s; break;
    case 'd': case 'arrowright': c.tx -= fz * s; c.tz += fx * s; break;
    case 'q': c.yaw -= 0.15; break; case 'e': c.yaw += 0.15; break;
    case 'r': if (app.placing) app.rotate(); break;
    case 'escape': app.stopPlacing(); app.deselect(); break;
  }
});

// ── loop ──
const resize = () => world.resize(window.innerWidth, window.innerHeight);
window.addEventListener('resize', resize); resize();
let last = performance.now(), dusk = 0, onTitle = true;
function loop(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (dusk) { dusk += dt / 2.1; if (dusk >= 1) dusk = 0; world.setDusk(Math.sin(dusk * Math.PI)); }
  if (onTitle) world.cam.yaw += dt * 0.05;
  world.frame(dt); ui.placeTags();
  requestAnimationFrame(loop);
}

// ── title page ──
function enter() { onTitle = false; document.body.classList.remove('titled'); $('#title').classList.add('gone'); sfx.unlock(); music.start(); world.fly({ tx: 14.5, tz: 13, dist: 21, yaw: 0.45 }); }
function title() {
  onTitle = true; document.body.classList.add('titled'); app.stopPlacing(); ui.close();
  const t = $('#title'); t.classList.remove('gone', 'wait');
  const story = game.peek('story'), ideal = game.peek('ideal');
  Object.assign(world.cam, { tx: 14.5, tz: 9, dist: 24, yaw: 0.2 });
  $('#title-in').innerHTML = `${STEMMA}<h1>Medici Builder</h1><p>Five generations. One city.<br>No official position whatsoever.</p><div class="sp"></div>
    ${story ? `<button class="btn main" id="t-go">Continue: ${story}</button>` : ''}<button class="btn ${story ? '' : 'main'}" id="t-new">${story ? 'Begin a new story' : 'Begin the story'}</button><button class="btn" id="t-free">${ideal ? 'Return to' : 'Build'} the Ideal City</button>`;
  if (story) $('#t-go').onclick = () => { game.slot = 'story'; game.load(); rebuild(); ui.update(); enter(); if (game.s.ended) ui.chapterEnd(); else if (game.s.event) ui.visitor(); };
  $('#t-new').onclick = () => story ? (ui.say({ title: 'Begin again?', body: '<p>Your present story will be lost to history.</p>', btns: [{ t: 'Keep it', alt: 1 }, { t: 'Begin again', fn: () => app.begin('story') }] }), $('#modal').style.zIndex = 110) : app.begin('story');
  $('#t-free').onclick = () => { if (ideal) { game.slot = 'ideal'; game.load(); rebuild(); ui.update(); enter(); } else app.begin('free'); };
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (!onTitle) game.save(); music.pause(); } else if (!onTitle) music.start(); });
window.addEventListener('pagehide', () => { if (!onTitle) game.save(); });

ui.update(); title();
requestAnimationFrame(t => { last = t; requestAnimationFrame(loop); });
startCloud(game);
// offline and installable when served as a normal website
if ('serviceWorker' in navigator && !window.claude) navigator.serviceWorker.register('sw.js').catch(() => {});
window.medici = { game, world, ui, app };   // debugging handle
