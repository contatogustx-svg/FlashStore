(function () {
  var CFG = window.GUSTX || {};
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('gustx-cart') || '[]'); } catch (e) { cart = []; }
  if (!Array.isArray(cart)) cart = [];
  /* descarta itens antigos que não existem mais na loja */
  cart = cart.filter(function (it) { return it && document.querySelector('.buy[data-id="' + it.id + '"], .opt[data-id="' + it.id + '"]'); });
  var count = document.getElementById('count');
  var cartBtn = document.getElementById('cartBtn');
  var toast = document.getElementById('toast');
  var drawer = document.getElementById('drawer');
  var overlay = document.getElementById('overlay');
  var timer;
  var curView = 'cart';
  var BRAND = {
    netflix: { c: '#e50914', t: 'N' }, disney: { c: '#2f6bff', t: 'D+' }, hbomax: { c: '#7b2cff', t: 'H' },
    spotify: { c: '#1ed760', t: 'S' }, paramount: { c: '#2a8bff', t: 'P+' },
    spotify_1m: { c: '#1ed760', t: 'S' }, spotify_2m: { c: '#1ed760', t: 'S' }, spotify_3m: { c: '#1ed760', t: 'S' }, paramount_tela: { c: '#2a8bff', t: 'P+' }, paramount_conta: { c: '#2a8bff', t: 'P+' },
    netflix_tela: { c: '#e50914', t: 'N' }, netflix_conta: { c: '#e50914', t: 'N' }, disney_tela: { c: '#2f6bff', t: 'D+' }, disney_conta: { c: '#2f6bff', t: 'D+' },
    prime_sem: { c: '#00a8e1', t: 'P' }, prime_com: { c: '#00a8e1', t: 'P' }, hbo_tela: { c: '#7b2cff', t: 'H' }, hbo_conta: { c: '#7b2cff', t: 'H' },
    vivo: { c: '#6a2cb8', t: 'V' }, claro: { c: '#c4242e', t: 'C' }, tim: { c: '#24449a', t: 'T' }
  };
  /* logo mostrada no carrinho para cada produto */
  var LOGO = {
    netflix_tela: ['img/netflix.png', 'netflix'], netflix_conta: ['img/netflix.png', 'netflix'],
    disney_tela: ['img/logodisney.png', 'disney'], disney_conta: ['img/logodisney.png', 'disney'],
    prime_sem: ['img/primevideo.png', 'prime'], prime_com: ['img/primevideo.png', 'prime'],
    hbo_tela: ['img/hbomax.png', 'hbo'], hbo_conta: ['img/hbomax.png', 'hbo'],
    spotify_1m: ['img/spotify.svg', 'spotify'], spotify_2m: ['img/spotify.svg', 'spotify'], spotify_3m: ['img/spotify.svg', 'spotify'],
    paramount_tela: ['img/paramount-plus-logo.svg', 'paramount'], paramount_conta: ['img/paramount-plus-logo.svg', 'paramount'],
    vivo: ['img/vivo.png', 'vivo'], claro: ['img/claro.png', 'claro'], tim: ['img/tim.png', 'tim']
  };
  var WORD = { vivo: 'vivo', claro: 'Claro', tim: 'TIM' };
  var $ = function (id) { return document.getElementById(id); };
  var brl = function (v) { return 'R$ ' + v.toFixed(2).replace('.', ','); };
  var total = function () { return cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0); };

  function say(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('show'); }, 2000);
  }

  function save() { try { localStorage.setItem('gustx-cart', JSON.stringify(cart)); } catch (e) {} }

  function render() {
    var n = cart.reduce(function (s, i) { return s + i.qty; }, 0);
    count.textContent = n;
    var list = $('itemsList');
    list.innerHTML = '';
    cart.forEach(function (it, idx) {
      var br = BRAND[it.id] || { c: '#2f7fe0', t: (it.name || '?').charAt(0) };
      var parts = String(it.name).split(' – ');
      var li = document.createElement('li');
      li.className = 'item';
      var tile = document.createElement('span'); tile.className = 'tile'; tile.style.setProperty('--c', br.c);
      var lg = LOGO[it.id];
      if (lg) {
        tile.classList.add('logo'); tile.dataset.logo = lg[1];
        var im = document.createElement('img'); im.src = lg[0]; im.alt = ''; im.decoding = 'async';
        im.onerror = function () { tile.classList.remove('logo'); tile.classList.add('word', 'w-' + it.id); tile.textContent = WORD[it.id] || br.t; };
        tile.appendChild(im);
      } else {
        tile.classList.add('word', 'w-' + it.id); tile.textContent = WORD[it.id] || br.t;
      }
      li.style.setProperty('--c', br.c);
      var info = document.createElement('div'); info.className = 'info';
      var name = document.createElement('b'); name.textContent = parts[0];
      var kind = document.createElement('small');
      var chip = document.createElement('span'); chip.className = 'chip';
      chip.textContent = it.value ? 'Recarga de ' + brl(it.value) : (it.kind || 'Assinatura mensal');
      kind.appendChild(chip);
      if (it.phone) { var ph = document.createElement('span'); ph.className = 'chip'; ph.textContent = it.phone; kind.appendChild(ph); }
      if (it.value && it.value > it.price) { var off = document.createElement('span'); off.className = 'off'; off.textContent = Math.round((it.value - it.price) / it.value * 100) + '% OFF'; kind.appendChild(off); }
      if (it.qty > 1) { var each = document.createElement('em'); each.textContent = brl(it.price) + ' cada'; kind.appendChild(each); }
      info.append(name, kind);
      var pr = document.createElement('span'); pr.className = 'pr';
      var pv = document.createElement('b'); pv.textContent = brl(it.price * it.qty); pr.appendChild(pv);
      if (it.value && it.value > it.price) { var was = document.createElement('s'); was.textContent = brl(it.value * it.qty); pr.appendChild(was); }
      var q = document.createElement('div'); q.className = 'qty';
      var minus = document.createElement('button'); minus.type = 'button'; minus.textContent = '−'; minus.setAttribute('aria-label', 'Diminuir quantidade');
      var num = document.createElement('span'); num.textContent = it.qty;
      var plus = document.createElement('button'); plus.type = 'button'; plus.textContent = '+'; plus.setAttribute('aria-label', 'Aumentar quantidade');
      var rm = document.createElement('button'); rm.type = 'button'; rm.className = 'rm'; rm.setAttribute('aria-label', 'Remover ' + parts[0]);
      rm.innerHTML = '<svg class="ic"><use href="#i-trash"/></svg>';
      minus.onclick = function () { it.qty = Math.max(1, it.qty - 1); save(); render(); };
      plus.onclick = function () { it.qty = Math.min(10, it.qty + 1); save(); render(); };
      rm.onclick = function () { cart.splice(idx, 1); save(); render(); };
      q.append(minus, num, plus);
      li.append(tile, info, pr, q, rm);
      list.appendChild(li);
    });
    drawer.toggleAttribute('data-empty', cart.length === 0);
    if (curView === 'cart') $('drawerSub').textContent = n === 0 ? 'Nenhum item' : n + (n === 1 ? ' item' : ' itens');
    $('emptyMsg').hidden = cart.length > 0;
    $('cmLink').hidden = cart.length === 0; $('perks').hidden = cart.length === 0;
    var saved = cart.reduce(function (a, i) { return a + (i.value && i.value > i.price ? (i.value - i.price) * i.qty : 0); }, 0);
    $('saveRow').hidden = saved <= 0; $('saveVal').textContent = brl(saved);
    $('toCheckout').disabled = cart.length === 0;
    var t = brl(total());
    $('totalCart').textContent = t; $('totalForm').textContent = t; $('totalPix').textContent = t;
  }

  var SUBS = { auth: 'Conta necessária para pagar', form: 'Confira seus dados para receber o pedido', pix: 'Pague pelo app do seu banco', done: 'Tudo certo!' };
  var TITLES = { cart: 'Meu carrinho', auth: 'Sua conta', form: 'Seus dados', pix: 'Pagamento via Pix', done: 'Pedido' };
  function view(name) {
    curView = name;
    $('viewCart').hidden = name !== 'cart'; $('footCart').hidden = name !== 'cart'; if (name !== 'pix') stopPolling();
    $('viewAuth').hidden = name !== 'auth'; $('viewForm').hidden = name !== 'form'; $('viewPix').hidden = name !== 'pix'; $('viewDone').hidden = name !== 'done';
    $('drawerTitle').textContent = TITLES[name];
    var n = cart.reduce(function (s, i) { return s + i.qty; }, 0);
    $('drawerSub').textContent = name === 'cart' ? (n === 0 ? 'Nenhum item' : n + (n === 1 ? ' item' : ' itens')) : SUBS[name];
    var order = ['cart', 'form', 'pix', 'done'], at = order.indexOf(name === 'auth' ? 'cart' : name);
    drawer.dataset.step = name;
    drawer.querySelectorAll('.stp li').forEach(function (li) {
      var k = order.indexOf(li.dataset.s);
      li.classList.toggle('on', k === at); li.classList.toggle('past', k < at);
    });
  }
  function openDrawer() {
    view('cart'); overlay.hidden = false; drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
    $('drawerClose').focus();
  }
  function closeDrawer() {
    drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true');
    overlay.hidden = true; document.body.classList.remove('lock');
  }
  overlay.addEventListener('click', closeDrawer);
  $('drawerClose').addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });
  drawer.querySelectorAll('[data-close]').forEach(function (a) { a.addEventListener('click', closeDrawer); });
  drawer.querySelectorAll('[data-back]').forEach(function (b) { b.addEventListener('click', function () { view(b.dataset.back); }); });

  document.querySelectorAll('.buy[data-item], .buy[data-multi]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.card, .rsel-panel');
      /* card com opções (ex.: Tela privada / Conta completa): usa a opção marcada */
      var src = btn.hasAttribute('data-multi') ? card.querySelector('.opt.on') : btn;
      if (!src) return;
      var chip = card && card.querySelector('.amt.on');
      /* recarga: o número do celular é conferido antes de ir para o carrinho */
      var R = window.FlashRecarga, phone = '';
      if (chip && R) { if (!R.check()) return; phone = R.phone(); }
      var price = chip ? parseFloat(chip.dataset.p) : parseFloat(src.dataset.price);
      var name = src.dataset.item + (chip ? ' – R$ ' + chip.dataset.v : '');
      var found = cart.filter(function (i) { return i.id === src.dataset.id && i.name === name && (i.phone || '') === phone; })[0];
      if (found) found.qty += 1; else cart.push({ id: src.dataset.id, value: chip ? parseFloat(chip.dataset.v) : null, name: name, kind: src.dataset.kind || '', price: price, qty: 1, phone: phone });
      save(); render();
      cartBtn.classList.remove('bump'); void cartBtn.offsetWidth; cartBtn.classList.add('bump');
      openDrawer();
    });
  });
  cartBtn.addEventListener('click', openDrawer);

  /* ---------- conta: o Pix só é gerado para quem tem conta com e-mail confirmado ---------- */
  function gateState() {
    var A = window.FlashAuth;
    if (!A) return 'missing';
    if (!A.ready) return 'wait';
    if (!A.configured) return 'nocfg';
    if (!A.user) return 'login';
    if (!A.verified) return 'verify';
    return 'ok';
  }
  function fmtPhone(v) {
    var d = String(v || '').replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '').slice(0, 11);
    if (d.length <= 2) return d;
    var cut = d.length > 10 ? 7 : 6;
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, cut) + (d.length > cut ? '-' + d.slice(cut) : '');
  }
  function prefill() {
    var A = window.FlashAuth, p = A && A.profile;
    if (!p) return;
    if (!$('fName').value && p.name) $('fName').value = p.name;
    if (!$('fPhone').value && p.phone) $('fPhone').value = fmtPhone(p.phone);
  }
  /* preenche "Observação" com o número de cada recarga (só se a pessoa não escreveu nada) */
  function fillNote() {
    var n = $('fNote'); if (!n) return;
    if (n.value.trim() && n.dataset.auto !== '1') return;
    var rs = cart.filter(function (i) { return i.value && i.phone; });
    var txt = '';
    if (rs.length === 1) txt = 'Recarga no número ' + rs[0].phone;
    else if (rs.length > 1) txt = rs.map(function (i) { return String(i.name).split(' – ')[0].replace('Recarga ', '') + ' R$' + i.value + ': ' + i.phone; }).join('; ');
    n.value = txt.slice(0, n.maxLength > 0 ? n.maxLength : 120); n.dataset.auto = txt ? '1' : '0';
  }
  if ($('fNote')) $('fNote').addEventListener('input', function () { this.dataset.auto = '0'; });
  function showGate(kind) {
    var A = window.FlashAuth || {};
    var verify = kind === 'verify', nocfg = kind === 'nocfg';
    $('authLogin').hidden = verify || nocfg; $('authReg').hidden = verify || nocfg;
    $('authResend').hidden = !verify; $('authRefresh').hidden = !verify;
    if (verify) {
      $('authTitle').textContent = 'Confirme seu e-mail';
      $('authTxt').textContent = 'Enviamos um link de confirmação para ' + ((A.user && A.user.email) || 'o seu e-mail') + '. Confirme para liberar o pagamento.';
    } else if (nocfg) {
      $('authTitle').textContent = 'Pagamento indisponível';
      $('authTxt').textContent = 'O login ainda não está configurado. Tente novamente em instantes.';
    } else {
      $('authTitle').textContent = 'Entre para gerar o Pix';
      $('authTxt').textContent = 'Seu carrinho fica guardado. Entre ou crie uma conta para continuar com o pagamento.';
    }
    view('auth');
  }
  function goCheckout() {
    var g = gateState();
    if (g === 'missing') { say('Não foi possível carregar o login. Recarregue a página.'); return; }
    if (g === 'wait') { say('Carregando sua conta…'); return; }
    if (g !== 'ok') { showGate(g); return; }
    view('form'); prefill(); fillNote(); $('fName').focus();
  }
  $('toCheckout').addEventListener('click', goCheckout);
  $('authResend').addEventListener('click', function () {
    window.FlashAuth.resend().then(function () { say('E-mail de confirmação reenviado!'); }, function () { say('Não foi possível reenviar agora. Tente em instantes.'); });
  });
  $('authRefresh').addEventListener('click', function () {
    window.FlashAuth.refresh().then(function () {
      if (window.FlashAuth.verified) { say('E-mail confirmado!'); goCheckout(); } else say('Ainda não confirmado. Clique no link do e-mail.');
    }, function () { say('Não foi possível verificar agora.'); });
  });
  /* voltou do login com ?checkout=1: reabre o carrinho no pagamento */
  var pendingCheckout = /[?&]checkout=1/.test(location.search);
  if (pendingCheckout) { try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {} }
  window.addEventListener('flashauth:change', function () {
    var A = window.FlashAuth;
    if (pendingCheckout && A.ready) { pendingCheckout = false; if (cart.length) { openDrawer(); goCheckout(); } }
    if (curView === 'form') { if (gateState() === 'ok') prefill(); else if (gateState() !== 'wait') showGate(gateState()); }
    else if (curView === 'auth' && gateState() === 'ok') { view('form'); prefill(); }
  });

  /* ---------- Pix via gateway (backend no Cloudflare) ---------- */
  var API = (CFG.apiBase || '') + '/api';
  var pollTimer = null, currentOrder = null;

  function stopPolling() { clearInterval(pollTimer); pollTimer = null; }

  function setStatus(kind, txt) {
    var box = $('payStatus');
    box.className = 'status ' + kind;
    $('payStatusTxt').textContent = txt;
  }

  function startPolling(orderId) {
    stopPolling();
    var tries = 0;
    pollTimer = setInterval(function () {
      tries++;
      if (tries > 450) { stopPolling(); setStatus('bad', 'Tempo esgotado. Se já pagou, fale com o suporte.'); return; }
      fetch(API + '/status?id=' + encodeURIComponent(orderId))
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (d.status === 'paid') {
            stopPolling(); cart = []; save(); render(); view('done');
          } else if (d.status === 'expired' || d.status === 'canceled') {
            stopPolling(); setStatus('bad', 'Este Pix expirou. Volte e gere um novo.');
          }
        })
        .catch(function () { /* tenta de novo no próximo ciclo */ });
    }, 4000);
  }

  function showPix(d) {
    currentOrder = d.orderId;
    $('pixCode').value = d.pixCode || '';
    var box = $('qrBox');
    box.innerHTML = '';
    if (d.qrImage) {
      var img = document.createElement('img');
      img.alt = 'QR Code Pix'; img.style.cssText = 'display:block;width:100%;height:auto';
      img.src = d.qrImage.indexOf('data:') === 0 ? d.qrImage : 'data:image/png;base64,' + d.qrImage;
      box.appendChild(img);
    } else if (d.pixCode && window.qrcode) {
      try { var qr = qrcode(0, 'M'); qr.addData(d.pixCode); qr.make(); box.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); }
      catch (err) { box.textContent = 'Use o copia e cola abaixo.'; }
    }
    setStatus('wait', 'Aguardando pagamento…');
    view('pix');
    startPolling(d.orderId);
  }

  $('viewForm').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!cart.length) return;
    var err = $('formErr'), btn = $('genBtn');
    err.hidden = true;
    btn.disabled = true; btn.textContent = 'Gerando Pix…';
    var body = {
      items: cart.map(function (i) { return { id: i.id, qty: i.qty, value: i.value }; }),
      customer: { name: $('fName').value.trim(), phone: $('fPhone').value.trim(), note: $('fNote').value.trim() }
    };
    var A = window.FlashAuth;
    (A ? A.getToken() : Promise.resolve(null))
      .then(function (token) {
        if (!token) throw new Error('Entre na sua conta para gerar o Pix.');
        return fetch(API + '/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token }, body: JSON.stringify(body) });
      })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.d.pixCode) throw new Error(res.d.error || 'Não foi possível gerar o Pix agora. Tente novamente em instantes.');
        showPix(res.d);
      })
      .catch(function (ex) {
        err.textContent = ex.message === 'Failed to fetch' ? 'Sem conexão com o servidor. Tente novamente.' : ex.message;
        err.hidden = false;
      })
      .then(function () { btn.disabled = false; btn.textContent = 'Gerar Pix'; });
  });

  $('doneBtn').addEventListener('click', function () { closeDrawer(); });

  $('copyPix').addEventListener('click', function () {
    var ta = $('pixCode');
    var done = function () { say('Código Pix copiado!'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(ta.value).then(done, function () { ta.select(); document.execCommand('copy'); done(); });
    } else { ta.select(); document.execCommand('copy'); done(); }
  });

  render();

  /* abas com rotas reais: /, /recargas, /streamings, /minha-conta, /suporte */
  var TABS = ['inicio', 'recargas', 'streamings', 'conta', 'suporte'];
  var PATH = { inicio: '/', recargas: '/recargas', streamings: '/streamings', conta: '/minha-conta', suporte: '/suporte' };
  var TITLE = { inicio: document.title, recargas: 'Recargas de Celular | Flash Store', streamings: 'Streamings | Flash Store', conta: 'Minha Conta | Flash Store', suporte: 'Suporte | Flash Store' };
  var panels = document.querySelectorAll('[data-tabs]');
  var navLinks = document.querySelectorAll('nav a');
  var current = null;

  function pathTab() {
    var p = location.pathname.replace(/\/index\.html$/, '/').replace(/(.)\/+$/, '$1');
    for (var i = 0; i < TABS.length; i++) if (PATH[TABS[i]] === p) return TABS[i];
    return null;
  }
  function hashTab() {
    var h = location.hash.slice(1);
    return TABS.indexOf(h) >= 0 ? h : null;
  }
  function linkTab(href) {
    if (!href) return null;
    if (href.charAt(0) === '#') return TABS.indexOf(href.slice(1)) >= 0 ? href.slice(1) : null;
    for (var i = 0; i < TABS.length; i++) if (PATH[TABS[i]] === href) return TABS[i];
    return null;
  }

  function showTab(name) {
    if (TABS.indexOf(name) < 0) name = 'inicio';
    current = name;
    document.body.dataset.tab = name;
    document.title = TITLE[name];
    panels.forEach(function (el) {
      el.hidden = el.dataset.tabs.split(' ').indexOf(name) < 0;
    });
    navLinks.forEach(function (a) {
      var on = linkTab(a.getAttribute('href')) === name;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
  }

  /* troca de aba: muda o endereço sem recarregar a página (o botão voltar funciona) */
  function go(name, replace) {
    var url = PATH[name] + location.search;
    if (name === current && location.pathname + location.search === url && !location.hash) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    try { history[replace ? 'replaceState' : 'pushState'](null, '', url); } catch (e) {}
    showTab(name);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    if (a.hasAttribute('data-soon') && a.getAttribute('href').charAt(0) === '#') { e.preventDefault(); say('Em breve!'); return; }
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (a.target && a.target !== '_self')) return;
    var name = linkTab(a.getAttribute('href'));
    if (name) { e.preventDefault(); go(name, false); }
  });

  /* botão voltar/avançar do navegador */
  window.addEventListener('popstate', function () { showTab(pathTab() || hashTab() || 'inicio'); });
  /* endereço antigo com # (ex.: /#recargas) vira /recargas */
  window.addEventListener('hashchange', function () { var t = hashTab(); if (t) go(t, true); });

  var first = pathTab() || 'inicio', legacy = hashTab();
  if (legacy && first === 'inicio') { first = legacy; try { history.replaceState(null, '', PATH[legacy] + location.search); } catch (e) {} }
  showTab(first);
})();

