/*
  CONFIGURAÇÃO DO EMPREENDIMENTO
  ------------------------------------------------------------------
  Todos os dados deste site ficam aqui. O LEIA-ME explica cada parte.
*/
window.SITE = {

  empreendimento: {
    nome: "Morada do Sol Jequitibá",
    tituloLinhas: ["Morada", "do Sol", "Jequitibá"],   // como o nome quebra no título grande
    subtitulo: "4 casas | Palmas/TO",
    // Linhas de informação sobre o empreendimento. Inclua ou apague linhas à vontade.
    informacoes: [
      { rotulo: "Previsão para conclusão", valor: "Março de 2027" }
    ],
    construtora: "JC Engenharia",
    seloMcmv: true                                     // mostra o selo Minha Casa Minha Vida
  },

  contato: {
    whatsapp: "5563992324571",
    instagramUrl: "https://www.instagram.com/casamais.to/",
    instagramUsuario: "@casamais.to",
    email: "casamais.incorp@gmail.com",
    enderecoUrl: "https://maps.app.goo.gl/vHfdavpVaz1GmXee7"
  },

  fachada: {
    ceu: "assets/img/fachada-ceu.webp",
    casa: "assets/img/fachada-casa.webp",
    calcada: "assets/img/fachada-calcada.webp",
    alt: "Fachada com quatro casas térreas, telhado cinza, muro escuro e garagens lado a lado.",
    largura: 1800,
    altura: 1070,
    inicioCalcada: 776,
    centroCasas: 842,
    larguraCasas: 1620,
    focoX: 842,
    focoY: 640,
    janelaX: 768,
    janelaY: 487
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
    proporcao: [574, 1248],
    alt: "Planta humanizada vista de cima, com quatro casas, sala e cozinha integradas, dois quartos, banheiro e área verde central.",
    dica: "Toque numa casa disponível para abrir a ficha.",
    // Contorno de cada lote sobre a imagem, na grade abaixo (largura e altura).
    grade: [574, 1248],
    lotes: [
      { nome: "Casa 2", status: "disponivel", ficha: "casa-2", contorno: "0,0 283,0 283,617 0,617" },
      { nome: "Casa 3", status: "disponivel", ficha: "casa-3", contorno: "283,0 574,0 574,617 283,617" },
      { nome: "Casa 1", status: "disponivel", ficha: "casa-1", contorno: "0,617 283,617 283,1248 0,1248" },
      { nome: "Casa 4", status: "disponivel", ficha: "casa-4", contorno: "283,617 574,617 574,1248 283,1248" }
    ]
  },

  unidades: [
    {
      id: "casa-1", nome: "Casa 1",
      terreno: 154.96, construida: 64.11, valor: 220000,
      destaque: "Terreno maior",
      itens: [
        "2 quartos, sendo 1 suíte",
        "1 banheiro social",
        "Sala de estar e jantar",
        "Cozinha",
        "Área de serviço",
        "Vaga de garagem descoberta"
      ],
      botao: "Quero a Casa 1",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 1 do Morada do Sol Jequitibá."
    },
    {
      id: "casa-2", nome: "Casa 2",
      terreno: 98.79, construida: 64.11, valor: 220000,
      destaque: "",
      itens: [
        "2 quartos, sendo 1 suíte",
        "1 banheiro social",
        "Sala de estar e jantar",
        "Cozinha",
        "Área de serviço",
        "Vaga de garagem descoberta"
      ],
      botao: "Quero a Casa 2",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 2 do Morada do Sol Jequitibá."
    },
    {
      id: "casa-3", nome: "Casa 3",
      terreno: 98.79, construida: 64.11, valor: 220000,
      destaque: "",
      itens: [
        "2 quartos, sendo 1 suíte",
        "1 banheiro social",
        "Sala de estar e jantar",
        "Cozinha",
        "Área de serviço",
        "Vaga de garagem descoberta"
      ],
      botao: "Quero a Casa 3",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 3 do Morada do Sol Jequitibá."
    },
    {
      id: "casa-4", nome: "Casa 4",
      terreno: 154.96, construida: 64.11, valor: 220000,
      destaque: "Terreno maior",
      itens: [
        "2 quartos, sendo 1 suíte",
        "1 banheiro social",
        "Sala de estar e jantar",
        "Cozinha",
        "Área de serviço",
        "Vaga de garagem descoberta"
      ],
      botao: "Quero a Casa 4",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 4 do Morada do Sol Jequitibá."
    }
  ],

  compra: {
    pontos: [
      "Financiamento pela Caixa no Minha Casa Minha Vida",
      "A gente facilita a sua entrada",
      "Análise de crédito gratuita e sem compromisso"
    ],
    botao: "Fazer minha análise de crédito",
    mensagem: "Olá! Quero fazer a análise de crédito para o Morada do Sol Jequitibá.",
    observacao: "Valores e condições sujeitos à análise de crédito e à disponibilidade."
  },

  localizacao: {
    titulo: "Onde fica",
    mapa: "assets/img/mapa.svg",
    rua: "Rua Jequitibá",
    cidade: "Palmas/TO",
    botao: "Ver no mapa",
    url: "https://maps.app.goo.gl/vHfdavpVaz1GmXee7",
    creditoMapa: "© OpenStreetMap"
  }
};
