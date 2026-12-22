// Only the web edition of Whisker Bay loads this small library integration.
document.addEventListener('click', (event) => {
  if (!event.target.closest('#back-to-play')) return;
  try {
    if (localStorage.getItem('play-language') === 'tr') {
      event.preventDefault();
      location.assign('../tr.html');
    }
  } catch {
    /* The ordinary link still works when storage is blocked. */
  }
});
