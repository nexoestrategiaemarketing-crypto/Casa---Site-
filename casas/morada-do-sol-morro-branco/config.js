/*
  CONFIGURAÇÃO DO EMPREENDIMENTO
  ------------------------------------------------------------------
  Todos os dados deste site ficam aqui. O LEIA-ME explica cada parte.
*/
window.SITE = {

  empreendimento: {
    nome: "Morada do Sol Morro Branco",
    tituloLinhas: ["Morada", "do Sol", "Morro", "Branco"],   // como o nome quebra no título grande
    subtitulo: "3 casas | Palmas/TO",
    // Linhas de informação sobre o empreendimento. Inclua ou apague linhas à vontade.
    informacoes: [
      { rotulo: "Previsão para conclusão", valor: "Março de 2027" }   // A CONFIRMAR
    ],
    construtora: "JC Engenharia",
    seloMcmv: true                                     // mostra o selo Minha Casa Minha Vida
  },

  contato: {
    whatsapp: "5563992324571",
    instagramUrl: "https://www.instagram.com/casamais.to/",
    instagramUsuario: "@casamais.to",
    email: "casamais.incorp@gmail.com",
    enderecoUrl: "https://maps.app.goo.gl/zVzHEdG6faoKGFaE6"
  },

  fachada: {
    ceu: "assets/img/fachada-ceu.webp",
    casa: "assets/img/fachada-casa.webp",
    calcada: "assets/img/fachada-calcada.webp",
    alt: "Fachada com três casas térreas, telhado cinza, muro escuro e garagens cobertas lado a lado.",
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
    proporcao: [564, 1430],
    alt: "Planta humanizada vista de cima, com três casas: duas na frente, com garagem, sala e cozinha integradas e três quartos, e uma ao fundo.",
    dica: "Toque numa casa disponível para abrir a ficha.",
    // Contorno de cada lote sobre a imagem, na grade abaixo (largura e altura).
    grade: [564, 1430],
    lotes: [
      { nome: "Casa 3", status: "vendida", ficha: "", contorno: "0,0 564,0 564,427 0,427" },
      { nome: "Casa 2", status: "disponivel", ficha: "casa-2", contorno: "0,427 314,427 314,1430 0,1430" },
      { nome: "Casa 1", status: "disponivel", ficha: "casa-1", contorno: "314,427 564,427 564,1430 314,1430" }
    ]
  },

  unidades: [
    {
      id: "casa-1", nome: "Casa 1",
      terreno: 139.37, construida: 82.51, valor: 260000,
      destaque: "",
      itens: [
        "3 quartos, sendo 1 suíte",
        "Banheiro social",
        "Sala de estar e jantar",
        "Varanda",
        "Cozinha",
        "Área de serviço",
        "Vaga de garagem coberta"          // A CONFIRMAR
      ],
      botao: "Quero a Casa 1",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 1 do Morada do Sol Morro Branco."
    },
    {
      id: "casa-2", nome: "Casa 2",
      terreno: 140.81, construida: 82.56, valor: 260000,
      destaque: "",
      itens: [
        "3 quartos, sendo 1 suíte",
        "Banheiro social",
        "Sala de estar e jantar",
        "Varanda",
        "Cozinha",
        "Área de serviço",
        "Vaga de garagem coberta"          // A CONFIRMAR
      ],
      botao: "Quero a Casa 2",
      mensagem: "Olá! Vi a apresentação e quero saber mais sobre a Casa 2 do Morada do Sol Morro Branco."
    }
  ],

  compra: {
    pontos: [
      "Financiamento pela Caixa no Minha Casa Minha Vida",
      "A gente facilita a sua entrada",
      "Análise de crédito gratuita e sem compromisso"
    ],
    botao: "Fazer minha análise de crédito",
    mensagem: "Olá! Quero fazer a análise de crédito para o Morada do Sol Morro Branco.",
    observacao: "Valores e condições sujeitos à análise de crédito e à disponibilidade."
  },

  localizacao: {
    titulo: "Onde fica",
    mapa: "assets/img/mapa.svg",
    rua: "Avenida Morro Branco, Quadra 117, Lote 9",
    cidade: "Morada do Sol, Palmas/TO",
    botao: "Ver no mapa",
    url: "https://maps.app.goo.gl/zVzHEdG6faoKGFaE6",
    creditoMapa: "© OpenStreetMap"
  }
};
