/* Flash Store – abertura (logo + frase).
   Aparece uma vez por visita (some ao fechar a aba).
   Para ver de novo: abra o site com ?splash no final do endereço. */
(function () {
  var root = document.documentElement, el = document.getElementById('splash');
  if (!el || root.getAttribute('data-splash') !== 'on') return;

  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN = reduz ? 700 : 3400, t0 = Date.now(), feito = false, carregou = false;
  var barra = el.querySelector('.sp-bar i'), pc = el.querySelector('.sp-pc');

  function pinta(v) {
    if (barra) barra.style.transform = 'scaleX(' + v + ')';
    if (pc) pc.textContent = Math.round(v * 100) + '%';
  }
  /* a barra sobe sozinha até 99% e só chega a 100% quando o site terminou de carregar */
  function tick() {
    if (feito) return;
    var t = Math.max(0, Math.min(1, (Date.now() - t0 - 700) / (MIN - 1400)));
    pinta(Math.min(carregou ? 1 : 0.99, 1 - Math.pow(1 - t, 2.2)));
    requestAnimationFrame(tick);
  }
  pinta(0); requestAnimationFrame(tick);

  function fechar() {
    if (feito) return; feito = true;
    try { sessionStorage.setItem('fs_splash', '1'); } catch (e) {}
    el.classList.add('sp-out');
    setTimeout(function () {
      root.setAttribute('data-splash', 'off');
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 750);
  }
  function pronto() {
    carregou = true;
    var resta = Math.max(0, MIN - (Date.now() - t0));
    setTimeout(function () { if (feito) return; pinta(1); setTimeout(fechar, 380); }, resta);
  }

  if (document.readyState === 'complete') pronto(); else window.addEventListener('load', pronto);
  setTimeout(fechar, 7000);                       /* garantia: nunca fica preso */
  el.addEventListener('click', fechar);
  var pular = el.querySelector('.sp-skip'); if (pular) pular.addEventListener('click', fechar);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.key === 'Enter') fechar(); });
})();