/* valores da recarga, efeito de entrada e barra ao rolar */
(function () {
  function money(n) { return 'R$ ' + Number(n).toFixed(2).replace('.', ','); }
  function moneyHTML(n) { var q = Number(n).toFixed(2).split('.'); return '<i class="cur">R$</i><span class="int">' + q[0] + '</span><span class="dec">,' + q[1] + '</span>'; }
  document.querySelectorAll('.amts').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var b = e.target.closest('.amt');
      if (!b) return;
      g.querySelectorAll('.amt').forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
      var scope = g.closest('.rsel-panel') || g.parentNode;
      var box = scope.querySelector('.price-box');
      if (!box || !b.dataset.p) return;
      var v = Number(b.dataset.v), p = Number(b.dataset.p);
      var cred = scope.querySelector('.rsel-cred'); if (cred) cred.textContent = 'R$ ' + v;
      box.querySelector('.pb-main b').innerHTML = moneyHTML(p);
      box.querySelector('.pb-side s').textContent = money(v);
      box.querySelector('.pb-side em').textContent = Math.round((v - p) / v * 100) + '% OFF';
      var sv = box.querySelector('.pb-save b'); if (sv) sv.textContent = money(v - p);
      box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
    });
  });

  document.querySelectorAll('.opts').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var b = e.target.closest('.opt');
      if (!b) return;
      g.querySelectorAll('.opt').forEach(function (x) {
        x.classList.toggle('on', x === b);
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
    });
  });

  var header = document.querySelector('header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 12); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var els = document.querySelectorAll('.card, .step, .panel');
  els.forEach(function (el, i) { el.classList.add('reveal'); el.style.setProperty('--d', (i % 6) * 60 + 'ms'); });
  if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  els.forEach(function (el) { io.observe(el); });
})();

