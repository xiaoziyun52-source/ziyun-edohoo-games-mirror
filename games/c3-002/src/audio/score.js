// Additive metres. A bar of 3+2+2 eighths has fourteen sixteenth-note slots.
// All score work happens at import. Playback walks a single audio-clock cursor.
const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function noteToMidi(name) {
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(name);
  return m ? 12 * (Number(m[3]) + 1) + PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) : null;
}

export function bar(groups, phrase) {
  const beats = groups.reduce((a, b) => a + b, 0);
  return { groups, phrase, steps: Array.from({ length: beats * 2 }, () => []) };
}

export function note(b, at, ch, pitch, len, vel = 1, slide = 0, delay = 0) {
  const midi = typeof pitch === 'number' ? pitch : noteToMidi(pitch);
  if (!Number.isFinite(midi) || !b.steps[at] || len <= 0) throw new Error('Bad note in ' + b.phrase + ' at ' + at + ' ' + pitch);
  const event = { ch, midi, len, vel, slide, delay };
  b.steps[at].push(event);
  return event;
}

// One word per eighth. A slash splits it in two, "-" ties, "." rests,
// "!" accents and "~" scoops up into a note. A short line leaves space for a reply.
export function line(b, ch, text, gain = 1, transpose = 0) {
  let at = 0, prev;
  for (const word of text.split(' ')) {
    const pair = word.split('/');
    if (pair.length > 2) throw new Error('Bad subdivision ' + word);
    const len = 2 / pair.length;
    for (const token of pair) {
      if (token === '-') {
        if (!prev) throw new Error('Tie without a note in ' + text);
        prev.len += len;
      } else if (token === '.') prev = null;
      else {
        const midi = noteToMidi(token.replace(/[!~]/g, ''));
        if (midi == null) throw new Error('Bad pitch ' + token);
        const vel = (token.includes('!') ? 1.08 : at % 2 ? 0.82 : 0.94) * gain;
        prev = note(b, at, ch, midi + transpose, len - 0.22, vel, token.includes('~') ? -1 : 0);
      }
      at += len;
    }
  }
  if (at > b.steps.length) throw new Error('Line overruns bar in ' + b.phrase + ' ' + text);
}

export function createSequencer(chip) {
  const LOOK = 0.16;
  let run = null, pending = null, timer = null, level = 3;
  // The view follows the audible bar, which can lag the scheduling head by LOOK.
  let currentBar = null, previousBar = null;

  function begin(song, t, fade, index = 0) {
    const strips = {};
    for (const [name, part] of Object.entries(song.channels)) {
      const g = chip.strip(part);
      const mix = (part.layer || 0) <= level ? part.mix : 0;
      g.gain.setValueAtTime(mix * (fade ? 0.48 : 1), t);
      g.gain.linearRampToValueAtTime(mix, t + fade);
      strips[name] = g;
    }
    const unit = 15 / song.bpm;
    chip.setEchoTime(unit * 3, t);
    return { song, strips, unit, index, step: 0, t };
  }

  function release(at, secs) {
    for (const g of Object.values(run.strips)) {
      g.gain.cancelScheduledValues(at);
      g.gain.setTargetAtTime(0, at, Math.max(0.008, secs / 5));
    }
  }

  function schedule() {
    const { song, strips, unit, index, step, t } = run;
    const b = song.bars[index];
    if (!step) {
      previousBar = currentBar;
      currentBar = { song, index, t, eighth: unit * 2 };
    }
    if (chip.musicOn) for (const e of b.steps[step]) {
      const part = song.channels[e.ch];
      if (part.layer > level) continue;
      const at = t + (e.delay || 0) + (e.offset || 0) * unit;
      if (e.drum) chip.drum(at, e.drum, e.vel, strips[e.ch], unit * 4);
      else chip.tone(at, e.midi, e.len * unit, part.inst, e.vel, strips[e.ch], e.slide);
    }
    run.t += unit * (1 + (step % 2 ? -song.swing : song.swing));
    if (++run.step === b.steps.length) {
      run.step = 0;
      if (++run.index === song.bars.length) run.index = song.loopFrom;
    }
  }

  function pump() {
    if (!run || chip.ctx.state === 'closed') return;
    const now = chip.ctx.currentTime;
    if (run.t < now) run.t = now + 0.025; // never burst missed hits after a stall
    while (run.t < now + LOOK) {
      if (pending && (!run.step || run.song.id === 'title')) {
        const { song, fade } = pending;
        pending = null;
        release(run.t, fade);
        run = begin(song, run.t, fade);
      }
      schedule();
    }
  }

  function play(song, { fade = 0.28, startBar = 0 } = {}) {
    if (!chip.ready) return;
    if (run) {
      // Finish the current bar in town. Leaving the title only waits a subdivision.
      pending = song === run.song ? null : { song, fade };
      return;
    }
    run = begin(song, chip.ctx.currentTime + 0.045, fade, startBar);
    timer = setInterval(pump, 35);
    pump();
  }

  function stop(fade = 0.18) {
    if (!run) return;
    clearInterval(timer);
    release(chip.ctx.currentTime, fade);
    pending = run = currentBar = previousBar = null;
  }

  function setLevel(n) {
    if (level === n) return;
    level = n;
    if (!run || pending) return;
    for (const [name, ch] of Object.entries(run.song.channels)) {
      run.strips[name].gain.setTargetAtTime(ch.layer > n ? 0 : ch.mix, chip.ctx.currentTime, 0.12);
    }
  }

  function position() {
    if (!currentBar) return null;
    const now = chip.ctx.currentTime;
    const bar = now < currentBar.t ? previousBar : currentBar;
    return bar && { song: bar.song, index: bar.index, beat: (now - bar.t) / bar.eighth };
  }

  // A replacement audio context has a new clock. Resume at the audible bar,
  // unless we already owe the game a change to a different track.
  function restartPoint() {
    if (!run) return null;
    const song = pending?.song ?? run.song;
    const audible = position() ?? currentBar;
    return { song, startBar: audible?.song === song ? audible.index : 0 };
  }

  return { play, stop, setLevel, position, restartPoint, current: () => run?.song.id || null };
}
