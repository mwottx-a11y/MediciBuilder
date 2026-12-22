// DOM interface: status, adviser, sheets, panels, visitors. Reads the game, never changes it except through `app`.
import { STAT, BUILDINGS, MENU, CATS, TAGS, TECHS, TECH_LIST, BRANCHES, ARTISTS, ARTIST, DEEDS, DEED_SCALE, PATTERNS, CHAPTERS } from './data.js';
import { CAST, gossip } from './story.js';
import { fmt, signed } from './game.js';
import { icon, portrait, STEMMA } from './art.js';

const $ = s => document.querySelector(s);
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V'];
const ORDER = ['g', 's', 'i', 'f', 'b', 'p'];
const stat = (k, n, sign = true) => `<span class="${n >= 0 ? 'up' : 'down'}">${icon(STAT[k].icon)} ${sign ? signed(n) : fmt(n)}</span>`;
export const stats = o => ORDER.filter(k => o[k]).map(k => stat(k, o[k])).join('');

export class UI {
  constructor(game, world, thumbs, app) {
    Object.assign(this, { g: game, w: world, thumbs, app, cat: 'live', queue: [], tags: [] });
    this.seen = new Set(MENU.filter(b => !b.tech).map(b => b.id));
    $('#menu').innerHTML = icon('menu'); $('#menu').onclick = () => app.menu();
    $('#goals').onclick = () => this.goalsInfo();
    $('#favour').onclick = () => this.favourInfo();
    $('#res').innerHTML = ['g', 'p', 'b', 'i', 's'].map(k => `<button data-k="${k}" aria-label="${STAT[k].name}">${icon(STAT[k].icon)}<span></span></button>`).join('');
    document.querySelectorAll('#res button').forEach(b => b.onclick = () => this.statInfo(b.dataset.k));
    $('#bar').innerHTML = [['build', 'build', 'Build'], ['tech', 'book', 'Invent'], ['art', 'easel', 'Artists'], ['deeds', 'hand', 'Deeds']]
      .map(([id, ic, n]) => `<button data-tab="${id}">${icon(ic)}${n}${id === 'build' ? '<i id="crew"></i>' : ''}</button>`).join('') + `<button id="end">${icon('glass')}<span></span></button>`;
    document.querySelectorAll('#bar [data-tab]').forEach(b => b.onclick = () => app.tab(b.dataset.tab));
    $('#end').onclick = () => app.endTurn();
  }

  // buildings already available when a game loads are not news
  settle() { for (const d of MENU) if (this.g.unlocked(d.id)) this.seen.add(d.id); }

