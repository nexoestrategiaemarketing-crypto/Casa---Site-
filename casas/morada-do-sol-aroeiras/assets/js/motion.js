/*
  Movimento da apresentação. Lê o HTML já montado e anima somente transform e opacity.
  Rolagem suave com Lenis, animações guiadas pela rolagem com GSAP ScrollTrigger.
  Telas presas usam position: sticky, que roda fora da thread principal e não treme no celular.
*/
(function () {
  'use strict';

  var iniciado = false;

  function iniciar() {
    if (iniciado) return;
    var gsap = window.gsap, ST = window.ScrollTrigger, Lenis = window.Lenis;
    var site = document.getElementById('site');
    var scroller = document.getElementById('scroller');
    var trilho = document.getElementById('trilho');
    if (!site || !scroller || !gsap || !ST) return;
    iniciado = true;

    gsap.registerPlugin(ST);
    ST.config({ ignoreMobileResize: true });

    function $(s, r) { return (r || site).querySelector(s); }
    function $$(s, r) { return Array.prototype.slice.call((r || site).querySelectorAll(s)); }
    function limite(v, a, b) { return Math.min(Math.max(v, a), b); }
    function curva(a, b, x) { var t = limite((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

    var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var toque = window.matchMedia('(pointer: coarse)').matches;
    var CONSULTA_DESKTOP = '(min-width: 900px) and (min-aspect-ratio: 5/4)';
    var SCRUB = toque ? 0.75 : 0.45;
    var L = { vw: 0, vh: 0, desktop: false };

    ST.defaults({ scroller: scroller });

    /* ---------- Rolagem suave ---------- */
    var lenis = null;
    if (!calmo && Lenis) {
      lenis = new Lenis({
        wrapper: scroller,
        content: trilho,
        eventsTarget: scroller,
        lerp: 0.085,
        wheelMultiplier: 0.85,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: false
      });
      lenis.on('scroll', ST.update);
      gsap.ticker.add(function (tempo) { lenis.raf(tempo * 1000); });
    }
    gsap.ticker.lagSmoothing(0);

    function travar(sim) {
      if (lenis) { if (sim) lenis.stop(); else lenis.start(); }
      scroller.classList.toggle('travado', sim);
    }

    /* ---------- Medidas ---------- */
    var SIM = { cx: 126.5, jx: 161.73, jy: 170, vss: 0.3377, vsx: 85.77 };
    var E = { chao: $('.cena__chao'), ceu: $('.cena__ceu'), calcada: $('.cena__calcada'), portal: $('.portal__g') };
    var portal = {}, cam = {}, placa = {};

    function medirBase() {
      L.vw = scroller.clientWidth;
      L.vh = scroller.clientHeight;
      L.desktop = window.matchMedia(CONSULTA_DESKTOP).matches;
      site.style.setProperty('--vh', (L.vh / 100) + 'px');
    }

    function ajustarNomes() {
      $$('.caber').forEach(function (h) {
        h.style.fontSize = '100px';
        var maior = 0;
        $$('.ln__t', h).forEach(function (t) { maior = Math.max(maior, t.offsetWidth); });
        var livre = h.clientWidth || (L.vw - 48);
        var fonte = 100 * livre / (maior || 1);
        fonte = Math.min(fonte, L.vh * (L.desktop ? 0.40 : 0.30) / Math.max(1, $$('.ln', h).length * 0.72));
        h.style.fontSize = fonte.toFixed(2) + 'px';
        h.setAttribute('data-fonte', fonte.toFixed(2));
      });
      /* Depois da abertura do ambiente, o nome encolhe e assenta no bloco bordô. */
      $$('.amb--foto').forEach(function (sec) {
        var nome = $('.amb__nome', sec), rotulo = $('.amb__rotulo', sec), vao = $('.amb__vao', sec);
        var fonte = parseFloat(nome.getAttribute('data-fonte'));
        var alvo = L.desktop ? 64 : 44;
        var escala = Math.min(1, alvo / fonte);
        var altura = nome.offsetHeight * escala;
        vao.style.height = altura.toFixed(1) + 'px';
        var estilo = window.getComputedStyle(rotulo);
        var base = rotulo.offsetHeight - parseFloat(estilo.paddingTop) - altura;
        nome.style.bottom = base.toFixed(1) + 'px';
        nome.setAttribute('data-escala', escala.toFixed(4));
      });
    }

    function medirPortal() {
      var larguraLogo = Math.min(L.vw * 0.72, 320, L.vh * 0.4 * 257 / 200);
      var k = larguraLogo / 257;
      var s0 = k * SIM.vss;
      var x = (L.vw - larguraLogo) / 2 + SIM.vsx * k;
      var y = (L.vh - 200 * k) / 2 - L.vh * 0.025;
      portal.s0 = s0;
      portal.px = x + SIM.jx * s0;
      portal.py = y + SIM.jy * s0;
      portal.cx = L.vw / 2;
      portal.cy = L.vh / 2;
      portal.s1 = 1.05 * Math.max(L.vw / 94, L.vh / 80.8, (L.vh / 2 + L.vw / 2) / 63.8);
    }

    function medirCena() {
      var chao = E.chao, caixa = $('.cena'), d = chao.dataset;
      var gw = +d.largura, gh = +d.altura;
      var cw = caixa.clientWidth, ch = caixa.clientHeight;
      chao.style.width = gw + 'px';
      chao.style.height = gh + 'px';
      if (E.calcada) E.calcada.style.top = d.calcada + 'px';
      var sMin = (cw / gw) * 1.002;
      var sAberta = Math.max(cw / +d.casas, sMin);
      var zoom = L.desktop ? 2.3 : 3;
      cam.gw = gw; cam.gh = gh; cam.cw = cw; cam.ch = ch;
      cam.sMin = sMin;
      cam.sFim = sAberta * zoom;
      cam.tAberta = Math.log(sAberta / sMin) / Math.log(cam.sFim / sMin);
      cam.centro = +d.centro;
      cam.fx = +d.focoX;
      cam.fy = +d.focoY;
      /* No celular a câmera sobe no final para o portão ficar acima do bloco de informações. */
      var yBase = ch - gh * cam.sFim;
      var yAlvo = ch * 0.3 - cam.fy * cam.sFim;
      cam.bloco = L.desktop ? 0 : $('.empr__info').offsetHeight;
      cam.subida = L.desktop ? 0 : limite(yBase - yAlvo, 0, Math.max(0, cam.bloco - 3));
      /* Ponto da fachada que aparece pela janela do símbolo antes de ela crescer. */
      cam.jx = +d.janelaX;
      cam.jy = +d.janelaY;
      cam.ox = caixa.offsetLeft;
    }

    function aplicarCena(p, tp) {
      var t = p < 0.32 ? cam.tAberta * (p / 0.32) : cam.tAberta + (1 - cam.tAberta) * Math.pow((p - 0.32) / 0.68, 1.25);
      var s = cam.sMin * Math.pow(cam.sFim / cam.sMin, t);
      var k = (s - cam.sMin) / (cam.sFim - cam.sMin);
      var xIni = limite(cam.cw / 2 - cam.centro * cam.sMin, cam.cw - cam.gw * cam.sMin, 0);
      var xFim = limite(cam.cw / 2 - cam.fx * cam.sFim, cam.cw - cam.gw * cam.sFim, 0);
      var x = limite(xIni + (xFim - xIni) * k, cam.cw - cam.gw * s, 0);
      var y = cam.ch - cam.gh * s - cam.subida * curva(0.58, 0.8, p);
      if (calmo) y -= cam.bloco;
      /* Enquanto a janela é pequena, a fachada acompanha a janela do símbolo. */
      var e = curva(0, 0.7, tp), solta = curva(0.5, 0.96, tp);
      var xj = portal.px + (portal.cx - portal.px) * e - cam.ox - cam.jx * s;
      var yj = portal.py + (portal.cy - portal.py) * e - cam.jy * s;
      x = xj + (x - xj) * solta;
      y = yj + (y - yj) * solta;
      E.chao.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) scale(' + s.toFixed(5) + ')';
      if (E.ceu) E.ceu.style.transform = 'translate3d(0,' + (k * L.vh * 0.04).toFixed(2) + 'px,0) scale(' + (1 + 0.1 * t).toFixed(4) + ')';
      if (E.calcada) E.calcada.style.transform = 'translate3d(0,' + (t * 18).toFixed(2) + 'px,0) scale(' + (1 + 0.08 * t).toFixed(4) + ')';
    }

    function aplicarPortal(t) {
      var s = portal.s0 * Math.pow(portal.s1 / portal.s0, t);
      var e = curva(0, 0.7, t);
      var px = portal.px + (portal.cx - portal.px) * e;
      var py = portal.py + (portal.cy - portal.py) * e;
      E.portal.setAttribute('transform', 'translate(' + (px - SIM.jx * s).toFixed(2) + ' ' + (py - SIM.jy * s).toFixed(2) + ') scale(' + s.toFixed(5) + ')');
    }

    function medirPlaca() {
      var retrato = L.vh >= L.vw;
      placa.ox = retrato ? 18.29 : SIM.cx;
      placa.oy = retrato ? SIM.cx : 18.29;
      placa.s0 = Math.min(L.vw * 0.62, L.vh * 0.42) / 253 * 0.2;
      placa.s1 = 1.06 * (retrato ? Math.max(L.vw / 2 / 18.29, L.vh / 2 / 61) : Math.max(L.vh / 2 / 18.29, L.vw / 2 / 61));
    }

    function aplicarPlaca(caminho, t) {
      var s = placa.s0 * Math.pow(placa.s1 / placa.s0, t);
      var w = curva(0.34, 0.92, t);
      var ax = SIM.cx + (placa.ox - SIM.cx) * w;
      var ay = SIM.cx + (placa.oy - SIM.cx) * w;
      var cy = L.vh * (0.36 + 0.14 * w);
      caminho.setAttribute('transform', 'translate(' + (L.vw / 2 - ax * s).toFixed(2) + ' ' + (cy - ay * s).toFixed(2) + ') scale(' + s.toFixed(5) + ')');
    }

    function medirMidias() {
      $$('.midia').forEach(function (m) {
        var el = $('.midia__el', m);
        var w = +m.dataset.largura, h = +m.dataset.altura;
        var base = Math.max(L.vw / w, L.vh / h);
        el.style.width = (w * base).toFixed(1) + 'px';
        el.style.height = (h * base).toFixed(1) + 'px';
        m._w = w * base;
        m._h = h * base;
      });
    }

    function enquadrar(m, foco) {
      var f = foco.split(',').map(Number);
      var z = f[2], W = m._w * z, H = m._h * z;
      return {
        x: limite(L.vw / 2 - f[0] * W, L.vw - W, 0),
        y: limite(L.vh / 2 - f[1] * H, L.vh - H, 0),
        scale: z
      };
    }

    function medirPlanta() {
      var quadro = $('.planta__quadro'), camera = $('.planta__camera');
      var r = parseFloat(camera.dataset.proporcao);
      var w = quadro.clientWidth, h = quadro.clientHeight;
      var cw = Math.min(w, h * r);
      camera.style.width = cw.toFixed(1) + 'px';
      camera.style.height = (cw / r).toFixed(1) + 'px';
    }

    function medirTudo() {
      medirBase();
      ajustarNomes();
      medirPortal();
      medirCena();
      medirPlaca();
      medirMidias();
      medirPlanta();
    }

    /* ---------- Abertura: desenho do logo ---------- */
    function desenharLogo() {
      var simbolo = $('.portal__simbolo'), letras = $$('.portal__letra'), slogan = $('.portal__slogan');
      var dica = $$('.dica > *');
      if (calmo) {
        gsap.set(simbolo, { strokeDashoffset: 0, fillOpacity: 1 });
        gsap.set(dica, { opacity: 1 });
        return;
      }
      gsap.set(letras, { y: 74 });
      gsap.set(slogan, { opacity: 0, y: 6 });
      var tl = gsap.timeline({ delay: 0.3 });
      tl.to(simbolo, { strokeDashoffset: 0, duration: 2.1, ease: 'power2.inOut' }, 0);
      tl.to(simbolo, { fillOpacity: 1, duration: 1, ease: 'power2.out' }, 1.65);
      tl.to(letras, { y: 0, duration: 1.3, ease: 'expo.out', stagger: 0.07 }, 1.85);
      tl.to(slogan, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }, 2.5);
      tl.to(dica, { opacity: 1, duration: 1.2, ease: 'power2.out' }, 3);
    }

    /* ---------- Abertura e empreendimento, guiados pela rolagem ---------- */
    var estadoAbertura = { p: 0, portal: 0 };
    function aplicarAbertura() {
      /* Com movimento reduzido, a cena fica parada no enquadramento aberto. */
      aplicarCena(calmo ? 0.32 : estadoAbertura.p, calmo ? 1 : estadoAbertura.portal);
      aplicarPortal(estadoAbertura.portal);
    }

    function montarAbertura(desktop) {
      var sec = $('#fachada'), topo = $('.empr__topo'), info = $('.empr__info');
      var linhas = $$('.empr__titulo .ln__t, .empr__sub .ln__t');
      var tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: SCRUB, invalidateOnRefresh: true }
      });
      tl.to(estadoAbertura, { p: 1, duration: 1, onUpdate: aplicarAbertura }, 0);
      tl.to(['.portal__nome', '.dica'], { opacity: 0, duration: 0.028 }, 0);

      if (calmo) {
        tl.to('.portal', { autoAlpha: 0, duration: 0.08 }, 0.02);
        tl.fromTo(topo, { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.1);
        if (desktop) tl.fromTo(info, { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0.3);
        else {
          tl.to(topo, { opacity: 0, duration: 0.06 }, 0.58);
          tl.fromTo(info, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08 }, 0.58);
        }
        return function () { };
      }

      tl.to('.portal__tampa', { opacity: 0, duration: 0.03, ease: 'power1.inOut' }, 0.018);
      tl.to(estadoAbertura, { portal: 1, duration: 0.27, ease: 'sine.in', onUpdate: aplicarAbertura }, 0.03);
      tl.set('.portal', { autoAlpha: 0 }, 0.302);
      tl.fromTo(linhas, { yPercent: 116 }, { yPercent: 0, duration: 0.09, stagger: 0.014, ease: 'power2.out' }, 0.265);
      if (desktop) {
        tl.fromTo(info, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' }, 0.4);
      } else {
        tl.to(topo, { y: -46, opacity: 0, duration: 0.07, ease: 'power1.in' }, 0.56);
        tl.fromTo(info, { yPercent: 106 }, { yPercent: 0, duration: 0.15, ease: 'power2.out' }, 0.57);
      }
      return function () { };
    }

    /* ---------- Ambientes ---------- */
    function montarAmbientes() {
      $$('.amb').forEach(function (sec) {
        var nome = $('.amb__nome', sec);
        var linhas = $$('.ln__t', nome);

        if (!calmo) {
          gsap.fromTo(linhas, { yPercent: 116 }, {
            yPercent: 0, ease: 'none', stagger: 0.1,
            scrollTrigger: { trigger: sec, start: 'top 74%', end: 'top 14%', scrub: SCRUB }
          });
        }

        if (sec.classList.contains('amb--vazio')) {
          var breve = $('.amb__breve', sec), desenho = $('.amb__grafismo', sec);
          if (!calmo) {
            gsap.fromTo(breve, { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top 30%', end: 'top top', scrub: SCRUB } });
            gsap.fromTo(desenho, { y: 90 }, { y: -90, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom bottom', scrub: SCRUB } });
          }
          return;
        }

        var midia = $('.midia', sec), el = $('.midia__el', sec);
        var svg = $('.placa', sec), caminho = $('.placa__m', sec), fundo = $('.placa__fundo', sec);
        var texto = $('.amb__texto', sec);
        var estado = { t: 0 };
        function abrir() { aplicarPlaca(caminho, estado.t); }
        sec._abrir = abrir;
        abrir();

        var tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: SCRUB, invalidateOnRefresh: true }
        });
        if (calmo) {
          gsap.set(svg, { autoAlpha: 0 });
          var parado = enquadrar(midia, '0.5,0.52,1');
          gsap.set(el, { x: parado.x, y: parado.y, scale: 1 });
          tl.to({}, { duration: 1 }, 0);
          tl.to(fundo, { opacity: 0, duration: 0.12 }, 0.04);
          tl.to(nome, { scale: function () { return parseFloat(nome.getAttribute('data-escala')); }, duration: 0.001 }, 0.1);
          tl.to(texto, { opacity: 1, duration: 0.1 }, 0.1);
          return;
        }
        tl.fromTo(el, {
          x: function () { return enquadrar(midia, midia.dataset.de).x; },
          y: function () { return enquadrar(midia, midia.dataset.de).y; },
          scale: function () { return enquadrar(midia, midia.dataset.de).scale; }
        }, {
          x: function () { return enquadrar(midia, midia.dataset.ate).x; },
          y: function () { return enquadrar(midia, midia.dataset.ate).y; },
          scale: function () { return enquadrar(midia, midia.dataset.ate).scale; },
          duration: 1, ease: 'sine.inOut'
        }, 0);
        tl.to(fundo, { opacity: 0, duration: 0.05 }, 0.015);
        tl.to(estado, { t: 1, duration: 0.33, ease: 'sine.inOut', onUpdate: abrir }, 0.015);
        tl.set(svg, { autoAlpha: 0 }, 0.35);
        tl.to(nome, { scale: function () { return parseFloat(nome.getAttribute('data-escala')); }, duration: 0.24, ease: 'power2.inOut' }, 0.08);
        tl.to(texto, { opacity: 1, duration: 0.06 }, 0.32);
      });
    }

    /* ---------- Planta ---------- */
    function montarPlanta() {
      var sec = $('#planta');
      var titulo = $$('.planta__titulo .ln__t'), dica = $('.planta__dica');
      var vendidas = $$('.lote--vendida'), livres = $$('.lote--disponivel');
      var etiquetas = $$('.etiqueta');
      if (calmo) return;
      gsap.fromTo(titulo, { yPercent: 116 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: sec, start: 'top 72%', end: 'top 20%', scrub: SCRUB } });
      gsap.fromTo(dica, { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top 30%', end: 'top 2%', scrub: SCRUB } });
      gsap.fromTo('.planta__camera', { y: 60 }, { y: 0, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top top', scrub: SCRUB } });
      var tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: sec, start: 'top 34%', end: 'top -12%', scrub: SCRUB }
      });
      tl.fromTo(vendidas, { fillOpacity: 0 }, { fillOpacity: 0.84, duration: 0.5 }, 0);
      tl.fromTo(livres, { fillOpacity: 0, strokeOpacity: 0 }, { fillOpacity: 0.16, strokeOpacity: 1, duration: 0.5 }, 0.3);
      tl.fromTo(etiquetas, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.06 }, 0.42);
      /* Depois da animação, o estado "ativo" volta a ser controlado pelo CSS. */
      tl.eventCallback('onComplete', function () { gsap.set(livres, { clearProps: 'fillOpacity' }); });
    }

    /* ---------- Fichas abertas pela planta ---------- */
    var fundoFicha = $('.fichas__fundo');
    var fichaAberta = null, origemFicha = null;

    function montarFichas() {
      var fichas = $$('.ficha');
      gsap.set(fichas, { yPercent: 118, y: 0 });
      $$('[data-ficha]').forEach(function (b) {
        b.addEventListener('click', function () { abrirFicha(b.getAttribute('data-ficha'), b); });
      });
      fichas.forEach(function (f) {
        $('.ficha__fechar', f).addEventListener('click', function () { fecharFicha(); });
        f.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') { fecharFicha(); return; }
          if (e.key !== 'Tab') return;
          /* Mantém o foco do teclado dentro da ficha aberta. */
          var itens = $$('a[href], button', f), primeiro = itens[0], ultimo = itens[itens.length - 1];
          if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
          else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
        });
      });
      fundoFicha.addEventListener('click', function () { fecharFicha(); });
      $$('[data-ver]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          e.preventDefault();
          var alvo = a.getAttribute('data-ver');
          fecharFicha(function () {
            var y = posicaoDe(document.getElementById(alvo)) - 24;
            if (lenis) lenis.scrollTo(y, { duration: 1.8, easing: function (t) { return 1 - Math.pow(1 - t, 4); } });
            else scroller.scrollTop = y;
          });
        });
      });
    }

    function abrirFicha(id, origem) {
      var f = document.getElementById('ficha-' + id);
      if (!f || fichaAberta) return;
      fichaAberta = f;
      origemFicha = origem;
      travar(true);
      var lote = $('[data-lote="' + id + '"]');
      if (lote) lote.classList.add('ativo');
      gsap.to(fundoFicha, { autoAlpha: 1, duration: calmo ? 0.01 : 0.8, ease: 'power2.out' });
      gsap.to('.hud__zap', { autoAlpha: 0, duration: 0.3, overwrite: 'auto' });
      gsap.set(f, { visibility: 'visible' });
      gsap.to(f, { yPercent: 0, duration: calmo ? 0.01 : 1.1, ease: 'expo.out' });
      $('.ficha__fechar', f).focus({ preventScroll: true });
    }

    function fecharFicha(depois) {
      var f = fichaAberta;
      if (!f) return;
      fichaAberta = null;
      travar(false);
      $$('.lote.ativo').forEach(function (l) { l.classList.remove('ativo'); });
      gsap.to(fundoFicha, { autoAlpha: 0, duration: calmo ? 0.01 : 0.6, ease: 'power2.out' });
      gsap.to('.hud__zap', { autoAlpha: 1, duration: 0.7, delay: 0.4, overwrite: 'auto' });
      gsap.to(f, {
        yPercent: 118, duration: calmo ? 0.01 : 0.8, ease: 'power3.inOut',
        onComplete: function () {
          gsap.set(f, { visibility: 'hidden' });
          if (typeof depois === 'function') depois();
        }
      });
      if (origemFicha) origemFicha.focus({ preventScroll: true });
    }

    /* ---------- Revelações comuns ---------- */
    function montarRevelacoes() {
      if (calmo) return;
      $$('.revela').forEach(function (b) {
        var linhas = $$('.ln__t', b);
        gsap.set(linhas, { yPercent: 116 });
        ST.create({
          trigger: b, start: 'top 88%', once: true,
          onEnter: function () { gsap.to(linhas, { yPercent: 0, duration: 1.5, ease: 'expo.out', stagger: 0.11 }); }
        });
      });
      $$('.revela-bloco').forEach(function (b, i) {
        gsap.set(b, { opacity: 0, y: 26 });
        ST.create({
          trigger: b, start: 'top 92%', once: true,
          onEnter: function () { gsap.to(b, { opacity: 1, y: 0, duration: 1.3, ease: 'expo.out', delay: (i % 3) * 0.07 }); }
        });
      });
    }

    /* ---------- Unidades: entrada e contagem ---------- */
    function contar(el) {
      var fim = parseFloat(el.getAttribute('data-conta'));
      var casas = parseInt(el.getAttribute('data-casas') || '0', 10);
      var forma = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
      var v = { n: 0 };
      el.textContent = forma.format(0);
      gsap.to(v, {
        n: fim, duration: 1.1, ease: 'power2.out',
        onUpdate: function () { el.textContent = forma.format(v.n); },
        onComplete: function () { el.textContent = forma.format(fim); }
      });
    }

    function montarUnidades() {
      if (calmo) return;
      $$('.card').forEach(function (c, i) {
        gsap.set(c, { y: 110, opacity: 0 });
        ST.create({
          trigger: c, start: 'top 90%', once: true,
          onEnter: function () {
            gsap.to(c, { y: 0, opacity: 1, duration: 1.6, ease: 'expo.out', delay: L.desktop ? i * 0.14 : 0 });
          }
        });
        $$('[data-conta]', c).forEach(function (n) {
          ST.create({ trigger: n, start: 'top 90%', once: true, onEnter: function () { contar(n); } });
        });
      });
    }

    /* ---------- Como comprar, mapa e encerramento ---------- */
    function montarFinal() {
      var desenho = $('.fim__grafismo path');
      gsap.set(desenho, { strokeDasharray: 1, strokeDashoffset: calmo ? 0 : 1 });
      if (calmo) return;
      gsap.fromTo('.comprar__faixas',
        L.desktop ? { yPercent: -7 } : { xPercent: -6 },
        Object.assign(L.desktop ? { yPercent: 7 } : { xPercent: 6 }, { ease: 'none', scrollTrigger: { trigger: '.comprar', start: 'top bottom', end: 'bottom top', scrub: SCRUB } }));
      gsap.fromTo('.local__img', { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.local__mapa', start: 'top bottom', end: 'bottom top', scrub: SCRUB } });
      gsap.set('.pino', { opacity: 0, y: -26 });
      ST.create({ trigger: '.local__mapa', start: 'top 62%', once: true, onEnter: function () { gsap.to('.pino', { opacity: 1, y: 0, duration: 1.5, ease: 'expo.out' }); } });
      var links = $$('.fim__links li');
      gsap.set('.fim__logo', { opacity: 0, y: 34 });
      gsap.set(links, { opacity: 0, y: 24 });
      gsap.set('.fim__assina', { opacity: 0 });
      ST.create({
        trigger: '.fim', start: 'top 55%', once: true,
        onEnter: function () {
          gsap.to(desenho, { strokeDashoffset: 0, duration: 3.4, ease: 'power2.inOut' });
          gsap.to('.fim__logo', { opacity: 1, y: 0, duration: 1.6, ease: 'expo.out' });
          gsap.to(links, { opacity: 1, y: 0, duration: 1.4, ease: 'expo.out', stagger: 0.09, delay: 0.25 });
          gsap.to('.fim__assina', { opacity: 1, duration: 1.4, delay: 0.8 });
        }
      });
    }

    /* ---------- Elementos fixos ---------- */
    function montarFixos() {
      var barra = $('.hud__progresso'), botoes = [$('.hud__menu'), $('.hud__zap')];
      ST.create({
        start: 0, end: 'max',
        onUpdate: function (s) { barra.style.transform = 'scaleX(' + s.progress.toFixed(4) + ')'; }
      });
      gsap.set(botoes, { y: 10 });
      ST.create({
        start: function () { var s = $('#fachada'); return (s.offsetHeight - L.vh) * 0.3; },
        end: 'max',
        onToggle: function (s) {
          gsap.to(botoes, { autoAlpha: s.isActive ? 1 : 0, y: s.isActive ? 0 : 10, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true });
        }
      });
    }

    /* ---------- Menu ---------- */
    function posicaoDe(el) {
      var y = 0;
      while (el && el !== trilho) { y += el.offsetTop; el = el.offsetParent; }
      return y;
    }

    function montarMenu() {
      var painel = $('#menu'), botao = $('.hud__menu'), zap = $('.hud__zap');
      var linhas = $$('.ln__t', painel), desenho = $('.menu__grafismo path');
      var aberto = false;
      gsap.set(painel, { yPercent: -102, y: 0 });
      gsap.set(desenho, { strokeDasharray: 1, strokeDashoffset: 1 });

      function abrir() {
        aberto = true;
        travar(true);
        botao.setAttribute('aria-expanded', 'true');
        botao.setAttribute('aria-label', 'Fechar menu');
        gsap.set(painel, { visibility: 'visible' });
        gsap.to(zap, { autoAlpha: 0, duration: 0.3, overwrite: 'auto' });
        gsap.to(painel, { yPercent: 0, duration: calmo ? 0.01 : 1.05, ease: 'expo.inOut', overwrite: true });
        if (!calmo) {
          gsap.fromTo(linhas, { yPercent: 116 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.06, delay: 0.42, overwrite: true });
          gsap.fromTo(desenho, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', delay: 0.3, overwrite: true });
        } else {
          gsap.set(desenho, { strokeDashoffset: 0 });
        }
      }
      function fechar() {
        aberto = false;
        travar(false);
        botao.setAttribute('aria-expanded', 'false');
        botao.setAttribute('aria-label', 'Abrir menu');
        gsap.to(painel, {
          yPercent: -102, duration: calmo ? 0.01 : 0.95, ease: 'expo.inOut', overwrite: true,
          onComplete: function () { gsap.set(painel, { visibility: 'hidden' }); }
        });
        gsap.to(zap, { autoAlpha: 1, duration: 0.7, delay: 0.6, overwrite: 'auto' });
      }
      botao.addEventListener('click', function () { if (aberto) fechar(); else abrir(); });
      painel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { fechar(); botao.focus({ preventScroll: true }); } });

      /* O painel do menu funciona como cortina: a página salta por trás dele e ele sobe. */
      $$('[data-ir]', painel).forEach(function (a) {
        a.addEventListener('click', function (e) {
          e.preventDefault();
          var id = a.getAttribute('data-ir');
          var y;
          if (id === 'fachada') {
            var s = $('#fachada');
            y = (s.offsetHeight - L.vh) * 0.4;
          } else {
            y = posicaoDe(document.getElementById(id));
            if (id === 'planta') y += L.vh * 0.16;
          }
          travar(false);
          if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
          else scroller.scrollTop = y;
          ST.update();
          gsap.delayedCall(calmo ? 0 : 0.55, fechar);
        });
      });
    }

    /* ---------- Vídeo no lugar da foto ---------- */
    function montarVideos() {
      $$('video[data-src]').forEach(function (v) {
        ST.create({
          trigger: v.closest('.amb'), start: 'top bottom', end: 'bottom top',
          onToggle: function (s) {
            if (s.isActive) {
              if (!v.getAttribute('src')) v.setAttribute('src', v.getAttribute('data-src'));
              if (!calmo) { var p = v.play(); if (p && p.catch) p.catch(function () { }); }
            } else {
              v.pause();
            }
          }
        });
      });
    }

    /* ---------- Carregamento sob demanda, na ordem da jornada ---------- */
    function adiantarImagens() {
      var c = navigator.connection;
      if (c && c.saveData) return;
      var fila = $$('img[loading="lazy"]');
      function proxima() {
        var img = fila.shift();
        if (!img) return;
        img.loading = 'eager';
        if (img.decode) img.decode().then(proxima, proxima);
        else proxima();
      }
      window.setTimeout(proxima, 1800);
    }

    /* ---------- Inicialização ---------- */
    medirTudo();
    aplicarAbertura();
    desenharLogo();

    var mm = gsap.matchMedia();
    mm.add(CONSULTA_DESKTOP, function () { return montarAbertura(true); });
    mm.add('not all and ' + CONSULTA_DESKTOP, function () { return montarAbertura(false); });

    montarAmbientes();
    montarPlanta();
    montarFichas();
    montarRevelacoes();
    montarUnidades();
    montarFinal();
    montarFixos();
    montarMenu();
    montarVideos();
    adiantarImagens();

    ST.addEventListener('refreshInit', medirTudo);
    ST.addEventListener('refresh', function () {
      aplicarAbertura();
      $$('.amb--foto').forEach(function (s) { if (s._abrir) s._abrir(); });
    });

    var espera = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(espera);
      espera = window.setTimeout(function () { ST.refresh(); }, 180);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { ST.refresh(); });
    }
    window.addEventListener('load', function () { ST.refresh(); });

    scroller.focus({ preventScroll: true });
    window.CasaMotion.lenis = lenis;
  }

  window.CasaMotion = { iniciar: iniciar };
})();
