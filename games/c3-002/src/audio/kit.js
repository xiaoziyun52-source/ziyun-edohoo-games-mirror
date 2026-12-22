// One-shot drum samples, built once from oscillators and seeded noise. The engine
// resamples these for the output device. A hit needs only a source and a gain.
const RATE = 24000;
const TAU = Math.PI * 2;
const { exp, sin } = Math;

export function makeKit(ctx) {
  let seed = 113;
  const noise = () => ((seed = Math.imul(1664525, seed) + 1013904223 | 0) / 2147483648);
  function sample(seconds, voice) {
    const n = Math.ceil(seconds * RATE);
    const buf = ctx.createBuffer(1, n, RATE);
    const data = buf.getChannelData(0);
    let low = 0, prev = 0;
    for (let i = 0; i < n; i++) {
      const white = noise();
      low += 0.48 * (white - low);
      const high = (white - prev) * 0.5;
      prev = white;
      data[i] = voice(i / RATE, low, high) * Math.min(1, i / 12, (n - 1 - i) / 100);
    }
    return buf;
  }

  // Integrate an exponential pitch envelope so the attack lands on a round,
  // stable low note. A little saturation gives the kick teeth on a phone.
  const skin = (base, drop, speed, decay) => (t) =>
    sin(TAU * (base * t + drop / speed * (1 - exp(-speed * t)))) * exp(-decay * t);
  const kick = skin(52, 145, 58, 13);
  const snare = skin(180, 132, 76, 24);
  const tom = (base) => {
    const body = skin(base, 86, 44, 18);
    return sample(0.31, (t, n) => 0.46 * body(t) + 0.3 * (n + sin(16 * base * t)) * exp(-80 * t));
  };
  const hat = (decay) => sample(5 / decay, (t, n, h) =>
    (0.32 * h + 0.042 * sin(35750 * t) * sin(12548 * t)) * exp(-decay * t));
  const clap = (t) => t < 0 ? 0 : exp(-t * 330);
  const rim = sample(0.1, (t, n) => (0.25 * sin(5100 * t) + 0.18 * sin(8330 * t) + 0.4 * n) * exp(-68 * t));
  return {
    k: sample(0.42, (t, n) => 0.79 * Math.tanh(1.75 * kick(t)) + n * 0.39 * exp(-390 * t)),
    s: sample(0.3, (t, n, h) => 0.41 * snare(t) + (n * 0.7 + h * 0.35) * exp(-17 * t)),
    p: sample(0.32, (t, n) => n * (0.73 * (clap(t) + clap(t - 0.011) + clap(t - 0.023)) + 0.36 * exp(-12 * t))),
    r: rim, t: tom(118), m: tom(203),
    h: hat(68), o: hat(15),
    x: sample(0.115, (t, n, h) => 0.24 * h * Math.min(t * 92, 1) * exp(-36 * t)),
    c: sample(1.15, (t, n, h) => (0.32 * h + 0.085 * n) * exp(-4.5 * t)),
    // A reversed cymbal leads into a chorus. The sequencer fits it to one beat.
    w: sample(0.5, (t, n, h) => (0.27 * h + 0.15 * n) * exp(9 * (t - 0.5))),
  };
}