  // ── always on screen ──
  update() {
    const g = this.g, s = g.s, T = g.total;
    $('#year').textContent = g.free ? 'Ideale' : g.year;
    $('#chap').textContent = g.free ? 'The Ideal City' : g.chapter.title;
    $('#left').textContent = g.free ? 'No clock, no rivals, no bills' : g.turnsLeft ? `Turn ${s.turn} of ${g.chapter.years.length}` : 'Last turn of the chapter';
    $('#goals').hidden = g.free;
    $('#goals').innerHTML = s.got.map(x => icon('laurel', x ? 'won' : '')).join('');
    const put = (k, html) => { const el = $(`#res [data-k=${k}] span`); if (el.innerHTML !== html) { if (el.innerHTML) { el.parentNode.classList.remove('pulse'); void el.offsetWidth; el.parentNode.classList.add('pulse'); } el.innerHTML = html; } };
    put('g', g.free ? '∞' : `${fmt(Math.floor(s.g))} <small>${signed(T.g)}</small>`);
    put('p', g.free ? '∞' : `<i class="${T.p < 0 ? 'neg' : ''}" style="font-style:normal">${fmt(T.p)}</i>`);
    put('b', g.free ? '∞' : `<i class="${T.b < 0 ? 'neg' : ''}" style="font-style:normal">${fmt(T.b)}</i>`);
    put('i', g.free ? '∞' : `${fmt(Math.floor(s.i))} <small>${signed(T.i)}</small>`);
    put('s', fmt(T.s));
    const f = $('#favour'); f.hidden = g.free; f.classList.toggle('low', s.fav < 20);
    const html = `${STEMMA}<div class="gauge"><i style="width:${s.fav}%"></i><span>Favour ${fmt(Math.floor(s.fav))} (${signed(T.f)} a turn)</span></div>${icon('tower')}`;
    if (this.favHTML !== html) { this.favHTML = html; if (f.querySelector('.gauge')) { f.querySelector('.gauge i').style.width = s.fav + '%'; f.querySelector('.gauge span').textContent = `Favour ${fmt(Math.floor(s.fav))} (${signed(T.f)} a turn)`; } else f.innerHTML = html; }
    const end = $('#end'); end.hidden = $('#bar [data-tab=deeds]').hidden = g.free; $('#bar').classList.toggle('free', g.free);
    end.querySelector('span').textContent = g.nextYear ? `to ${g.nextYear}` : 'Finish';
    const dot = (t, on) => $(`#bar [data-tab=${t}]`).classList.toggle('dot', !!on);
    dot('tech', TECH_LIST.some(t => g.techState(t.id) === 'ready'));
    dot('art', ARTISTS.some(a => g.artistState(a) === 'ready') && !g.free);
    $('#crew').hidden = g.free; $('#crew').textContent = g.crews;
    dot('build', s.gifts.length && !g.free || MENU.some(d => g.unlocked(d.id) && !this.seen.has(d.id)));
    this.advise();
    if (this.sheet === 'build') this.cards();
  }
  advise() {
    const el = $('#advice'), a = !this.sheet && !this.app.busy && !this.g.s.event && !this.modalOpen ? this.g.advice() : null;
    el.hidden = !a;
    $('#end').classList.toggle('call', !!a?.go?.end);
    if (!a || this.adv === a.text) return;
    this.adv = a.text;
    const label = a.go.place ? 'Show me' : a.go.end ? '' : a.go.dome ? 'To the cathedral' : a.go.find ? 'Where?' : 'Open';
    el.innerHTML = `<div class="who">${portrait(a.who)}</div><div class="say">${a.text}${label ? `<br><button class="go">${label}</button>` : ''}</div>`;
    const b = el.querySelector('.go'); if (b) b.onclick = () => this.app.follow(this.g.advice()?.go ?? a.go);
  }

  // ── sheets ──
  close() {
    if (this.sheet === 'build') for (const d of MENU) if (d.cat === this.cat && this.g.unlocked(d.id)) this.seen.add(d.id);
    this.sheet = null; this.insp = null; $('#sheet').hidden = true; $('#panel').hidden = true;
    document.querySelectorAll('#bar .on').forEach(b => b.classList.remove('on'));
    this.adv = null; this.advise();
  }
  open(kind) { this.close(); this.sheet = kind; $('#sheet').hidden = false; $('#advice').hidden = true; $(`#bar [data-tab=${kind}]`)?.classList.add('on'); return $('#sheet'); }

