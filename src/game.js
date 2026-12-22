// Rules and state. No rendering here: the world and UI listen to events.
import { REACH, LIKE_CAP, STAT, BUILDINGS, CREWS, TECHS, TECH_LIST, ARTISTS, ARTIST, DEEDS, DEED_SCALE, PATTERNS, DOME, CHAPTERS, CHURCHES, PALACES } from './data.js';
import { EVENTS } from './story.js';

export const N = 30;                       // the map is N×N tiles, clipped by the city walls
export const RIVER_HALF = 1.35;
export const riverCenter = x => 20 + 1.3 * Math.sin(x * 0.2 + 0.4) + 0.5 * Math.sin(x * 0.45 + 2);
export const wallR = 14.6;
export const wallNorm = (x, z) => Math.pow(Math.abs(x - 15) / wallR, 3.2) + Math.pow(Math.abs(z - 15) / wallR, 3.2);

const SAVE = { story: 'medici-story-v2', ideal: 'medici-ideal-v2' }, SNAP = 'medici-story-v2-chapter';
const START = { casa: 7, podere: 2, mercato: 1, cappella: 1, cipresso: 6 };   // the first buildings don't raise prices
const BASE_PEOPLE = -20;                   // townsfolk already busy at the start
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* storage unavailable */ } },
};

