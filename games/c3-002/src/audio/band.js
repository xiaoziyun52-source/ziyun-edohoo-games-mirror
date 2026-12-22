// Voiced keys over a separate bass. Keep the inner voices close when the
// roots move, and leave the fifths and ninths up top for the plucked answers.
import { bar, note, noteToMidi } from './score.js';

const VOICINGS = {
  D:  'D2  F#3 A3 C#4 E4',  D6: 'D2  F#3 A3 B3 E4',
  Bm: 'B1  F#3 A3 C#4 D4',  G:  'G2  F#3 A3 B3 D4',
  A:  'A1  G3 B3 C#4 E4',   As: 'A1  G3 B3 D4 E4',
  AC: 'C#2 E3 A3 B3 E4',    DF: 'F#2 D3 A3 B3 E4',
  Em: 'E2  G3 B3 D4 F#4',   Fm: 'F#2 E3 A3 C#4 E4',
  F7: 'F#2 E3 A#3 C#4 E4',  B7: 'B1  F#3 A3 D#4 F#4',
  Gm: 'G2  E3 G3 Bb3 D4',   C:  'C2  E3 G3 B3 D4',
  E7: 'E2  G#3 B3 D4 F#4',  D7: 'D2  F#3 A3 C4 E4',
};
const chords = Object.fromEntries(Object.entries(VOICINGS).map(([key, text]) => [key, text.split(/ +/).map(noteToMidi)]));

// Offsets are sixteenths. Bass entries are [offset, semitones, gate].
// '>' is a chromatic pickup into the next chord. Keys play in the bass rests.
const FEELS = {
  pier: {
    meter: [3, 2, 2], kick: [0, 5, 10], back: [6, 12], keys: [3, 8, 11],
    bass: [[0, 0, 3.5], [5, 7, 1.6], [7, 12, 1.5], [10, 0, 2.5]],
  },
  ferry: {
    meter: [2, 2, 3], kick: [0, 7, 10], back: [4, 11], keys: [2, 6, 9],
    bass: [[0, 0, 2.8], [4, 12, 1.7], [7, 7, 2.6], [11, 0, 1.3], [13, '>', 0.85]],
  },
  lights: {
    meter: [2, 2, 2, 3], kick: [0, 3, 7, 10, 14], back: [4, 12], keys: [2, 6, 11, 15],
    bass: [[0, 0, 2.4], [3, 12, 1.1], [6, 0, 2.3], [9, 7, 1.4], [11, 12, 2.2], [14, 0, 1.8], [17, '>', 0.82]],
  },
  taxi: {
    meter: [3, 3, 3], kick: [0, 5, 9, 12], back: [6, 15], keys: [3, 8, 11, 16],
    bass: [[0, 0, 3.2], [5, 7, 1.8], [8, 12, 2.9], [12, 0, 2.3], [15, 7, 1.3]],
  },
  rail: {
    meter: [3, 3, 2, 3], kick: [0, 3, 5, 10, 12, 15, 19], back: [6, 16], keys: [2, 7, 11, 14, 18],
    bass: [[0, 0, 2.7], [3, 0, 1.3], [5, 12, 1.6], [8, 7, 1.5], [10, 0, 1.4], [12, 12, 2.5], [15, 0, 2.4], [19, 7, 1.5], [21, '>', 0.9]],
  },
  bridge: {
    meter: [2, 3, 3, 3], kick: [0, 4, 9, 13, 16, 17], back: [4, 10, 19], keys: [3, 7, 12, 15, 20],
    bass: [[0, 0, 3.6], [4, 12, 1.2], [7, 7, 2.3], [10, 0, 4.3], [15, 7, 1.8], [17, 12, 1.5], [20, '>', 1.6]],
  },
  cut: {
    meter: [3, 2], kick: [0, 5], back: [6], keys: [2, 7],
    bass: [[0, 0, 4], [5, 7, 1.9], [8, '>', 1.5]],
  },
};

export function channels(stage, night) {
  const big = stage === 'metro', town = stage === 'town';
  return {
    melody: { inst: night ? 'reed' : town ? 'reed' : 'pulse', mix: night ? 0.83 : 1.08, pan: -0.055, room: 0.37, echo: night ? 0.44 : 0.22 },
    glass: { inst: 'glass', mix: 1, pan: 0.24, room: 0.48, echo: 0.31 },
    string: { inst: 'pluck', mix: 0.95, pan: -0.46, room: 0.28, echo: 0.18 },
    horn: { inst: 'horn', mix: 0.92, pan: 0.33, room: 0.31, layer: 2 },
    harmony: { inst: 'reed', mix: 0.59, pan: -0.36, room: 0.32, layer: 3 },
    keys: { inst: 'keys', mix: night ? 0.72 : 0.65, pan: -0.32, room: 0.31 },
    pad: { inst: 'pad', mix: night ? 0.83 : 0.64, pan: 0.13, room: 0.50 },
    bass: { inst: big && !night ? 'growl' : 'bass', mix: night ? 0.64 : big ? 0.91 : 0.77 },
    drums: { mix: night ? 0.4 : town ? 0.46 : big ? 0.7 : 0.59 },
    tops: { mix: night ? 0.52 : 0.68, pan: 0.42, room: 0.16 },
    hand: { mix: night ? 0.56 : 0.73, pan: -0.48, room: 0.32 },
    sparks: { inst: 'pluck', mix: 0.52, pan: 0.46, room: 0.3, echo: 0.25, layer: 2 },
  };
}

