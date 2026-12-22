// One breaker per fixture, repeating beyond the farthest visible bay.
// Three outages (110 + 550 + 140 ms) leave each lamp on for 15.2 of 16 seconds.
export const LAMP_BAYS = 8;
export function outageRemaining(time, bay, fixture) {
  const start = 1.25 + ((fixture + 3) % 4) * 4.03 + bay * 5.54;
  const phase = (time - start + 64) % 16;
  if (phase < .11) return .11 - phase;
  if (phase >= .18 && phase < .73) return .73 - phase;
  if (phase >= .82 && phase < .96) return .96 - phase;
  return 0;
}