export function mulberry(seed) {
  return () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
export const fmt = n => {
  const r = Math.abs(n) < 10 ? Math.round(n * 2) / 2 : Math.round(n);
  return Math.abs(r) >= 10000 ? (r / 1000).toFixed(1).replace(/\.0$/, '') + 'k' : r.toLocaleString('en-US');
};
export const signed = n => (n >= 0 ? '+' : '−') + fmt(Math.abs(n));

export class Game {
  constructor() {
    this.listeners = {}; this.slot = 'story';
    this.water = new Uint8Array(N * N); this.land = new Uint8Array(N * N);
    for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) {
      if (Math.abs(z + 0.5 - riverCenter(x + 0.5)) < RIVER_HALF) this.water[z * N + x] = 1;
      if (wallNorm(x + 0.5, z + 0.5) < 0.93) this.land[z * N + x] = 1;
    }
    this.newGame();
  }
  on(ev, fn) { (this.listeners[ev] ??= []).push(fn); }
  emit(ev, ...a) { for (const fn of this.listeners[ev] ?? []) fn(...a); }

  newGame(mode = 'story') {
    const s = this.s = {
      v: 2, mode, ch: 1, turn: 1, g: 52, i: 0, fav: 42, bonusS: 0, inc: 0, bread: 0, uid: 1, buildings: [], techs: [],
      works: [], jobs: [], gifts: [], muse: [], architect: false, dome: 0, domeDisc: 0, seen: [], patterns: [], deed: false, built: 0,
      loans: [], event: null, laurels: [], got: [false, false, false], names: 0, pnames: 0, ended: false, undoable: [],
    };
    this.reindex();
    const put = (t, x, z, rot = 0) => this.raw(t, x, z, rot);
    put('palazzoVecchio', 15, 13); put('duomo', 13, 5, 3); put('battistero', 10, 6, 1);
    for (let z = 15; z < 26; z++) if (this.water[z * N + 13]) put('pontevecchio', 13, z, 1);
    for (const [x, z] of [[17, 9], [18, 9], [18, 10], [11, 11], [11, 12], [18, 13], [12, 24]]) put('casa', x, z);
    put('mercato', 12, 14); put('podere', 21, 24); put('podere', 19, 24); put('cappella', 17, 11);
    for (const [x, z] of [[9, 9], [10, 9], [17, 6], [17, 7], [15, 24], [16, 24]]) put('cipresso', x, z);
    if (mode === 'free') {
      Object.assign(s, { ch: 5, g: 1e6, techs: TECH_LIST.map(t => t.id), architect: true, gifts: ARTISTS.filter(a => a.build).map(a => a.build), bread: 1e4 });
    }
    this.recompute();
    if (mode === 'story') { this.pickEvent(); if (this.listeners.build) this.snapshot(); }
  }
  get chapter() { return CHAPTERS[this.s.ch]; }
  get year() { return this.chapter.years[Math.min(this.s.turn, this.chapter.years.length) - 1]; }
  get nextYear() { return this.chapter.years[this.s.turn] ?? null; }
  get turnsLeft() { return this.chapter.years.length - this.s.turn; }
  get free() { return this.s.mode === 'free'; }

  // ── map ──
  reindex() {
    this.grid = new Int32Array(N * N); this.byUid = new Map();
    for (const b of this.s.buildings) this.stamp(b, b.uid);
    this.recompute();
  }
  stamp(b, v) {
    const n = BUILDINGS[b.type].size;
    for (let z = b.z; z < b.z + n; z++) for (let x = b.x; x < b.x + n; x++) this.grid[z * N + x] = v;
    if (v) this.byUid.set(b.uid, b); else this.byUid.delete(b.uid);
  }
  at(x, z) { return x < 0 || z < 0 || x >= N || z >= N ? null : this.byUid.get(this.grid[z * N + x]) ?? null; }
  isWater(x, z) { return x >= 0 && z >= 0 && x < N && z < N && this.water[z * N + x] === 1; }
  raw(type, x, z, rot = 0) {
    const s = this.s, b = { uid: s.uid++, type, x, z, rot, v: Math.floor(Math.random() * 6), t: s.ch * 100 + s.turn };
    s.buildings.push(b); this.stamp(b, b.uid);
    return b;
  }
  count(type) { let c = 0; for (const b of this.s.buildings) if (b.type === type) c++; return c; }
  has(id) { return this.s.techs.includes(id); }
  unlocked(type) { const d = BUILDINGS[type]; return !d.tech || this.has(d.tech); }

  static dist(ax, az, as, bx, bz, bs) {
    return Math.max(0, bx - (ax + as - 1), ax - (bx + bs - 1), bz - (az + as - 1), az - (bz + bs - 1));
  }
  river(x, z, n) {
    for (let i = -1; i <= n; i++) if (this.isWater(x + i, z - 1) || this.isWater(x + i, z + n) || this.isWater(x - 1, z + i) || this.isWater(x + n, z + i)) return true;
    return false;
  }

  // ── numbers ──
  baseStat(d, k) {
    let v = d[k] + (this.mod[d.tag]?.[k] ?? 0);
    if (d.work && k === 's' && this.workMult) v *= 1 + this.workMult;
    return v;
  }
  // stats of a building of this type standing here, with the neighbours that matter
  evaluate(type, x, z, self = 0) {
    const d = BUILDINGS[type], links = [], n = {};
    for (const o of this.s.buildings) {
      if (o.uid === self) continue;
      const od = BUILDINGS[o.type];
      if (Game.dist(x, z, d.size, o.x, o.z, od.size) > REACH) continue;
      n[od.tag] = (n[od.tag] ?? 0) + 1;
      const w = od.rival ? (d.rival ? 0 : -2) : d.likes[od.tag];
      if (w && n[od.tag] <= LIKE_CAP) links.push({ uid: o.uid, n: w });
    }
    if (this.river(x, z, d.size)) { n.river = 1; if (d.likes.river) links.push({ river: true, n: d.likes.river }); }
    const st = {};
    for (const k in STAT) st[k] = this.baseStat(d, k);
    const raw = st[d.main] + links.reduce((a, l) => a + l.n, 0);
    st[d.main] = Math.max(0, raw);
    return { st, raw, links, n };
  }
  recompute() {
    const s = this.s;
    this.mod = {}; this.crewMore = 0; this.domeDisc = s.domeDisc; this.deedMult = 1; this.workMult = 0; this.allMult = 1;
    for (const id of s.techs) {
      const t = TECHS[id];
      for (const tag in t.mod) { const m = this.mod[tag] ??= {}; for (const k in t.mod[tag]) m[k] = (m[k] ?? 0) + t.mod[tag][k]; }
      this.crewMore += t.crew ?? 0; this.domeDisc += t.dome ?? 0; this.workMult += t.work ?? 0; this.allMult += t.all ?? 0;
      if (t.deed) this.deedMult *= t.deed;
    }
    const T = this.total = { g: s.inc, s: s.bonusS, i: 0, f: 0, p: BASE_PEOPLE, b: s.bread };
    this.towers = 0;
    for (const b of s.buildings) {
      const d = BUILDINGS[b.type];
      const e = this.evaluate(b.type, b.x, b.z, b.uid);
      b._ = e;
      if (d.rival) { this.towers++; continue; }
      for (const k in T) T[k] += e.st[k];
    }
    for (const id of s.works) if (ARTIST[id].s) T.s += ARTIST[id].s * (1 + this.workMult);
    for (let k = 1; k <= s.dome; k++) T.s += DOME[k].s;
    for (const k of ['g', 's', 'i']) T[k] = Math.round(T[k] * this.allMult);
    const good = T.f <= 4 ? T.f : 4 + (T.f - 4) * 0.4;      // the tenth church impresses less than the first
    this.favParts = [['Churches, hospitals and good works', Math.round(good * 2) / 2], [`${this.chapter.rival} whispering`, -this.chapter.press]];
    if (this.towers) this.favParts.push([`Rival houses (${this.towers})`, -this.towers]);
    if (T.b < 0) this.favParts.push(['Hungry citizens', -Math.ceil(-T.b / 2)]);
    if (T.p < 0) this.favParts.push(['Workshops without hands', -Math.ceil(-T.p / 3)]);
    T.f = this.favParts.reduce((a, p) => a + p[1], 0);
    this.checkGoals();
  }
  cost(type) {
    const d = BUILDINGS[type];
    const n = Math.max(0, this.count(type) - (START[type] ?? 0));
    return Math.round(d.cost * (d.cost < 10 ? 1 + 0.09 * n : 1 + 0.15 * n + 0.012 * n * n));
  }
  // what the whole city gains if this is built here
  preview(type, x, z) {
    const d = BUILDINGS[type], e = this.evaluate(type, x, z);
    const delta = { ...e.st }, touched = [];
    for (const o of this.s.buildings) {
      const od = BUILDINGS[o.type];
      if (od.rival) continue;
      const w = od.likes[d.tag];
      if (!w || (o._.n[d.tag] ?? 0) >= LIKE_CAP || Game.dist(x, z, d.size, o.x, o.z, od.size) > REACH) continue;
      const diff = Math.max(0, o._.raw + w) - Math.max(0, o._.raw);
      if (diff) { delta[od.main] += diff; touched.push({ uid: o.uid, n: diff, k: od.main }); }
    }
    const worth = delta.g + delta.s + delta.i * 1.5 + delta.b * 0.8 + delta.f * 3;
    return { delta, links: e.links, touched, worth, main: d.main };
  }
  fits(type, x0, z0) {
    const d = BUILDINGS[type];
    for (let z = z0; z < z0 + d.size; z++) for (let x = x0; x < x0 + d.size; x++) {
      if (x < 0 || z < 0 || x >= N || z >= N || !this.land[z * N + x]) return 'Outside the city walls';
      if (this.water[z * N + x]) return 'That is the river';
      if (this.grid[z * N + x]) return 'Something already stands here';
    }
    if (d.shore && !this.river(x0, z0, d.size)) return 'A mill must touch the river';
    return '';
  }
  lack(type) {
    const d = BUILDINGS[type], T = this.total, gift = this.s.gifts.includes(type);
    if (d.work) return gift ? null : { why: 'Not yours yet' };
    if (!this.unlocked(type)) return { why: `Needs the invention "${TECHS[d.tech].name}"`, tech: d.tech };
    if (this.free) return null;
    if (!d.easy && this.crews < 1) return { why: 'Your masons have gone home until next turn', crew: true };
    const c = this.cost(type);
    if (this.s.g < c) return { why: `You need ${c - Math.floor(this.s.g)} more florins`, money: true };
    if (d.p < 0 && T.p + d.p < 0) return { why: `Needs ${-d.p} free people. Build a home first`, fix: 'casa' };
    if (d.b < 0 && T.b + d.b < 0) return { why: `No bread to feed them. Build a farm first`, fix: 'podere' };
    return null;
  }
  // every open spot with its worth, for the green map
  spots(type) {
    const out = [];
    for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) if (this.land[z * N + x] && !this.fits(type, x, z)) out.push({ x, z, w: this.preview(type, x, z).worth });
    return out;
  }

  // ── building ──
  place(type, x, z, rot = 0) {
    if (this.fits(type, x, z) || this.lack(type)) return null;
    const d = BUILDINGS[type], s = this.s, gift = d.work;
    const pv = this.preview(type, x, z);
    const paid = gift || this.free ? 0 : this.cost(type);
    s.g -= paid;
    if (gift) s.gifts.splice(s.gifts.indexOf(type), 1);
    const b = this.raw(type, x, z, rot);
    b.paid = paid;
    if (!gift && !d.easy) s.built++;
    if (type === 'chiesa') b.name = CHURCHES[s.names++ % CHURCHES.length];
    if (type === 'palazzo') b.name = PALACES[s.pnames++ % PALACES.length];
    this.recompute();
    this.emit('build', b, pv);
    this.findPatterns();
    this.save();
    return b;
  }
  fresh(b) { return b.paid != null && b.t === this.s.ch * 100 + this.s.turn; }
  get crewMax() { return CREWS[this.s.ch] + this.crewMore; }
  get crews() { return Math.max(0, this.crewMax - (this.s.built ?? 0)); }
  refund(b) { return this.fresh(b) ? b.paid ?? 0 : Math.floor((b.paid ?? 0) / 2); }
  buyoutCost() { return Math.round(16 * DEED_SCALE[this.s.ch]); }
  canRemove(b) { const d = BUILDINGS[b.type]; return !d.fixed; }
  remove(uid) {
    const b = this.byUid.get(uid);
    if (!b || !this.canRemove(b)) return false;
    const d = BUILDINGS[b.type], s = this.s;
    if (d.rival) { const c = this.buyoutCost(); if (s.g < c) return false; s.g -= c; s.fav = Math.min(100, s.fav + 2); }
    else if (d.work) s.gifts.push(b.type);       // masterpieces are carried, never lost
    else if (!this.free) { s.g += this.refund(b); if (this.fresh(b) && !d.easy) s.built = Math.max(0, s.built - 1); }
    this.drop(b);
    this.save();
    return true;
  }
  drop(b) {
    this.stamp(b, 0);
    this.s.buildings.splice(this.s.buildings.indexOf(b), 1);
    this.recompute();
    this.emit('remove', b);
  }
  findPatterns() {
    for (const p of PATTERNS) {
      if (this.s.patterns.includes(p.id)) continue;
      const b = this.s.buildings.find(b => BUILDINGS[b.type].tag === p.on && p.test(b._.n));
      if (!b) continue;
      this.s.patterns.push(p.id);
      const k = this.s.ch, reward = { s: 4 + 4 * k, g: Math.round(12 * DEED_SCALE[k]), i: 2 + 2 * k };
      this.s.bonusS += reward.s; this.s.g += reward.g; this.s.i += reward.i;
      this.recompute();
      this.emit('pattern', p, b, reward);
    }
  }

  // ── inventions ──
  techState(id) {
    const t = TECHS[id];
    if (this.has(id)) return 'done';
    if (!t.req.every(r => this.has(r)) || t.ch > this.s.ch) return 'locked';
    return this.s.i >= t.price ? 'ready' : 'poor';
  }
  research(id) {
    if (this.techState(id) !== 'ready') return false;
    this.s.i -= TECHS[id].price; this.s.techs.push(id);
    this.recompute(); this.emit('tech', TECHS[id]); this.save();
    return true;
  }

  // ── artists ──
  artistCost(a) { return Math.round(a.cost * (this.s.muse.includes(a.id) ? 0.5 : 1)); }
  artistState(a) {
    const s = this.s;
    if (s.works.includes(a.id)) return 'done';
    if (s.jobs.some(j => j.id === a.id)) return 'busy';
    if (a.ch > s.ch) return 'later';
    if (s.jobs.length >= this.count('bottega')) return 'nobottega';
    return s.g >= this.artistCost(a) ? 'ready' : 'poor';
  }
  hire(id) {
    const a = ARTIST[id];
    if (this.artistState(a) !== 'ready') return false;
    this.s.g -= this.artistCost(a); this.s.jobs.push({ id, left: a.turns });
    this.emit('hire', a); this.save();
    return true;
  }
  owned(type) { return this.count(type) > 0 || this.s.gifts.includes(type) || this.s.jobs.some(j => ARTIST[j.id].build === type); }

  // ── the Dome ──
  domeState() {
    const s = this.s, next = DOME[s.dome + 1];
    if (!next) return { done: true };
    const cost = this.free ? 0 : Math.round(next.cost * (1 - Math.min(0.6, this.domeDisc)));
    if (!s.architect) return { next, cost, why: 'Nobody knows how to build it. Yet.' };
    if (s.domeTurn === s.ch * 100 + s.turn && !this.free) return { next, cost, why: 'The mortar must set. One ring a turn.' };
    return { next, cost, why: s.g < cost ? `You need ${cost - Math.floor(s.g)} more florins` : '' };
  }
  raiseDome() {
    const st = this.domeState(), s = this.s;
    if (st.done || st.why) return false;
    s.g -= st.cost; s.dome++; s.domeTurn = s.ch * 100 + s.turn; s.fav = Math.min(100, s.fav + 5);
    this.recompute(); this.emit('dome', DOME[s.dome], s.dome); this.save();
    return true;
  }

  // ── deeds ──
  deedCost(d) { return Math.round(d.cost * DEED_SCALE[this.s.ch] * this.deedMult); }
  doDeed(id) {
    const d = DEEDS.find(o => o.id === id), s = this.s, c = this.deedCost(d);
    if (s.deed || s.g < c || (d.ch ?? 1) > s.ch) return false;
    s.g -= c; s.deed = true;
    if (d.f) s.fav = Math.min(100, s.fav + d.f);
    if (d.idea) s.i += Math.round(d.idea * DEED_SCALE[s.ch] * 0.8);
    if (d.loan) s.loans.push({ left: 2, amt: c * 2, ok: Math.random() < 0.75 });
    if (d.rival) this.changeTowers(-1);
    this.recompute(); this.emit('deed', d); this.save();
    return true;
  }

  // ── visitors ──
  pickEvent() {
    const s = this.s;
    if (this.free) return;
    const ok = e => !s.seen.includes(e.id) && (!e.need || this.owned(e.need));
    const fixed = EVENTS.find(e => e.ch === s.ch && e.at === s.turn && ok(e));
    if (fixed) { s.event = fixed.id; return; }
    if (s.ch === 1 && s.turn === 1) return;
    let pool = EVENTS.filter(e => e.ch === s.ch && !e.at && ok(e));
    if (!pool.length || Math.random() < 0.35) pool = pool.concat(EVENTS.filter(e => e.any && ok(e)));
    s.event = pool.length ? pool[Math.floor(Math.random() * pool.length)].id : null;
  }
  get event() { return EVENTS.find(e => e.id === this.s.event) ?? null; }
  scaled(fx, k) { return fx && (k || fx.k) && fx.g ? { ...fx, g: Math.round(fx.g * DEED_SCALE[this.s.ch]) } : fx; }
  choiceFx(c) { return this.scaled(c.fx, c.k); }
  affords(c) { const fx = this.choiceFx(c); return !(fx?.g < 0 && this.s.g < -fx.g); }
  // if you can afford none of the answers, they take whatever you have: nobody gets stuck at the door
  canChoose(c) { return this.affords(c) || !this.event.choices.some(o => this.affords(o)); }
  answer(i) {
    const e = this.event, c = e.choices[i];
    if (!this.canChoose(c)) return null;
    const parts = [this.choiceFx(c)];
    let after = c.after, win = null;
    if (c.odds) {
      const [p, a, b, ta, tb] = c.odds;
      win = Math.random() < p;
      parts.push(this.scaled(win ? a : b)); after = win ? ta : tb;
    }
    const sum = {};
    for (const fx of parts) if (fx) for (const k in fx) if (k !== 'k') sum[k] = typeof fx[k] === 'number' ? (sum[k] ?? 0) + fx[k] : fx[k];
    this.apply(sum);
    this.s.seen.push(e.id); this.s.event = null;
    this.save();
    return { after, win, fx: sum, note: e.note, e };
  }
  apply(fx) {
    const s = this.s;
    if (fx.g) s.g = Math.max(0, s.g + fx.g);
    if (fx.i) s.i = Math.max(0, s.i + fx.i);
    if (fx.f) s.fav = Math.max(0, Math.min(100, s.fav + fx.f));
    if (fx.s) s.bonusS += fx.s;
    if (fx.inc) s.inc += fx.inc;
    if (fx.b) s.bread += fx.b;
    if (fx.dome) s.domeDisc += fx.dome;
    if (fx.architect) s.architect = true;
    if (fx.muse && !s.muse.includes(fx.muse)) s.muse.push(fx.muse);
    if (fx.burn) { const b = s.buildings.find(b => b.type === 'statua') ?? s.buildings.find(b => ['giardino', 'fontana'].includes(b.type)); if (b) this.drop(b); }
    if (fx.tower) this.changeTowers(fx.tower);
    this.recompute();
  }
  changeTowers(n) {
    for (; n < 0; n++) { const b = this.s.buildings.find(b => BUILDINGS[b.type].rival); if (!b) break; this.drop(b); }
    for (; n > 0; n--) {
      const type = this.chapter.tower;
      const spots = this.spots('cipresso').map(p => ({ ...p, c: this.s.buildings.filter(b => !BUILDINGS[b.type].rival && BUILDINGS[b.type].cat !== 'fair' && Game.dist(p.x, p.z, 1, b.x, b.z, BUILDINGS[b.type].size) <= REACH).length })).sort((a, b) => b.c - a.c);
      if (!spots.length) break;
      const p = spots[Math.floor(Math.random() * Math.min(12, spots.length))];
      const b = this.raw(type, p.x, p.z);
      this.recompute(); this.emit('build', b, null); this.emit('rival', b);
    }
  }

  // ── goals ──
  goalValue(g) {
    const s = this.s;
    return { has: () => this.count(g.type), income: () => this.total.g, splendour: () => this.total.s, dome: () => s.dome, favour: () => Math.floor(s.fav), works: () => s.works.length }[g.kind]();
  }
  checkGoals() {
    if (this.free || this.s.ended) return;
    this.chapter.goals.forEach((g, i) => {
      const ok = this.goalValue(g) >= g.n;
      if (g.kind === 'favour') this.s.got[i] = ok;           // judged at the end
      else if (ok && !this.s.got[i]) { this.s.got[i] = true; this.emit('goal', g); }
    });
  }

  // ── turning the hourglass ──
  endTurn() {
    const s = this.s, T = this.total;
    if (s.event || this.free) return null;
    const rep = { g: T.g, i: T.i, f: T.f, news: [], from: this.year };
    s.g += T.g; s.i += T.i;
    s.fav = Math.max(0, Math.min(100, s.fav + T.f));
    for (const l of [...s.loans]) if (--l.left <= 0) {
      s.loans.splice(s.loans.indexOf(l), 1);
      if (l.ok) s.g += l.amt;
      rep.news.push(l.ok ? { t: `The king repays you: ${l.amt} florins.`, good: true } : { t: 'The king regrets that he will not be repaying you.', good: false });
    }
    for (const j of [...s.jobs]) if (--j.left <= 0) {
      s.jobs.splice(s.jobs.indexOf(j), 1); s.works.push(j.id);
      const a = ARTIST[j.id];
      if (a.build) s.gifts.push(a.build);
      rep.art = a; (rep.arts ??= []).push(a);
    }
    if (s.fav <= 0) { s.g = Math.floor(s.g / 2); s.fav = 30; rep.exile = true; }
    this.recompute();
    s.deed = false; s.built = 0;
    if (s.turn >= this.chapter.years.length) { s.ended = true; this.save(); rep.end = true; return rep; }
    s.turn++;
    if (s.turn % 4 === 1 && !(s.ch === 1 && s.turn < 5)) this.changeTowers(1);
    this.pickEvent();
    this.save();
    return rep;
  }
  get laurels() { return this.s.got.filter(Boolean).length; }
  nextChapter() {
    const s = this.s;
    s.laurels.push(this.laurels);
    if (s.ch >= CHAPTERS.length - 1) { s.finished = true; s.mode = 'free'; s.architect = true; s.jobs = [];
      for (const a of ARTISTS) if (a.build && !this.owned(a.build)) s.gifts.push(a.build);
      s.ended = false; s.event = null; this.recompute(); this.save(); return false; }
    s.ch++; s.turn = 1; s.got = [false, false, false]; s.ended = false; s.deed = false; s.built = 0;
    s.g += this.chapter.grant; s.fav = Math.round(42 + (s.fav - 42) * 0.4);
    for (const b of [...s.buildings]) if (BUILDINGS[b.type].rival) this.drop(b);
    this.recompute(); this.pickEvent(); this.snapshot(); this.save();
    return true;
  }

  // ── advice ── always one clear next thing to do
  advice() {
    const a = this.counsel();
    if (a && !this.crews && (a.go.tab === 'build' || a.go.place && !BUILDINGS[a.go.place].work)) return { who: a.who, text: this.s.ch === 1 && this.s.turn < 4 ? 'The <b>masons</b> are done for this turn. <b>Turn the hourglass</b> and we get paid.' : 'The masons have gone home. <b>Turn the hourglass.</b>', go: { end: 1 } };
    if (a?.go.place && this.lack(a.go.place)?.money) return { who: a.who, text: `Next, a <b>${BUILDINGS[a.go.place].name}</b>, for ${this.cost(a.go.place)} florins. We have ${Math.floor(this.s.g)}. <b>Turn the hourglass</b> to be paid.`, go: { end: 1 } };
    return a;
  }
  counsel() {
    const s = this.s, T = this.total, c = this.chapter, who = c.lead === 'giovanni' ? 'piccarda' : c.lead === 'lorenzo' ? 'clarice' : c.lead === 'contessina' ? 'cosimo' : c.lead === 'cosimo' ? 'contessina' : 'machiavelli';
    if (this.free) return null;
    const p = (type, text) => ({ who, text, go: { place: type } });
    if (s.ch === 1) {
      if (!this.count('lana')) return p('lana', 'Wool first, husband. Put a <b>workshop beside the Arno</b>. The greener the ground, the better the spot.');
      if (s.turn === 1) return { who, text: 'Good. Spend what you like: your <b>masons</b> can raise three buildings a turn. Then <b>turn the hourglass</b> to be paid.', go: { end: 1 } };
      if (T.p < 3 && T.b >= 2) return p('casa', 'Workshops need <b>people</b>, and people need <b>homes</b>. Near the market is best.');
      if (T.b < 2) return p('podere', 'Homes need <b>bread</b>. Farms do well beside the river, and beside each other.');
      if (!this.count('scuola')) return p('scuola', 'We need clever people. An <b>abacus school</b> makes <b>ingegno</b>, which buys inventions.');
      if (!s.techs.length) return this.s.i >= 5 ? { who, text: 'You have enough ingegno for an <b>invention</b>. Choose well.', go: { tab: 'tech' } } : { who, text: 'The school is thinking. Build what you can, then turn the hourglass.', go: { end: 1 } };
      if (!this.count('banco')) return s.g >= this.cost('banco') ? p('banco', 'Now. The <b>bank</b>. Put it by the market, where the money already is.') : { who, text: `Save up. The <b>bank</b> costs ${this.cost('banco')} florins.`, go: { end: 1 } };
    }
    if (T.b < 0) return p('podere', 'People are going hungry, and they know our address. <b>Build a farm.</b>');
    if (T.p < 0) return p('casa', 'We have more work than hands. <b>Build homes.</b>');
    if (s.gifts.length) return { who, text: `The <b>${BUILDINGS[s.gifts[0]].name}</b> is finished, and it is in the hallway. Find it a home.`, go: { place: s.gifts[0] } };
    if (s.fav < 25) return { who, text: 'They are muttering in the market. <b>Do a good deed</b> before we have to pack.', go: { tab: 'deeds' } };
    const d = this.domeState();
    if (s.architect && !d.done && !d.why) return { who, text: `We can afford the next stage of the Dome: <b>${d.next.name.toLowerCase()}</b>.`, go: { dome: 1 } };
    if (TECH_LIST.some(t => this.techState(t.id) === 'ready')) return { who, text: 'You have the ingegno for a <b>new invention</b>.', go: { tab: 'tech' } };
    if (s.ch >= 2 && !this.count('bottega')) {
      if (this.unlocked('bottega')) { if (this.lack('bottega')?.money !== true) return p('bottega', 'Build a <b>bottega</b> and we can hire a master. Painters don\'t work in the street.'); }
      else return { who, text: 'To hire artists we need a <b>bottega</b>. Study <b>Master & Pupil</b> first.', go: { tab: 'tech' } };
    }
    if (ARTISTS.some(a => this.artistState(a) === 'ready')) return { who, text: 'There is an <b>artist</b> free, and we can afford one.', go: { tab: 'art' } };
    const rival = s.buildings.find(b => BUILDINGS[b.type].rival);
    if (rival && s.g >= this.buyoutCost() * 1.5) return { who, text: `A rival house is spoiling the street. We could <b>buy them out</b> for ${this.buyoutCost()}.`, go: { find: rival.uid } };
    const i = s.got.findIndex(x => !x), g = c.goals[i];
    if (g) {
      const gap = `${fmt(this.goalValue(g))} of ${fmt(g.n)}`;
      if (g.kind === 'income') return { who, text: `We earn ${gap} florins a turn. <b>Cluster trades that like each other.</b>`, go: { tab: 'build', cat: 'work' } };
      if (g.kind === 'splendour') return { who, text: `Splendour: ${gap}. Piazzas and greenery beside churches go a long way.`, go: { tab: 'build', cat: 'fair' } };
      if (g.kind === 'favour') return { who, text: `Favour: ${gap}. Chapels, churches and good deeds win hearts.`, go: { tab: 'deeds' } };
      if (g.kind === 'dome') return { who, text: 'Save for the Dome. The whole city is watching that hole.', go: { dome: 1 } };
      if (g.kind === 'works') return { who, text: `Masterpieces: ${gap}. Each <b>bottega</b> houses one artist at a time.`, go: { tab: 'art' } };
      if (g.kind === 'has') return { who, text: `${g.text}. That is what they will remember.`, go: { tab: 'art' } };
    }
    return { who, text: 'All three laurels! Build what pleases you, and turn the hourglass when you are ready.', go: { end: 1 } };
  }

  // ── persistence ──
  json() { return JSON.stringify(this.s, (k, v) => k === '_' ? undefined : v); }
  save() { this.s.time = Date.now(); store.set(SAVE[this.slot], this.json()); }
  snapshot() { store.set(SNAP, this.json()); }
  hasSnapshot() { return !!store.get(SNAP); }
  adopt(raw) {
    try {
      const s = JSON.parse(raw);
      if (s?.v !== 2 || !Array.isArray(s.buildings) || !CHAPTERS[s.ch]) return false;
      s.buildings = s.buildings.filter(b => BUILDINGS[b.type]); s.techs = s.techs.filter(t => TECHS[t]);
      this.s = s; this.reindex();
      return true;
    } catch (e) { return false; }
  }
  load() { const raw = store.get(SAVE[this.slot]); return !!raw && this.adopt(raw); }
  peek(slot) { try { const s = JSON.parse(store.get(SAVE[slot])); return s?.v !== 2 ? '' : s.mode === 'free' ? 'your finished city' : `${CHAPTERS[s.ch].title}, ${CHAPTERS[s.ch].years[s.turn - 1]}`; } catch (e) { return ''; } }
  replayChapter() { const ok = this.adopt(store.get(SNAP)); if (ok) this.save(); return ok; }
  importSave(json) { try { if (JSON.parse(json)?.v !== 2) return false; } catch (e) { return false; } store.set(SAVE.story, json); return true; }
}