export function hit(b, step, drum, vel, ch = 'drums', delay = 0) {
  b.steps[step].push({ ch, drum, vel, delay });
}

function comp(b, tones, at, length, vel) {
  // Stagger the fingers of the right hand.
  tones.forEach((m, i) => note(b, at, 'keys', m, length, vel, 0, 0.006 * i));
}

// The last four slots are reserved for a written pickup on selected bars.
function drums(b, feel, style, i, fill) {
  const n = b.steps.length;
  const big = style === 'metro', soft = style === 'night', light = style === 'town';
  const edge = fill ? n - 4 : n;
  const kick = soft ? [0, feel.kick.at(-1)] : i % 4 === 3 ? [0, ...feel.kick.slice(2)] : feel.kick;
  for (const pos of kick) if (pos < edge) hit(b, pos, 'k', pos === 0 ? 1 : pos % 2 ? 0.68 : 0.86);
  for (const pos of feel.back) {
    if (pos >= edge) continue;
    hit(b, pos, light || soft ? 'r' : 's', soft ? 0.86 : 1, 'drums', 0.009);
    if (big || (!soft && !light && i % 2)) hit(b, pos, 'p', big ? 0.86 : 0.62, 'tops', 0.014);
    if (big || (i % 4 === 2 && !soft)) hit(b, pos - 2, 's', 0.21, 'drums', 0.012);
  }
  let start = 0;
  for (const size of b.groups) {
    for (let offset = 0; offset < size * 2 && start + offset < edge; offset++) {
      if (offset % 2 && (!big || (i + offset) % 3 === 0)) continue;
      const pos = start + offset;
      const open = !soft && !light && offset === 2 && pos >= n - 6 && i % 2;
      const v = offset === 0 ? 0.85 : offset % 2 ? 0.23 : 0.54;
      hit(b, pos, soft || light ? 'x' : open ? 'o' : 'h', v, 'tops', 0.004);
    }
    if ((light || i % 2) && start + 3 < edge) hit(b, start + 3, light ? 'm' : 'r', soft ? 0.27 : 0.4, 'hand');
    start += size * 2;
  }
  if (fill) {
    const pattern = soft ? 'r..x' : light ? 'm.rt' : big ? 'smtk' : 'smsr';
    for (let j = 0; j < 4; j++) if (pattern[j] !== '.') hit(b, edge + j, pattern[j], [0.83, 0.45, 0.67, 0.86][j], 'hand');
    if (!light && !soft) hit(b, edge, 'w', 0.86, 'tops');
  } else if (i % 4 === 3) {
    // Three evenly spaced strokes over the last two eighths.
    for (let j = 0; j < 3; j++) {
      b.steps[n - 4].push({ ch: 'hand', drum: ['m', 'r', 't'][j], vel: 0.53 + j * 0.1, offset: j * 4 / 3 });
    }
  }
}

export function backing({ feel, chord, next, style, phrase, i, fill, lift, space }) {
  const groove = FEELS[feel];
  const b = bar(groove.meter, phrase);
  const [root, ...tones] = chords[chord];
  const n = b.steps.length;
  const soft = style === 'night';
  if (space || soft || lift) {
    for (const m of tones.slice(0, 3)) note(b, 0, 'pad', m, n - 0.7, space ? 0.94 : 0.73);
  }
  if (space) {
    note(b, 0, 'bass', root, n * 0.57, 0.86);
    comp(b, tones, 0, n / 2, 0.77);
    if (i % 2) hit(b, 0, 'k', 0.63);
    if (fill) hit(b, n - 4, 'w', 0.9, 'tops');
    return b;
  }
  drums(b, groove, style, i, fill);
  if (lift && !i) hit(b, 0, 'c', 0.78, 'tops');
  for (const [at, interval, length] of groove.bass) {
    if (fill && at >= n - 3) continue;
    if (soft && at > 0 && at !== groove.bass[Math.floor(groove.bass.length / 2)][0]) continue;
    const fifth = chord === 'AC' ? 8 : chord === 'DF' ? 3 : 7;
    const midi = interval === '>' ? chords[next][0] - 1 : root + (interval === 7 ? fifth : interval);
    const len = soft ? n * 0.38 : length;
    // Let the kick transient speak before the bass string.
    const lag = b.steps[at].some((e) => e.drum === 'k') ? 0.022 : 0;
    note(b, at, 'bass', midi, len, at === 0 ? 1 : interval === '>' ? 0.6 : 0.78, interval === 12 && i % 2 ? -2 : 0, lag);
  }
  if (soft) {
    comp(b, tones, 0, n / 2, 0.78);
    comp(b, tones.slice(1), n - 5, 3, 0.48);
  } else {
    groove.keys.forEach((at, j) => {
      if (fill && at >= n - 4) return;
      comp(b, j % 2 ? tones.slice(0, 3) : tones.slice(1), at, j === 0 ? 2.1 : 1.12, j % 2 ? 0.69 : 0.88);
    });
  }
  // Cross-rhythm against the group accents, alternating sides with the keys.
  if (lift || i % 2) {
    for (let at = i % 2 ? 1 : 2, j = 0; at < n - (fill ? 4 : 0); at += soft ? 6 : 3, j++) {
      note(b, at, 'sparks', tones[[1, 3, 2, 0][j % 4]] + 12, 1.8, j % 2 ? 0.6 : 0.84);
    }
  }
  return b;
}
