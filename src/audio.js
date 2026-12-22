// Everything is synthesised: sound effects, bells, and a lute that improvises over the romanesca.
let ctx = null;
let enabled = true;
try { enabled = localStorage.getItem('medici-sound') !== 'off'; } catch (e) { /* storage unavailable */ }

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, { type = 'sine', vol = 0.12, delay = 0, slide = 0 } = {}) {
  const c = ac(); if (!c || !enabled) return;
  const t = c.currentTime + delay;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t); o.stop(t + dur + 0.02);
}

export const sfx = {
  get enabled() { return enabled; },
  toggle() {
    enabled = !enabled;
    try { localStorage.setItem('medici-sound', enabled ? 'on' : 'off'); } catch (e) { /* storage unavailable */ }
    return enabled;
  },
  unlock() { ac(); },
  place() { tone(180, 0.12, { type: 'triangle', vol: 0.2, slide: 0.6 }); tone(520, 0.08, { type: 'square', vol: 0.03, delay: 0.03 }); },
  paint() { tone(300 + Math.random() * 60, 0.05, { type: 'triangle', vol: 0.06 }); },
  coin() { tone(988, 0.08, { type: 'square', vol: 0.05 }); tone(1319, 0.18, { type: 'square', vol: 0.05, delay: 0.07 }); },
  gold() { [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.2, { type: 'triangle', vol: 0.09, delay: i * 0.07 })); },
  error() { tone(140, 0.18, { type: 'sawtooth', vol: 0.05 }); },
  tap() { tone(660, 0.04, { type: 'sine', vol: 0.05 }); },
  research() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.5, { type: 'triangle', vol: 0.07, delay: i * 0.09 })); },
  claim() { [659, 784, 988].forEach((f, i) => tone(f, 0.25, { type: 'square', vol: 0.04, delay: i * 0.08 })); },
  bell() {                                  // a campanile bell: inharmonic partials with a long tail
    [[1, .11], [2.02, .06], [2.41, .05], [3.01, .035], [4.17, .02]].forEach(([k, v]) => tone(164 * k, 2.4 / Math.sqrt(k), { vol: v }));
  },
  demolish() { tone(120, 0.25, { type: 'sawtooth', vol: 0.08, slide: 0.5 }); },
  fanfare() {
    const seq = [[523, 0], [523, 0.15], [523, 0.3], [659, 0.45], [784, 0.75], [659, 1.0], [784, 1.15], [1047, 1.4]];
    seq.forEach(([f, d]) => { tone(f, 0.35, { type: 'square', vol: 0.05, delay: d }); tone(f / 2, 0.35, { type: 'triangle', vol: 0.07, delay: d }); });
  },
};

// ── lute ── Karplus-Strong plucked strings
let musicOn = true;
try { musicOn = localStorage.getItem('medici-music') !== 'off'; } catch (e) { /* storage unavailable */ }
const strings = new Map();
function string(c, midi) {
  if (strings.has(midi)) return strings.get(midi);
  const sr = c.sampleRate, f = 440 * 2 ** ((midi - 69) / 12), n = Math.round(sr / f), len = Math.floor(sr * 2.2);
  const buf = c.createBuffer(1, len, sr), d = buf.getChannelData(0), ring = new Float32Array(n);
  let lp = 0;
  for (let i = 0; i < n; i++) { lp += ((Math.random() * 2 - 1) - lp) * 0.45; ring[i] = lp; }
  for (let i = 0; i < len; i++) { const k = i % n, v = ring[k]; d[i] = v * Math.min(1, (len - i) / 4000); ring[k] = (v + ring[(k + 1) % n]) * 0.4985; }
  strings.set(midi, buf);
  return buf;
}
// the romanesca, a ground every lutenist knew: III VII i V, III VII i-V I
const GROUND = [[46, [58, 62, 65]], [41, [57, 60, 65]], [43, [58, 62, 67]], [38, [57, 62, 66]], [46, [58, 62, 65]], [41, [57, 60, 65]], [43, [58, 62, 67]], [43, [59, 62, 67]]];
const SCALE = [67, 69, 70, 72, 74, 75, 77, 79];
let timer = null, next = 0, bar = 0, walk = 3, out = null;
function pluck(c, midi, t, v) { const s = c.createBufferSource(), g = c.createGain(); s.buffer = string(c, midi); g.gain.value = v; s.connect(g).connect(out); s.start(t); }
function schedule() {
  const c = ac(); if (!c || c.state !== 'running') return;
  if (!out) { out = c.createGain(); out.gain.value = 0.5; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 3200; out.connect(f).connect(c.destination); }
  if (next < c.currentTime) next = c.currentTime + 0.1;
  while (next < c.currentTime + 1.2) {
    const [bass, chord] = GROUND[bar % 8], beat = 0.46, verse = Math.floor(bar / 8) % 6;
    pluck(c, bass, next, 0.34); chord.forEach((m, i) => pluck(c, m, next + 0.012 + i * 0.02, 0.13));
    pluck(c, chord[bar % 3], next + beat * 2, 0.1);
    if (verse !== 5) for (let i = 0; i < (verse % 2 ? 6 : 3); i++) {
      if (Math.random() < 0.18) continue;
      walk = Math.max(0, Math.min(7, walk + [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)]));
      let m = SCALE[walk];
      if (i === 0) m = chord.map(x => x + 12).reduce((a, x) => Math.abs(x - m) < Math.abs(a - m) ? x : a);
      if (bar % 8 === 3 && m === 77) m = 78;                     // raise the leading note at the half cadence
      pluck(c, m, next + i * beat * (verse % 2 ? 0.5 : 1), 0.2 - i * 0.012);
    }
    next += beat * 3; bar++;
    if (bar % 48 === 0) next += 7;                               // the player rests, and drinks something
  }
}
export const music = {
  get on() { return musicOn; },
  start() { if (musicOn && !timer) { ac(); timer = setInterval(schedule, 300); } if (out) out.gain.value = 0.5; },
  pause() { clearInterval(timer); timer = null; if (out) out.gain.value = 0; },
  toggle() { musicOn = !musicOn; try { localStorage.setItem('medici-music', musicOn ? 'on' : 'off'); } catch (e) { /* storage unavailable */ } musicOn ? this.start() : this.pause(); return musicOn; },
};
