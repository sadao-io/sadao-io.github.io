// Plays an app's film where its cover was.
document.querySelectorAll('.film').forEach(film => {
  const link = film.querySelector('a');
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const video = document.createElement('video');
    video.src = link.href;
    video.poster = link.querySelector('img').src;
    video.controls = true;
    video.playsInline = true;
    video.setAttribute('aria-label', link.getAttribute('aria-label'));
    link.replaceWith(video);
    video.focus({ preventScroll: true });
    video.play().catch(() => {}); // The controls are there if the browser won't start it.
    const more = film.nextElementSibling;
    if (more && more.matches('.film-more')) more.hidden = false;
  });
});
