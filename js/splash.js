/* Flash Store – abertura de 10 segundos (logo + frase + carregamento + vantagens).
   Aparece uma vez por visita (some ao fechar a aba).
   Para ver de novo: abra o site com ?splash no final do endereço.
   Para mudar a duração: troque o número 8600 (milissegundos; + ~1 s do "Tudo pronto"). */
(function () {
  var root = document.documentElement, el = document.getElementById('splash');
  if (!el || root.getAttribute('data-splash') !== 'on') return;

  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN = reduz ? 1200 : 8600, t0 = Date.now(), feito = false, carregou = false, fase = -1, ultimo = -1, comecou = false;
  var area = el.querySelector('.sp-in'), pc = el.querySelector('.sp-pc b'), st = el.querySelector('.sp-st'),
      fill = el.querySelector('.sp-fill'), knob = el.querySelector('.sp-knob'), bar = el.querySelector('.sp-bar'),
      rev = el.querySelector('.sp-rev'), revImg = el.querySelector('.sp-rev img'), scan = el.querySelector('.sp-scan'),
      glow = el.querySelector('.sp-glow'), logo = el.querySelector('.sp-logo'), dots = el.querySelectorAll('.sp-steps i');
  var barW = 0, logoW = 0;

  var FASES = [
    [0,    'Conectando à loja…'],
    [0.25, 'Carregando as ofertas…'],
    [0.5,  'Preparando recargas e streamings…'],
    [0.78, 'Quase pronto…'],
    [1,    'Tudo pronto! ⚡']
  ];

  /* mede uma vez (e de novo só se girar a tela): nada é medido durante a animação */
  function mede() { barW = bar ? bar.offsetWidth : 0; logoW = logo ? logo.offsetWidth : 0; }

  /* só transform/opacity: não repinta nem muda o tamanho de nada */
  function pinta(v) {
    if (fill) fill.style.transform = 'scaleX(' + v.toFixed(4) + ')';
    if (knob) knob.style.transform = 'translate3d(' + (v * barW).toFixed(1) + 'px,0,0)';
    /* a logo "acende" com UM só recorte (clip-path): antes eram duas camadas andando em sentidos opostos,
       e no celular elas se desencontravam por frações de pixel (a logo parecia tremer) */
    if (rev) rev.style.clipPath = 'inset(0 ' + ((1 - v) * 100).toFixed(2) + '% 0 0)';
    if (scan) { scan.style.transform = 'translate3d(' + (v * logoW).toFixed(2) + 'px,0,0)'; scan.style.opacity = (1 - v * v * v).toFixed(3); }
    if (glow) glow.style.opacity = (0.2 + v * 0.8).toFixed(3);
    var n = Math.round(v * 100);
    if (n !== ultimo) {
      ultimo = n; if (pc) pc.textContent = n;
      var f = 0; for (var i = 0; i < FASES.length; i++) if (n / 100 >= FASES[i][0]) f = i;
      if (f !== fase) {
        fase = f;
        if (st) { st.textContent = FASES[f][1]; st.classList.remove('sw'); void st.offsetWidth; st.classList.add('sw'); }
        for (var d = 0; d < dots.length; d++) dots[d].classList.toggle('on', d <= Math.min(f, dots.length - 1));
      }
    }
  }
  /* sobe de forma suave até 99% durante os 10 s e só chega a 100% quando o site terminou de carregar */
  function tick() {
    if (feito) return;
    var t = Math.max(0, Math.min(1, (Date.now() - t0 - 400) / (MIN - 900)));
    pinta(Math.min(carregou ? 1 : 0.99, t * t * (3 - 2 * t)));
    requestAnimationFrame(tick);
  }

  function fechar() {
    if (feito) return; feito = true;
    try { sessionStorage.setItem('fs_splash', '1'); } catch (e) {}
    el.classList.add('sp-out');
    setTimeout(function () {
      root.setAttribute('data-splash', 'off');
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 800);
  }
  function pronto() {
    carregou = true;
    var resta = Math.max(0, MIN - (Date.now() - t0));
    setTimeout(function () {
      if (feito) return;
      pinta(1); area.classList.add('done');
      setTimeout(fechar, reduz ? 400 : 1000);    /* deixa ver o "100%", o "Tudo pronto!" e o brilho final */
    }, resta);
  }

  /* só começa depois da fonte carregar (no máximo 1,4 s): assim o texto nunca muda de tamanho no meio */
  function comeca() {
    if (comecou || feito) return; comecou = true;
    el.classList.add('sp-go');
    t0 = Date.now(); mede(); setTimeout(mede, 400); pinta(0); requestAnimationFrame(tick);
    if (document.readyState === 'complete') pronto(); else window.addEventListener('load', pronto);
  }
  mede(); pinta(0);
  window.addEventListener('resize', mede);
  var limite = setTimeout(comeca, 1400);
  try {
    if (document.fonts && document.fonts.load) {
      Promise.all([document.fonts.load('700 40px Poppins'), document.fonts.load('500 16px Poppins'), document.fonts.load('600 14px Poppins')])
        .then(function () { clearTimeout(limite); comeca(); }, function () { clearTimeout(limite); comeca(); });
    }
  } catch (e) { clearTimeout(limite); comeca(); }

  setTimeout(fechar, 14000);                      /* garantia: nunca fica preso */
  var pular = el.querySelector('.sp-skip'); if (pular) pular.addEventListener('click', fechar);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechar(); });
})();
