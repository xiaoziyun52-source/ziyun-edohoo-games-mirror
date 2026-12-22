// Original music for Muara Kelip. The same seven eighths of melody return
// in every district. Longer measures leave a pocket for a second player.
import { DAY } from '../sim/catalog.js';
import { backing, channels, hit } from './band.js';
import { bar, line, note } from './score.js';

// [voicing, tune, answering phrase, optional lower harmony]
const CHORUS = [
  ['D',  'A4 D5/E5 -/F#5! - - E5 D5', '', 'F#4 A4/B4 -/D5 - - C#5 A4'],
  ['G',  'B4~ - . A4 - - .', '. . D4 . . F#4/G4 B4', 'G4 - . F#4 - - .'],
  ['Bm', 'A4 D5/E5 -/F#5! - A5 - F#5', '', 'F#4 A4/B4 -/D5 - F#5 - D5'],
  ['A',  'E5 - D5 C#5 - . .', '. . . . . E4 F#4/G4', 'C#5 - B4 A4 - . .'],
  ['G',  'A4 D5/E5 -/F#5! - E5 D5 B4', '', 'F#4 B4/C#5 -/D5 - C#5 B4 G4'],
  ['DF', 'A4 - F#4 . A4/B4 D5 -', '. . . D4 . . F#4'],
  ['Em', 'B4 - D5 E5! - F#5 E5', '', 'G4 - B4 B4 - D5 B4'],
  ['As', 'D5 - - . A4 - .', '. . . E4 . G4/A4 C#5'],
];

const MARKET = [
  ['Bm', 'F#4 . A4 B4 - . D5', '. . . . . F#4 .'],
  ['AC', 'C#5 - . B4 A4 - .', '. . E4 . . . A4'],
  ['D', 'F#4 A4 -/D5 - . E5 F#5'],
  ['D7', 'E5 - C5 A4 - - .', '. . . . . F#4 A4'],
  ['G', 'B4 - B4/D5 - . A4 G4'],
  ['Gm', 'Bb4 - . A4 G4 - .', '. . E4 . . . D4'],
  ['D6', 'F#4 . A4 D5 - A4 B4'],
  ['A', 'C#5 - - . . . .', '. . . E4 F#4 G4 E4'],
];

const NEON = [
  ['G', 'B4 D5/F#5 - E5 . D5 B4 . A4', '. . . . F#4 . . G4 .'],
  ['A', 'C#5 - E5 . E5/G5 F#5 E5 - .'],
  ['Fm', 'A4 . C#5 E5 - A5! - E5 C#5'],
  ['Bm', 'D5 - -/B4 - . . A4/B4 D5 .', '. . . . F#4 A4 . . .'],
  ['Em', 'E5 - . B4 G4 A4/B4 - D5 .'],
  ['E7', 'E5 . F#5 . G#5~ - F#5 E5 B4'],
  ['As', 'A4 - B4 D5 - - . A4 D5', '. . . . . . E4 . .'],
  ['A', 'C#5 - . A4 - . . . .', '. . . . . E4 G4 A4 C#5'],
];

const SKYLINE = [
  ['Bm', 'B4! . F#4 A4 B4/D5 - . F#5~ - E5 D5', '. . . . . . B3 . . . .'],
  ['G', 'B4 - . A4 B4/D5 - . G5! - F#5 D5'],
  ['D', 'A4 D5 - E5 F#5 - A5 - . F#5 D5'],
  ['F7', 'C#5 - - . A#4 - . . . . .', '. . . . . . F#4 A#4 C#5 E5 C#5'],
  ['Bm', 'B4 . F#4 A4 B4/D5 - . B5! - A5 F#5'],
  ['E7', 'E5 . B4 . D5/E5 - F#5 G#5 - E5 .'],
  ['Em', 'G5! - F#5 E5 - D5 B4 . G4 A4 B4'],
  ['As', 'D5 - - . E5 - A4 - . . .', '. . . . . . . . E4 A4 C#5'],
];