  openBuild(cat) {
    if (cat) this.cat = cat;
    const el = this.open('build'), g = this.g;
    el.innerHTML = `<div id="tabs">${CATS.map(c => `<button data-c="${c.id}" class="${c.id === this.cat ? 'on' : ''} ${MENU.some(d => d.cat === c.id && g.unlocked(d.id) && !this.seen.has(d.id)) || c.id === 'fair' && g.s.gifts.length ? 'new' : ''}">${c.name}</button>`).join('')}</div><div id="cards"></div>`;
    el.querySelectorAll('#tabs button').forEach(b => b.onclick = () => { this.app.sfx.tap(); this.openBuild(b.dataset.c); });
    this.cardKey = ''; this.cards();
  }
  cards() {
    const g = this.g, box = $('#cards');
    if (!box) return;
    const list = [...(this.cat === 'fair' ? [...new Set(g.s.gifts)].map(t => BUILDINGS[t]) : []), ...MENU.filter(d => d.cat === this.cat).sort((a, b) => g.unlocked(b.id) - g.unlocked(a.id))];
    const key = list.map(d => `${d.id}${g.lack(d.id)?.why ?? ''}${d.work ? '' : g.cost(d.id)}`).join('|') + this.cat;
    if (key === this.cardKey) return;
    this.cardKey = key;
    const keep = box.scrollLeft;
    box.innerHTML = list.map(d => {
      const l = g.lack(d.id), lock = !g.unlocked(d.id) && !d.work;
      return `<button class="bcard ${lock ? 'lock' : l ? 'cant' : ''} ${d.work || !lock && !this.seen.has(d.id) ? 'fresh' : ''}" data-t="${d.id}"><img src="${this.thumbs[d.id]}" alt=""><b>${d.name}</b>${lock ? `<small>${icon('lock')} ${TECHS[d.tech].name}</small>`
        : `<div class="cost">${d.work ? 'A gift to the city' : g.free ? '' : `${icon('florin')} ${fmt(g.cost(d.id))}`}</div><div class="st">${stats(Object.fromEntries(Object.keys(STAT).map(k => [k, g.baseStat(d, k)])))}</div>`}</button>`;
    }).join('');
    box.scrollLeft = keep;
    box.querySelectorAll('button').forEach(b => b.onclick = () => {
      const t = b.dataset.t, d = BUILDINGS[t];
      if (!g.unlocked(t) && !d.work) { this.app.sfx.tap(); this.openTech(d.tech); return; }
      this.seen.add(t); this.app.startPlacing(t);
    });
  }

  likes(d) {
    const e = Object.entries(d.likes), s = STAT[d.main], f = ([t, n]) => `${TAGS[t]} <b class="${n < 0 ? 'down' : ''}">${signed(n)}</b>`;
    const up = e.filter(x => x[1] > 0), dn = e.filter(x => x[1] < 0);
    return `<p class="likes">${icon(s.icon)} ${up.length ? 'Loves ' + up.map(f).join(', ') : ''}${up.length && dn.length ? '. ' : ''}${dn.length ? 'Hates ' + dn.map(f).join(', ') : ''}.</p>`;
  }
  openPlacing(type) {
    const el = this.open('place'), d = BUILDINGS[type];
    el.innerHTML = `<div id="placing"><div class="hd"><img src="${this.thumbs[type]}" alt=""><div><h3>${d.name}</h3><div class="fxs" id="pl-fx"></div></div></div>
      ${this.likes(d)}<div class="btns"><button class="btn sq" id="pl-x" aria-label="Stop building">${icon('close')}</button><button class="btn sq" id="pl-r" aria-label="Turn building">${icon('turn')}</button><button class="btn main" id="pl-ok"></button></div></div>`;
    $('#pl-x').onclick = () => { this.app.stopPlacing(); this.openBuild(); };
    $('#pl-r').onclick = () => this.app.rotate();
    $('#pl-ok').onclick = () => this.app.confirm();
  }
  refreshPlacing(type, pv, why) {
    const fx = $('#pl-fx'); if (!fx) return;
    const g = this.g, d = BUILDINGS[type], lack = g.lack(type);
    fx.innerHTML = why ? `<span class="down">${why}</span>` : stats(pv.delta) || 'No effect here';
    const ok = $('#pl-ok'); ok.disabled = !!why;
    ok.innerHTML = lack ? `${lack.crew ? 'Turn the hourglass' : lack.fix ? BUILDINGS[lack.fix].name + ' first' : 'Not yet'}<small>${lack.why}</small>` : d.work ? 'Unveil it here' : `Build here${g.free ? '' : `<small>${icon('florin')} ${fmt(g.cost(type))} · ${d.easy ? 'no masons needed' : `masons ${g.crews} of ${g.crewMax}`}</small>`}`;
  }
  // neighbour labels that follow the map
  setTags(list) {
    const box = $('#tags'); box.innerHTML = '';
    this.tags = list.map(t => { const el = document.createElement('div'); el.className = 'tg' + (t.n < 0 ? ' down' : ''); el.innerHTML = `${icon(STAT[t.k].icon)}${signed(t.n)}`; box.appendChild(el); return { el, p: t.p }; });
    this.placeTags();
  }
  placeTags() { for (const t of this.tags) { const s = this.w.project(t.p); t.el.style.transform = s ? `translate(${s.x}px, ${s.y}px) translate(-50%, -100%)` : 'translate(-200px, 0)'; } }

