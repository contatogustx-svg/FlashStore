/* Flash Store – abertura (logo + frase + carregamento).
   Aparece uma vez por visita (some ao fechar a aba).
   Para ver de novo: abra o site com ?splash no final do endereço.
   Para mudar a duração: troque o número 3600 (milissegundos). */
(function () {
  var root = document.documentElement, el = document.getElementById('splash');
  if (!el || root.getAttribute('data-splash') !== 'on') return;

  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN = reduz ? 800 : 3600, t0 = Date.now(), feito = false, carregou = false, fase = -1, ultimo = -1;
  var area = el.querySelector('.sp-in'), pc = el.querySelector('.sp-pc b'), st = el.querySelector('.sp-st');
  var fill = el.querySelector('.sp-fill'), knob = el.querySelector('.sp-knob'), bar = el.querySelector('.sp-bar'),
      lit = el.querySelector('.sp-lit'), scan = el.querySelector('.sp-scan'), glow = el.querySelector('.sp-glow'),
      logo = el.querySelector('.sp-logo');
  var barW = 0, logoW = 0;

  var FASES = [
    [0,    'Conectando à loja…'],
    [0.28, 'Carregando as ofertas…'],
    [0.55, 'Preparando recargas e streamings…'],
    [0.82, 'Quase pronto…'],
    [1,    'Tudo pronto! ⚡']
  ];

  /* mede uma vez (e só de novo se girar a tela): nada é medido durante a animação */
  function mede() {
    barW = bar ? bar.offsetWidth : 0; logoW = logo ? logo.offsetWidth : 0;
  }
  mede(); setTimeout(mede, 400); window.addEventListener('resize', mede);

  /* escreve só transform/opacity/clip-path: não muda o tamanho de nada na tela */
  function pinta(v) {
    if (fill) fill.style.transform = 'scaleX(' + v.toFixed(4) + ')';
    if (knob) knob.style.transform = 'translate3d(' + (v * barW).toFixed(1) + 'px,0,0)';
    if (lit) lit.style.clipPath = 'inset(0 ' + ((1 - v) * 100).toFixed(2) + '% 0 0)';
    if (scan) { scan.style.transform = 'translate3d(' + (v * logoW).toFixed(1) + 'px,0,0)'; scan.style.opacity = (1 - v * v * v).toFixed(3); }
    if (glow) glow.style.opacity = (0.2 + v * 0.8).toFixed(3);
    var n = Math.round(v * 100);
    if (n !== ultimo) {
      ultimo = n; if (pc) pc.textContent = n;
      var f = 0; for (var i = 0; i < FASES.length; i++) if (v >= FASES[i][0]) f = i;
      if (f !== fase && st) {
        fase = f; st.textContent = FASES[f][1];
        st.classList.remove('sw'); void st.offsetWidth; st.classList.add('sw');
      }
    }
  }
  /* sobe sozinha até 99% e só chega a 100% quando o site terminou de carregar */
  function tick() {
    if (feito) return;
    var t = Math.max(0, Math.min(1, (Date.now() - t0 - 600) / (MIN - 1500)));
    pinta(Math.min(carregou ? 1 : 0.99, 1 - Math.pow(1 - t, 2)));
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
    setTimeout(function () {
      if (feito) return;
      pinta(1); area.classList.add('done');
      setTimeout(fechar, 900);                    /* deixa ver o "100%" e o brilho final */
    }, resta);
  }

  if (document.readyState === 'complete') pronto(); else window.addEventListener('load', pronto);
  setTimeout(fechar, 8000);                       /* garantia: nunca fica preso */
  el.addEventListener('click', fechar);
  var pular = el.querySelector('.sp-skip'); if (pular) pular.addEventListener('click', fechar);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.key === 'Enter') fechar(); });
})();