/* carrossel de banners (troca sozinho) e botão do grupo */
(function () {
  var CFG = window.GUSTX || {};
  if (CFG.grupo) document.querySelectorAll('[data-grupo]').forEach(function (g) { g.href = CFG.grupo; g.target = '_blank'; g.rel = 'noopener'; g.removeAttribute('data-soon'); });

  var car = document.getElementById('car');
  if (!car) return;
  var slides = [].slice.call(car.querySelectorAll('.slide'));
  var dotsBox = document.getElementById('carDots');
  var i = 0, timer = null, x0 = null;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  slides.forEach(function (s, n) {
    var d = document.createElement('button');
    d.type = 'button'; d.setAttribute('aria-label', 'Ir para o banner ' + (n + 1));
    d.onclick = function () { go(n); play(); };
    dotsBox.appendChild(d);
  });
  var dots = [].slice.call(dotsBox.children);

  function go(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('on', k === i); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
    dots.forEach(function (d, k) { d.classList.toggle('on', k === i); });
    var img = slides[i].querySelector('img'); if (img) img.loading = 'eager';
  }
  function stop() { clearInterval(timer); timer = null; }
  function play() { stop(); if (still || slides.length < 2) return; timer = setInterval(function () { go(i + 1); }, 5000); }

  car.querySelector('.prev').onclick = function () { go(i - 1); play(); };
  car.querySelector('.next').onclick = function () { go(i + 1); play(); };
  car.addEventListener('mouseenter', stop);
  car.addEventListener('mouseleave', play);
  car.addEventListener('focusin', stop);
  car.addEventListener('focusout', play);
  car.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; stop(); }, { passive: true });
  car.addEventListener('touchend', function (e) {
    if (x0 !== null) { var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); }
    x0 = null; play();
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else play(); });

  go(0); play();
})();

