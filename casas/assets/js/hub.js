/* Página de casas disponíveis. Lê config.js e monta a lista. */
(function (raiz) {
  'use strict';

  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  var SETA = '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"></path><path d="M8.6 7H17v8.4"></path></svg>';
  var ZAP = '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.9L3.6 20.4l4.1-1.1A8.5 8.5 0 1 0 12 3.5Z"></path><path d="M9.1 8.5c.3-.3.8-.3 1 .1l.7 1.4c.1.3.1.6-.1.8l-.5.6c.5 1 1.3 1.8 2.4 2.4l.6-.5c.2-.2.5-.2.8-.1l1.4.7c.4.2.4.7.1 1-.6.7-1.5 1-2.4.8-2.6-.6-4.6-2.6-5.2-5.1-.2-.9.1-1.6.7-2.1Z" fill="currentColor" stroke="none"></path></svg>';
  var INSTA = '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.6" y="3.6" width="16.8" height="16.8" rx="5"></rect><circle cx="12" cy="12" r="3.9"></circle><path d="M17 7h.01"></path></svg>';

  function logo(m) {
    var l = m.horizontal;
    return '<svg class="logo" viewBox="0 0 ' + l.w + ' 72" role="img" aria-label="Casa+">' +
      '<g transform="translate(' + l.sx + ' ' + l.sy + ') scale(' + l.ss + ')"><path d="' + m.simbolo + '"></path></g>' +
      '<path d="' + l.letras.join('') + '"></path></svg>';
  }

  /* "220 mil" vira 220000, "1,2 milhão" vira 1200000. Serve para ordenar e achar a faixa. */
  function preco(t) {
    var s = String(t).toLowerCase();
    var n = parseFloat(s.replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, '')) || 0;
    if (/milh/.test(s)) return n * 1000000;
    if (/mil/.test(s)) return n * 1000;
    return n;
  }

  /* Faixa do Minha Casa Minha Vida pelo teto de valor do imóvel (faixas de Palmas).
     Para trocar à mão, preencha "faixa" no bloco da casa em config.js. */
  function faixa(c) {
    if (c.faixa === '' || c.faixa === false) return '';
    if (c.faixa) return c.faixa;
    var v = preco(c.aPartirDe);
    if (!v) return '';
    if (v <= 255000) return 'Faixas 1 e 2';
    if (v <= 400000) return 'Faixa 3';
    if (v <= 600000) return 'Faixa 4';
    return '';
  }

  /* Do mais barato para o mais caro, seja qual for a ordem em config.js. */
  function ordenar(casas) {
    return casas.map(function (c, i) { return { c: c, i: i, v: preco(c.aPartirDe) || Infinity }; })
      .sort(function (a, b) { return a.v - b.v || a.i - b.i; })
      .map(function (x) { return x.c; });
  }

  function cartao(c, ordem) {
    var f = faixa(c);
    /* Aberto direto do computador, sem servidor, a pasta precisa do index.html no link. */
    var local = typeof location !== 'undefined' && location.protocol === 'file:';
    return '<a class="casa" href="' + esc(c.link) + (local ? 'index.html' : '') + '" aria-label="' + esc(c.nome.join(' ')) + ': ver apresentação">' +
      '<div class="casa__foto"><img src="' + c.imagem + '" alt="' + esc(c.alt) + '" width="1200" height="900"' + (ordem ? ' loading="lazy"' : ' fetchpriority="high"') + ' decoding="async">' +
        (c.situacao ? '<span class="casa__situacao' + (c.pronta ? ' casa__situacao--pronta' : '') + '">' + esc(c.situacao) + '</span>' : '') +
        (f ? '<span class="casa__faixa"><abbr title="Minha Casa Minha Vida">MCMV</abbr> ' + esc(f) + '</span>' : '') +
        '</div>' +
      '<div class="casa__corpo">' +
        '<h2 class="casa__nome">' + c.nome.map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('') + '</h2>' +
        '<ul class="casa__dados">' + c.dados.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' +
        '<div class="casa__rodape">' +
          '<p class="casa__valor"><span>A partir de</span><strong><small>R$</small>' + esc(c.aPartirDe) + '</strong></p>' +
          '<span class="casa__ver">Ver apresentação' + SETA + '</span>' +
        '</div>' +
      '</div>' +
      '</a>';
  }

  function montar(c, m) {
    var k = c.contato;
    return '<div class="hub" id="hub">' +
      '<svg class="defs" aria-hidden="true" width="0" height="0"><defs><pattern id="serra-bordo" width="96" height="24" patternUnits="userSpaceOnUse"><path class="tinta-bordo" d="M0 24.5L48 0.5L96 24.5Z"></path></pattern></defs></svg>' +
      '<header class="topo">' +
        '<svg class="grafismo" viewBox="0 0 253 253" aria-hidden="true"><path d="' + m.simbolo + '"></path></svg>' +
        '<a class="topo__inicio" href="../" aria-label="Casa+, página inicial">' + logo(m) + '</a>' +
        '<h1 class="topo__titulo">' + c.titulo.map(function (t, i) { return '<span class="ln"><span class="ln__t" data-i="' + i + '">' + esc(t) + '</span></span>'; }).join('') + '</h1>' +
        '<p class="topo__texto">' + esc(c.texto) + '</p>' +
      '</header>' +
      '<main class="lista">' + ordenar(c.casas).map(cartao).join('') + '</main>' +
      '<footer class="rodape">' +
        '<svg class="serra" aria-hidden="true"><rect width="100%" height="100%" fill="url(#serra-bordo)"></rect></svg>' +
        '<div class="rodape__corpo">' +
          '<h2 class="rodape__chamada">' + esc(k.chamada) + '</h2>' +
          '<div class="rodape__acoes">' +
            '<a class="cta cta--branco" href="https://api.whatsapp.com/send?phone=' + esc(k.whatsapp) + '" target="_blank" rel="noopener"><span>' + esc(k.botao) + '</span>' + ZAP + '</a>' +
            '<a class="cta cta--contorno" href="' + esc(k.instagramUrl) + '" target="_blank" rel="noopener"><span>' + esc(k.instagramUsuario) + '</span>' + INSTA + '</a>' +
          '</div>' +
          '<p class="rodape__obs">' + esc(k.observacao) + '</p>' +
          '<p class="rodape__obs">Construção ' + esc(k.construtora) + '</p>' +
        '</div>' +
      '</footer>' +
      '</div>';
  }

  /* Entrada suave dos cartões. Sem suporte ou com movimento reduzido, tudo já aparece. */
  function animar() {
    if (typeof document === 'undefined') return;
    var hub = document.getElementById('hub');
    if (!hub) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    var casas = [].slice.call(hub.querySelectorAll('.casa'));
    hub.classList.add('anima');
    var obs = new IntersectionObserver(function (itens) {
      itens.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('visivel');
        obs.unobserve(e.target);
      });
    }, { root: hub, threshold: 0.12 });
    casas.forEach(function (c, i) {
      c.style.transitionDelay = (window.innerWidth >= 900 ? i * 0.1 : 0) + 's';
      obs.observe(c);
    });
  }

  raiz.CasaHub = { montar: montar, animar: animar, faixa: faixa, ordenar: ordenar };
})(typeof window !== 'undefined' ? window : globalThis);
