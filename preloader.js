/* Preloader: bloquea el scroll mientras dura y se elimina al terminar */
(function () {
  var preloader = document.getElementById('preloader');
  if (!preloader) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    preloader.remove();
    return;
  }

  var root = document.documentElement;
  root.classList.add('is-preloading');

  function finish() {
    root.classList.remove('is-preloading');
    preloader.remove();
  }

  preloader.addEventListener('animationend', function (e) {
    if (e.animationName === 'pl-exit') finish();
  });

  // Respaldo por si animationend no llega (p. ej. pestaña en segundo plano)
  setTimeout(finish, 2500);
})();
