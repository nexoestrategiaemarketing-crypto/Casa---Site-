/*
  CONFIGURAÇÃO DO SITE CASA+
  ------------------------------------------------------------------
  Contatos, endereço das apresentações e regras do simulador ficam aqui.
  Os textos das seções ficam no index.html.

  CASAS DISPONÍVEIS: o site NÃO guarda a lista de casas. Ele lê a lista
  da pasta "casas" (as apresentações, que ficam em dominio.com/casas).
  Para incluir, tirar ou mudar o valor de uma casa, altere só o
  casas/config.js. A página inicial se atualiza sozinha.
*/
window.CASA = {

  whatsapp: "5563992324571",
  telefone: "(63) 99232-4571",
  mensagem: "Olá! Vim pelo site da Casa+ e quero sair do aluguel.",

  // Pasta das apresentações ("Casas disponíveis"). É dela que o site puxa as casas.
  apresentacoes: "casas/",

  // Recebimento dos contatos do simulador (Web3Forms).
  formulario: {
    url: "https://api.web3forms.com/submit",
    chave: "b8afd69e-8c01-42a3-9b94-a2e566357177"
  },

  // Regras do Minha Casa Minha Vida usadas no simulador e no selo de faixa das casas.
  // São as faixas de Palmas, as mesmas do simulador do site antigo. Quando mudarem, ajuste só aqui.
  // Juros por faixa em Palmas: F1 4% a 4,75%, F2 5% a 7%, F3 7,66% a 8,16%, F4 10% (o cálculo usa o valor abaixo).
  simulador: {
    rendaMinima: 1621,
    rendaMaxima: 13000,
    imovelMinimo: 220000,
    imovelMaximo: 600000,
    parcelaSobreRenda: 0.30,   // parcela de até 30% da renda
    entradaMinima: 0.20,       // 20% do valor, depois do subsídio
    idadeLimite: 80,           // o financiamento termina até os 80 anos
    prazoMaximo: 420,          // meses
    prazoPadrao: 360,          // abaixo disso o simulador avisa que o prazo foi reduzido pela idade
    seguroMensal: 0.00028,     // seguros sobre o saldo financiado
    taxaMensal: 25,            // taxa de administração
    faixas: [
      { numero: 1, rendaAte: 3200,  juros: 4,    imovelAte: 255000, subsidio: 49500 },
      { numero: 2, rendaAte: 5000,  juros: 5,    imovelAte: 255000, subsidio: 30000 },
      { numero: 3, rendaAte: 9600,  juros: 7.91, imovelAte: 400000, subsidio: 0 },
      { numero: 4, rendaAte: 13000, juros: 10,   imovelAte: 600000, subsidio: 0 }
    ]
  }
};
