// The side HUD: kills, time survived, latched spiders with the shake warning, a control legend, and the game over
// card. Text is only written when it changes.
export function createHud() {
  const $ = id => document.getElementById(id);
  const el = { kills: $('kills'), time: $('time'), latched: $('latched'), pips: [...document.querySelectorAll('#pips span')], shake: $('shake'),
               over: $('over'), overKills: $('over-kills'), overTime: $('over-time'), again: $('again'), status: $('status'), hud: $('hud') };
  const last = {};
  const set = (key, node, text) => { if (last[key] !== text) { node.textContent = text; last[key] = text; } };
  const clock = seconds => {
    const s = Math.max(0, Math.floor(seconds));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };
  function update({ kills, survival, latched, overOpen }) {
    set('kills', el.kills, String(kills));
    set('time', el.time, clock(survival));
    set('latched', el.latched, `${latched} / 3`);
    el.pips.forEach((pip, i) => pip.classList.toggle('on', i < latched));
    const warn = latched > 0 && !overOpen;
    if (last.warn !== warn) { el.shake.hidden = !warn; el.hud.classList.toggle('alarm', warn); last.warn = warn; }
    el.hud.dataset.latched = String(latched);
  }
  function showOver(kills, survival) {
    el.overKills.textContent = String(kills);
    el.overTime.textContent = clock(survival);
    el.over.hidden = false;
    el.again.focus({ preventScroll: true });
  }
  function hideOver() { el.over.hidden = true; }
  return { update, showOver, hideOver, clock, el };
}
