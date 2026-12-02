/*
  Estrutura da página. Lê os dados de config.js e devolve o HTML completo.
  Não precisa ser alterado para criar um novo empreendimento.
*/
(function (raiz) {
  'use strict';

  /* Janela em forma de casa, sob o telhado do símbolo (grade de 253 x 253). */
  var JANELA = 'M161.73 106.2L208.73 153.2V210.4H114.73V153.2Z';
  var AMPLO = 'M-9000-9000H9000V9000H-9000Z';

  var ICONES = {
    instagram: '<rect x="3.6" y="3.6" width="16.8" height="16.8" rx="5"></rect><circle cx="12" cy="12" r="3.9"></circle><path d="M17 7h.01"></path>',
    whatsapp: '<path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.9L3.6 20.4l4.1-1.1A8.5 8.5 0 1 0 12 3.5Z"></path><path d="M9.1 8.5c.3-.3.8-.3 1 .1l.7 1.4c.1.3.1.6-.1.8l-.5.6c.5 1 1.3 1.8 2.4 2.4l.6-.5c.2-.2.5-.2.8-.1l1.4.7c.4.2.4.7.1 1-.6.7-1.5 1-2.4.8-2.6-.6-4.6-2.6-5.2-5.1-.2-.9.1-1.6.7-2.1Z" fill="currentColor" stroke="none"></path>',
    email: '<rect x="3.2" y="5.4" width="17.6" height="13.2" rx="3.2"></rect><path d="M4.2 8l7.8 5.6L19.8 8"></path>',
    endereco: '<path d="M12 20.8s-7-6-7-11.2a7 7 0 0 1 14 0c0 5.2-7 11.2-7 11.2Z"></path><path d="M9 10.7l3-2.8 3 2.8"></path>',
    seta: '<path d="M7 17 17 7"></path><path d="M8.6 7H17v8.4"></path>',
    fechar: '<path d="M6.5 6.5l11 11"></path><path d="M17.5 6.5l-11 11"></path>'
  };

  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function zap(fone, mensagem) {
    var url = 'https://api.whatsapp.com/send?phone=' + fone;
    if (mensagem) url += '&text=' + encodeURIComponent(mensagem);
    return esc(url);
  }
  function numero(v, casas) {
    return Number(v).toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
  }
  function icone(nome, classe) {
    return '<svg class="icone ' + (classe || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + ICONES[nome] + '</svg>';
  }
  function linha(texto) {
    return '<span class="ln"><span class="ln__t">' + esc(texto) + '</span></span>';
  }
  function simbolo(m, classe) {
    return '<svg class="simbolo ' + (classe || '') + '" viewBox="0 0 253 253" aria-hidden="true"><path d="' + m.simbolo + '"></path></svg>';
  }
  function grafismo(m, classe) {
    return '<svg class="grafismo ' + (classe || '') + '" viewBox="0 0 253 253" aria-hidden="true"><path pathLength="1" d="' + m.simbolo + '"></path></svg>';
  }
  /* Logo completo, nas versões do manual, sem alterar proporção. */
  function logo(m, tipo, comSlogan, classe, rotulo) {
    var l = m[tipo];
    var altura = comSlogan ? l.h : (tipo === 'vertical' ? 168 : 72);
    return '<svg class="logo ' + (classe || '') + '" viewBox="0 0 ' + l.w + ' ' + altura + '" role="img" aria-label="' + esc(rotulo || 'Casa+') + '">' +
      '<g transform="translate(' + l.sx + ' ' + l.sy + ') scale(' + l.ss + ')"><path d="' + m.simbolo + '"></path></g>' +
      '<path d="' + l.letras.join('') + '"></path>' +
      (comSlogan ? '<path d="' + l.slogan + '"></path>' : '') +
      '</svg>';
  }
  function selo(m, classe) {
    var s = m.selo;
    return '<svg class="selo ' + (classe || '') + '" viewBox="0 0 ' + s.w + ' ' + s.h + '" role="img" aria-label="Minha Casa Minha Vida"><path fill-rule="evenodd" d="' + s.d + '"></path></svg>';
  }
  function serra(cor) {
    return '<svg class="serra" aria-hidden="true"><rect width="100%" height="100%" fill="url(#serra-' + cor + ')"></rect></svg>';
  }
  function caixaDoLote(contorno, grade) {
    var p = contorno.split(' ').map(function (par) { return par.split(',').map(Number); });
    var xs = p.map(function (q) { return q[0]; }), ys = p.map(function (q) { return q[1]; });
    var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys);
    var w = grade[0] / 100, h = grade[1] / 100;
    return 'left:' + (x0 / w).toFixed(2) + '%;top:' + (y0 / h).toFixed(2) + '%;width:' + ((x1 - x0) / w).toFixed(2) + '%;height:' + ((y1 - y0) / h).toFixed(2) + '%';
  }

  function defs() {
    /* Pattern da marca: duas colunas de faixas diagonais, medidas do manual. */
    var a = '97.6,37.36 0,85.74 0,48.38 97.6,0', b = '97.6,74.55 195.2,122.92 195.2,85.55 97.6,37.18';
    function faixa(pontos, dy) { return '<polygon points="' + pontos + '" transform="translate(0 ' + dy + ')"></polygon>'; }
    var tile = faixa(a, 0) + faixa(a, -74.73) + faixa(b, 0) + faixa(b, -74.73);
    function dente(cor) {
      return '<pattern id="serra-' + cor + '" width="96" height="24" patternUnits="userSpaceOnUse"><path class="tinta-' + cor + '" d="M0 24.5L48 0.5L96 24.5Z"></path></pattern>';
    }
    return '<svg class="defs" aria-hidden="true" width="0" height="0"><defs>' +
      dente('bordo') + dente('preto') + dente('cinza') +
      '<pattern id="chevron" width="195.2" height="74.73" patternUnits="userSpaceOnUse" patternTransform="scale(.62)"><g class="tinta-cinza">' + tile + '</g></pattern>' +
      '</defs></svg>';
  }

  function hud(c, m) {
    return '<div class="hud">' +
      '<div class="hud__barra"><span class="hud__progresso"></span></div>' +
      '<button class="hud__menu" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu">' + simbolo(m) + '</button>' +
      '<a class="hud__zap" href="' + zap(c.contato.whatsapp) + '" target="_blank" rel="noopener" aria-label="Falar com a gente no WhatsApp">' + icone('whatsapp') + '</a>' +
      '</div>';
  }

  function menu(c, m) {
    var itens = [['fachada', 'Fachada'], ['ambientes', 'Ambientes'], ['planta', 'Planta'], ['unidades', 'Unidades'], ['localizacao', 'Localização'], ['contato', 'Contato']];
    return '<nav id="menu" class="menu" aria-label="Navegação">' +
      '<ul class="menu__lista">' + itens.map(function (i) {
        return '<li><a href="#' + i[0] + '" data-ir="' + i[0] + '">' + linha(i[1]) + '</a></li>';
      }).join('') + '</ul>' +
      grafismo(m, 'menu__grafismo') +
      '</nav>';
  }

  function abertura(c, m) {
    var e = c.empreendimento, f = c.fachada, v = m.vertical;
    var inverso = (1 / v.ss).toFixed(5);
    return '<section id="fachada" class="abertura" aria-label="' + esc(e.nome) + '">' +
      '<div class="palco">' +
        '<div class="cena">' +
          (f.ceu ? '<img class="cena__ceu" src="' + f.ceu + '" alt="" decoding="async" fetchpriority="high">' : '') +
          '<div class="cena__chao" data-largura="' + f.largura + '" data-altura="' + f.altura + '" data-centro="' + f.centroCasas + '" data-casas="' + f.larguraCasas + '" data-foco-x="' + f.focoX + '" data-foco-y="' + f.focoY + '" data-janela-x="' + f.janelaX + '" data-janela-y="' + f.janelaY + '" data-calcada="' + f.inicioCalcada + '">' +
            '<img class="cena__casa" src="' + f.casa + '" alt="' + esc(f.alt) + '" width="' + f.largura + '" height="' + f.altura + '" decoding="async" fetchpriority="high">' +
            (f.calcada ? '<img class="cena__calcada" src="' + f.calcada + '" alt="" decoding="async">' : '') +
            '<div class="cena__base"></div>' +
          '</div>' +
          '<div class="cena__sombra"></div>' +
        '</div>' +
        '<div class="empr">' +
          '<div class="empr__topo">' +
            '<h1 class="empr__titulo">' + e.tituloLinhas.map(linha).join('') + '</h1>' +
            '<p class="empr__sub">' + linha(e.subtitulo) + '</p>' +
          '</div>' +
          '<div class="empr__info">' +
            serra('preto') +
            '<dl class="empr__dados">' +
              e.informacoes.map(function (i) { return '<div><dt>' + esc(i.rotulo) + '</dt><dd>' + esc(i.valor) + '</dd></div>'; }).join('') +
            '</dl>' +
            '<div class="empr__marcas' + (e.parceiro ? ' empr__marcas--parceiro' : '') + '">' + logo(m, 'horizontal', false, 'logo--branco') + (e.parceiro ? '<img class="empr__parceiro" src="' + e.parceiro.imagem + '" alt="' + esc(e.parceiro.nome) + '">' : '') + (e.seloMcmv ? selo(m, 'selo--branco') : '') + '</div>' +
            '<p class="empr__assina">Construção: ' + esc(e.construtora) + '</p>' +
          '</div>' +
        '</div>' +
        '<svg class="portal" aria-hidden="true">' +
          '<defs><clipPath id="portal-letras"><rect x="0" y="100" width="257" height="72"></rect></clipPath></defs>' +
          '<g class="portal__g">' +
            '<path class="portal__mascara" fill-rule="evenodd" d="' + AMPLO + JANELA + '"></path>' +
            '<path class="portal__tampa" d="' + JANELA + '"></path>' +
            '<path class="portal__simbolo" pathLength="1" d="' + m.simbolo + '"></path>' +
            '<g class="portal__nome" transform="scale(' + inverso + ') translate(' + (-v.sx) + ' 0)">' +
              '<g clip-path="url(#portal-letras)">' + v.letras.map(function (d) { return '<path class="portal__letra" d="' + d + '"></path>'; }).join('') + '</g>' +
              '<path class="portal__slogan" d="' + v.slogan + '"></path>' +
            '</g>' +
          '</g>' +
        '</svg>' +
        '<p class="dica">' + (e.parceiro ? '<img class="dica__parceiro" src="' + e.parceiro.imagem + '" alt="' + esc(e.parceiro.nome) + '">' : '') + '<span>Role para entrar</span><i></i></p>' +
      '</div>' +
      '</section>';
  }

  function midia(a) {
    var dados = ' data-largura="' + a.proporcao[0] + '" data-altura="' + a.proporcao[1] + '" data-de="' + a.camera.de.join(',') + '" data-ate="' + a.camera.ate.join(',') + '"';
    if (a.video) {
      return '<div class="midia"' + dados + '><video class="midia__el" muted loop playsinline preload="none" poster="' + a.foto + '" data-src="' + a.video + '" aria-label="' + esc(a.alt) + '"></video></div>';
    }
    return '<div class="midia"' + dados + '><img class="midia__el" src="' + a.foto + '" alt="' + esc(a.alt) + '" width="' + a.proporcao[0] + '" height="' + a.proporcao[1] + '" loading="lazy" decoding="async"></div>';
  }

  function ambiente(c, m, a, i, vazios) {
    var nome = a.nome.join(' ');
    var titulo = '<h2 class="amb__nome caber">' + a.nome.map(linha).join('') + '</h2>';
    if (a.foto || a.video) {
      return '<section class="amb amb--foto" id="amb-' + a.id + '" aria-label="' + esc(nome) + '">' +
        serra('bordo') +
        '<div class="palco">' +
          midia(a) +
          '<svg class="placa" aria-hidden="true"><path class="placa__m" fill-rule="evenodd" d="' + AMPLO + m.simbolo + '"></path></svg>' +
          '<div class="placa__fundo"></div>' +
          '<div class="amb__rotulo"><span class="amb__vao"></span><p class="amb__texto">' + esc(a.texto) + '</p></div>' +
          titulo +
        '</div>' +
        '</section>';
    }
    /* Placeholder: blocos sólidos, alternando as cores da marca. */
    var cores = ['preto', 'cinza', 'bordo'];
    var cor = cores[vazios % cores.length];
    return '<section class="amb amb--vazio amb--' + cor + '" id="amb-' + a.id + '" aria-label="' + esc(nome) + '">' +
      serra(cor) +
      '<div class="palco">' +
        grafismo(m, 'amb__grafismo') +
        titulo +
        '<p class="amb__breve">' + esc(c.textoPlaceholder) + '</p>' +
      '</div>' +
      '</section>';
  }

  function ambientes(c, m) {
    var vazios = 0, html = '';
    c.ambientes.forEach(function (a, i) {
      if (!a.foto && !a.video && !c.mostrarPlaceholders) return;
      html += ambiente(c, m, a, i, vazios);
      if (!a.foto && !a.video) vazios++;
    });
    return '<div id="ambientes" class="ambientes">' + html + '</div>';
  }

  function dadosFicha(u, c) {
    return '<dl class="ficha__numeros">' +
        '<div><dt>Terreno</dt><dd>' + numero(u.terreno, 2) + '<small>m²</small></dd></div>' +
        '<div><dt>Área construída</dt><dd>' + numero(u.construida, 2) + '<small>m²</small></dd></div>' +
      '</dl>' +
      '<p class="ficha__valor"><span>Valor</span><strong><small>R$</small>' + numero(u.valor, 2) + '</strong></p>' +
      '<a class="cta cta--branco" href="' + zap(c.contato.whatsapp, u.mensagem) + '" target="_blank" rel="noopener"><span>' + esc(u.botao) + '</span>' + icone('seta') + '</a>' +
      '<a class="ficha__mais" href="#card-' + u.id + '" data-ver="card-' + u.id + '">Ver a ficha completa</a>';
  }

  function planta(c, m) {
    var p = c.planta;
    var poligonos = p.lotes.map(function (l) {
      return '<polygon class="lote lote--' + l.status + '" ' + (l.ficha ? 'data-lote="' + l.ficha + '" ' : '') + 'points="' + l.contorno + '"></polygon>';
    }).join('');
    var etiquetas = p.lotes.map(function (l) {
      var conteudo = '<span class="etiqueta"><strong>' + esc(l.nome) + '</strong><em>' + (l.status === 'disponivel' ? 'Disponível' : 'Vendida') + '</em></span>';
      if (l.status === 'disponivel' && l.ficha) {
        return '<button class="toque toque--disponivel" type="button" data-ficha="' + l.ficha + '" style="' + caixaDoLote(l.contorno, p.grade) + '" aria-label="' + esc(l.nome) + ', disponível. Abrir ficha">' + conteudo + '</button>';
      }
      return '<div class="toque toque--vendida" style="' + caixaDoLote(l.contorno, p.grade) + '">' + conteudo + '</div>';
    }).join('');
    return '<section id="planta" class="planta" aria-label="Planta e implantação">' +
      serra('cinza') +
      '<div class="palco">' +
        '<div class="planta__texto">' +
          '<h2 class="planta__titulo caber">' + linha('Planta') + '</h2>' +
          '<p class="planta__dica">' + esc(p.dica) + '</p>' +
        '</div>' +
        '<div class="planta__quadro">' +
          '<div class="planta__camera" data-proporcao="' + p.proporcao[0] / p.proporcao[1] + '">' +
            '<img class="planta__img" src="' + p.imagemCelular + '" srcset="' + p.imagemCelular + ' 1100w, ' + p.imagem + ' 1600w" sizes="(min-width: 900px) 46vw, 92vw" alt="' + esc(p.alt) + '" width="' + p.proporcao[0] + '" height="' + p.proporcao[1] + '" loading="lazy" decoding="async">' +
            '<svg class="planta__lotes" viewBox="0 0 ' + p.grade[0] + ' ' + p.grade[1] + '" preserveAspectRatio="none" aria-hidden="true">' + poligonos + '</svg>' +
            etiquetas +
          '</div>' +
        '</div>' +
      '</div>' +
      '</section>';
  }

  function fichas(c) {
    return '<div class="fichas__fundo"></div>' + c.unidades.map(function (u) {
      return '<aside id="ficha-' + u.id + '" class="ficha" role="dialog" aria-modal="true" aria-label="Ficha da ' + esc(u.nome) + '">' +
        '<button class="ficha__fechar" type="button" aria-label="Fechar ficha">' + icone('fechar') + '</button>' +
        '<p class="ficha__status">Disponível' + (u.destaque ? ' | ' + esc(u.destaque) : '') + '</p>' +
        '<h3 class="ficha__nome">' + esc(u.nome) + '</h3>' +
        dadosFicha(u, c) +
        '</aside>';
    }).join('');
  }

  function unidades(c) {
    var cartoes = c.unidades.map(function (u, i) {
      var cor = u.destaque ? 'bordo' : 'cinza';
      return '<article class="card card--' + cor + '" id="card-' + u.id + '">' +
        '<header class="card__topo"><h3 class="card__nome">' + esc(u.nome) + '</h3>' + (u.destaque ? '<span class="card__selo">' + esc(u.destaque) + '</span>' : '') + '</header>' +
        '<dl class="card__numeros">' +
          '<div><dt>Terreno</dt><dd><span data-conta="' + u.terreno + '" data-casas="2">' + numero(u.terreno, 2) + '</span><small>m²</small></dd></div>' +
          '<div><dt>Área construída</dt><dd><span data-conta="' + u.construida + '" data-casas="2">' + numero(u.construida, 2) + '</span><small>m²</small></dd></div>' +
        '</dl>' +
        '<ul class="card__lista">' + u.itens.map(function (t) { return '<li><span aria-hidden="true">+</span>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '<p class="card__valor"><span>Valor</span><strong><small>R$</small><span data-conta="' + u.valor + '" data-casas="2">' + numero(u.valor, 2) + '</span></strong></p>' +
        '<a class="cta ' + (cor === 'bordo' ? 'cta--branco' : 'cta--bordo') + '" href="' + zap(c.contato.whatsapp, u.mensagem) + '" target="_blank" rel="noopener"><span>' + esc(u.botao) + '</span>' + icone('seta') + '</a>' +
        '</article>';
    }).join('');
    return '<section id="unidades" class="unidades" aria-label="Escolha sua casa">' +
      serra('preto') +
      '<h2 class="titulo revela">' + linha('Escolha') + linha('sua casa') + '</h2>' +
      '<div class="cards">' + cartoes + '</div>' +
      '</section>';
  }

  function comprar(c) {
    var k = c.compra;
    return '<section id="comprar" class="comprar" aria-label="Como comprar">' +
      serra('bordo') +
      '<div class="comprar__corpo">' +
        '<h2 class="titulo revela">' + linha('Como') + linha('comprar') + '</h2>' +
        '<div class="comprar__passos">' +
          '<ul class="comprar__lista">' + k.pontos.map(function (t) { return '<li class="revela-bloco"><span aria-hidden="true">+</span>' + esc(t) + '</li>'; }).join('') + '</ul>' +
          '<a class="cta cta--branco" href="' + zap(c.contato.whatsapp, k.mensagem) + '" target="_blank" rel="noopener"><span>' + esc(k.botao) + '</span>' + icone('seta') + '</a>' +
          '<p class="comprar__obs">' + esc(k.observacao) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="comprar__pattern" aria-hidden="true"><svg class="comprar__faixas"><rect width="100%" height="100%" fill="url(#chevron)"></rect></svg></div>' +
      '</section>';
  }

  function localizacao(c, m) {
    var l = c.localizacao;
    return '<section id="localizacao" class="local" aria-label="' + esc(l.titulo) + '">' +
      serra('preto') +
      '<div class="local__texto">' +
        '<h2 class="titulo revela">' + linha(l.titulo) + '</h2>' +
        '<p class="local__rua revela-bloco">' + (l.rua ? esc(l.rua) + '<br>' : '') + esc(l.cidade) + '</p>' +
        '<a class="cta cta--contorno" href="' + esc(l.url) + '" target="_blank" rel="noopener"><span>' + esc(l.botao) + '</span>' + icone('seta') + '</a>' +
      '</div>' +
      '<div class="local__mapa">' +
        '<img class="local__img" src="' + l.mapa + '" alt="Mapa estilizado com as ruas do entorno e a localização em ' + (l.rua ? esc(l.rua) + ', ' : '') + esc(l.cidade) + '." loading="lazy" decoding="async">' +
        '<div class="pino" aria-hidden="true"><i class="pino__onda"></i><span class="pino__corpo">' + simbolo(m) + '</span></div>' +
        '<small class="local__credito">' + esc(l.creditoMapa) + '</small>' +
      '</div>' +
      '</section>';
  }

  function contato(c, m) {
    var k = c.contato;
    function item(url, nome, rotulo, novaAba) {
      return '<li><a href="' + url + '"' + (novaAba ? ' target="_blank" rel="noopener"' : '') + '>' + icone(nome) + '<span>' + esc(rotulo).replace('@g', '<wbr>@g') + '</span></a></li>';
    }
    return '<section id="contato" class="fim" aria-label="Contato">' +
      grafismo(m, 'fim__grafismo') +
      '<div class="fim__corpo">' +
        logo(m, 'vertical', true, 'logo--branco fim__logo', 'Casa+. A casa que muda sua história.') + (c.empreendimento.parceiro ? '<img class="fim__parceiro" src="' + c.empreendimento.parceiro.imagem + '" alt="' + esc(c.empreendimento.parceiro.nome) + '">' : '') +
        '<ul class="fim__links">' +
          item(esc(k.instagramUrl), 'instagram', k.instagramUsuario, true) +
          item(zap(k.whatsapp), 'whatsapp', 'WhatsApp', true) +
          item('mailto:' + esc(k.email), 'email', k.email, false) +
          item(esc(k.enderecoUrl), 'endereco', 'Endereço', true) +
        '</ul>' +
        '<p class="fim__assina">Construção ' + esc(c.empreendimento.construtora) + '</p>' +
      '</div>' +
      '</section>';
  }

  function montar(c, m) {
    return '<div class="site" id="site">' +
      defs() +
      '<div id="scroller" class="scroller" tabindex="-1">' +
        '<main id="trilho" class="trilho">' +
          abertura(c, m) +
          ambientes(c, m) +
          planta(c, m) +
          unidades(c) +
          comprar(c) +
          localizacao(c, m) +
          contato(c, m) +
        '</main>' +
      '</div>' +
      fichas(c) +
      menu(c, m) +
      hud(c, m) +
      '</div>';
  }

  raiz.CasaTemplate = { montar: montar };
})(typeof window !== 'undefined' ? window : globalThis);
