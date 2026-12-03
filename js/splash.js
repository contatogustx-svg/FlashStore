/* Flash Store – abertura (logo + frase).
   Aparece uma vez por visita (some ao fechar a aba).
   Para ver de novo: abra o site com ?splash no final do endereço. */
(function () {
  var root = document.documentElement, el = document.getElementById('splash');
  if (!el || root.getAttribute('data-splash') !== 'on') return;

  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN = reduz ? 700 : 3000, t0 = Date.now(), feito = false;

  function fechar() {
    if (feito) return; feito = true;
    try { sessionStorage.setItem('fs_splash', '1'); } catch (e) {}
    el.classList.add('sp-out');
    setTimeout(function () {
      root.setAttribute('data-splash', 'off');
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 700);
  }
  function pronto() { setTimeout(fechar, Math.max(0, MIN - (Date.now() - t0))); }

  if (document.readyState === 'complete') pronto(); else window.addEventListener('load', pronto);
  setTimeout(fechar, 6500);                       /* garantia: nunca fica preso */
  el.addEventListener('click', fechar);
  var pular = el.querySelector('.sp-skip'); if (pular) pular.addEventListener('click', fechar);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.key === 'Enter') fechar(); });
})();
