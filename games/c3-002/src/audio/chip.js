// Pixtown's instruments. Short struck and plucked notes use a small bank of
// generated samples. The sustained chip voices use band-limited periodic waves.
import { makeKit } from './kit.js';

const mtof = (m) => 440 * 2 ** ((m - 69) / 12);

// Envelope times are seconds. Vibrato is [delay, rate, depth in cents].
export const INSTRUMENTS = {
  reed:  { wave: 'reed',  a: 0.014, d: 0.09, s: 0.76, r: 0.095, gain: 0.245, vib: [0.15, 5.1, 16] },
  pulse: { wave: 'pulse', a: 0.006, d: 0.07, s: 0.60, r: 0.075, gain: 0.205, vib: [0.18, 5.7, 12] },
  horn:  { wave: 'horn',  a: 0.027, d: 0.08, s: 0.58, r: 0.11, gain: 0.18, vib: [0.24, 4.6, 9] },
  bass:  { wave: 'bass',  a: 0.004, d: 0.09, s: 0.67, r: 0.055, gain: 0.50 },
  growl: { wave: 'growl', a: 0.004, d: 0.11, s: 0.64, r: 0.05, gain: 0.49 },
  pad:   { wave: 'silk',  a: 0.19, d: 0.45, s: 0.76, r: 0.6, gain: 0.082 },
  glass: { bank: 'glass', a: 0.002, r: 0.46, gain: 0.40 },
  pluck: { bank: 'pluck', a: 0.002, r: 0.16, gain: 0.34 },
  keys:  { bank: 'keys',  a: 0.003, r: 0.22, gain: 0.23 },
};

function timbres(ctx) {
  const wave = (...partials) => ctx.createPeriodicWave(new Float32Array(partials.length + 1), Float32Array.of(0, ...partials));
  return {
    // The first few partials carry the pulse colour without a brittle top octave.
    reed: wave(1, 0.21, 0.29, 0.06, 0.095, 0.02, 0.034),
    pulse: wave(1, 0.59, 0.22, 0, -0.107, -0.1, -0.054, 0, 0.026, 0.023, 0.008),
    horn: wave(1, -0.44, 0.32, -0.24, 0.14, -0.1, 0.055, -0.033, 0.015),
    bass: wave(1, 0.29, -0.17, 0.064, 0.057, 0, -0.025),
    growl: wave(1, 0.43, 0.28, -0.2, 0.12, 0.061, -0.065, -0.035, 0.027),
    silk: wave(1, 0.13, 0.12, 0, 0.034),
  };
}

// Each partial rings out independently. A struck metal bar has a short, bright
// non-harmonic attack. The string has a pick notch and paired, slightly beating overtones.
const PARTIALS = {
  glass: [[1, 0.68, 2.5], [2.009, 0.22, 5], [2.756, 0.14, 14], [4.08, 0.13, 24], [5.43, 0.09, 37]],
  pluck: [[1, 0.66, 4.9], [2, 0.34, 7], [3.003, 0.18, 9], [2.991, 0.13, 10], [5, -0.105, 20], [7, 0.085, 43]],
  keys: [[1, 0.78, 1.46], [1.998, 0.20, 4], [3.01, 0.13, 6], [5.93, 0.12, 18], [8.01, 0.065, 25]],
};
function samples(ctx, partials) {
  const rate = 24000;
  return [57, 69, 81].map((root) => {
    const buf = ctx.createBuffer(1, rate * 2, rate);
    const data = buf.getChannelData(0);
    for (const [ratio, volume, decay] of partials) {
      const w = 2 * Math.PI * mtof(root) * ratio / rate;
      // A damped resonator needs only two multiplies per sample.
      const fall = Math.exp(-decay / rate);
      const a = 2 * fall * Math.cos(w), b = fall * fall;
      let prev = 0, y = volume * fall * Math.sin(w);
      for (let i = 1; i < data.length; i++) {
        data[i] += y;
        const next = a * y - b * prev;
        prev = y;
        y = next;
      }
    }
    for (let i = 1; i <= 1200; i++) data[data.length - i] *= i / 1200;
    return { root, buf };
  });
}