/* destaque do início: troca de streaming sozinho */
(function () {
  var hero = document.querySelector('.hero');
  var grid = hero && hero.querySelector('.hero-grid');
  if (!grid) return;
  var DATA = [
    { id: 'netflix_tela', a: 'Netflix',   b: '4K',      sub: 'por um preço imperdível!',        logo: 'Netflix', img: 'img/netflix.png', price: 'R$ 9,88', c: '#c8101c', li: ['Filmes e séries de lançamentos', 'Qualidade 4K Ultra HD', 'Acesso em todos os dispositivos'] },
    { id: 'disney_tela', a: 'Disney',    b: 'Plus',    sub: 'diversão para toda a família!',    logo: 'Disney+', img: 'img/logodisney.png', price: 'R$ 8,79', c: '#3b7bff', li: ['Disney, Pixar, Marvel e Star Wars', 'Filmes e séries para todas as idades', 'Acesso em todos os dispositivos'] },
    { id: 'prime_com', a: 'Prime',     b: 'Vídeo',   sub: 'filmes e séries para maratonar!',   logo: 'Prime Video', img: 'img/primevideo.png', price: 'R$ 4,68', c: '#2db8ee', li: ['Filmes, séries e Originais Prime', 'Opção sem anúncios disponível', 'Acesso em todos os dispositivos'] },
    { id: 'hbo_tela', a: 'HBO',       b: 'Max',     sub: 'séries e filmes de tirar o fôlego!', logo: 'HBO Max', img: 'img/hbomax.png', price: 'R$ 6,68', c: '#8a4dff', li: ['Séries originais e lançamentos', 'Filmes e documentários', 'Acesso em todos os dispositivos'] },
    { id: 'spotify_1m', a: 'Spotify',   b: 'Premium', sub: 'sua música, sem interrupções!',    logo: 'Spotify', img: 'img/spotify.svg', price: 'R$ 6,00', c: '#1ed760', li: ['Músicas sem anúncios', 'Ouça offline, onde quiser', 'Acesso em todos os dispositivos'] },
    { id: 'paramount_tela', a: 'Paramount', b: 'Plus',    sub: 'filmes e séries para maratonar!',  logo: 'Paramount+', img: 'img/paramount-plus-logo.svg', price: 'R$ 6,00', c: '#4a9bff', li: ['Filmes, séries e lançamentos', 'Conteúdo para toda a família', 'Acesso em todos os dispositivos'] }
  ];
  var title = document.getElementById('heroTitle'), sub = document.getElementById('heroSub'), list = document.getElementById('heroChecks');
  var price = document.getElementById('heroPrice'), logo = document.getElementById('heroLogo'), img = document.getElementById('heroImg');
  var cta = document.getElementById('heroCta'), dotsBox = document.getElementById('heroDots');
  var i = 0, timer = null, busy = false, x0 = null, y0 = null;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CHECK = '<svg class="ic"><use href="#i-check"/></svg>';

  DATA.forEach(function (d, n) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('aria-label', 'Ver ' + d.a + ' ' + d.b);
    b.onclick = function () { go(n); play(); };
    dotsBox.appendChild(b);
  });
  var dots = [].slice.call(dotsBox.children);

  function apply(n) {
    var d = DATA[n]; i = n;
    hero.style.setProperty('--brand', d.c);
    title.textContent = d.a + ' ';
    var g = document.createElement('span'); g.className = 'grad'; g.textContent = d.b; title.appendChild(g);
    sub.textContent = d.sub;
    list.innerHTML = '';
    d.li.forEach(function (t) { var li = document.createElement('li'); li.innerHTML = CHECK; li.appendChild(document.createTextNode(t)); list.appendChild(li); });
    price.textContent = d.price; if (show) show.setAttribute('data-fx', FX[d.id] || ''); showLogo(d); replay();
    cta.setAttribute('data-id', d.id);
    dots.forEach(function (x, k) { x.classList.toggle('on', k === n); });
  }
  /* reinicia a animação de entrada da logo (e da faixa de benefícios) */
  var show = hero.querySelector('.show');
  function replay() {
    if (!show || still) return;
    show.classList.remove('enter'); void show.offsetWidth; show.classList.add('enter');
  }
  /* efeitos de fundo do painel: cada marca tem o seu (equalizador, estrelas, feixes...) */
  var FX = { netflix_tela: 'netflix', disney_tela: 'disney', prime_com: 'prime', hbo_tela: 'hbo', spotify_1m: 'spotify', paramount_tela: 'paramount' };
  function R(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  (function buildFx() {
    var panel = show && show.querySelector('.brand');
    if (!panel) return;
    var h = '', k;
    h += '<div class="fx-eq">';
    for (k = 0; k < 32; k++) h += '<i style="--lo:' + (0.12 + R(k) * 0.2).toFixed(2) + ';--hi:' + (0.45 + R(k + 40) * 0.55).toFixed(2) + ';--d:' + (0.55 + R(k + 80) * 0.7).toFixed(2) + 's;--dl:-' + (R(k + 120) * 2).toFixed(2) + 's"></i>';
    h += '</div><div class="fx-beams">';
    for (k = 0; k < 9; k++) h += '<i style="--x:' + (4 + k * 11 + R(k + 7) * 6).toFixed(1) + '%;--w:' + (10 + R(k + 17) * 26).toFixed(0) + 'px;--d:' + (4.5 + R(k + 27) * 3).toFixed(1) + 's;--dl:-' + (R(k + 37) * 6).toFixed(1) + 's"></i>';
    h += '</div><div class="fx-stars">';
    for (k = 0; k < 26; k++) h += '<i' + (k % 6 === 0 ? ' class="big"' : '') + ' style="left:' + (R(k + 3) * 96 + 2).toFixed(1) + '%;top:' + (R(k + 53) * 92 + 3).toFixed(1) + '%;--s:' + (2 + R(k + 13) * 2.6).toFixed(1) + 'px;--d:' + (2.2 + R(k + 23) * 3).toFixed(1) + 's;--dl:-' + (R(k + 33) * 5).toFixed(1) + 's"></i>';
    h += '<span class="fx-comet"></span></div>';
    h += '<div class="fx-swoosh"><svg viewBox="0 0 200 60" preserveAspectRatio="none"><path class="base" d="M6 8 Q100 66 194 8" pathLength="100"/><path class="run" d="M6 8 Q100 66 194 8" pathLength="100"/></svg></div>';
    h += '<div class="fx-static"></div><div class="fx-rays"></div>';
    var fx = document.createElement('div');
    fx.className = 'fx'; fx.setAttribute('aria-hidden', 'true'); fx.innerHTML = h;
    panel.insertBefore(fx, panel.firstChild);
  })();
  /* inclinação 3D + reflexo que seguem o mouse (só computador) */
  if (show && !still && window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var raf = 0, px = 0.5, py = 0.5;
    function paint() {
      raf = 0;
      show.style.setProperty('--ry', ((px - 0.5) * 12).toFixed(2) + 'deg');
      show.style.setProperty('--rx', ((0.5 - py) * 9).toFixed(2) + 'deg');
      show.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      show.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    }
    show.addEventListener('pointermove', function (e) {
      var r = show.getBoundingClientRect();
      px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      show.classList.add('tilt');
      if (!raf) raf = requestAnimationFrame(paint);
    });
    show.addEventListener('pointerleave', function () {
      show.classList.remove('tilt'); px = 0.5; py = 0.5;
      if (!raf) raf = requestAnimationFrame(paint);
    });
  }
  /* mostra a imagem da logo, se o arquivo existir; senão, mostra o nome */
  function showLogo(d) {
    var ok = loaded[d.img] === true;
    logo.textContent = d.logo; logo.hidden = ok; img.hidden = !ok;
    if (ok) img.src = d.img; else img.removeAttribute('src');
  }
  function go(n) {
    n = (n + DATA.length) % DATA.length;
    if (n === i || busy) return;
    if (still) { apply(n); return; }
    busy = true; grid.classList.add('swap');
    setTimeout(function () { apply(n); grid.classList.remove('swap'); busy = false; }, 380);
  }
  function stop() { clearInterval(timer); timer = null; }
  function play() { stop(); if (still) return; timer = setInterval(function () { go(i + 1); }, 6000); }

  /* "Assinar agora" coloca o streaming que está na tela no carrinho */
  cta.addEventListener('click', function (e) {
    var id = cta.getAttribute('data-id');
    var opt = document.querySelector('.opt[data-id="' + id + '"]');
    var btn = opt ? opt.closest('.card').querySelector('.buy') : document.querySelector('.buy[data-id="' + id + '"]');
    if (btn) { e.preventDefault(); e.stopPropagation(); if (opt) opt.click(); btn.click(); }
  });
  hero.addEventListener('mouseenter', stop);
  hero.addEventListener('mouseleave', play);
  hero.addEventListener('focusin', stop);
  hero.addEventListener('focusout', play);
  hero.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; stop(); }, { passive: true });
  hero.addEventListener('touchend', function (e) {
    if (x0 !== null) {
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(i + (dx < 0 ? 1 : -1));
    }
    x0 = null; play();
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else play(); });

  var loaded = {};
  DATA.forEach(function (d) {
    var pre = new Image();
    pre.onload = function () { loaded[d.img] = true; if (DATA[i] === d) showLogo(d); };
    pre.src = d.img;
  });

  apply(0); play();
})();

