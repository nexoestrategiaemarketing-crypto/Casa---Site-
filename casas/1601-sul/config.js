/*
  CONFIGURAÇÃO DO EMPREENDIMENTO
  ------------------------------------------------------------------
  Todos os dados deste site ficam aqui. O LEIA-ME explica cada parte.
*/
window.SITE = {

  empreendimento: {
    nome: "1601 Sul",
    tituloLinhas: ["1601", "Sul"],   // como o nome quebra no título grande
    subtitulo: "2 casas | Palmas/TO",
    // Linhas de informação sobre o empreendimento. Inclua ou apague linhas à vontade.
    informacoes: [
      { rotulo: "Previsão da obra", valor: "Outubro de 2026" }
    ],
    construtora: "JC Engenharia",
    seloMcmv: true,                  // mostra o selo Minha Casa Minha Vida
    // Logo de parceiro, ao lado da Casa+. Apague este bloco para não mostrar.
    parceiro: { imagem: "assets/img/jc-engenharia.svg", nome: "JC Engenharia" }
  },

  contato: {
    whatsapp: "5563992324571",
    instagramUrl: "https://www.instagram.com/casamais.to/",
    instagramUsuario: "@casamais.to",
    email: "casamais.incorp@gmail.com",
    enderecoUrl: "https://maps.app.goo.gl/4wNe1VnKjaozwnCVA"
  },

  fachada: {
    ceu: "assets/img/fachada-ceu.webp",
    casa: "assets/img/fachada-casa.webp",
    calcada: "assets/img/fachada-calcada.webp",
    alt: "Fachada de duas casas com volumes pretos, paredes cinza e brancas, e calçada de pedra portuguesa.",
    largura: 1800,
    altura: 903,
    inicioCalcada: 701,
    centroCasas: 866,
    larguraCasas: 1300,
    focoX: 866,
    focoY: 430,
    janelaX: 866,
    janelaY: 380
  },

  ambientes: [
    {
      id: "servico", nome: ["Área de", "serviço"],
      texto: "Área de serviço com churrasqueira.",
      foto: "assets/img/servico.webp", video: "",
      alt: "Lateral da casa com churrasqueira de pedra, área de serviço coberta e gramado.",
      proporcao: [1800, 1013],
      camera: { de: [0.82, 0.55, 1.12], ate: [0.5, 0.5, 1.02] }
    },
    {
      id: "garagem", nome: ["Garagem"],
      texto: "Vaga de garagem descoberta.",
      foto: "assets/img/garagem.webp", video: "",
      alt: "Frente da casa com vaga de garagem descoberta, porta de vidro e muro branco.",
      proporcao: [1800, 1013],
      camera: { de: [0.3, 0.6, 1.12], ate: [0.62, 0.5, 1.02] }
    }
  ],
  mostrarPlaceholders: false,
  textoPlaceholder: "Imagens em breve",

  planta: {
    imagem: "assets/img/planta.webp",
    imagemCelular: "assets/img/planta.webp",
    proporcao: [800, 2238],
    alt: "Planta humanizada vista de cima, com duas casas lado a lado, garagem, sala, cozinha, três quartos e jardim nos fundos.",
    dica: "Toque numa casa disponível para abrir a ficha.",
    // Contorno de cada lote sobre a imagem, na grade abaixo (largura e altura).
    grade: [800, 2238],
    lotes: [
      { nome: "Casa 1", status: "vendida", ficha: "", contorno: "0,0 425,0 425,2238 0,2238" },
      { nome: "Casa 2", status: "disponivel", ficha: "casa-2", contorno: "425,0 800,0 800,2238 425,2238" }
    ]
  },

  unidades: [
    
    {
      id: "casa-2", nome: "Casa 2",
      terreno: 112.5, construida: 77.62, valor: 430000,
      destaque: "",
      itens: [
        "3 quartos, sendo 1 suíte",
        "Banheiro social",
        "Sala de estar e jantar",
        "Cozinha",
        "Área de serviço com churrasqueira",
        "Jardim de inverno",
        "Vaga de garagem descoberta"
      ],
      botao: "Quero a Casa 2",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 2 do 1601 Sul."
    }
  ],

  compra: {
    pontos: [
      "Financiamento pela Caixa no Minha Casa Minha Vida",
      "A gente facilita a sua entrada",
      "Análise de crédito gratuita e sem compromisso"
    ],
    botao: "Fazer minha análise de crédito",
    mensagem: "Olá! Quero fazer a análise de crédito para o 1601 Sul.",
    observacao: "Valores e condições sujeitos à análise de crédito e à disponibilidade."
  },

  localizacao: {
    titulo: "Onde fica",
    mapa: "assets/img/mapa.svg",
    rua: "",
    cidade: "Palmas/TO",
    botao: "Ver no mapa",
    url: "https://maps.app.goo.gl/4wNe1VnKjaozwnCVA",
    creditoMapa: "© OpenStreetMap"
  }
};
