// Boot: draw the assets behind a loading screen, wait for a tap (sound needs one), show the
// title over a live view of the town, then run the game. One rAF loop drives every stage.
import { deserialize, newGame, serialize, step } from './sim/sim.js';
import { BUILDINGS, DAY } from './sim/catalog.js';
import { createRenderer, ensureTerrain, layout, render, setZoom, skipFrame, clampCam } from './gfx/render.js';
import { buildingSprite, forestTreeSprite, VARIANTS } from './gfx/sprites.js';
import { createApp } from './ui/app.js';
import { createBoot, createTitle } from './ui/title.js';
import { createChip } from './audio/chip.js';
import { createSequencer } from './audio/score.js';
import { bindPlayback } from './ui/playback.js';
import { musicFor, SONGS } from './audio/songs.js';

const KEY = 'pixtown.muara-kelip.v1';
const PREFS_KEY = 'pixtown.audio';

function readSave() {
  try {
    const text = localStorage.getItem(KEY);
    if (!text) return null;
    const s = deserialize(text);
    return { text, s };
  } catch (e) {
    // keep the unreadable save beside the slot, so a new game does not destroy it
    console.warn('save ignored', e);
    try { localStorage.setItem(KEY + '.bad', localStorage.getItem(KEY)); } catch { /* full or private */ }
    return null;
  }
}

let savedAt = -1, saveFailed = false;
function save(s) {
  // Replace the slot atomically. If storage is full, keep the previous town.
  const text = serialize(s);
  const write = () => { localStorage.setItem(KEY, text); savedAt = s.min; saveFailed = false; };
  try {
    write();
  } catch (e) {
    // An unreadable old save kept in the .bad slot must not block the town that is played now.
    let freed = false;
    try { freed = localStorage.getItem(KEY + '.bad') !== null; if (freed) { localStorage.removeItem(KEY + '.bad'); write(); } } catch { freed = false; }
    if (!freed) {
      console.warn('save failed', e);
      savedAt = -1;
      saveFailed = true;
    }
  }
  app?.setSaveWarning(saveFailed);
}

/** Edits also invalidate savedAt while the clock is paused. */
function autosave() {
  if (!app || app.s.min === savedAt) return;
  const go = () => app && save(app.s);
  if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 4000 });
  else go();
}