/* carrossel automático dos streamings */
(function () {
  var rail = document.getElementById('streamRail');
  if (!rail) return;
  var wrap = rail.parentNode, dotsBox = document.getElementById('railDots');
  var cards = [].slice.call(rail.children);
  var prev = wrap.querySelector('.prev'), next = wrap.querySelector('.next');
  var timer = null, paused = false, visible = false, DELAY = 3500;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function step() { return cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : rail.clientWidth; }
  function perView() { return Math.max(1, Math.round(rail.clientWidth / step())); }
  function pages() { return Math.max(1, cards.length - perView() + 1); }
  function index() { return Math.round(rail.scrollLeft / step()); }
  function go(i) { rail.scrollTo({ left: i * step(), behavior: reduce ? 'auto' : 'smooth' }); }
  function advance(dir) {
    var max = pages() - 1, i = index() + dir;
    if (i > max) i = 0; else if (i < 0) i = max;
    go(i);
  }

  function buildDots() {
    dotsBox.innerHTML = '';
    for (var n = 0; n < pages(); n++) {
      (function (n) {
        var b = document.createElement('button');
        b.type = 'button'; b.setAttribute('aria-label', 'Ir para o item ' + (n + 1));
        b.addEventListener('click', function () { go(n); restart(); });
        dotsBox.appendChild(b);
      })(n);
    }
    mark();
  }
  function mark() {
    var cur = Math.min(index(), pages() - 1);
    [].forEach.call(dotsBox.children, function (b, n) { b.classList.toggle('on', n === cur); });
  }

  function stop() { clearInterval(timer); timer = null; }
  function play() { stop(); if (reduce || paused || !visible || document.hidden) return; timer = setInterval(function () { advance(1); }, DELAY); }
  function restart() { play(); }

  prev.addEventListener('click', function () { advance(-1); restart(); });
  next.addEventListener('click', function () { advance(1); restart(); });
  rail.addEventListener('scroll', mark, { passive: true });
  wrap.addEventListener('mouseenter', function () { paused = true; stop(); });
  wrap.addEventListener('mouseleave', function () { paused = false; play(); });
  wrap.addEventListener('focusin', function () { paused = true; stop(); });
  wrap.addEventListener('focusout', function () { paused = false; play(); });
  rail.addEventListener('touchstart', function () { paused = true; stop(); }, { passive: true });
  rail.addEventListener('touchend', function () { setTimeout(function () { paused = false; play(); }, 4000); }, { passive: true });
  document.addEventListener('visibilitychange', play);
  window.addEventListener('resize', function () { buildDots(); });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; play(); }, { threshold: 0.25 }).observe(wrap);
  } else { visible = true; }
  buildDots(); play();
})();


