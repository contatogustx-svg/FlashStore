/* Páginas "Como funciona" e "Sobre nós": rodapé (ano, aberto agora, voltar ao topo) e entrada suave dos blocos */
(function () {
  var y = document.getElementById('ftYear');
  if (y) y.textContent = new Date().getFullYear();

  var st = document.getElementById('ftStatus');
  if (st) {
    try {
      var h = parseInt(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Rio_Branco', hour: 'numeric', hourCycle: 'h23' }).format(new Date()), 10);
      var open = h >= 8 && h < 22;
      st.setAttribute('data-open', open ? '1' : '0');
      st.textContent = open ? 'Aberto agora' : 'Fechado agora';
      st.hidden = false;
    } catch (e) { /* sem suporte: o selo simplesmente não aparece */ }
  }

  var t = document.getElementById('ftTop');
  if (t) t.addEventListener('click', function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { for (var i = 0; i < els.length; i++) els[i].classList.add('in'); return; }
  var io = new IntersectionObserver(function (list) {
    list.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  for (var j = 0; j < els.length; j++) io.observe(els[j]);
})();
