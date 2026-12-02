/*
  Casa+ | Site institucional.
  Rolagem suave (Lenis), animações guiadas pela rolagem (GSAP ScrollTrigger),
  simulador do Minha Casa Minha Vida e lista de casas puxada das apresentações.
  Dados editáveis ficam em config.js.
*/
(function () {
  'use strict';

  var C = window.CASA || {};
  var M = window.MARCA || null;
  var gsap = window.gsap, ST = window.ScrollTrigger, Lenis = window.Lenis;
  var raiz = document.documentElement;

  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return [].slice.call((el || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function limite(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function reais(v) { return 'R$ ' + Math.round(v).toLocaleString('pt-BR'); }
  function inteiro(v) { return Math.round(v).toLocaleString('pt-BR'); }
  function zap(mensagem) {
    return 'https://api.whatsapp.com/send?phone=' + C.whatsapp + '&text=' + encodeURIComponent(mensagem || C.mensagem || '');
  }

  /* ?calmo no endereço força a versão sem animação, para conferir. */
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !gsap || !ST || /[?&]calmo(=|&|$)/.test(location.search);
  if (calmo) raiz.classList.add('calmo');

  /* ---------- Marca: logo, símbolo, grafismo e selo em vetor ---------- */
  function marca() {
    if (!M) return;
    $$('[data-logo]').forEach(function (el) {
      var l = M.horizontal, comSlogan = el.getAttribute('data-logo') === 'slogan' && l.slogan;
      el.innerHTML = '<svg viewBox="0 0 ' + l.w + ' ' + (comSlogan ? l.h : 72) + '" role="img" aria-label="Casa+">' +
        '<g transform="translate(' + l.sx + ' ' + l.sy + ') scale(' + l.ss + ')"><path d="' + M.simbolo + '"></path></g>' +
        '<path d="' + l.letras.join('') + '"></path>' + (comSlogan ? '<path d="' + l.slogan + '"></path>' : '') + '</svg>';
    });
    $$('[data-simbolo]').forEach(function (el) {
      el.innerHTML = '<svg viewBox="0 0 253 253" aria-hidden="true"><path d="' + M.simbolo + '"></path></svg>';
    });
    $$('[data-grafismo]').forEach(function (el) {
      el.innerHTML = '<svg viewBox="0 0 253 253" aria-hidden="true"><path d="' + M.simbolo + '"></path></svg>';
    });
    $$('[data-selo]').forEach(function (el) {
      var s = M.selo;
      el.innerHTML = '<svg viewBox="0 0 ' + s.w + ' ' + s.h + '" role="img" aria-label="Minha Casa Minha Vida"><path fill-rule="evenodd" d="' + s.d + '"></path></svg>';
    });
  }

  /* ---------- Contatos ---------- */
  function contatos() {
    $$('[data-zap]').forEach(function (a) {
      a.href = zap(a.getAttribute('data-zap'));
      a.target = '_blank';
      a.rel = 'noopener';
    });
    $$('[data-fone]').forEach(function (el) { el.textContent = C.telefone; });
    var ano = $('#ano'); if (ano) ano.textContent = new Date().getFullYear();
    var todas = $('#casas-todas'); if (todas && C.apresentacoes) todas.href = C.apresentacoes;
  }

  /* ---------- Rolagem suave ---------- */
  var lenis = null;
  function rolagem() {
    if (calmo) return;
    gsap.registerPlugin(ST);
    ST.config({ ignoreMobileResize: true });
    if (Lenis) {
      lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, smoothWheel: true });
      lenis.on('scroll', ST.update);
      gsap.ticker.add(function (tempo) { lenis.raf(tempo * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
  }
  function irPara(alvo) {
    var el = typeof alvo === 'string' ? $(alvo) : alvo;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { duration: 1.5, easing: function (t) { return 1 - Math.pow(1 - t, 4); } });
    else el.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' });
  }

  /* ---------- Topo e menu ---------- */
  function topo() {
    var barra = $('#cabecalho'), botao = $('.topo__menu'), menu = $('#menu'), rotulo = $('.topo__menu-txt');
    var antes = 0, marcado = false;
    function ler() {
      marcado = false;
      var y = window.scrollY || 0;
      barra.classList.toggle('rolou', y > 24);
      raiz.classList.toggle('no-inicio', y < (document.querySelector('.abre') || {}).offsetHeight * 0.6);
      barra.classList.toggle('some', y > 700 && y > antes + 4 && !raiz.classList.contains('menu-aberto'));
      if (y < antes - 4 || y < 700) barra.classList.remove('some');
      antes = y;
    }
    window.addEventListener('scroll', function () { if (!marcado) { marcado = true; requestAnimationFrame(ler); } }, { passive: true });
    ler();

    function abrir(sim) {
      botao.setAttribute('aria-expanded', sim ? 'true' : 'false');
      rotulo.textContent = sim ? 'Fechar' : 'Menu';
      raiz.classList.toggle('menu-aberto', sim);
      if (lenis) { if (sim) lenis.stop(); else lenis.start(); }
      document.body.style.overflow = sim ? 'hidden' : '';
      if (sim) {
        menu.hidden = false;
        void menu.offsetWidth;
        menu.classList.add('aberto');
      } else {
        menu.classList.remove('aberto');
        setTimeout(function () { if (!menu.classList.contains('aberto')) menu.hidden = true; }, 900);
      }
    }
    botao.addEventListener('click', function () { abrir(botao.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && raiz.classList.contains('menu-aberto')) { abrir(false); botao.focus(); } });

    /* Links internos com rolagem suave */
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var alvo = $(id);
      if (!alvo) return;
      e.preventDefault();
      if (raiz.classList.contains('menu-aberto')) abrir(false);
      irPara(alvo);
      if (history.replaceState) history.replaceState(null, '', id);
    });
  }

  /* ---------- Blocos que surgem quando chegam à tela ---------- */
  var olheiro = null;
  function surgir() {
    if (!('IntersectionObserver' in window)) { $$('[data-ver]').forEach(function (el) { el.classList.add('visto'); }); return; }
    olheiro = new IntersectionObserver(function (itens) {
      itens.forEach(function (i) {
        if (!i.isIntersecting) return;
        i.target.classList.add('visto');
        olheiro.unobserve(i.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
    $$('[data-ver]').forEach(function (el) { olheiro.observe(el); });
  }

  /* ---------- Abertura: números contam e a foto desliza devagar com a rolagem ---------- */
  function abertura() {
    var sec = $('.abre');
    if (!sec) return;
    $$('[data-conta]', sec).forEach(function (el) {
      var fim = Number(el.getAttribute('data-conta')), o = { v: 0 };
      if (calmo) { el.textContent = inteiro(fim); return; }
      el.textContent = 0;
      gsap.to(o, { v: fim, duration: 1.8, delay: 0.9, ease: 'power3.out', onUpdate: function () { el.textContent = inteiro(o.v); } });
    });
    if (calmo) return;
    var foto = $('.abre__foto'), corpo = $('.abre__corpo');
    gsap.to(foto, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: 0.4 } });
    gsap.to(corpo, { yPercent: -8, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: sec, start: '35% top', end: 'bottom top', scrub: 0.4 } });
  }

  /* ---------- Faixa corrida, que acelera com a rolagem ---------- */
  function faixa() {
    var trilho = $('.faixa__trilho');
    if (!trilho || calmo) return;
    trilho.style.animation = 'none';
    var x = 0, vel = 0, sentido = 1, visivel = true, yAntes = window.scrollY;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (i) { visivel = i[0].isIntersecting; }).observe(trilho.parentNode);
    }
    gsap.ticker.add(function (tempo, delta) {
      var y = window.scrollY, v = (y - yAntes) / Math.max(delta, 1) * 16; yAntes = y;
      if (!visivel) return;
      vel += (v - vel) * 0.12;
      if (Math.abs(vel) > 0.4) sentido = vel < 0 ? -1 : 1;
      var largura = trilho.firstElementChild.offsetWidth || 1;
      x += (delta / 1000) * (56 + Math.min(Math.abs(vel), 90) * 16) * sentido;
      x = ((x % largura) + largura) % largura;
      trilho.style.transform = 'translate3d(' + (-x).toFixed(1) + 'px,0,0)';
    });
  }

  /* ---------- Trilhos horizontais: arrastar com o mouse e setas ---------- */
  function trilhos() {
    $$('.trilho').forEach(function (t) {
      var ativo = false, moveu = false, xIni = 0, sIni = 0;
      t.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse' || e.button !== 0 || t.scrollWidth <= t.clientWidth) return;
        ativo = true; moveu = false; xIni = e.clientX; sIni = t.scrollLeft;
      });
      window.addEventListener('pointermove', function (e) {
        if (!ativo) return;
        var dx = e.clientX - xIni;
        if (!moveu && Math.abs(dx) > 6) { moveu = true; t.classList.add('arrasta'); }
        if (moveu) t.scrollLeft = sIni - dx;
      });
      window.addEventListener('pointerup', function () {
        if (!ativo) return;
        ativo = false;
        if (moveu) setTimeout(function () { t.classList.remove('arrasta'); }, 0);
      });
      t.addEventListener('click', function (e) { if (moveu) { e.preventDefault(); e.stopPropagation(); moveu = false; } }, true);
      t.addEventListener('dragstart', function (e) { e.preventDefault(); });

      var ant = $('[data-trilho-ant="' + t.id + '"]'), prox = $('[data-trilho-prox="' + t.id + '"]');
      if (!ant || !prox) return;
      function passo() { var c = t.firstElementChild; return c ? c.getBoundingClientRect().width + 20 : 400; }
      function estado() {
        ant.disabled = t.scrollLeft < 8;
        prox.disabled = t.scrollLeft > t.scrollWidth - t.clientWidth - 8;
      }
      ant.addEventListener('click', function () { t.scrollBy({ left: -passo(), behavior: calmo ? 'auto' : 'smooth' }); });
      prox.addEventListener('click', function () { t.scrollBy({ left: passo(), behavior: calmo ? 'auto' : 'smooth' }); });
      t.addEventListener('scroll', estado, { passive: true });
      window.addEventListener('resize', estado);
      t._estado = estado;
      estado();
    });
  }

  /* ---------- Casas: a lista vem da página de apresentações ---------- */
  function preco(texto) {
    var s = String(texto).toLowerCase();
    var n = parseFloat(s.replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, '')) || 0;
    if (/milh/.test(s)) return n * 1000000;
    if (/mil/.test(s)) return n * 1000;
    return n;
  }
  function faixaDaCasa(casa) {
    if (casa.faixa === '' || casa.faixa === false) return '';
    if (casa.faixa) return casa.faixa;
    var v = preco(casa.aPartirDe), fx = (C.simulador && C.simulador.faixas) || [];
    if (!v) return '';
    var tetos = fx.map(function (f) { return f.imovelAte; }).filter(function (t) { return t >= v; });
    if (!tetos.length) return '';
    var teto = Math.min.apply(0, tetos);
    var numeros = fx.filter(function (f) { return f.imovelAte === teto; }).map(function (f) { return f.numero; });
    return numeros.length > 1 ? 'Faixas ' + numeros.slice(0, -1).join(', ') + ' e ' + numeros[numeros.length - 1] : 'Faixa ' + numeros[0];
  }
  function casas() {
    var alvo = $('#trilho-casas');
    if (!alvo || !C.apresentacoes) return;
    var base = C.apresentacoes.replace(/\/?$/, '/'), feito = false;
    function absoluto(caminho) { return /^https?:/.test(caminho) ? caminho : base + String(caminho).replace(/^\//, ''); }

    function cartao(c, i) {
      var nome = [].concat(c.nome), link = absoluto(c.link), fx = faixaDaCasa(c), valor = preco(c.aPartirDe);
      var aba = /^https?:/.test(link) ? ' target="_blank" rel="noopener"' : '';
      return '<article class="casa surge" style="--i:' + Math.min(i, 4) + '">' +
        '<a class="casa__foto" href="' + esc(link) + '"' + aba + ' aria-label="' + esc(nome.join(' ')) + ': ver apresentação">' +
          '<img src="' + esc(absoluto(c.imagem)) + '" alt="' + esc(c.alt || '') + '" width="1200" height="900" loading="lazy" decoding="async">' +
          (c.situacao ? '<span class="casa__selo casa__selo--situacao' + (c.pronta ? ' casa__selo--pronta' : '') + '">' + esc(c.situacao) + '</span>' : '') +
          (fx ? '<span class="casa__selo casa__selo--faixa"><abbr title="Minha Casa Minha Vida">MCMV</abbr> ' + esc(fx) + '</span>' : '') +
        '</a>' +
        '<div class="casa__corpo">' +
          '<h3 class="casa__nome">' + nome.map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('') + '</h3>' +
          '<ul class="casa__dados">' + (c.dados || []).map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' +
          '<p class="casa__valor"><span>A partir de</span><strong><small>R$</small>' + esc(c.aPartirDe) + '</strong></p>' +
          '<div class="casa__acoes">' +
            '<a class="casa__ver" href="' + esc(link) + '"' + aba + '>Ver apresentação<svg class="icone" aria-hidden="true"><use href="#i-seta"></use></svg></a>' +
            (valor ? '<button class="casa__simular" type="button" data-preco="' + valor + '" aria-label="Simular a parcela de ' + esc(nome.join(' ')) + '">Simular</button>' : '') +
          '</div>' +
        '</div>' +
        '</article>';
    }
    function pronto(lista) {
      if (feito) return; feito = true;
      var ordenadas = lista.map(function (c, i) { return { c: c, i: i, v: preco(c.aPartirDe) || Infinity }; })
        .sort(function (a, b) { return a.v - b.v || a.i - b.i; }).map(function (x) { return x.c; });
      alvo.innerHTML = ordenadas.map(cartao).join('');
      alvo.setAttribute('data-ver', '');
      if (olheiro) olheiro.observe(alvo); else alvo.classList.add('visto');
      var conta = $('#casas-conta');
      if (conta) conta.textContent = '(' + ordenadas.length + (ordenadas.length === 1 ? ' empreendimento)' : ' empreendimentos)');
      depois();
    }
    function falhou() {
      if (feito) return; feito = true;
      alvo.innerHTML = '<a class="casa casa--tudo" href="' + esc(base) + '"><h3>Veja as casas disponíveis</h3><p>Abra a página com todas as casas e as apresentações completas.</p><span class="cta cta--branco">Abrir as casas<svg class="icone" aria-hidden="true"><use href="#i-seta"></use></svg></span></a>';
      depois();
    }
    function depois() {
      if (alvo._estado) alvo._estado();
      if (ST && !calmo) ST.refresh();
    }
    alvo.addEventListener('click', function (e) {
      var b = e.target.closest('.casa__simular');
      if (!b) return;
      if (window.CasaSimulador) window.CasaSimulador.definirPreco(Number(b.getAttribute('data-preco')));
      irPara('#simulador');
    });

    var s = document.createElement('script');
    s.src = base + 'config.js';
    s.async = true;
    s.onload = function () { if (window.HUB && window.HUB.casas && window.HUB.casas.length) pronto(window.HUB.casas); else falhou(); };
    s.onerror = falhou;
    document.head.appendChild(s);
    setTimeout(falhou, 9000);
  }

  /* ---------- Como funciona: a linha avança com a rolagem ---------- */
  function passos() {
    var lista = $('.passos__lista');
    if (!lista) return;
    var itens = $$('.passo', lista);
    if (calmo) { itens.forEach(function (p) { p.classList.add('ativo'); }); return; }
    var barra = document.createElement('li');
    barra.className = 'passos__barra'; barra.setAttribute('aria-hidden', 'true');
    lista.insertBefore(barra, lista.firstChild);
    lista.classList.add('anima');
    gsap.to(barra, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: lista, start: 'top 60%', end: 'bottom 60%', scrub: 0.4 } });
    itens.forEach(function (p) {
      ST.create({
        trigger: p, start: 'top 62%',
        onEnter: function () { p.classList.add('ativo'); },
        onLeaveBack: function () { p.classList.remove('ativo'); }
      });
    });
  }

  /* ---------- Pattern da marca com leve deslocamento ---------- */
  function pattern() {
    var el = $('.vantagens__faixas');
    if (!el || calmo) return;
    var mm = gsap.matchMedia();
    mm.add('(max-width: 899px)', function () {
      gsap.fromTo(el, { xPercent: -5 }, { xPercent: 5, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
    mm.add('(min-width: 900px)', function () {
      gsap.fromTo(el, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.vantagens', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
  }

  /* ---------- Simulador ---------- */
  /* Mesmo cálculo do simulador do site antigo; os números vêm de config.js. */
  function estimar(valor, renda, fgts, idade) {
    var S = C.simulador, fx = S.faixas, f = fx[fx.length - 1];
    for (var i = 0; i < fx.length; i++) { if (renda <= fx[i].rendaAte) { f = fx[i]; break; } }
    var juros = f.juros / 100, subsidioMax = f.subsidio, imovelMax = f.imovelAte;

    /* Subsídio: máximo nas rendas mais baixas, decresce até zerar no topo da faixa. */
    var subsidio = 0;
    if (f.numero === 1) subsidio = Math.round(f.subsidio * (1 - Math.max(0, (renda - 2000)) / 1400));
    else if (f.numero === 2) subsidio = Math.round(f.subsidio * (1 - (renda - fx[0].rendaAte) / (f.rendaAte - fx[0].rendaAte)));
    subsidio = Math.max(0, Math.min(subsidio, subsidioMax, valor * 0.40));

    /* Prazo limitado pela idade. */
    var n = Math.max(60, Math.min(S.prazoMaximo, (S.idadeLimite - idade) * 12));
    var prazoReduzido = n < (S.prazoPadrao || S.prazoMaximo);

    /* Entrada mínima depois do subsídio; o FGTS abate a entrada e, se sobrar, o saldo. */
    var valorLiq = Math.max(0, valor - subsidio);
    var entradaMin = valorLiq * S.entradaMinima;
    var fgtsEntrada = Math.min(fgts, entradaMin);
    var fgtsExtra = Math.max(0, fgts - entradaMin);
    var entradaCash = Math.max(0, entradaMin - fgtsEntrada);
    var financiado = Math.max(0, valorLiq * (1 - S.entradaMinima) - fgtsExtra);

    /* Tabela Price, com seguros e taxa de administração. */
    var j = juros / 12, pot = Math.pow(1 + j, n);
    var fator = j > 0 ? (j * pot) / (pot - 1) : 1 / n;
    function total(v) { return v * fator + v * S.seguroMensal + S.taxaMensal; }

    /* Se a parcela com a entrada mínima passar de 30% da renda, aumenta a entrada. */
    var parcelaMax = Math.floor(renda * S.parcelaSobreRenda), entradaExtra = 0;
    if (total(financiado) > parcelaMax && financiado > 0) {
      var financiadoMax = Math.max(0, (parcelaMax - S.taxaMensal) / (fator + S.seguroMensal));
      entradaExtra = Math.round(Math.max(0, financiado - financiadoMax));
      financiado = Math.max(0, financiado - entradaExtra);
    }
    var parcela = total(financiado), comprometido = parcela / renda;
    return {
      faixa: f.numero, juros: +(juros * 100).toFixed(2), imovelAte: imovelMax,
      subsidio: Math.round(subsidio), financiado: Math.round(financiado),
      entrada: Math.round(entradaCash + entradaExtra), entradaExtra: entradaExtra,
      parcela: Math.round(parcela), meses: n, prazoReduzido: prazoReduzido,
      comprometido: Math.round(comprometido * 100), acimaDoTeto: valor > imovelMax,
      viavel: comprometido <= S.parcelaSobreRenda && renda >= S.rendaMinima && valor <= imovelMax && financiado > 0
    };
  }

  function simulador() {
    var caixa = $('#sim');
    if (!caixa || !C.simulador) return;
    var S = C.simulador;
    var r = { preco: $('#r-preco'), renda: $('#r-renda'), fgts: $('#r-fgts'), idade: $('#r-idade') };
    var o = { preco: $('#o-preco'), renda: $('#o-renda'), fgts: $('#o-fgts'), idade: $('#o-idade') };
    r.preco.min = S.imovelMinimo; r.preco.max = S.imovelMaximo;
    r.renda.min = S.rendaMinima; r.renda.max = S.rendaMaxima;
    var atual = null, mostrada = 0, animacao = null;

    function ler() {
      var renda = Number(r.renda.value);
      if (renda > S.rendaMinima && renda < S.rendaMaxima) renda = Math.round(renda / 100) * 100;
      return { preco: Number(r.preco.value), renda: renda, fgts: Number(r.fgts.value), idade: Number(r.idade.value) };
    }
    function trilha(el) {
      var a = Number(el.min), b = Number(el.max);
      el.style.setProperty('--p', ((Number(el.value) - a) / (b - a) * 100).toFixed(2) + '%');
    }
    function atualizar() {
      var v = ler(), e = estimar(v.preco, v.renda, v.fgts, v.idade);
      atual = { v: v, e: e };
      o.preco.textContent = reais(v.preco); o.renda.textContent = reais(v.renda);
      o.fgts.textContent = reais(v.fgts); o.idade.textContent = v.idade + ' anos';
      Object.keys(r).forEach(function (k) { trilha(r[k]); });

      $('#s-rotulo').textContent = e.entradaExtra > 0 ? 'Parcela no limite da sua renda' : 'Parcela a partir de';
      var alvo = $('#s-parcela');
      if (calmo) { alvo.textContent = inteiro(e.parcela); mostrada = e.parcela; }
      else {
        if (animacao) animacao.kill();
        var p = { v: mostrada };
        animacao = gsap.to(p, { v: e.parcela, duration: 0.5, ease: 'power2.out', onUpdate: function () { mostrada = p.v; alvo.textContent = inteiro(p.v); } });
      }
      $('#s-prazo').textContent = e.meses + ' meses (' + Math.round(e.meses / 12) + ' anos)';
      $('#s-subsidio').textContent = e.subsidio > 0 ? reais(e.subsidio) : 'Sem subsídio';
      $('#s-entrada').textContent = reais(e.entrada);
      $('#s-financiado').textContent = reais(e.financiado);
      $('#s-comprometido').textContent = e.comprometido + '%';
      $('#s-faixa').textContent = 'Faixa ' + e.faixa + ' | juros de ' + String(e.juros).replace('.', ',') + '% ao ano | imóvel de até ' + reais(e.imovelAte);

      var avisos = [];
      if (e.acimaDoTeto) avisos.push('Com renda de ' + reais(v.renda) + ' (Faixa ' + e.faixa + '), o imóvel pode custar até ' + reais(e.imovelAte) + '. Ajuste o valor da casa ou fale com a gente para ver outros caminhos.');
      else {
        if (e.entradaExtra > 0) avisos.push('Para a parcela caber em 30% da sua renda, a entrada sobe para ' + reais(e.entrada) + '.');
        if (e.prazoReduzido) avisos.push('Prazo de ' + e.meses + ' meses por causa da idade: o financiamento vai até os ' + S.idadeLimite + ' anos.');
      }
      var aviso = $('#s-aviso');
      aviso.hidden = !avisos.length; aviso.textContent = avisos.join(' ');
      $('#sim-avanca').disabled = e.acimaDoTeto;
    }
    Object.keys(r).forEach(function (k) { r[k].addEventListener('input', atualizar); });

    /* Etapas */
    var telas = $$('.sim__tela', caixa), marcas = $$('.sim__etapas span', caixa);
    function etapa(n) {
      telas.forEach(function (t) { t.hidden = t.getAttribute('data-tela') !== String(n); });
      marcas.forEach(function (m, i) { m.classList.toggle('ativo', i < n); });
      if (ST && !calmo) ST.refresh();
    }
    $('#sim-avanca').addEventListener('click', function () { etapa(2); $('#f-nome').focus({ preventScroll: true }); });
    $('#sim-volta').addEventListener('click', function () { etapa(1); });

    var campoZap = $('#f-zap');
    campoZap.addEventListener('input', function () {
      var d = campoZap.value.replace(/\D/g, '').slice(0, 11), s = d;
      if (d.length > 2) s = '(' + d.slice(0, 2) + ') ' + d.slice(2);
      if (d.length > 7) s = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4);
      campoZap.value = s;
    });

    var enviando = false;
    $('#sim-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (enviando) return;
      var nome = $('#f-nome').value.trim(), fone = campoZap.value.trim(), cidade = $('#f-cidade').value.trim();
      var erro = $('#sim-erro');
      if (nome.length < 3) { erro.textContent = 'Escreva o seu nome para a gente te chamar.'; erro.hidden = false; $('#f-nome').focus(); return; }
      if (fone.replace(/\D/g, '').length < 10) { erro.textContent = 'Confira o WhatsApp, com DDD.'; erro.hidden = false; campoZap.focus(); return; }
      erro.hidden = true;
      enviando = true;
      var botao = $('#sim-envia'); botao.disabled = true;
      var v = atual.v, e = atual.e;
      var dados = {
        access_key: C.formulario.chave,
        subject: 'Novo contato pelo site da Casa+: ' + nome,
        from_name: 'Site Casa+',
        nome: nome, whatsapp: fone, cidade: cidade,
        valor_imovel: reais(v.preco), renda_familiar: reais(v.renda), saldo_fgts: reais(v.fgts), idade: v.idade + ' anos',
        parcela_estimada: reais(e.parcela), subsidio_estimado: reais(e.subsidio), entrada_estimada: reais(e.entrada),
        faixa_mcmv: 'Faixa ' + e.faixa + ', juros de ' + e.juros + '% ao ano',
        viavel: e.viavel ? 'Sim' : 'Verificar'
      };
      function fim(ok) {
        enviando = false; botao.disabled = false;
        var primeiro = nome.split(' ')[0];
        $('#sim-fim-titulo').textContent = ok ? 'Recebemos, ' + primeiro + '!' : 'Quase lá, ' + primeiro + '.';
        $('#sim-fim-texto').textContent = ok
          ? 'Em breve um consultor chama você no WhatsApp ' + fone + ' com a proposta completa.'
          : 'Não conseguimos registrar o seu contato por aqui. Toque no botão abaixo e fale direto com a gente no WhatsApp.';
        $('#sim-fim-zap').href = zap('Olá! Sou ' + nome + ' e fiz a simulação no site da Casa+: casa de ' + reais(v.preco) + ', renda de ' + reais(v.renda) + ' e parcela estimada de ' + reais(e.parcela) + '. Quero adiantar a conversa.');
        etapa(3);
        $('#sim-fim-titulo').focus({ preventScroll: true });
        if (ok && typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { faixa: e.faixa });
      }
      fetch(C.formulario.url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(dados) })
        .then(function (resp) { fim(resp.ok); })
        .catch(function () { fim(false); });
    });

    window.CasaSimulador = {
      definirPreco: function (valor) {
        r.preco.value = limite(Math.round(valor / 5000) * 5000, S.imovelMinimo, S.imovelMaximo);
        etapa(1);
        atualizar();
      },
      estimar: estimar
    };
    atualizar();
  }

  /* ---------- Dúvidas ---------- */
  function duvidas() {
    var itens = $$('.faq__item');
    itens.forEach(function (item) {
      var b = $('button', item);
      if (b.getAttribute('aria-expanded') === 'true') item.classList.add('aberto');
      b.addEventListener('click', function () {
        var abrir = !item.classList.contains('aberto');
        itens.forEach(function (outro) {
          outro.classList.remove('aberto');
          $('button', outro).setAttribute('aria-expanded', 'false');
        });
        if (abrir) { item.classList.add('aberto'); b.setAttribute('aria-expanded', 'true'); }
        if (ST && !calmo) setTimeout(function () { ST.refresh(); }, 850);
      });
    });
  }

  marca();
  contatos();
  rolagem();
  topo();
  surgir();
  abertura();
  faixa();
  trilhos();
  simulador();
  casas();
  passos();
  pattern();
  duvidas();

  window.addEventListener('load', function () { if (ST && !calmo) ST.refresh(); });
})();
