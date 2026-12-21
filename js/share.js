/* Flash Store – compartilhar nas redes sociais (WhatsApp, Telegram, Facebook, X, Instagram, e-mail, copiar link)
   Se quiser mudar os textos criativos, edite a lista TEXTOS logo abaixo. */
(function () {
  'use strict';

  var NOME = 'Flash Store';
  var TEXTOS = {
    inicio: [
      'Recarga de celular com desconto e streaming por um preço justo? Encontrei na Flash Store: você paga no Pix e recebe tudo pelo WhatsApp. Vale a visita.',
      'Recargas Vivo, Claro e TIM, além de Netflix, Disney+, Prime Video e muito mais, tudo em um só lugar. Pagamento por Pix e atendimento direto no WhatsApp. Dá uma olhada.',
      'Cansou de pagar caro em recarga e streaming? A Flash Store tem preços melhores, Pix na hora e entrega pelo WhatsApp. Guarda esse link.',
      'Minha indicação de hoje: Flash Store. Recarga e streaming sem complicação, pagamento no Pix e atendimento rápido. Compartilhe com quem precisa.'
    ],
    recargas: [
      'Precisa de recarga Vivo, Claro ou TIM com desconto? Na Flash Store você paga no Pix e o crédito cai direto no seu número.',
      'Crédito acabando? Recarregue Vivo, Claro ou TIM na Flash Store: pagamento rápido no Pix e pedido acompanhado pelo WhatsApp.',
      'Recarga sem enrolação: escolha o valor, pague no Pix e pronto. Confira na Flash Store.'
    ],
    streamings: [
      'Netflix, Disney+, Prime Video, HBO Max, Spotify e Paramount+ por um preço que cabe no bolso. Pague no Pix e receba o acesso pelo WhatsApp.',
      'Maratona liberada. Na Flash Store você assina seus streamings favoritos com Pix e recebe o acesso direto no WhatsApp.',
      'Filmes, séries e música sem pesar no orçamento. Veja os planos de streaming da Flash Store.'
    ]
  };
  TEXTOS.conta = TEXTOS.inicio; TEXTOS.suporte = TEXTOS.inicio;

  /* logos das redes (desenhos simples, cores oficiais de cada marca) */
  var ICON = {
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.95.4-1.7 1.8-1.7h1.6V3.8c-.3 0-1.3-.15-2.4-.15-2.5 0-4.1 1.5-4.1 4.2v2.65H7.6v3.3h2.8V22h3.1z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7.5l8.5 6 8.5-6"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4.5 4.5 0 006.4 0l3-3a4.5 4.5 0 00-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 00-6.4 0l-3 3a4.5 4.5 0 006.4 6.4l1-1"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="18" cy="12" r="1.2" fill="currentColor"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.8"/><circle cx="6" cy="12" r="2.8"/><circle cx="18" cy="19" r="2.8"/><path d="M8.5 10.6l7-4M8.5 13.4l7 4"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="3"/><path d="M5 15V6a2 2 0 012-2h9"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h3.5c2 0 3.3 1 4.6 3l2 3.2c1.3 2 2.6 3 4.6 3H21M3 17h3.5c1.4 0 2.4-.5 3.3-1.5M21 7h-3.4c-1.4 0-2.4.5-3.3 1.5M18.5 4.5L21 7l-2.5 2.5M18.5 14.5L21 17l-2.5 2.5"/></svg>'
  };

  var state = { i: 0, tab: 'inicio' };
  var els = {};

  function tab() { return (document.body && document.body.dataset.tab) || 'inicio'; }
  function lista() { return TEXTOS[tab()] || TEXTOS.inicio; }
  function pageUrl() { return location.origin + location.pathname.replace(/\/index\.html$/, '/'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function currentText() { return els.txt ? els.txt.value.trim() : lista()[0]; }

  var REDES = [
    { id: 'whatsapp', nome: 'WhatsApp', cor: '#25d366', url: function (t, u) { return 'https://wa.me/?text=' + encodeURIComponent(t + '\n' + u); } },
    { id: 'telegram', nome: 'Telegram', cor: '#229ed9', url: function (t, u) { return 'https://t.me/share/url?url=' + encodeURIComponent(u) + '&text=' + encodeURIComponent(t); } },
    { id: 'facebook', nome: 'Facebook', cor: '#1877f2', url: function (t, u) { return 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(u) + '&quote=' + encodeURIComponent(t); } },
    { id: 'x', nome: 'X', cor: '#0b0b0f', url: function (t, u) { return 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(t) + '&url=' + encodeURIComponent(u); } },
    { id: 'instagram', nome: 'Instagram', cor: 'instagram', copia: true },
    { id: 'email', nome: 'E-mail', cor: '#3b82f6', url: function (t, u) { return 'mailto:?subject=' + encodeURIComponent('Indicação: ' + NOME) + '&body=' + encodeURIComponent(t + '\n\n' + u); } },
    { id: 'link', nome: 'Copiar link', cor: '#2a74dc', link: true }
  ];

  function toast(msg) {
    var t = els.toast;
    t.innerHTML = ICON.check + '<span>' + esc(msg) + '</span>';
    t.classList.remove('on'); void t.offsetWidth; t.classList.add('on');
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }

  function copy(texto) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(texto);
    return new Promise(function (ok, fail) {
      var ta = document.createElement('textarea'); ta.value = texto; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;top:0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? ok() : fail(); } catch (e) { fail(e); } document.body.removeChild(ta);
    });
  }

  var CORES = ['#4fc3ff', '#2f7fe0', '#8bf0b4', '#ffffff', '#ffd76a', '#ff7ac6'];
  function vibra(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
  function confete(el) {
    if (!el || !els.root || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (var k = 0; k < 16; k++) {
      var p = document.createElement('i'), ang = (Math.PI * 2 * k) / 16 + Math.random() * 0.5, dist = 46 + Math.random() * 54;
      p.className = 'shr-conf' + (k % 3 === 0 ? ' r' : '');
      p.style.left = cx + 'px'; p.style.top = cy + 'px';
      p.style.setProperty('--c', CORES[k % CORES.length]);
      p.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      p.style.setProperty('--dy', Math.sin(ang) * dist - 12 + 'px');
      p.style.setProperty('--rot', Math.round(Math.random() * 540 - 270) + 'deg');
      els.root.appendChild(p);
      (function (n) { setTimeout(function () { if (n.parentNode) n.parentNode.removeChild(n); }, 1000); })(p);
    }
  }

  function abrir(url) { var w = window.open(url, '_blank', 'noopener,noreferrer'); if (!w) location.href = url; }

  function copiado() {
    toast('Link copiado para a área de transferência.');
    var b = els.cp; if (!b) return;
    vibra(14); confete(b);
    b.classList.add('ok'); b.innerHTML = ICON.check + '<span>Copiado</span>';
    clearTimeout(copiado._t); copiado._t = setTimeout(function () { b.classList.remove('ok'); b.innerHTML = ICON.copy + '<span>Copiar</span>'; }, 2200);
  }


  /* Instagram: o site não consegue abrir a tela de postar do app, então usamos o menu de compartilhar
     do celular (lá o Instagram mostra Feed, Story e Mensagens). Sem isso, copiamos o texto e abrimos o Instagram. */
  function escolhaInsta() {
    var box = els.root.querySelector('.shr-ig');
    if (box) { box.hidden = !box.hidden; if (!box.hidden) box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }
  function instaEnviar(modo) {
    var t = currentText(), u = pageUrl();
    function plano() {
      copy(t + '\n' + u).then(function () { vibra(14); toast(modo === 'dm' ? 'Texto copiado. Cole numa conversa do Instagram.' : 'Texto copiado. Cole na legenda do seu post.'); }, function () { toast('Copie o texto acima e cole no Instagram.'); });
      setTimeout(function () { abrir(modo === 'dm' ? 'https://www.instagram.com/direct/inbox/' : 'https://www.instagram.com/'); }, 700);
    }
    if (!navigator.share) { plano(); return; }
    // Feed: manda a imagem do banner junto, para o Instagram oferecer "Feed"/"Story"
    var pronto = modo === 'feed' && window.fetch && window.File
      ? fetch('/img/og-flashstore.jpg').then(function (r) { return r.blob(); }).then(function (b) { return new File([b], 'flash-store.jpg', { type: 'image/jpeg' }); }).catch(function () { return null; })
      : Promise.resolve(null);
    pronto.then(function (f) {
      var dados = { title: NOME, text: t, url: u };
      if (f && navigator.canShare && navigator.canShare({ files: [f] })) dados = { title: NOME, text: t + '\n' + u, files: [f] };
      return navigator.share(dados);
    }).catch(function (e) { if (!e || e.name !== 'AbortError') plano(); });
  }

  function onRede(r) {
    var t = currentText(), u = pageUrl();
    if (r.link) { copy(u).then(function () { copiado(); }, function () { toast('Não foi possível copiar. Copie o endereço do navegador.'); }); return; }
    if (r.copia) { escolhaInsta(); return; }
    if (r.id === 'email') { location.href = r.url(t, u); return; }
    abrir(r.url(t, u));
  }

  function setTexto(i) {
    var l = lista(); state.i = ((i % l.length) + l.length) % l.length;
    els.txt.value = l[state.i]; autosize();
    els.txt.classList.remove('fx'); void els.txt.offsetWidth; els.txt.classList.add('fx');
    els.prev.textContent = pageUrl().replace(/^https?:\/\//, '');
    els.title.textContent = (document.title || NOME).trim();
  }
  function autosize() { els.txt.style.height = 'auto'; els.txt.style.height = Math.min(els.txt.scrollHeight + 2, 200) + 'px'; els.ct.textContent = els.txt.value.length + '/' + els.txt.maxLength; els.ct.classList.toggle('warn', els.txt.value.length > els.txt.maxLength * 0.9); }

  var lastFocus = null;
  function abrirModal() {
    clearTimeout(fecharModal._t);
    lastFocus = document.activeElement;
    if (state.tab !== tab()) { state.tab = tab(); state.i = 0; }
    setTexto(state.i);
    els.root.hidden = false;
    requestAnimationFrame(function () { els.root.classList.add('on'); autosize(); });
    document.documentElement.classList.add('shr-lock');
    setTimeout(function () { els.box.focus({ preventScroll: true }); }, 50);
  }
  function fecharModal() {
    els.root.classList.remove('on');
    document.documentElement.classList.remove('shr-lock');
    clearTimeout(fecharModal._t); fecharModal._t = setTimeout(function () { els.root.hidden = true; }, 420);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function build() {
    var tiles = REDES.map(function (r) {
      var st = r.cor === 'instagram' ? '' : ' style="--b:' + r.cor + '"';
      return '<button type="button" class="shr-n shr-t-' + r.id + '"' + st + ' data-r="' + r.id + '"><span class="shr-i">' + ICON[r.id] + '</span><span class="shr-l">' + r.nome + '</span></button>';
    }).join('');
    if (navigator.share) tiles += '<button type="button" class="shr-n shr-t-more" style="--b:#3b4a78" data-r="native"><span class="shr-i">' + ICON.more + '</span><span class="shr-l">Mais opções</span></button>';

    var root = document.createElement('div');
    root.className = 'shr'; root.hidden = true;
    root.innerHTML =
      '<div class="shr-bd" data-x></div>' +
      '<div class="shr-box" role="dialog" aria-modal="true" tabindex="-1" aria-labelledby="shrT">' +
        '<div class="shr-fx" aria-hidden="true"></div>' +
        '<span class="shr-grip" aria-hidden="true"></span>' +
        '<button type="button" class="shr-close" aria-label="Fechar" data-x>' + ICON.close + '</button>' +
        '<div class="shr-hd"><span class="shr-ic">' + ICON.share + '</span><div><h2 id="shrT">Compartilhe a Flash Store</h2><p>Indique para quem quer pagar menos em recargas e streamings.</p></div></div>' +
        '<label class="shr-lb" for="shrTxt">Mensagem <button type="button" class="shr-sh">' + ICON.shuffle + 'Trocar texto</button></label>' +
        '<div class="shr-card"><textarea id="shrTxt" class="shr-tx" rows="3" maxlength="400"></textarea><span class="shr-ct" aria-hidden="true"></span></div>' +
        '<div class="shr-pv"><div class="shr-pm"><img src="/img/og-image.jpg?v=3" alt="" width="1200" height="630" decoding="async"><span class="shr-pg">Prévia</span></div>' +
          '<div class="shr-pb"><strong class="shr-pt"></strong><div class="shr-pr"><span class="shr-pu"></span><button type="button" class="shr-cp" data-cp>' + ICON.copy + '<span>Copiar</span></button></div></div></div>' +
        '<div class="shr-sep">Enviar por</div>' +
        '<div class="shr-grid">' + tiles + '</div>' +
        '<div class="shr-ig" hidden><button type="button" data-ig="feed"><b>Feed ou Story</b><small>Posta o banner da loja</small></button><button type="button" data-ig="dm"><b>Mensagem (Direct)</b><small>Envia para um contato</small></button></div>' +
        '<p class="shr-ft">Você pode editar a mensagem antes de enviar.</p>' +
        '<div class="shr-toast" role="status"></div>' +
      '</div>';
    document.body.appendChild(root);

    els.root = root; els.box = root.querySelector('.shr-box'); els.txt = root.querySelector('.shr-tx'); els.prev = root.querySelector('.shr-pu');
    els.close = root.querySelector('.shr-close'); els.ct = root.querySelector('.shr-ct'); els.cp = root.querySelector('.shr-cp'); els.toast = root.querySelector('.shr-toast'); els.title = root.querySelector('.shr-pt');

    /* partículas de luz no fundo */
    var fx = root.querySelector('.shr-fx'), pts = '';
    for (var q = 0; q < 14; q++) {
      pts += '<i style="--x:' + (4 + Math.round(Math.random() * 92)) + '%;--s:' + (2 + Math.round(Math.random() * 3)) + 'px;--t:' + (7 + Math.round(Math.random() * 7)) + 's;--d:-' + Math.round(Math.random() * 10) + 's;--dx:' + (Math.round(Math.random() * 50) - 25) + 'px"></i>';
    }
    fx.innerHTML = pts;
    var im = root.querySelector('.shr-pm img'); im.addEventListener('error', function () { im.style.display = 'none'; });

    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-x]')) { fecharModal(); return; }
      if (e.target.closest('[data-cp]')) { copy(pageUrl()).then(copiado, function () { toast('Não foi possível copiar. Copie o endereço do navegador.'); }); return; }
      if (e.target.closest('.shr-sh')) { var sh = e.target.closest('.shr-sh'); sh.classList.add('spin'); setTimeout(function () { sh.classList.remove('spin'); }, 500); setTexto(state.i + 1); return; }
      var ig = e.target.closest('[data-ig]'); if (ig) { instaEnviar(ig.dataset.ig); return; }
      var b = e.target.closest('.shr-n'); if (!b) return;
      var id = b.dataset.r;
      if (id === 'native') {
        navigator.share({ title: NOME, text: currentText(), url: pageUrl() }).catch(function () {}); return;
      }
      onRede(REDES.filter(function (r) { return r.id === id; })[0]);
    });
    els.txt.addEventListener('input', autosize);

    /* luz que acompanha o mouse ou o dedo nos ícones */
    var grid = root.querySelector('.shr-grid');
    function luz(e) {
      var b = e.target.closest && e.target.closest('.shr-n'); if (!b) return;
      var r = b.getBoundingClientRect();
      b.style.setProperty('--mx', (e.clientX - r.left) + 'px'); b.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }
    grid.addEventListener('pointermove', luz); grid.addEventListener('pointerdown', luz);

    /* celular: arraste a janela para baixo para fechar */
    var y0 = null, dy = 0, box = els.box;
    function mobile() { return window.matchMedia && matchMedia('(max-width:600px)').matches; }
    box.addEventListener('touchstart', function (e) {
      if (!mobile() || box.scrollTop > 0 || e.target.closest('button,textarea') || e.touches.length !== 1) { y0 = null; return; }
      y0 = e.touches[0].clientY; dy = 0;
    }, { passive: true });
    box.addEventListener('touchmove', function (e) {
      if (y0 === null) return;
      dy = e.touches[0].clientY - y0;
      if (dy <= 0) { dy = 0; box.style.transition = ''; box.style.transform = ''; return; }
      if (e.cancelable) e.preventDefault();
      box.style.transition = 'none'; box.style.transform = 'translateY(' + dy + 'px)';
    }, { passive: false });
    function soltar() {
      if (y0 === null) return;
      var fechar = dy > 110; y0 = null;
      box.style.transition = ''; box.style.transform = '';
      if (fechar) fecharModal();
    }
    box.addEventListener('touchend', soltar); box.addEventListener('touchcancel', soltar);
    document.addEventListener('keydown', function (e) {
      if (els.root.hidden) return;
      if (e.key === 'Escape') { fecharModal(); return; }
      if (e.key === 'Tab') {
        var f = [].slice.call(els.root.querySelectorAll('button,textarea')).filter(function (x) { return !x.disabled && x.offsetParent !== null; });
        if (!f.length) return;
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
  }

  function botoes() {
    /* botão flutuante */
    var fab = document.createElement('button');
    fab.type = 'button'; fab.className = 'shr-fab'; fab.setAttribute('aria-label', 'Compartilhar a Flash Store');
    fab.innerHTML = '<span class="shr-fab-fx" aria-hidden="true"></span><span class="shr-fab-ic">' + ICON.share + '</span><span class="shr-fab-tx">Compartilhar</span>';
    fab.addEventListener('click', abrirModal);
    document.body.appendChild(fab);

    /* celular: mostra o texto por alguns segundos e depois deixa só o ícone;
       volta a mostrar o texto quando a pessoa chega ao topo da página */
    var cel = window.matchMedia && matchMedia('(max-width:760px)');
    if (cel && cel.matches) {
      var t0 = setTimeout(function () { fab.classList.add('mini'); }, 4000), tick = false;
      window.addEventListener('scroll', function () {
        if (tick) return; tick = true;
        requestAnimationFrame(function () {
          tick = false; clearTimeout(t0);
          fab.classList.toggle('mini', window.scrollY > 120);
        });
      }, { passive: true });
    }

    /* pílula no rodapé (ao lado de "Como funciona" e "Sobre nós") */
    var mini = document.querySelector('.fc-mini') || document.querySelector('.ft-mini');
    if (mini) {
      var b = document.createElement('button');
      var novo = mini.classList.contains('fc-mini');
      b.type = 'button'; b.className = novo ? 'fc-link' : 'shr-ft-btn';
      b.innerHTML = novo ? '<span class="fc-tile">' + ICON.share + '</span><span>Compartilhar</span>' : ICON.share + '<span>Compartilhar</span>';
      b.addEventListener('click', abrirModal);
      mini.appendChild(b);
    }
  }

  function init() { build(); botoes(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
