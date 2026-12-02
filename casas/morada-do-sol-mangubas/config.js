/*
  CONFIGURAÇÃO DO EMPREENDIMENTO
  ------------------------------------------------------------------
  Todos os dados deste site ficam aqui. O LEIA-ME explica cada parte.
*/
window.SITE = {

  empreendimento: {
    nome: "Morada do Sol Mangubas",
    tituloLinhas: ["Morada", "do Sol", "Mangubas"],   // como o nome quebra no título grande
    subtitulo: "3 casas | Palmas/TO",
    // Linhas de informação sobre o empreendimento. Inclua ou apague linhas à vontade.
    // Quando tiver a data, inclua: { rotulo: "Previsão para conclusão", valor: "Mês de 2027" }
    informacoes: [
      { rotulo: "Endereço", valor: "Rua Mangubas, Quadra 20, Lote 19" }
    ],
    construtora: "JC Engenharia",
    seloMcmv: true                                     // mostra o selo Minha Casa Minha Vida
  },

  contato: {
    whatsapp: "5563992324571",
    instagramUrl: "https://www.instagram.com/casamais.to/",
    instagramUsuario: "@casamais.to",
    email: "casamais.incorp@gmail.com",
    enderecoUrl: "https://www.google.com/maps/search/?api=1&query=Rua+Mangubas,+Morada+do+Sol,+Palmas+-+TO,+77066-068"
  },

  fachada: {
    ceu: "assets/img/fachada-ceu.webp",
    casa: "assets/img/fachada-casa.webp",
    calcada: "assets/img/fachada-calcada.webp",
    alt: "Fachada com casas térreas, telhado cinza, muro escuro e garagens lado a lado.",
    largura: 1800,
    altura: 920,
    inicioCalcada: 730,
    centroCasas: 885,
    larguraCasas: 1560,
    focoX: 840,
    focoY: 600,
    janelaX: 810,
    janelaY: 436
  },

  ambientes: [
    {
      id: "sala", nome: ["Sala"],
      texto: "Sala de estar e jantar integradas à cozinha.",
      foto: "assets/img/sala.webp", video: "",
      alt: "Sala com sofá, TV na parede, mesa de jantar redonda e cozinha ao fundo.",
      proporcao: [1600, 1600],
      camera: { de: [0.56, 0.6, 1.04], ate: [0.5, 0.5, 1.3] }
    },
    {
      id: "banheiro", nome: ["Banheiro"],
      texto: "Acabamento que você sente no dia a dia.",
      foto: "assets/img/banheiro.webp", video: "",
      alt: "Banheiro com revestimento em porcelanato tom areia, bancada de granito escuro, box de vidro e iluminação embutida.",
      proporcao: [1600, 1600],
      camera: { de: [0.24, 0.62, 1.16], ate: [0.76, 0.44, 1.02] }
    }
  ],
  mostrarPlaceholders: false,
  textoPlaceholder: "Imagens em breve",

  planta: {
    imagem: "assets/img/planta.webp",
    imagemCelular: "assets/img/planta.webp",
    proporcao: [900, 2265],
    alt: "Planta humanizada vista de cima, com três casas de 2 quartos: duas na frente, lado a lado, com vaga, sala e cozinha integradas e jardim de inverno, e uma ao fundo.",
    dica: "Toque numa casa para abrir a ficha.",
    // Contorno de cada lote sobre a imagem, na grade abaixo (largura e altura).
    grade: [900, 2265],
    lotes: [
      { nome: "Casa 3", status: "disponivel", ficha: "casa-3", contorno: "0,0 900,0 900,682 0,682" },
      { nome: "Casa 2", status: "disponivel", ficha: "casa-2", contorno: "0,682 488,682 488,2265 0,2265" },
      { nome: "Casa 1", status: "disponivel", ficha: "casa-1", contorno: "488,682 900,682 900,2265 488,2265" }
    ]
  },

  unidades: [
    {
      id: "casa-1", nome: "Casa 1",
      terreno: 112.28, construida: 66.90, valor: 250000,
      destaque: "",
      itens: [
        "2 quartos, sendo 1 suíte",
        "Banheiro social",
        "Sala de estar e jantar",
        "Cozinha",
        "Jardim de inverno",
        "Varanda",
        "Área de serviço",
        "Vaga de garagem descoberta"
      ],
      botao: "Quero a Casa 1",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 1 do Morada do Sol Mangubas."
    },
    {
      id: "casa-2", nome: "Casa 2",
      terreno: 112.28, construida: 66.90, valor: 250000,
      destaque: "",
      itens: [
        "2 quartos, sendo 1 suíte",
        "Banheiro social",
        "Sala de estar e jantar",
        "Cozinha",
        "Jardim de inverno",
        "Varanda",
        "Área de serviço",
        "Vaga de garagem descoberta"
      ],
      botao: "Quero a Casa 2",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 2 do Morada do Sol Mangubas."
    },
    {
      id: "casa-3", nome: "Casa 3",
      terreno: 166.95, construida: 67.50, valor: 250000,
      destaque: "Maior terreno",
      itens: [
        "2 quartos, sendo 1 suíte",
        "Banheiro social",
        "Sala de estar e jantar",
        "Cozinha",
        "Varanda",
        "Área de serviço",
        "Vaga de garagem descoberta"
      ],
      botao: "Quero a Casa 3",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 3 do Morada do Sol Mangubas."
    }
  ],

  compra: {
    pontos: [
      "Financiamento pela Caixa no Minha Casa Minha Vida",
      "A gente facilita a sua entrada",
      "Análise de crédito gratuita e sem compromisso"
    ],
    botao: "Fazer minha análise de crédito",
    mensagem: "Olá! Quero fazer a análise de crédito para o Morada do Sol Mangubas.",
    observacao: "Valores e condições sujeitos à análise de crédito e à disponibilidade."
  },

  localizacao: {
    titulo: "Onde fica",
    mapa: "assets/img/mapa.svg",
    rua: "Rua Mangubas, Quadra 20, Lote 19",
    cidade: "Morada do Sol, Palmas/TO",
    botao: "Ver no mapa",
    url: "https://www.google.com/maps/search/?api=1&query=Rua+Mangubas,+Morada+do+Sol,+Palmas+-+TO,+77066-068",
    creditoMapa: "© OpenStreetMap"
  }
};
