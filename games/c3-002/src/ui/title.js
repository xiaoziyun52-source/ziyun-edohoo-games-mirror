// Boot and title screens. The boot screen draws the sprites and the ground while the player
// waits, then asks for one tap: browsers only start sound after a tap. The title screen sits
// over a live view of the town, with the music already playing.
import { t } from '../i18n.js';

// 5 x 7 pixel letters for the logo
const FONT = {
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
};
const WORD = 'PIXTOWN';
const CELL = 5, GAP = 5, DEPTH = 6, PAD = 6, BOB = 4;
const FACE = ['#fff6b0', '#ffe27a', '#ffd04d', '#ffb93c', '#ff9f35', '#f7832f', '#ec6a2b'];
const SIDE = ['#b8452c', '#9a3527'];
const INK = '#2a1f3d';
const LOGO_W = PAD * 2 + WORD.length * 5 * CELL + (WORD.length - 1) * GAP + DEPTH;
const LOGO_H = PAD * 2 + 7 * CELL + DEPTH + BOB * 2;

/** Draw the logo into a canvas. Letters bob in a wave. Stars twinkle around them. */
export function drawLogo(canvas, time = 0, bob = true) {
  if (canvas.width !== LOGO_W) { canvas.width = LOGO_W; canvas.height = LOGO_H; }
  const g = canvas.getContext('2d');
  g.clearRect(0, 0, LOGO_W, LOGO_H);
  const letters = [...WORD].map((ch, i) => ({
    rows: FONT[ch],
    x: PAD + i * (5 * CELL + GAP),
    y: PAD + BOB + (bob ? Math.round(Math.sin(time * 2.4 - i * 0.7) * BOB) : 0),
  }));
  const each = (fn) => {
    for (const L of letters) for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) if (L.rows[r][c] === '1') fn(L.x + c * CELL, L.y + r * CELL, r, c, L);
  };
  // 1. ink outline around face and extrusion
  g.fillStyle = INK;
  each((x, y) => g.fillRect(x - 2, y - 2, CELL + 4 + DEPTH, CELL + 4 + DEPTH));
  // 2. extrusion: a stack of side colours down and to the right
  for (let d = DEPTH; d >= 1; d--) {
    g.fillStyle = SIDE[d > DEPTH / 2 ? 1 : 0];
    each((x, y) => g.fillRect(x + d, y + d, CELL, CELL));
  }
  // 3. face with banded gradient, a highlight edge and a light dither
  each((x, y, r, c, L) => {
    const top = r === 0 || L.rows[r - 1][c] !== '1';
    const left = c === 0 || L.rows[r][c - 1] !== '1';
    for (let py = 0; py < CELL; py++) {
      const band = Math.min(FACE.length - 1, Math.floor(((r * CELL + py) / (7 * CELL)) * FACE.length));
      g.fillStyle = FACE[band];
      g.fillRect(x, y + py, CELL, 1);
      if ((py + x) % 4 === 0 && band < FACE.length - 1) {
        g.fillStyle = FACE[band + 1];
        g.fillRect(x + (py % 2) * 2, y + py, 1, 1);
      }
    }
    if (top) { g.fillStyle = '#fffbe0'; g.fillRect(x, y, CELL, 1); }
    if (left) { g.fillStyle = 'rgba(255,255,240,0.7)'; g.fillRect(x, y, 1, CELL); }
  });
  // 4. twinkles
  for (let i = 0; i < 6; i++) {
    const ph = (time * 0.7 + i * 0.37) % 1;
    if (ph > 0.5) continue;
    const sx = Math.floor(((i * 97) % (LOGO_W - 10)) + 5), sy = (i * 53) % (LOGO_H - 6) + 3;
    const k = ph < 0.25 ? 1 : 0;
    g.fillStyle = '#fffbe0';
    g.fillRect(sx, sy - k, 1, 1 + 2 * k);
    g.fillRect(sx - k, sy, 1 + 2 * k, 1);
  }
}

const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  }
  for (const k of kids) if (k != null) e.append(k);
  return e;
};

/** Creator links shared by the title screen and the soundtrack. */
export function makerLinks() {
  const handle = 'ashthepeasant';
  const name = { handle: '@' + handle };
  const tab = { target: '_blank', rel: 'noopener noreferrer' };
  const support = t('maker.support', name);
  return el('footer', { class: 'maker-links' },
    el('a', { ...tab, class: 'maker-x', href: 'https://x.com/' + handle, 'aria-label': t('maker.x', name) }, name.handle),
    el('a', { ...tab, class: 'maker-kofi', href: 'https://ko-fi.com/' + handle, title: support, 'aria-label': support }, t('maker.kofi')));
}