/* logos dos planos e das recargas: carregam logo de cara e nunca ficam sumidas */
(function () {
  var SEL = '.card .lg img, .cats .mini img, .rt-lg img, .item .tile img';
  var URLS = ['vivo.png', 'claro.png', 'tim.png', 'netflix.png', 'netflix-branco.png', 'logodisney.png', 'primevideo.png', 'hbomax.png', 'spotify.svg', 'paramount-plus-logo.svg'];

  /* 1) baixa e decodifica todas as logos de uma vez, antes do usuário rolar até elas */
  URLS.forEach(function (n) {
    var im = new Image();
    im.decoding = 'async';
    im.src = 'img/' + n;
    if (im.decode) im.decode().catch(function () {});
  });

  function isSvg(im) { return /\.svg(\?|$)/.test(im.getAttribute('src') || ''); }
  function broken(im) { return im.complete && im.naturalWidth === 0 && !isSvg(im); }
  function reload(im) {
    var t = +im.dataset.tries || 0;
    if (t >= 2) return;
    im.dataset.tries = t + 1;
    im.src = (im.getAttribute('src') || '').split('?')[0] + '?r=' + Date.now();
  }

  /* 2) nada de lazy nas logos; se alguma falhou ou foi descartada pelo navegador, recarrega */
  function check() {
    [].forEach.call(document.querySelectorAll(SEL), function (im) {
      if (im.loading !== 'eager') im.loading = 'eager';
      if (broken(im)) reload(im);
    });
  }
  check();
  window.addEventListener('load', check);
  window.addEventListener('pageshow', check);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
  var rail = document.getElementById('streamRail');
  if (rail) rail.addEventListener('scroll', (function () { var t; return function () { clearTimeout(t); t = setTimeout(check, 250); }; })(), { passive: true });
})();