// A quieter descending reply at night. The melody still peeks through on
// the water, with a minor-key answer to the last line of the daytime hook.
const LANTERNS = [
  ['Bm', 'F#5 - . E5 D5 - A4'],
  ['G', 'B4 - - . . . .', '. . . D4 F#4 A4 B4'],
  ['D', 'A4 D5/E5 -/F#5 - . E5 D5'],
  ['Fm', 'C#5 - A4 - . . .', '. . . . E4 F#4 A4'],
  ['Em', 'G4 - B4 D5 - . E5'],
  ['Gm', 'D5 - Bb4 - . A4 G4'],
  ['Bm', 'F#4 - A4 B4 - - .'],
  ['F7', 'A#4 - . . . . .', '. . . C#4 E4 F#4 A#4'],
];

const TIDE = [
  ['Em', 'B4 . G4 . E4 - .'],
  ['A', 'C#5 . A4 . E4 - .'],
  ['D', 'D5 . A4 . F#4 - .'],
  ['B7', 'D#5 - . B4 - . .'],
  ['Em', 'E5 - . D5 B4 - .'],
  ['A', 'C#5 - . B4 A4 E4 .'],
  ['G', 'D4 G4 . A4 B4 - D5'],
  ['As', 'E5 - - . . . .', '. . . A4 G4 E4 D4'],
];

// A little brass section heard only on the title screen. The upper voice
// hands the last two beats of each call to the bars on the opposite bank.
const PARADE = [
  ['G',  'D5! - B4 . A4/B4 D5 - . .', '. . . . . . . F#5 G5', 'B4 - G4 . F#4/G4 B4 - . .'],
  ['A',  'E5~ - C#5 . B4/C#5 E5 - . .', '. . . . . . . A4/C#5 E5', 'C#5 - A4 . G4/A4 C#5 - . .'],
  ['Fm', 'F#5! - E5 C#5 E5 . C#5 - A4', '', 'A4 - A4 F#4 A4 . F#4 - E4'],
  ['B7', 'B4 - D#5 F#5 - . . . .', '. . . . . B4 D#5 F#5 A5'],
  ['Em', 'G5~ - F#5 E5 . D5 B4 - .', '. . . . . . . . G4/B4'],
  ['Gm', 'G5 - F5 D5 . Bb4 G4 - .', '. . . . . . . . D4/G4'],
  ['D6', 'F#4 A4 D5 E5 F#5 A5! - - .', '', 'D4 F#4 A4 B4 D5 F#5 - - .'],
  ['As', 'E5 - . D5 - . A4 - .', '. . B4 . . A4 . . E4'],
];

const ANSWERS = ['F#4 A4', 'G4 D4', 'D4 F#4', 'E4 C#4', 'B4 G4', 'A4 F#4', 'G4 B4', 'A4 E4'];
const RUNS = ['D4 F#4 A4 D5', 'G4 D4 B3 D4', 'B3 D4 F#4 A4', 'C#5 B4 A4 E4',
  'G4 B4 D5 F#5', 'E5 D5 A4 F#4', 'G4 B4 D5 E5', 'D5 C#5 A4 E4'];

const STAGES = {
  town:  { day: 'day', night: 'night', groove: 'pier', turn: 'ferry', verse: MARKET, bpm: [106, 82] },
  city:  { day: 'city', night: 'cityNight', groove: 'lights', turn: 'taxi', verse: NEON, bpm: [122, 94] },
  metro: { day: 'metro', night: 'metroNight', groove: 'rail', turn: 'bridge', verse: SKYLINE, bpm: [148, 112] },
};