  inspect(b) {
    const el = this.open('insp'), d = BUILDINGS[b.type], g = this.g, e = b._;
    this.insp = b;
    const sum = {}; for (const l of e.links) { const t = l.river ? 'river' : BUILDINGS[g.byUid.get(l.uid)?.type]?.tag; if (t) sum[t] = (sum[t] ?? 0) + l.n; }
    const why = Object.entries(sum).map(([t, n]) => `${TAGS[t]} <b class="${n < 0 ? 'down' : ''}">${signed(n)}</b>`).join(', ');
    let extra = '', btns = '';
    const talk = gossip(b, d);
    if (b.type === 'duomo') {
      const st = g.domeState();
      extra = `<p>${['It has stood open to the rain for longer than anyone here has been alive.', 'One ring up, and nothing under it. The masons cross themselves and look at the bricks, not the drop.', 'It leans in over the void and does not fall. Nobody will say out loud how.', 'It is closed. It covers every Tuscan with its shadow, says Alberti, who is not wrong.', 'The lantern pins it shut, like a hand on a tent.', 'Finished. You can see it from the hills on the road home.'][g.s.dome]}</p>`;
      if (!st.done) btns = `<button class="btn main" id="in-dome" ${st.why ? 'disabled' : ''}>${st.next.name}${st.cost ? `<small>${icon('florin')} ${fmt(st.cost)} · ${icon('laurel')} +${st.next.s} · ${icon('heart')} +5</small>` : ''}${st.why ? `<small>${st.why}</small>` : ''}</button>`;
    } else if (d.rival) btns = `<button class="btn main" id="in-rm" ${g.s.g < g.buyoutCost() ? 'disabled' : ''}>Buy them out<small>${icon('florin')} ${fmt(g.buyoutCost())} · ${icon('heart')} +2</small></button>`;
    else if (g.canRemove(b)) { const now = b.t === g.s.ch * 100 + g.s.turn; btns = `<button class="btn" id="in-rm">${d.work ? 'Move it' : now ? 'Undo' : 'Pull it down'}${d.work || g.free ? '' : `<small>${icon('florin')} +${fmt(g.refund(b))} back</small>`}</button>`; }
    el.innerHTML = `<div class="insp"><div class="hd"><img src="${this.thumbs[b.type]}" alt=""><div><h3>${b.name ?? d.name}</h3><div class="fxs">${stats(e.st)}</div></div></div>
      ${talk ? `<p class="gossip">${talk}</p>` : ''}${b.type === 'duomo' ? '' : `<p>${d.desc}</p>`}${extra}${why ? `<p class="likes">Thanks to its neighbours: ${why}.</p>` : ''}${Object.keys(d.likes).length ? this.likes(d) : ''}<div class="btns">${btns}<button class="btn" id="in-x">Close</button></div></div>`;
    $('#in-x').onclick = () => this.app.deselect();
    if ($('#in-dome')) $('#in-dome').onclick = () => this.app.raiseDome();
    if ($('#in-rm')) $('#in-rm').onclick = () => this.app.remove(b);
  }