/* bordas brilhantes no celular: giram só nos cards visíveis e pausam durante a rolagem */
(function () {
  if (!window.matchMedia || !('IntersectionObserver' in window)) return;
  var root = document.documentElement;
  root.classList.add('glow-ctl');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle('glow-on', e.isIntersecting); });
  }, { threshold: 0.15 });
  [].forEach.call(document.querySelectorAll('#recargas .card, #streamings .card'), function (c) { io.observe(c); });
  var t;
  function scrolling() {
    root.classList.add('is-scrolling');
    clearTimeout(t);
    t = setTimeout(function () { root.classList.remove('is-scrolling'); }, 160);
  }
  window.addEventListener('scroll', scrolling, { passive: true });
  [].forEach.call(document.querySelectorAll('#streamRail, #recargas .g3'), function (el) {
    el.addEventListener('scroll', scrolling, { passive: true });
  });
})();

/* rodapé: ano automático, "aberto agora" (horário de Rio Branco/AC) e voltar ao topo */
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
})();

/* streamings: seletor de planos (alternador + preço em destaque).
   Monta o visual por cima das opções .opt, que continuam mandando em tudo. */
(function () {
  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  function txt(root, sel) { var n = root.querySelector(sel); return n ? n.textContent.trim() : ''; }
  function money(n) { return n.toFixed(2).replace('.', ','); }

  document.querySelectorAll('.card.s.multi').forEach(function (card) {
    var opts = card.querySelector('.opts');
    var items = opts ? Array.prototype.slice.call(opts.querySelectorAll('.opt')) : [];
    if (items.length < 2) return;

    var plan = el('div', 'plan');
    var seg = el('div', 'seg');
    seg.setAttribute('role', 'radiogroup');
    seg.setAttribute('aria-label', opts.getAttribute('aria-label') || 'Escolha seu plano');
    seg.style.setProperty('--n', items.length);
    var pp = el('div', 'pp'); pp.setAttribute('aria-live', 'polite');
    var main = el('div', 'pp-main'), tags = el('div', 'pp-tags');
    pp.appendChild(main); pp.appendChild(tags);

    var btns = items.map(function (o, k) {
      var b = el('button', 'seg-b', txt(o, '.o-txt b'));
      b.type = 'button'; b.setAttribute('role', 'radio');
      b.addEventListener('click', function () { o.click(); });
      b.addEventListener('keydown', function (e) {
        var d = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var n = (k + d + items.length) % items.length;
        items[n].click(); btns[n].focus();
      });
      seg.appendChild(b);
      return b;
    });

    /* Spotify: "1 mês / 2 meses / 3 meses" => mostra o equivalente por mês e a economia */
    var months = items.map(function (o) { var m = /^(\d+)\s*m[eê]s/i.exec(txt(o, '.o-txt b')); return m ? +m[1] : 0; });
    var byMonths = months.every(function (m) { return m > 0; });
    var base = byMonths ? parseFloat(items[months.indexOf(Math.min.apply(null, months))].getAttribute('data-price')) / Math.min.apply(null, months) : 0;

    var last = -1;
    function render() {
      var idx = items.findIndex(function (o) { return o.classList.contains('on'); });
      if (idx < 0) idx = 0;
      seg.style.setProperty('--i', idx);
      btns.forEach(function (b, k) { b.setAttribute('aria-checked', k === idx ? 'true' : 'false'); b.tabIndex = k === idx ? 0 : -1; });

      var o = items[idx], price = parseFloat(o.getAttribute('data-price'));
      main.textContent = '';
      main.appendChild(el('span', 'pp-cur', txt(o, '.cur') || 'R$'));
      main.appendChild(el('span', 'pp-int', txt(o, '.int')));
      main.appendChild(el('span', 'pp-dec', txt(o, '.dec')));
      var per = txt(o, '.o-per'); if (per) main.appendChild(el('span', 'pp-per', per));

      tags.textContent = '';
      var sub = txt(o, '.o-txt i');
      if (sub) tags.appendChild(el('span', 'pp-tag', sub));
      if (byMonths && !isNaN(price)) {
        var n = months[idx];
        if (n === 1) tags.appendChild(el('span', 'pp-tag', 'Acesso por 1 mês'));
        else {
          tags.appendChild(el('span', 'pp-tag', 'R$ ' + money(price / n) + '/mês'));
          var save = base * n - price;
          if (save > 0.005) tags.appendChild(el('span', 'pp-tag save', 'Economiza R$ ' + money(save)));
        }
      }
      if (last !== -1 && last !== idx) { pp.classList.remove('swap'); void pp.offsetWidth; pp.classList.add('swap'); }
      last = idx;
    }

    plan.appendChild(seg); plan.appendChild(pp);
    opts.parentNode.insertBefore(plan, opts);
    card.classList.add('has-plan');
    render();

    /* qualquer troca de .on (clique, carrossel do topo, carrinho) atualiza o visual */
    var mo = new MutationObserver(render);
    items.forEach(function (o) { mo.observe(o, { attributes: true, attributeFilter: ['class'] }); });
  });
})();