function arrange(stage, night = false) {
  const title = stage === 'title';
  const band = STAGES[title ? 'town' : stage];
  const bars = [];
  function section(phrase, chart, voice, { feel = band.groove, lift = false, space = false, reply = 'string', octave = 0 } = {}) {
    chart.forEach(([chord, tune, answer, harmony], i) => {
      const fill = i === chart.length - 1;
      const b = backing({ feel, chord, next: chart[i + 1]?.[0] || 'D', phrase, i, fill, lift, space, style: night ? 'night' : stage });
      line(b, voice, tune, space ? 0.85 : 1, octave);
      if (answer) line(b, reply, answer, 0.81);
      if (lift && harmony) line(b, 'harmony', harmony, 0.88);
      // City answers the head with two eighths. The skyline has space for four.
      if (chart === CHORUS && b.steps.length > 14) {
        const tail = b.steps.length === 18 ? ANSWERS[i] : RUNS[i];
        line(b, night ? 'string' : 'horn', '. . . . . . . ' + tail, 0.89);
      }
      bars.push(b);
    });
  }

  function turnaround() {
    const b = backing({ feel: 'cut', chord: 'A', next: 'D', phrase: 'pickup', i: 0, fill: true, style: night ? 'night' : stage });
    line(b, 'string', 'E4 A4 B4 C#5 .');
    if (!night) line(b, 'horn', 'A3! - . . .');
    bars.push(b);
  }

  let loopFrom = 0;
  if (title) {
    opening(bars);
    loopFrom = bars.length;
    section('harbourChorus', CHORUS, 'melody', { lift: true, reply: 'horn' });
    section('boatmen', MARKET, 'string', { feel: 'ferry', reply: 'glass' });
    section('nightCrossing', TIDE.slice(0, 4), 'glass', { space: true });
    section('brassParade', PARADE, 'horn', { feel: 'lights', reply: 'glass', lift: true });
    section('overTheViaduct', SKYLINE.slice(0, 4), 'string', { feel: 'rail', reply: 'glass' });
    turnaround();
    section('allHands', CHORUS, 'melody', { lift: true, reply: 'glass' });
    coda(bars);
  } else if (night) {
    section('reflections', LANTERNS, 'glass');
    section('lowTide', TIDE, 'melody', { feel: band.turn, reply: 'glass' });
    section('flashOfGold', CHORUS, 'string', { lift: true, reply: 'glass' });
    section('moonrise', LANTERNS.slice(0, 4), 'glass', { space: true });
    section('lastTrain', band.verse, 'melody', { feel: band.turn, octave: -12, reply: 'glass' });
  } else {
    section('firstCall', CHORUS.slice(0, 4), 'glass');
    loopFrom = bars.length;
    section('streetRhythm', band.verse, 'melody', { feel: band.turn, reply: 'glass' });
    section('harbourChorus', CHORUS, 'melody', { lift: true });
    section('outOnTheBay', TIDE.slice(0, 4), 'string', { space: true });
    section('tradingFours', stage === 'town' ? TIDE : MARKET, 'glass', { feel: band.turn, reply: 'horn' });
    section('upstream', band.verse.slice(4), 'string', { reply: 'glass' });
    turnaround();
    section('allHands', CHORUS, 'melody', { lift: true, reply: 'glass' });
    section('slackWater', LANTERNS.slice(0, 4), 'glass', { space: true });
  }
  const id = title ? 'title' : night ? band.night : band.day;
  return {
    id, bars, loopFrom, channels: channels(stage, night),
    chorus: bars.findIndex((b) => b.phrase === (night ? 'flashOfGold' : 'harbourChorus')),
    name: title ? 'title' : `${stage}.${night ? 'night' : 'day'}`, // a copy key: song.name.*
    bpm: title ? 116 : band.bpm[Number(night)],
    swing: night ? 0.15 : stage === 'metro' ? 0.035 : 0.1,
  };
}

