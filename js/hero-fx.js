/* Parallax leve da logo do destaque (só computador com mouse). Não altera nada do site. */
(function () {
  var hero = document.querySelector('.hero');
  if (!hero || !window.matchMedia) return;
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var stage = hero.querySelector('.stage');
  if (!stage) return;
  var raf = 0, nx = 0, ny = 0;
  function paint() {
    raf = 0;
    stage.style.setProperty('--px', (nx * 24).toFixed(1) + 'px');
    stage.style.setProperty('--py', (ny * 14).toFixed(1) + 'px');
  }
  hero.addEventListener('pointermove', function (e) {
    var r = hero.getBoundingClientRect();
    nx = (e.clientX - r.left) / r.width - 0.5;
    ny = (e.clientY - r.top) / r.height - 0.5;
    if (!raf) raf = requestAnimationFrame(paint);
  });
  hero.addEventListener('pointerleave', function () { nx = ny = 0; if (!raf) raf = requestAnimationFrame(paint); });
})();
