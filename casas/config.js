/*
  PÁGINA DE CASAS DISPONÍVEIS
  ------------------------------------------------------------------
  Para incluir um empreendimento: coloque a pasta da apresentação aqui dentro,
  salve uma foto em assets/img e copie um dos blocos de "casas".
  Para retirar um empreendimento vendido, apague o bloco dele.
  A ordem na página é automática, do mais barato para o mais caro (pelo "aPartirDe").
  A faixa do Minha Casa Minha Vida sai do valor: até 255 mil Faixas 1 e 2,
  até 400 mil Faixa 3, até 600 mil Faixa 4. Para escrever outra, use
  faixa: "Faixa 2" no bloco da casa; para esconder, faixa: "".
*/
window.HUB = {
  titulo: ["Casas", "disponíveis"],
  texto: "Escolha uma casa e conheça por dentro.",

  casas: [
    {
      nome: ["Morada do Sol", "Jequitibá"],
      link: "morada-do-sol-jequitiba/",
      imagem: "assets/img/jequitiba.webp",
      alt: "Fachada do Morada do Sol Jequitibá, com quatro casas e garagens lado a lado.",
      situacao: "Previsão: março de 2027",
      pronta: false,
      dados: ["4 casas disponíveis", "2 quartos com suíte", "Palmas/TO"],
      aPartirDe: "220 mil"
    },
    {
      nome: ["Santa Fé 2"],
      link: "santa-fe-2/",
      imagem: "assets/img/santa-fe-2.webp",
      alt: "Fachada do Santa Fé 2, com duas casas geminadas e portões brancos.",
      situacao: "Previsão: janeiro de 2027",
      pronta: false,
      dados: ["2 casas disponíveis", "2 e 3 quartos com suíte", "Palmas/TO"],
      aPartirDe: "310 mil"
    },
    {
      nome: ["1601 Sul"],
      link: "1601-sul/",
      imagem: "assets/img/1601-sul.webp",
      alt: "Fachada do 1601 Sul, com duas casas de volumes pretos e paredes cinza e brancas.",
      situacao: "Previsão: outubro de 2026",
      pronta: false,
      dados: ["1 casa disponível", "3 quartos com suíte", "Palmas/TO"],
      aPartirDe: "430 mil"
    },
    {
      nome: ["Morada do Sol", "Morro Branco"],
      link: "morada-do-sol-morro-branco/",
      imagem: "assets/img/morro-branco.webp",
      alt: "Fachada do Morada do Sol Morro Branco, com três casas e garagens cobertas lado a lado.",
      situacao: "Previsão: março de 2027",
      pronta: false,
      dados: ["2 casas disponíveis", "3 quartos com suíte", "Palmas/TO"],
      aPartirDe: "260 mil"
    },
    {
      nome: ["Morada do Sol", "Mangubas"],
      link: "morada-do-sol-mangubas/",
      imagem: "assets/img/mangubas.webp",
      alt: "Fachada do Morada do Sol Mangubas, com casas térreas e garagens lado a lado.",
      situacao: "",
      pronta: false,
      dados: ["3 casas disponíveis", "2 quartos com suíte", "Palmas/TO"],
      aPartirDe: "250 mil"
    },
    {
      nome: ["Morada do Sol", "Aroeiras"],
      link: "morada-do-sol-aroeiras/",
      imagem: "assets/img/aroeiras.webp",
      alt: "Fachada ilustrativa do Morada do Sol Aroeiras, com quatro casas térreas de esquina.",
      situacao: "Lançamento",
      pronta: false,
      dados: ["4 casas disponíveis", "2 quartos", "Palmas/TO"],
      aPartirDe: "240 mil"
    }
  ],

  contato: {
    chamada: "Ficou com alguma dúvida?",
    botao: "Fale com a gente",
    whatsapp: "5563992324571",
    instagramUrl: "https://www.instagram.com/casamais.to/",
    instagramUsuario: "@casamais.to",
    construtora: "JC Engenharia",
    observacao: "Valores e condições sujeitos à análise de crédito e à disponibilidade."
  }
};
