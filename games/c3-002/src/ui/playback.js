import { t } from '../i18n.js';

/** Bind one page's audio to its gestures, independently of the simulation clock. */
export function bindPlayback(chip, seq, page = window) {
  const { document, navigator } = page;
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const hint = document.createElement('button');
  hint.className = 'audio-hint';
  hint.textContent = t('audio.restore');
  hint.hidden = true;
  document.body.append(hint);

  let active = false, away = false, stalled = false, timer;
  let restart = null;

  // Safari can report "running" with a frozen clock. Check once after a wake,
  // never continuously, and ignore results from a previous context.
  function check() {
    clearTimeout(timer);
    const ctx = chip.ctx;
    const before = ctx.currentTime;
    timer = setTimeout(() => {
      if (!active || document.hidden || chip.ctx !== ctx) return;
      stalled = ctx.state === 'running' && ctx.currentTime - before < 0.1;
      hint.hidden = !(chip.musicOn || chip.sfxOn) || (!stalled && ctx.state === 'running');
    }, 550);
  }

  function unlock() {
    // In particular, an iPhone can come back from lock with a moving clock
    // but no output. Rebuild inside the next gesture, preserving the mix.
    if (chip.ctx && (chip.ctx.state === 'closed' || stalled || (ios && away))) {
      restart = seq.restartPoint();
      seq.stop();
      chip.close();
    }
    away = stalled = false;
    active = chip.unlock();
    if (!active) {
      hint.hidden = true;
      return false;
    }
    const ctx = chip.ctx;
    ctx.onstatechange = () => {
      if (active && !document.hidden && chip.ctx === ctx) check();
    };
    if (restart) {
      seq.play(restart.song, { startBar: restart.startBar });
      restart = null;
    }
    check();
    return true;
  }

  function suspend() {
    clearTimeout(timer);
    hint.hidden = true;
    chip.suspend();
  }

  function pause() {
    active = false;
    suspend();
  }

  function leave() {
    if (!chip.ctx) return;
    away = true;
    suspend();
  }

  function restore() {
    if (!active || document.hidden) return;
    chip.resume();
    check();
  }

  function gesture() {
    if (active && !document.hidden && (away || stalled || chip.ctx.state !== 'running')) unlock();
  }

  document.addEventListener('visibilitychange', () => document.hidden ? leave() : restore());
  page.addEventListener('pagehide', leave);
  page.addEventListener('pageshow', (event) => {
    if (event.persisted) away = true;
    restore();
  });
  page.addEventListener('focus', restore);
  for (const type of ['pointerup', 'touchend', 'click', 'keydown']) {
    page.addEventListener(type, gesture, { capture: true, passive: true });
  }
  return { unlock, pause };
}
