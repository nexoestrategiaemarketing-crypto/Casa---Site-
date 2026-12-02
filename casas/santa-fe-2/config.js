/*
  CONFIGURAÇÃO DO EMPREENDIMENTO
  ------------------------------------------------------------------
  Todos os dados deste site ficam aqui. O LEIA-ME explica cada parte.
*/
window.SITE = {

  empreendimento: {
    nome: "Santa Fé 2",
    tituloLinhas: ["Santa", "Fé 2"],   // como o nome quebra no título grande
    subtitulo: "2 casas | Palmas/TO",
    // Linhas de informação sobre o empreendimento. Inclua ou apague linhas à vontade.
    informacoes: [
      { rotulo: "Previsão da obra", valor: "Janeiro de 2027" }
    ],
    construtora: "JC Engenharia",
    seloMcmv: true                     // mostra o selo Minha Casa Minha Vida
  },

  contato: {
    whatsapp: "5563992324571",
    instagramUrl: "https://www.instagram.com/casamais.to/",
    instagramUsuario: "@casamais.to",
    email: "casamais.incorp@gmail.com",
    enderecoUrl: "https://maps.app.goo.gl/RoLiLGuvdSfvajt19"
  },

  fachada: {
    ceu: "assets/img/fachada-ceu.webp",
    casa: "assets/img/fachada-casa.webp",
    calcada: "assets/img/fachada-calcada.webp",
    alt: "Fachada de duas casas geminadas com muro cinza, portões brancos e calçada em bloquete.",
    largura: 1434,
    altura: 1194,
    inicioCalcada: 972,
    centroCasas: 716,
    larguraCasas: 1400,
    focoX: 713,
    focoY: 830,
    janelaX: 600,
    janelaY: 488
  },

  ambientes: [
    {
      id: "sala", nome: ["Sala"],
      texto: "Sala de TV, jantar e cozinha integrados.",
      foto: "assets/img/sala.webp", video: "",
      alt: "Sala integrada com sofá claro, TV na parede, mesa de jantar e cozinha ao fundo.",
      proporcao: [1600, 2000],
      camera: { de: [0.72, 0.6, 1.12], ate: [0.28, 0.54, 1.02] }
    },
    {
      id: "banheiro", nome: ["Banheiro"],
      texto: "Acabamento que você sente no dia a dia.",
      foto: "assets/img/banheiro.webp", video: "",
      alt: "Banheiro com revestimento em porcelanato tom areia, bancada de granito escuro, box de vidro e iluminação embutida.",
      proporcao: [1600, 1600],
      camera: { de: [0.24, 0.62, 1.16], ate: [0.76, 0.44, 1.02] }
    },
    {
      id: "varanda", nome: ["Varanda"],
      texto: "Garagem coberta e varanda gourmet.",
      foto: "assets/img/varanda.webp", video: "",
      alt: "Garagem coberta com piso cerâmico, churrasqueira de tijolos e bancada de pia.",
      proporcao: [1434, 1434],
      camera: { de: [0.34, 0.62, 1.14], ate: [0.72, 0.5, 1.02] }
    }
  ],
  mostrarPlaceholders: false,
  textoPlaceholder: "Imagens em breve",

  planta: {
    imagem: "assets/img/planta.webp",
    imagemCelular: "assets/img/planta.webp",
    proporcao: [781, 1947],
    alt: "Planta humanizada vista de cima, com duas casas lado a lado, garagem, sala integrada, quartos, banheiro e quintal gramado.",
    dica: "Toque numa casa disponível para abrir a ficha.",
    // Contorno de cada lote sobre a imagem, na grade abaixo (largura e altura).
    grade: [781, 1947],
    lotes: [
      { nome: "Casa 2", status: "disponivel", ficha: "casa-2", contorno: "0,0 386,0 386,1947 0,1947" },
      { nome: "Casa 1", status: "disponivel", ficha: "casa-1", contorno: "386,0 781,0 781,1947 386,1947" }
    ]
  },

  unidades: [
    {
      id: "casa-1", nome: "Casa 1",
      terreno: 180.05, construida: 90.92, valor: 310000,
      destaque: "",
      itens: [
        "2 quartos, sendo 1 suíte",
        "Banheiro social",
        "Sala de TV, jantar e cozinha integrados",
        "Área de serviço",
        "Laje",
        "Garagem coberta e varanda gourmet"
      ],
      botao: "Quero a Casa 1",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 1 do Santa Fé 2."
    },
    {
      id: "casa-2", nome: "Casa 2",
      terreno: 179.95, construida: 95.12, valor: 350000,
      destaque: "3 quartos",
      itens: [
        "3 quartos, sendo 1 suíte",
        "Banheiro social",
        "Sala de TV, jantar e cozinha integrados",
        "Área de serviço descoberta",
        "Laje",
        "Garagem coberta e varanda gourmet"
      ],
      botao: "Quero a Casa 2",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 2 do Santa Fé 2."
    }
  ],

  compra: {
    pontos: [
      "Financiamento pela Caixa no Minha Casa Minha Vida",
      "A gente facilita a sua entrada",
      "Análise de crédito gratuita e sem compromisso"
    ],
    botao: "Fazer minha análise de crédito",
    mensagem: "Olá! Quero fazer a análise de crédito para o Santa Fé 2.",
    observacao: "Valores e condições sujeitos à análise de crédito e à disponibilidade."
  },

  localizacao: {
    titulo: "Onde fica",
    mapa: "assets/img/mapa.svg",
    rua: "",
    cidade: "Palmas/TO",
    botao: "Ver no mapa",
    url: "https://maps.app.goo.gl/RoLiLGuvdSfvajt19",
    creditoMapa: "© OpenStreetMap"
  }
};
