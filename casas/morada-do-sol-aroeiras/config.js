/*
  CONFIGURAÇÃO DO EMPREENDIMENTO
  ------------------------------------------------------------------
  Todos os dados deste site ficam aqui. O LEIA-ME explica cada parte.
*/
window.SITE = {

  empreendimento: {
    nome: "Morada do Sol Aroeiras",
    tituloLinhas: ["Morada", "do Sol", "Aroeiras"],   // como o nome quebra no título grande
    subtitulo: "4 casas | Palmas/TO",
    // Linhas de informação sobre o empreendimento. Inclua ou apague linhas à vontade.
    // Quando tiver a data, inclua: { rotulo: "Previsão para conclusão", valor: "Mês de 2027" }
    informacoes: [
      { rotulo: "Endereço", valor: "Rua Aroeiras, Quadra 31, Lote 26" }
    ],
    construtora: "JC Engenharia",
    seloMcmv: true                                     // mostra o selo Minha Casa Minha Vida
  },

  contato: {
    whatsapp: "5563992324571",
    instagramUrl: "https://www.instagram.com/casamais.to/",
    instagramUsuario: "@casamais.to",
    email: "casamais.incorp@gmail.com",
    enderecoUrl: "https://maps.app.goo.gl/17naZp3LXzzjFG7G9"
  },

  // Imagens ilustrativas geradas a partir do projeto (render e planta humanizada).
  fachada: {
    ceu: "assets/img/fachada-ceu.webp",
    casa: "assets/img/fachada-casa.webp",
    calcada: "assets/img/fachada-calcada.webp",
    alt: "Fachada ilustrativa com quatro casas térreas brancas de esquina, muro baixo e portões de garagem em ripas escuras.",
    largura: 1800,
    altura: 817,
    inicioCalcada: 519,
    centroCasas: 954,
    larguraCasas: 1500,
    focoX: 971,
    focoY: 423,
    janelaX: 954,
    janelaY: 307
  },

  ambientes: [
    {
      id: "sala", nome: ["Sala"],
      texto: "Sala de estar e jantar integradas à cozinha.",
      foto: "assets/img/sala.webp", video: "",
      alt: "Sala ilustrativa com sofá cinza, mesa de jantar redonda e cozinha em L com bancada de granito ao fundo.",
      proporcao: [1600, 2000],
      camera: { de: [0.5, 0.58, 1.06], ate: [0.5, 0.48, 1.28] }
    },
    {
      id: "banheiro", nome: ["Banheiro"],
      texto: "Acabamento que você sente no dia a dia.",
      foto: "assets/img/banheiro.webp", video: "",
      alt: "Banheiro ilustrativo com porcelanato cinza claro, bancada de granito escuro e box de vidro.",
      proporcao: [1600, 2000],
      camera: { de: [0.3, 0.6, 1.12], ate: [0.7, 0.46, 1.04] }
    }
  ],
  mostrarPlaceholders: false,
  textoPlaceholder: "Imagens em breve",

  planta: {
    imagem: "assets/img/planta.webp",
    imagemCelular: "assets/img/planta.webp",
    proporcao: [900, 2100],
    alt: "Planta humanizada ilustrativa vista de cima, com quatro casas de 2 quartos lado a lado, cada uma com vaga descoberta, varanda, sala e cozinha integradas, banheiro e área de serviço. A Casa 1 fica na esquina.",
    dica: "Toque numa casa para abrir a ficha.",
    // Contorno de cada lote sobre a imagem, na grade abaixo (largura e altura).
    grade: [900, 2100],
    lotes: [
      { nome: "Casa 1", status: "disponivel", ficha: "casa-1", contorno: "6,19 882,19 882,763 6,763" },
      { nome: "Casa 2", status: "disponivel", ficha: "casa-2", contorno: "6,763 882,763 882,1161 6,1161" },
      { nome: "Casa 3", status: "disponivel", ficha: "casa-3", contorno: "6,1161 882,1161 882,1559 6,1559" },
      { nome: "Casa 4", status: "disponivel", ficha: "casa-4", contorno: "6,1559 882,1559 882,2091 6,2091" }
    ]
  },

  unidades: [
    {
      id: "casa-1", nome: "Casa 1",
      terreno: 140.12, construida: 64.34, valor: 260000,
      destaque: "Esquina",
      itens: [
        "2 quartos",
        "Banheiro social",
        "Sala de estar e jantar",
        "Cozinha",
        "Varanda",
        "Área de serviço",
        "Vaga de garagem descoberta"
      ],
      botao: "Quero a Casa 1",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 1 do Morada do Sol Aroeiras."
    },
    {
      id: "casa-2", nome: "Casa 2",
      terreno: 83.70, construida: 64.56, valor: 240000,
      destaque: "",
      itens: [
        "2 quartos",
        "Banheiro social",
        "Sala de estar e jantar",
        "Cozinha",
        "Varanda",
        "Área de serviço",
        "Vaga de garagem descoberta"
      ],
      botao: "Quero a Casa 2",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 2 do Morada do Sol Aroeiras."
    },
    {
      id: "casa-3", nome: "Casa 3",
      terreno: 83.70, construida: 64.56, valor: 240000,
      destaque: "",
      itens: [
        "2 quartos",
        "Banheiro social",
        "Sala de estar e jantar",
        "Cozinha",
        "Varanda",
        "Área de serviço",
        "Vaga de garagem descoberta"
      ],
      botao: "Quero a Casa 3",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 3 do Morada do Sol Aroeiras."
    },
    {
      id: "casa-4", nome: "Casa 4",
      terreno: 111.98, construida: 65.25, valor: 250000,
      destaque: "",
      itens: [
        "2 quartos",
        "Banheiro social",
        "Sala de estar e jantar",
        "Cozinha",
        "Varanda",
        "Área de serviço",
        "Vaga de garagem descoberta"
      ],
      botao: "Quero a Casa 4",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 4 do Morada do Sol Aroeiras."
    }
  ],

  compra: {
    pontos: [
      "Financiamento pela Caixa no Minha Casa Minha Vida",
      "A gente facilita a sua entrada",
      "Análise de crédito gratuita e sem compromisso"
    ],
    botao: "Fazer minha análise de crédito",
    mensagem: "Olá! Quero fazer a análise de crédito para o Morada do Sol Aroeiras.",
    observacao: "Valores e condições sujeitos à análise de crédito e à disponibilidade. Imagens ilustrativas."
  },

  localizacao: {
    titulo: "Onde fica",
    mapa: "assets/img/mapa.svg",
    rua: "Rua Aroeiras, Quadra 31, Lote 26",
    cidade: "Morada do Sol, Palmas/TO",
    botao: "Ver no mapa",
    url: "https://maps.app.goo.gl/17naZp3LXzzjFG7G9",
    creditoMapa: "© OpenStreetMap"
  }
};