  // ── panels ──
  panel(id, title, have, html, after = '') {
    this.close(); this.sheet = id;
    const el = $('#panel'); el.hidden = false; $('#advice').hidden = true;
    el.innerHTML = `<header><h2>${title}</h2><span class="have">${have}</span><button class="round" aria-label="Close">${icon('close')}</button></header><div class="body">${html}</div>${after}`;
    el.querySelector('header button').onclick = () => { this.app.sfx.tap(); this.close(); };
    return el;
  }
  openTech(sel) {
    const g = this.g;
    this.tsel = sel ?? this.tsel ?? (TECH_LIST.find(t => g.techState(t.id) === 'ready') ?? TECH_LIST.find(t => g.techState(t.id) === 'poor') ?? TECH_LIST[0]).id;
    const keep = $('#panel .body')?.scrollTop, X = i => 10 + i * 20, Y = t => 34 + (t - 1) * 101;
    const lines = TECH_LIST.flatMap(t => t.req.map(r => { const a = TECHS[r], i = BRANCHES.findIndex(b => b.id === a.br), j = BRANCHES.findIndex(b => b.id === t.br); return `<line x1="${X(i)}%" y1="${Y(a.t) + 32}" x2="${X(j)}%" y2="${Y(t.t) + 32}" stroke="${g.has(r) ? '#c9982f' : '#b8935a'}" stroke-width="${g.has(r) ? 4 : 2}" ${i === j ? '' : 'stroke-dasharray="5 5"'}/>`; })).join('');
    const el = this.panel('tech', 'Inventions', `${icon('lamp')} ${g.free ? '∞' : fmt(Math.floor(g.s.i))}`,
      `<p class="lede">Climb any ladder. Schools and libraries earn the ingegno to pay for it.</p><div id="tree"><svg class="ln">${lines}</svg>${BRANCHES.map((b, i) => `<span class="bh" style="left:${X(i)}%;color:${b.color}">${b.name}</span>`).join('')}
      ${TECH_LIST.map(t => { const st = g.techState(t.id), i = BRANCHES.findIndex(b => b.id === t.br); return `<button class="node ${st} ${t.id === this.tsel ? 'sel' : ''}" data-t="${t.id}" aria-label="${t.name}" style="left:${X(i)}%;top:${Y(t.t)}px">${t.unlock.length ? `<img src="${this.thumbs[t.unlock[0]]}" alt="">` : icon(t.dome ? 'dome' : t.deed ? 'hand' : t.work ? 'easel' : t.crew ? 'build' : t.all ? 'lamp' : { M: 'florin', T: 'bread', F: 'laurel' }[t.br])}<small>${st === 'done' ? '✓' : t.ch > g.s.ch ? `Ch. ${ROMAN[t.ch]}` : t.price}</small></button>`; }).join('')}</div>`, '<div id="tdetail"></div>');
    if (keep) el.querySelector('.body').scrollTop = keep;
    el.querySelectorAll('.node').forEach(n => n.onclick = () => { this.app.sfx.tap(); this.openTech(n.dataset.t); });
    const t = TECHS[this.tsel], st = g.techState(t.id), miss = t.req.filter(r => !g.has(r)).map(r => TECHS[r].name);
    $('#tdetail').innerHTML = `<h3>${t.name}</h3><p>${t.desc}</p><p><b>${[t.unlock.map(u => `Lets you build the ${BUILDINGS[u].name}`).join(', '), t.fx].filter(Boolean).join('. ')}.</b></p>
      <div class="btns"><button class="btn main" ${st === 'ready' ? '' : 'disabled'}>${st === 'done' ? 'Already yours' : st === 'locked' ? (t.ch > g.s.ch ? `Its time comes in chapter ${ROMAN[t.ch]}` : `First: ${miss.join(' and ')}`) : `Invent it<small>${icon('lamp')} ${t.price}${st === 'poor' ? `, and you have ${Math.floor(g.s.i)}` : ''}</small>`}</button></div>`;
    $('#tdetail button').onclick = () => this.app.research(t.id);
  }
  openArt() {
    const g = this.g, bott = g.count('bottega');
    const rows = ARTISTS.map(a => {
      const st = g.artistState(a), job = g.s.jobs.find(j => j.id === a.id), c = g.artistCost(a);
      const b = { done: '✓ Yours', busy: `At work: ${job?.left} turn${job?.left > 1 ? 's' : ''} left`, later: `Arrives in chapter ${ROMAN[a.ch]}`, nobottega: bott ? 'Every bottega is busy' : 'Needs a bottega', poor: `${icon('florin')} ${fmt(c)}, and you have ${fmt(Math.floor(g.s.g))}`, ready: `Commission · ${icon('florin')} ${fmt(c)} · ${a.turns} turns` }[st];
      const gain = (a.s ?? BUILDINGS[a.build].s) * (1 + g.workMult);
      return `<div class="row ${st === 'later' ? 'off' : ''}"><div class="pic">${portrait(a.id)}</div><div class="txt"><h4>${a.name}</h4><p>${a.nick}<br><b>${a.title}</b> ${icon('laurel')} +${fmt(gain)}${g.s.muse.includes(a.id) && st !== 'done' ? ' <b class="up">Half price: he likes you</b>' : ''}</p><button class="btn ${st === 'ready' ? 'main' : ''}" data-a="${a.id}" ${st === 'ready' ? '' : 'disabled'}>${b}</button></div></div>`;
    }).join('');
    const el = this.panel('art', g.free ? 'The Sketchbook' : 'Artists', `${icon('florin')} ${g.free ? '∞' : fmt(Math.floor(g.s.g))}`, `${g.free ? '' : `<p class="lede">Each bottega houses one master at a time. You have ${bott || 'none'}${bott ? `, ${g.s.jobs.length} in use` : ' yet: invent <b>Master & Pupil</b> first'}.</p>${rows}`}
      <h3 class="h">The Sketchbook</h3><p class="lede">Arrangements the old architects dreamed of. Build one anywhere to claim it. ${g.s.patterns.length} of ${PATTERNS.length} found.</p><div class="pats">${PATTERNS.map(p => `<div class="pat ${g.s.patterns.includes(p.id) ? 'got' : ''}"><b>${p.name}</b>${p.hint}</div>`).join('')}</div>`);
    el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => this.app.hire(b.dataset.a));
  }
  openDeeds() {
    const g = this.g, s = g.s;
    const el = this.open('deeds');
    el.innerHTML = `<div class="insp"><h3>Deeds</h3><p class="gossip">${s.deed ? 'You have done your deed for this turn. Do not make a habit of it.' : 'One a turn. People talk.'}</p>${g.free ? '<p>In the Ideal City everyone already adores you.</p>' : DEEDS.map(d => {
      const c = g.deedCost(d), late = (d.ch ?? 1) > s.ch;
      const fx = [d.f ? stat('f', d.f) : '', d.idea ? stat('i', Math.round(d.idea * DEED_SCALE[s.ch] * .8)) : '', d.loan ? `<span>${icon('dice')} ${icon('florin')} ${c * 2} in 2 turns</span>` : '', d.rival ? `<span>${icon('tower')} −1</span>` : ''].join('');
      return `<div class="row"><div class="txt"><h4>${d.name}</h4><p>${d.desc}</p><button class="btn ${!late && !s.deed && s.g >= c ? 'main' : ''}" data-d="${d.id}" ${late || s.deed || s.g < c ? 'disabled' : ''}>${late ? 'From chapter ' + ROMAN[d.ch] : `<span class="fxs" style="justify-content:center;color:inherit"><span>${icon('florin')} −${c}</span>${fx.replace(/class="(up|down)"/g, '')}</span>`}</button></div></div>`;
    }).join('')}<div class="btns"><button class="btn" id="d-x">Close</button></div></div>`;
    $('#bar [data-tab=deeds]').classList.add('on');
    $('#d-x').onclick = () => this.close();
    el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => this.app.deed(b.dataset.d));
  }

  // ── modals, one at a time ──
  get modalOpen() { return !$('#modal').hidden; }
  show(html, { mid = true, dark = false } = {}) {
    const m = $('#modal'); m.hidden = false; m.className = `${mid ? 'mid' : ''} ${dark ? 'dark' : ''}`;
    const c = m.querySelector('.card'); c.innerHTML = html; c.scrollTop = 0; c.style.animation = 'none'; void c.offsetWidth; c.style.animation = '';
    $('#advice').hidden = true;
    return c;
  }
  hide() { $('#modal').hidden = true; this.adv = null; const n = this.queue.shift(); if (n) setTimeout(n, 180); else this.update(); }
  later(fn) { this.queue.push(fn); }
  flush() { if (!this.modalOpen && this.queue.length) this.queue.shift()(); }
  say({ pic = '', title, sub = '', body = '', btns = [{ t: 'Good' }] }) {
    const c = this.show(`<div class="centre">${pic}${sub ? `<h3>${sub}</h3>` : ''}<h2>${title}</h2></div>${body}<div class="btns">${btns.map((b, i) => `<button class="btn ${b.alt ? '' : 'main'}" data-i="${i}">${b.t}</button>`).join('')}</div>`);
    c.querySelectorAll('.btns [data-i]').forEach(b => b.onclick = () => { this.app.sfx.tap(); this.hide(); btns[b.dataset.i].fn?.(); });
    return c;
  }

  fxHTML(fx, odds) {
    if (!fx && !odds) return '';
    const out = [];
    for (const k of ['g', 'f', 'i', 's']) if (fx?.[k]) out.push(stat(k, fx[k]));
    if (fx?.inc) out.push(`<span class="up">${icon('florin')} +${fx.inc} every turn</span>`);
    if (fx?.b) out.push(stat('b', fx.b));
    if (fx?.dome) out.push(`<span class="up">${icon('dome')} ${Math.round(fx.dome * 100)}% cheaper</span>`);
    if (fx?.tower) out.push(`<span class="${fx.tower > 0 ? 'down' : 'up'}">${icon('tower')} ${fx.tower <= -9 ? 'all gone' : signed(fx.tower)}</span>`);
    if (fx?.muse) out.push(`<span class="up">${icon('easel')} ${ARTIST[fx.muse].name.split(' ').pop()} at half price</span>`);
    if (fx?.burn) out.push(`<span class="down">${icon('laurel')} a statue burns</span>`);
    if (odds) out.push(`<span>${icon('dice')} ${odds[0] >= .7 ? 'Likely to work' : odds[0] >= .5 ? 'Could go either way' : 'A long shot'}</span>`);
    return `<div class="fxs">${out.join('')}</div>`;
  }
  visitor() {
    const g = this.g, e = g.event; if (!e) return;
    const p = CAST[e.who];
    const head = `<div class="vis"><div class="pic">${portrait(e.who)}</div><div><h2>${e.title}</h2><b>${p.name}</b><small>${p.role}</small></div></div>`;
    const c = this.show(`${head}<p>${e.text}</p>${e.choices.map((o, i) => `<button class="ans" data-i="${i}" ${g.canChoose(o) ? '' : 'disabled'}>${o.t}${this.fxHTML(g.choiceFx(o), o.odds)}</button>`).join('')}`, { mid: false, dark: e.dark });
    c.querySelectorAll('.ans').forEach(b => b.onclick = () => {
      const r = g.answer(+b.dataset.i); if (!r) return;
      r.win === false ? this.app.sfx.error() : r.win ? this.app.sfx.gold() : this.app.sfx.coin();
      this.update();
      const c2 = this.show(`${head}<p>${r.after}</p>${this.fxHTML(r.fx)}<p class="note"><b>True story?</b> ${r.note}</p><div class="btns"><button class="btn main">Show them out</button></div>`, { mid: false, dark: e.dark });
      c2.querySelector('.btns button').onclick = () => { this.app.sfx.tap(); this.hide(); };
    });
  }

  goalList(live = true) {
    const g = this.g;
    return `<ul class="gl">${g.chapter.goals.map((o, i) => `<li class="${g.s.got[i] ? 'won' : ''}">${icon('laurel')}<span>${o.text}</span>${live && o.kind !== 'has' ? `<em>${fmt(g.goalValue(o))} / ${fmt(o.n)}</em>` : ''}</li>`).join('')}</ul>`;
  }
  chapterCard() {
    const g = this.g, c = g.chapter;
    this.say({ pic: `<div class="pic">${portrait(c.lead)}</div>`, sub: `Chapter ${ROMAN[c.n]} · ${c.years[0]} to ${c.years.at(-1)}`, title: c.title,
      body: `${c.intro.map(t => `<p>${t}</p>`).join('')}<p><b>Three laurels to win in ${c.years.length} turns:</b></p>${this.goalList(false)}`, btns: [{ t: 'Begin', fn: () => { this.app.music(); if (g.event) this.visitor(); } }] });
  }
  chapterEnd() {
    const g = this.g, c = g.chapter, n = g.laurels, last = c.n === 5, sum = g.s.laurels.reduce((a, b) => a + b, 0) + n;
    this.say({ sub: `End of chapter ${ROMAN[c.n]}`, title: ['Best forgotten', 'A decent start', 'Well done', 'Magnifico!'][n], pic: `<div class="crown">${[0, 1, 2].map(i => icon('laurel', i < n ? 'won' : '')).join('')}</div>`,
      body: `${this.goalList()}<p>${c.outro}</p>${last ? `<p class="centre"><b>${sum} of 15 laurels.</b> ${sum >= 13 ? 'They will call it the Renaissance, and pretend it was inevitable.' : sum >= 8 ? 'A great house. The Strozzi are writing it down as luck.' : 'The city stands, and so do you. Dynasties have been built on less.'}</p>` : ''}`,
      btns: [{ t: 'Try it again', alt: 1, fn: () => this.app.replay() }, { t: last ? 'Keep my city' : 'Onward', fn: () => this.app.nextChapter() }] });
  }
  goalsInfo() { const g = this.g; this.say({ pic: STEMMA, sub: `Chapter ${ROMAN[g.s.ch]}, ${g.year}`, title: g.chapter.title, body: `${this.goalList()}<p class="likes">Favour is judged on the final turn. The others are yours the moment you reach them.</p>`, btns: [{ t: 'Back to work' }] }); }
  favourInfo() {
    const g = this.g;
    this.say({ pic: STEMMA, title: `Favour: ${Math.floor(g.s.fav)}`, sub: `You against ${g.chapter.rival}`, body: `<p>You hold no office. You have only what people think of you. If it falls to nothing, you are exiled, and half your money stays behind.</p><table class="brk">${g.favParts.map(([n, v]) => `<tr><td>${n}</td><td class="${v < 0 ? 'down' : 'up'}">${signed(v)}</td></tr>`).join('')}<tr><td><b>Each turn</b></td><td>${signed(g.total.f)}</td></tr></table>`, btns: [{ t: 'Noted' }] });
  }
  statInfo(k) {
    const g = this.g, T = g.total;
    this.app.sfx.tap();
    this.toast({ g: `<b>Florins.</b> You earn ${fmt(T.g)} each time you turn the hourglass.`, p: `<b>Free people: ${fmt(T.p)}.</b> Homes add them, workshops and churches employ them.`, b: `<b>Spare bread: ${fmt(T.b)}.</b> Farms grow it, homes eat it.`, i: `<b>Ingegno.</b> ${fmt(T.i)} a turn from schools and libraries. Spend it on inventions.`, s: `<b>Splendour: ${fmt(T.s)}.</b> How beautiful the city is, all told.` }[k]);
  }

  toast(html, bad) { const b = $('#toasts'); while (b.children.length > 2) b.firstChild.remove(); const t = document.createElement('div'); t.className = 'toast' + (bad ? ' bad' : ''); t.innerHTML = html; b.appendChild(t); setTimeout(() => t.remove(), 3400); }
  float(p, html, cls = '', delay = 0) {
    setTimeout(() => { const s = this.w.project(p); if (!s) return; const e = document.createElement('div'); e.className = 'ft ' + cls; e.innerHTML = html; e.style.left = s.x + 'px'; e.style.top = s.y + 'px'; $('#fx').appendChild(e); setTimeout(() => e.remove(), 1500); }, delay);
  }
}