// A hand-scored title fanfare. First the struck bars over an open fifth,
// then the plucked answer, two low horns and a hand-drum break in five.
function opening(bars) {
  function add() {
    const b = bar([3, 2, 2], 'atTheRiverMouth');
    bars.push(b);
    return b;
  }
  let b = add();
  line(b, 'glass', 'A4! D5/E5 -/F#5! - - E5 D5');
  line(b, 'bass', 'D2 - - . A2 - .');
  line(b, 'string', 'D4 . . A3 D4 . F#4', 0.73);
  line(b, 'keys', 'A3 - - - - - -', 0.78);
  hit(b, 0, 't', 0.76, 'hand');
  hit(b, 6, 'r', 0.69, 'hand');
  hit(b, 10, 'x', 0.66, 'tops');
  b = add();
  line(b, 'glass', 'B4 - - A4 - . .');
  line(b, 'string', '. . D4 . F#4/G4 B4 D5!');
  line(b, 'bass', 'G2 - . D3 . G2 F#2');
  line(b, 'horn', '. . . . D4 - .');
  hit(b, 0, 'k', 0.8);
  hit(b, 5, 'm', 0.55, 'hand');
  hit(b, 6, 'p', 0.76);
  hit(b, 9, 'r', 0.52, 'hand');
  hit(b, 12, 'm', 0.48, 'hand');
  b = add();
  line(b, 'melody', 'A4 D5/E5 -/F#5! - A5! - F#5');
  line(b, 'horn', 'F#4 A4/B4 -/D5 - F#5 - D5');
  line(b, 'bass', 'B1 - . F#2 B2 - F#2');
  line(b, 'string', '. D4 F#4 . A4 D5 .');
  for (const at of [0, 5, 10]) hit(b, at, 'k', 0.88);
  for (const at of [6, 12]) hit(b, at, 's', 0.91);
  for (const at of [0, 2, 4, 6, 8, 10, 12]) hit(b, at, 'h', 0.61, 'tops');
  b = bar([3, 2], 'drumCall');
  bars.push(b);
  line(b, 'melody', 'E5 - D5 C#5 .');
  line(b, 'horn', 'C#5 - B4 A4 .');
  line(b, 'bass', 'A1! - . . .');
  hit(b, 0, 'k', 1);
  for (const [i, drum] of [...'rmsmtk'].entries()) hit(b, i + 4, drum, 0.6 + 0.07 * i, i % 2 ? 'drums' : 'hand');
  hit(b, 6, 'w', 0.88, 'tops');
}

function coda(bars) {
  for (const [i, chord] of ['G', 'Gm', 'D6', 'A'].entries()) {
    const b = backing({ feel: 'pier', chord, next: 'D', phrase: 'beacon', i, space: true, fill: i === 3 });
    line(b, 'glass', ['B4 D5 A5 - - . .', 'Bb4 D5 G5 - - . .', 'A4 D5 F#5 - - . .', 'E5 - C#5 A4 - . .'][i]);
    line(b, 'string', ['. . . D4 G4 B4 D5', '. . . D4 G4 Bb4 D5', '. . . A3 D4 F#4 B4', '. . . E4 A4 B4 C#5'][i]);
    if (i === 3) note(b, 10, 'bass', 45, 2, 0.86);
    bars.push(b);
  }
}

export const SONGS = { title: arrange('title') };
for (const stage of Object.keys(STAGES)) for (const night of [false, true]) {
  const song = arrange(stage, night);
  SONGS[song.id] = song;
}

export function musicFor(s) {
  const stage = s.rank >= 8 ? 'metro' : s.rank >= 5 ? 'city' : 'town';
  const h = (s.min % DAY) / 60;
  const id = STAGES[stage][h >= 6 && h < 19 ? 'day' : 'night'];
  // Keep the early population unlocks even when a rank goal takes longer.
  const level = s.rank >= 3 || s.citizens.length >= 90 ? 3 : s.rank >= 2 || s.citizens.length >= 40 ? 2 : 1;
  return { song: SONGS[id], level };
}