/** The boot screen. Run the loading steps, then start inside the first click. */
export function createBoot(root) {
  const logo = el('canvas', { class: 'logo' });
  const fill = el('div', { class: 'fill' });
  const status = el('p', { class: 'status' }, '');
  const tap = el('button', { class: 'tap hidden' }, t('boot.tap'));
  const note = el('p', { class: 'note' }, t('boot.note'));
  const node = el('div', { class: 'boot' }, el('div', { class: 'stack' }, logo, el('div', { class: 'ribbon' }, t('map.name')), el('div', { class: 'loadbar' }, fill), status, tap, note));
  root.append(node);
  let alive = true;
  const anim = (ms) => { if (!alive) return; drawLogo(logo, ms / 1000); requestAnimationFrame(anim); };
  requestAnimationFrame(anim);

  async function run(steps, start) {
    for (let i = 0; i < steps.length; i++) {
      const [label, fn] = steps[i];
      status.textContent = t(label);
      await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
      await fn((p) => { fill.style.width = `${((i + p) / steps.length) * 100}%`; });
      fill.style.width = `${((i + 1) / steps.length) * 100}%`;
    }
    status.textContent = t('boot.ready');
    tap.classList.remove('hidden');
    node.classList.add('ready');
    // Keep audio unlock on the click stack for Safari. Waiting for click also
    // avoids sending the tap's follow-up click to a title button underneath.
    node.addEventListener('click', start, { once: true });
  }

  function close() {
    node.classList.add('out');
    setTimeout(() => { alive = false; node.remove(); }, 450);
  }
  return { run, close };
}

/**
 * The title screen. saved: null or { day, pop, rank }. Calls onPlay(kind) with 'continue' or 'new'.
 * prefs: { music, sfx }, onPrefs(prefs), onTap() for a click sound.
 */
export function createTitle(root, { saved, prefs, onPrefs, onPlay, onTap }) {
  const logo = el('canvas', { class: 'logo' });
  let confirmNew = false;
  const buttons = el('div', { class: 'menu' });
  const toggles = el('div', { class: 'toggles' });
  const node = el('div', { class: 'title' },
    el('div', { class: 'top' }, logo, el('div', { class: 'ribbon' }, t('map.name'))),
    el('div', { class: 'bottom' }, buttons, toggles, makerLinks(), el('p', { class: 'foot' }, t('title.foot'))));
  root.append(node);
  let alive = true;
  const anim = (ms) => { if (!alive) return; drawLogo(logo, ms / 1000); requestAnimationFrame(anim); };
  requestAnimationFrame(anim);

  function draw() {
    buttons.replaceChildren();
    if (saved) {
      buttons.append(el('button', { class: 'big primary', onclick: () => { onTap(); onPlay('continue'); } },
        el('b', {}, t('title.continue')),
        el('small', {}, t('title.saved', { d: saved.day, n: saved.pop, rank: t('rank.' + saved.rank) }))));
    }
    buttons.append(el('button', {
      class: 'big' + (saved ? '' : ' primary') + (confirmNew ? ' warn' : ''),
      onclick: () => {
        onTap();
        if (saved && !confirmNew) { confirmNew = true; draw(); return; }
        onPlay('new');
      },
    }, el('b', {}, t('title.new')), confirmNew ? el('small', {}, t('stats.newConfirm')) : null));
    toggles.replaceChildren(
      toggle('title.music', 'music'),
      toggle('title.sfx', 'sfx'),
    );
  }

  function toggle(label, key) {
    return el('button', {
      class: 'toggle' + (prefs[key] ? ' on' : ''),
      'aria-pressed': String(Boolean(prefs[key])),
      onclick: () => { prefs[key] = !prefs[key]; onPrefs(prefs); onTap(); draw(); },
    }, el('span', { class: 'icon ' + key, 'aria-hidden': 'true' }), t(label),
    el('span', { class: 'state' }, t(prefs[key] ? 'title.on' : 'title.off')));
  }

  draw();
  function close() {
    node.classList.add('out');
    setTimeout(() => { alive = false; node.remove(); }, 450);
  }
  return { close };
}