/* destaque: os pontinhos viram abas com o nome do streaming */
(function () {
  var box = document.getElementById('heroDots');
  if (!box) return;
  [].forEach.call(box.children, function (b) {
    var t = (b.getAttribute('aria-label') || '').replace(/^Ver\s+/, '').split(' ')[0];
    if (t) b.textContent = t;
  });
  /* no celular, se as abas não cabem, mantém a ativa no meio (sem rolar a página) */
  function center() {
    if (box.scrollWidth <= box.clientWidth + 1) return;
    var on = box.querySelector('button.on');
    if (on) box.scrollTo({ left: on.offsetLeft - (box.clientWidth - on.offsetWidth) / 2, behavior: 'smooth' });
  }
  new MutationObserver(center).observe(box, { attributes: true, attributeFilter: ['class'], subtree: true });
})();


/* guarda as logos no aparelho (sw.js): recarregar a página não precisa baixar de novo */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
}

/* animação do botão do carrinho quando a quantidade aumenta */
(function () {
    var btn = document.getElementById('cartBtn');
    var count = document.getElementById('count');
    if (!btn || !count || !window.MutationObserver) return;
    var last = Number(count.textContent) || 0;
    new MutationObserver(function () {
        var now = Number(count.textContent) || 0;
        if (now > last) {
            btn.classList.remove('bump');
            void btn.offsetWidth; // reinicia a animação
            btn.classList.add('bump');
        }
        last = now;
    }).observe(count, { childList: true, characterData: true, subtree: true });
    btn.addEventListener('animationend', function (e) {
        if (e.animationName === 'cart-bump') btn.classList.remove('bump');
    });
})();

/* seletor único de recargas: abas de operadora, número do celular e validação */
(function () {
  var root = document.getElementById('rsel');
  if (!root) return;
  var REQUIRE_PHONE = true; /* false = número opcional (como era antes, só na observação do pedido) */
  var KEY = 'fs-recarga-phone';
  var tabs = [].slice.call(root.querySelectorAll('.rsel-tab'));
  var panels = [].slice.call(root.querySelectorAll('.rsel-panel'));
  var input = document.getElementById('rPhone');
  var msg = document.getElementById('rPhoneMsg');

  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('on', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (p) { p.hidden = p.id !== 'rp-' + tab.dataset.op; });
    root.dataset.op = tab.dataset.op;
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, j = -1;
      if (k === 'ArrowRight' || k === 'ArrowDown') j = (i + 1) % tabs.length;
      else if (k === 'ArrowLeft' || k === 'ArrowUp') j = (i + tabs.length - 1) % tabs.length;
      else if (k === 'Home') j = 0; else if (k === 'End') j = tabs.length - 1;
      if (j < 0) return;
      e.preventDefault(); select(tabs[j], true);
    });
  });
  select(tabs[0]);

  function digits(v) { return String(v || '').replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '').slice(0, 11); }
  function fmt(v) {
    var d = digits(v);
    if (d.length <= 2) return d ? '(' + d : '';
    var cut = d.length > 10 ? 7 : 6;
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, cut) + (d.length > cut ? '-' + d.slice(cut) : '');
  }
  function valid() { var d = digits(input.value); return d.length >= 10 && /^[1-9][1-9]/.test(d); }
  function clearErr() { input.classList.remove('bad'); input.removeAttribute('aria-invalid'); msg.hidden = true; }
  function showErr(t) { msg.textContent = t; msg.hidden = false; input.classList.add('bad'); input.setAttribute('aria-invalid', 'true'); }

  try { var saved = localStorage.getItem(KEY); if (saved) input.value = fmt(saved); } catch (e) {}
  input.addEventListener('input', function () {
    input.value = fmt(input.value); clearErr();
    try { localStorage.setItem(KEY, digits(input.value)); } catch (e) {}
  });

  window.FlashRecarga = {
    phone: function () { return valid() ? fmt(input.value) : ''; },
    check: function () {
      if (!REQUIRE_PHONE && !input.value.trim()) return true;
      if (valid()) { clearErr(); return true; }
      showErr(input.value.trim() ? 'Confira o número: informe DDD + celular, ex.: (68) 99999-9999.' : 'Informe o número com DDD que vai receber a recarga.');
      input.focus(); return false;
    }
  };
})();
