(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const all = (s) => Array.from(document.querySelectorAll(s));
  const lang = document.documentElement.lang;
  try {
    localStorage.setItem('play-language', lang);
  } catch {}
  const media = $('.view'),
    shots = all('.scenes button');
  let selected = 0,
    request = 0;
  async function changeScene(index, focus = false) {
    const next = shots[(index + shots.length) % shots.length];
    if (!next) return;
    if (focus) next.focus({ preventScroll: true });
    if (next === shots[selected]) return;
    const my = ++request;
    selected = shots.indexOf(next);
    const choose = (active) =>
      shots.forEach((el, i) => el.setAttribute('aria-pressed', i === active ? 'true' : 'false'));
    choose(selected);
    const img = new Image();
    const path = '/media/' + next.dataset.image;
    img.alt = '';
    img.className = 'backdrop';
    img.style.opacity = '0';
    img.sizes = '(max-width: 640px) 100vw, 110vw';
    img.srcset = path + '-m.webp 1280w, ' + path + '.webp 2400w';
    img.src = path + '.webp';
    try {
      await img.decode();
    } catch {
      if (my === request) {
        selected = Number(media.lastElementChild.dataset.n || 0);
        choose(selected);
      }
      return;
    }
    if (my !== request) return;
    const prior = media.lastElementChild;
    img.dataset.n = String(selected);
    media.append(img);
    void img.offsetWidth;
    img.style.opacity = '1';
    setTimeout(() => prior.remove(), 520);
  }
  shots.forEach((button, i) => button.addEventListener('click', () => changeScene(i)));
  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || $('dialog[open]')) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      changeScene(selected + (event.key === 'ArrowRight' ? 1 : -1), shots.includes(document.activeElement));
    }
  });
  let touch;
  const stage = $('.stage');
  stage.addEventListener(
    'touchstart',
    (e) => {
      touch = e.touches.length === 1 && !e.target.closest('button,a') ? e.touches[0] : null;
    },
    { passive: true },
  );
  stage.addEventListener(
    'touchend',
    (e) => {
      if (!touch) return;
      const end = e.changedTouches[0],
        dx = end.clientX - touch.clientX,
        dy = end.clientY - touch.clientY;
      if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.5) changeScene(selected + (dx > 0 ? -1 : 1));
      touch = null;
    },
    { passive: true },
  );
  stage.addEventListener('touchcancel', () => {
    touch = null;
  });
  const share = $('#share'),
    input = $('.copy input'),
    copy = $('[data-copy]'),
    status = $('[data-copy] span'),
    initial = status.textContent;
  if (location.protocol === 'http:')
    input.value = new URL($('#start').getAttribute('href'), location.origin).href;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(input.value);
      status.textContent = copy.dataset.done;
    } catch {
      input.focus();
      input.select();
      status.textContent = copy.dataset.error;
    }
  });
  input.addEventListener('click', () => input.select());
  share.addEventListener('close', () => (status.textContent = initial));
  all('[data-open]').forEach((button) =>
    button.addEventListener('click', () => {
      let box = document.getElementById(button.dataset.open);
      if (!box) return;
      box.showModal();
      box.scrollTop = 0;
      const video = box.querySelector('video');
      if (video) {
        if (!video.getAttribute('src')) video.src = video.dataset.src;
        video.play().catch(() => {});
      }
    }),
  );
  all('dialog').forEach((box) => {
    box.querySelector('[data-close]').addEventListener('click', () => box.close());
    box.addEventListener('click', (e) => {
      const { left, right, bottom, top } = box.getBoundingClientRect();
      if (
        e.target === box &&
        (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom)
      )
        box.close();
    });
    box.addEventListener('close', () => {
      const video = box.querySelector('video');
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    });
  });
  addEventListener('pagehide', () => all('dialog[open]').forEach((dialog) => dialog.close()));
})();