function readPrefs() {
  try { return { music: true, sfx: true, ...JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') }; } catch { return { music: true, sfx: true }; }
}

const params = new URLSearchParams(location.search);
const requestedSeed = params.get('seed')?.trim();
const seed = requestedSeed && Number.isSafeInteger(Number(requestedSeed)) ? Number(requestedSeed) : null;
if (params.has('new')) history.replaceState(null, '', location.pathname); // a reload must not wipe the town again
const canvas = document.getElementById('world');
const front = document.getElementById('front');
const R = createRenderer(canvas);
const chip = createChip();
const seq = createSequencer(chip);
const playback = bindPlayback(chip, seq);
const prefs = readPrefs();
chip.musicOn = prefs.music;
chip.sfxOn = prefs.sfx;
const setPrefs = (p) => {
  Object.assign(prefs, p);
  chip.setMusic(prefs.music);
  chip.setSfx(prefs.sfx);
  try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch { /* private mode */ }
};

// ---- Stage: boot ---------------------------------------------------------------------------
let stage = 'boot';
let saved = params.has('new') ? null : readSave();
let demo = null; // the town under the title screen; a copy, never saved
let demoGround = null; // the map version of the demo when its ground was baked at boot
let app = null;

function fullLayout() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  layout(R, window.innerWidth, window.innerHeight, dpr, { top: 0, bottom: 0 });
}

const boot = createBoot(front);
const typesToDraw = [];
for (const type of Object.keys(BUILDINGS)) {
  if (BUILDINGS[type].cat === 'road') continue;
  const n = VARIANTS[type] || 1;
  for (let v = 0; v < n; v++) typesToDraw.push([type, v]);
}

boot.run([
  ['boot.sprites', async (progress) => {
    // draw in small slices so the bar moves on slow phones
    for (let i = 0; i < typesToDraw.length; i++) {
      buildingSprite(typesToDraw[i][0], typesToDraw[i][1]);
      if (i % 6 === 5) { progress(i / typesToDraw.length); await new Promise((r) => setTimeout(r, 0)); }
    }
    buildingSprite('ferry', 0, true);
    for (let v = 0; v < 6; v++) forestTreeSprite(v);
  }],
  ['boot.town', async () => {
    demo = saved ? deserialize(saved.text) : newGame(seed ?? 7);
    demo.speed = 2;
    // the title looks best in the late afternoon light, just before the lamps come on
    const target = 16.5 * 60;
    // A saved city can have thousands of residents. Show its actual time
    // immediately instead of simulating hours of city life during boot.
    if (!saved) while (demo.min < target) step(demo, 0.05 / demo.speed);
  }],
  ['boot.ground', async () => {
    fullLayout();
    ensureTerrain(R, demo);
    demoGround = demo.derived?.ver ?? null;
  }],
], () => {
  playback.unlock();
  seq.play(SONGS.title, { fade: 0.1 });
  seq.setLevel(3);
  boot.close();
  showTitle();
});

// ---- Stage: title --------------------------------------------------------------------------
let titleUI = null;
function townSummary(s) {
  return s ? { day: Math.floor(s.min / DAY) + 1, pop: s.citizens.length, rank: s.rank } : null;
}

function showTitle() {
  stage = 'title';
  setZoom(R, 1);
  titleUI = createTitle(front, {
    saved: townSummary(saved?.s),
    prefs,
    onPrefs: (p) => setPrefs(p),
    onTap: () => chip.sfx('tap'),
    onPlay: (kind) => startGame(kind),
  });
}

function titleCamera(now) {
  // drift over the town centre in a slow loop
  const bs = demo.buildings.filter((b) => b.type !== 'tree');
  let cx = 0, cy = 0;
  for (const b of bs) { cx += b.x - b.y; cy += b.x + b.y; }
  cx /= bs.length || 1; cy /= bs.length || 1;
  const t = now / 1000;
  R.cam.x = cx * 16 + Math.sin(t * 0.045) * 120;
  R.cam.y = cy * 8 + Math.sin(t * 0.031 + 1) * 70 - 20;
  clampCam(R);
}

// ---- Stage: game ---------------------------------------------------------------------------
function startTown(townSeed = null) {
  const town = newGame(townSeed ?? (Date.now() % 1e6) + 1);
  save(town);
  return town;
}

function startGame(kind) {
  if (stage !== 'title') return;
  const cont = kind === 'continue' && saved;
  const s = cont ? saved.s : startTown(seed);
  saved = null;
  titleUI.close();
  // The saved town ran under the title. If its map did not change there, the baked ground is
  // the ground of the save: keep it and rebuild only the draw lists for the game's copy.
  const sameGround = cont && demoGround !== null && R.terrainSig === demoGround;
  demo = null;
  R.zoomLevel = 0;
  R.terrainSig = null; // the game town may differ from the title town
  if (sameGround) ensureTerrain(R, s, null, true);
  app = createApp({
    canvas,
    root: document.getElementById('ui'),
    renderer: R,
    game: () => s,
    save,
    onEdit: () => { savedAt = -1; },
    reset: startTown,
    sfx: (name) => chip.sfx(name),
    prefs,
    onPrefs: setPrefs,
  });
  app.resize();
  app.setSaveWarning(saveFailed);
  stage = 'game';
  pickMusic(true);
}

let lastMusic = 0;
function pickMusic(force = false) {
  const now = performance.now();
  if (!force && now - lastMusic < 1000) return;
  lastMusic = now;
  const { song, level } = musicFor(app.s);
  seq.play(song);
  seq.setLevel(level);
}

// ---- One loop for every stage --------------------------------------------------------------
// The sim gets up to 12 ms of each frame. On a slow phone at 4x, rush hour needs more: then the
// town runs slower for a while instead of the frames getting longer and longer (each slow frame
// asked for more ticks). Measured on the day-95 city at 06:50 with the CPU slowed 4x: 13-15 fps
// and 79-90 ms frames (p95) without the budget; 16-17 fps and 60 ms with it, the clock at about
// 2.4x. 6 ms held the clock near 1x for no more frames. A desktop never reaches the budget.
const SIM_BUDGET_MS = 12;
// A paused town still shows water glints, smoke and clouds, but they need no 60 frames a second:
// paused and with no input for a moment, draw every fourth frame. Any input brings back full rate.
const IDLE_MS = 1500, IDLE_EVERY = 4;
let lastInput = 0, idleFrames = 0;
for (const type of ['pointerdown', 'pointermove', 'wheel', 'keydown', 'touchstart', 'touchmove']) {
  window.addEventListener(type, () => { lastInput = performance.now(); }, { capture: true, passive: true });
}
let simStart = 0;
const simOver = () => performance.now() - simStart > SIM_BUDGET_MS;
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  simStart = performance.now();
  if (stage === 'title' && demo) {
    step(demo, dt, simOver);
    titleCamera(now);
    render(R, demo, now / 1000, {});
  } else if (stage === 'game' && app) {
    const s = app.s;
    if (!window.__paused) {
      const evs = step(s, dt, simOver);
      app.onEvents(evs, now / 1000);
      for (const e of evs) if (e.e === 'rank') chip.sfx('rank');
    }
    const idle = (s.speed === 0 || window.__paused) && now - lastInput > IDLE_MS;
    if (!idle || ++idleFrames % IDLE_EVERY === 0) render(R, s, now / 1000, app.ui);
    else skipFrame(R);
    app.tick(now);
    pickMusic();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.addEventListener('resize', () => {
  if (stage === 'game' && app) app.resize();
  else if (stage === 'title') { fullLayout(); setZoom(R, 1); }
});
// A save of a big town costs a phone some tens of ms (serialize, then a 1-2 MB write), and Safari
// has no requestIdleCallback: save once a minute, and always when the page is hidden or closed.
setInterval(autosave, 60000);
document.addEventListener('visibilitychange', () => {
  if (document.hidden && app) save(app.s);
});
window.addEventListener('pagehide', () => { if (app && app.s.min !== savedAt) save(app.s); });
window.__pix = { get app() { return app; }, R, get s() { return app ? app.s : demo; }, chip, seq, save: () => app && save(app.s) };