function roomImpulse(ctx) {
  const len = Math.floor(ctx.sampleRate * 1.25);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  let seed = 7;
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) {
      seed = (seed * 16807) % 2147483647;
      d[i] = (seed / 1073741824 - 1) * (1 - i / len) ** 3 * Math.min(i / 600, 1);
    }
  }
  return buf;
}

export function createChip() {
  const C = { ctx: null, ready: false, musicOn: true, sfxOn: true };

  C.unlock = () => {
    if (!C.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try {
        C.ctx = new AC({ latencyHint: 'interactive' });
        build();
      } catch (err) {
        // A restricted WebView can refuse audio. Still let the town load.
        C.close();
        console.warn('Audio unavailable', err);
        return false;
      }
    }
    C.resume();
    // A silent sample inside the gesture can reopen the output on iOS.
    // Failure to prime it must not tear down an existing sequencer.
    try {
      const src = C.ctx.createBufferSource();
      src.buffer = C.ctx.createBuffer(1, 1, C.ctx.sampleRate);
      src.connect(C.ctx.destination);
      src.start();
    } catch {}
    return true;
  };

  function gain(value, dest) {
    const g = C.ctx.createGain();
    g.gain.value = value;
    g.connect(dest);
    return g;
  }

  function build() {
    const ctx = C.ctx;
    C.waves = timbres(ctx);
    C.kit = makeKit(ctx);
    C.banks = {};
    for (const [name, partials] of Object.entries(PARTIALS)) C.banks[name] = samples(ctx, partials);

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -9;
    comp.knee.value = 9;
    comp.ratio.value = 6;
    comp.attack.value = 0.002;
    comp.release.value = 0.16;
    C.master = gain(0.73, ctx.destination);
    comp.connect(C.master);
    C.musicBus = gain(C.musicOn ? 1 : 0, gain(0.78, comp));
    C.sfxBus = gain(C.sfxOn ? 0.72 : 0, comp);

    // A shared stereo room and dark, dotted-eighth tape return. Keep low
    // frequencies out of the repeats so bass and kick stay in the centre.
    const verb = ctx.createConvolver();
    verb.buffer = roomImpulse(ctx);
    verb.connect(gain(0.5, C.musicBus));
    C.verbIn = verb;
    C.echo = ctx.createDelay(1);
    C.echoGate = ctx.createGain();
    const low = ctx.createBiquadFilter(), high = ctx.createBiquadFilter();
    high.type = 'highpass';
    high.frequency.value = 440;
    low.frequency.value = 3100;
    const pan = ctx.createStereoPanner();
    pan.pan.value = 0.43;
    C.echo.connect(C.echoGate).connect(high).connect(low);
    low.connect(gain(0.29, C.echo));
    low.connect(pan).connect(gain(0.54, C.musicBus));
    C.ready = true;
  }

  C.setMusic = (on) => {
    C.musicOn = on;
    if (C.ready) C.musicBus.gain.setTargetAtTime(on ? 1 : 0, C.ctx.currentTime, 0.028);
  };
  C.setSfx = (on) => {
    C.sfxOn = on;
    if (C.ready) C.sfxBus.gain.setTargetAtTime(on ? 0.72 : 0, C.ctx.currentTime, 0.02);
  };
  C.setEchoTime = (secs, at) => {
    if (C.echoTime === secs) return;
    // Dip the return (including feedback) before moving the delay tap.
    // Sweeping delayTime itself would bend the pitch of the previous phrase.
    const time = C.echo.delayTime;
    if (C.echoTime == null) time.value = secs;
    else {
      const gate = C.echoGate.gain;
      const start = Math.max(C.ctx.currentTime, at - 0.02);
      gate.cancelScheduledValues(start);
      gate.setTargetAtTime(0, start, 0.003);
      time.cancelScheduledValues(at);
      time.setValueAtTime(secs, at);
      gate.setTargetAtTime(1, at + 0.004, 0.006);
    }
    C.echoTime = secs;
  };

  /** One strip per part, including the reverb and echo sends in its fade. */
  C.strip = ({ pan = 0, echo = 0, room = 0 }) => {
    const g = C.ctx.createGain();
    let out = g;
    if (pan) {
      const p = C.ctx.createStereoPanner();
      p.pan.value = pan;
      out = g.connect(p);
    }
    out.connect(C.musicBus);
    if (echo) out.connect(gain(echo, C.echo));
    if (room) out.connect(gain(room, C.verbIn));
    return g;
  };

  C.tone = (t, midi, dur, name, vel, dest, slide = 0) => {
    const ctx = C.ctx, ins = INSTRUMENTS[name];
    const peak = ins.gain * vel;
    const g = gain(0, dest);
    const attack = t + Math.min(dur * 0.6, ins.a);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, attack);
    if (ins.d) g.gain.setTargetAtTime(peak * ins.s, attack, ins.d);
    g.gain.setTargetAtTime(0, t + dur, ins.r / 5);
    const end = t + dur + ins.r + 0.025;
    let src;
    if (ins.bank) {
      const { root, buf } = C.banks[ins.bank][Math.max(0, Math.min(2, Math.round((midi - 57) / 12)))];
      src = ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = 2 ** ((midi - root) / 12);
    } else {
      src = ctx.createOscillator();
      src.setPeriodicWave(C.waves[ins.wave]);
      src.frequency.value = mtof(midi);
    }
    if (slide) {
      src.detune.setValueAtTime(slide * 100, t);
      src.detune.linearRampToValueAtTime(0, t + Math.min(dur / 2, 0.065));
    }
    if (ins.vib && dur > ins.vib[0] + 0.08) {
      const [delay, rate, depth] = ins.vib;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = rate;
      const mod = gain(0, src.detune);
      mod.gain.setValueAtTime(0, t + delay);
      mod.gain.linearRampToValueAtTime(depth, t + delay + 0.12);
      lfo.connect(mod);
      lfo.start(t + delay);
      lfo.stop(end);
    }
    src.connect(g);
    src.start(t);
    src.stop(end);
  };

  C.drum = (t, name, vel, dest, dur) => {
    const src = C.ctx.createBufferSource();
    src.buffer = C.kit[name];
    if (name === 'w') src.playbackRate.value = src.buffer.duration / dur;
    src.connect(gain(vel, dest));
    src.start(t);
  };

  // Short, related signatures. Keep UI sounds independent of music and tempo.
  const effects = {
    tap: ['pluck', [81], 0.04, 0.43],
    build: ['pluck', [69, 74, 78], 0.054, 0.77],
    coin: ['glass', [81, 86], 0.068, 0.71],
    clear: ['bass', [50, 45], 0.065, 0.46],
    error: ['reed', [59, 54], 0.08, 0.56],
    wish: ['glass', [74, 78, 81, 83], 0.093, 0.82],
    rank: ['pulse', [69, 74, 76, 78, 81, 86], 0.103, 1],
  };
  const last = new Map();
  C.sfx = (name) => {
    if (!C.ready || !C.sfxOn || !effects[name]) return;
    const t = C.ctx.currentTime + 0.009;
    if (t - last.get(name) < 0.06) return;
    last.set(name, t);
    const [inst, notes, gap, level] = effects[name];
    notes.forEach((m, i) => {
      const tail = i === notes.length - 1;
      const len = !tail ? gap * 0.88 : name === 'rank' ? 0.48 : gap * 2;
      C.tone(t + i * gap, m, len, inst, level, C.sfxBus);
    });
    if (name === 'build') C.drum(t, 'r', 0.56, C.sfxBus);
    if (name === 'clear') C.drum(t, 't', 0.72, C.sfxBus);
    if (name === 'rank') {
      C.drum(t, 'm', 0.69, C.sfxBus);
      C.drum(t + 5 * gap, 'c', 0.72, C.sfxBus);
      C.tone(t + 5 * gap, 78, 0.56, 'glass', 0.68, C.sfxBus);
    }
  };
  C.suspend = () => { if (C.ctx?.state === 'running') C.ctx.suspend().catch(() => {}); };
  C.resume = () => {
    if (C.ctx && ['suspended', 'interrupted'].includes(C.ctx.state)) C.ctx.resume().catch(() => {});
  };
  C.close = () => {
    if (C.ctx) C.ctx.onstatechange = null;
    if (C.ctx && C.ctx.state !== 'closed') C.ctx.close().catch(() => {});
    C.ctx = null;
    C.ready = false;
    C.echoTime = null;
    last.clear();
  };
  return C;
}
