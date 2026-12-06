// Small WebAudio synth: telegraph clicks, lever clunks, signal bell, train whistle.
// Created lazily after the first user gesture; silent in staged screenshots.
let ac = null;
let master = null;

export function ensureAudio() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain();
    master.gain.value = 0.16;
    master.connect(ac.destination);
  } catch { ac = null; }
}

function tone(freq, dur, type = 'sine', gain = 0.5, slideTo = null, delay = 0) {
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(g); g.connect(master);
  o.start(t0); o.stop(t0 + dur + 0.02);
}

function noise(dur, gain = 0.4, delay = 0) {
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource(); src.buffer = buf;
  const g = ac.createGain(); g.gain.value = gain;
  src.connect(g); g.connect(master);
  src.start(t0);
}

export function sfx(name) {
  if (!ac) return;
  if (name === 'telegraph') { [0, .09, .18, .3, .39, .55].forEach((d, i) => tone(i % 2 ? 1400 : 1100, .05, 'square', .25, null, d)); }
  else if (name === 'lever') { noise(.08, .5); tone(140, .16, 'triangle', .6, 70); }
  else if (name === 'lock') { noise(.06, .5); tone(220, .2, 'triangle', .6, 110); tone(660, .12, 'sine', .3, null, .08); }
  else if (name === 'wrong') { tone(160, .22, 'sawtooth', .3, 90); }
  else if (name === 'fuse') { tone(880, .1, 'sine', .35); tone(1320, .14, 'sine', .3, null, .09); }
  else if (name === 'signal') { tone(1568, .35, 'sine', .4); tone(2093, .3, 'sine', .25, null, .1); }
  else if (name === 'whistle') { tone(740, .7, 'sine', .35, 980); tone(1108, .7, 'sine', .2, 1470); }
  else if (name === 'train') { for (let i = 0; i < 8; i++) noise(.12, .3, i * .22); }
  else if (name === 'click') { tone(900, .05, 'square', .2); }
}
