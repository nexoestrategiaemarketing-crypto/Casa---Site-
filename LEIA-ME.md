# Casa+ | Site

Site institucional da Casa+: abertura, casas disponíveis, como funciona, simulador do Minha Casa Minha Vida, time, entregas e dúvidas.

É um site estático: HTML, CSS e JavaScript puros, sem etapa de build. O Netlify publica a pasta como está.

## Casas disponíveis: de onde vêm

As apresentações das casas ficam dentro deste projeto, na pasta `casas/`, e são publicadas junto com o site: a página "Casas disponíveis" fica em `dominio.com/casas/` e cada apresentação em `dominio.com/casas/nome-do-empreendimento/`.

A página inicial **não guarda a lista de casas**. Ela lê o `casas/config.js` toda vez que alguém abre o site.

Para incluir, tirar ou mudar o valor de uma casa:

1. Altere o `casas/config.js` (e a pasta da apresentação, se for uma casa nova). O `casas/LEIA-ME.md` explica cada parte.
2. Publique o site.

Pronto. A página inicial e a página de casas mostram a mudança juntas. Os cards saem em ordem de preço, do mais barato ao mais caro, com o selo da faixa do Minha Casa Minha Vida, e cada um abre a apresentação da casa.

Se a lista não carregar, o site mostra um botão para abrir a página de casas.

A pasta das apresentações fica indicada em `config.js`, no campo `apresentacoes`.

## Onde mudar cada coisa

- **WhatsApp, telefone e mensagem padrão:** `config.js`.
- **Regras do simulador** (faixas de renda, juros, teto do imóvel, subsídio): `config.js`, em `simulador`. O selo de faixa dos cards usa a mesma tabela.
- **Textos das seções, perguntas frequentes, time e fotos de entregas:** `index.html`.
- **Cores, tamanhos e espaçamentos:** `assets/css/site.css`.
- **Animações, simulador e leitura das casas:** `assets/js/site.js`.

Depois de mudar o CSS ou o JavaScript, troque o número de `?v=` nas linhas desses arquivos em `index.html`, para o navegador de quem já visitou o site buscar a versão nova.

## Fotos

As imagens ficam em `assets/img`, em WebP. Para trocar uma foto do time ou das entregas, salve a nova com o mesmo nome. A foto da abertura é `familia.webp`.

## Marca

- Cores do manual: bordô `#722020`, preto, cinza claro `#CCCACA` e branco.
- Títulos em Archivo (a mesma fonte do site anterior, carregada do Google Fonts) e textos em Inter.
- Logo, símbolo e selo do Minha Casa Minha Vida são vetores, em `assets/js/marca.js`.

## Ver no computador antes de publicar

Dentro da pasta do site:

```
python -m http.server 5530
```

E abra `http://localhost:5530`. Para ver a versão sem animações (a que aparece para quem pede menos movimento no aparelho), use `http://localhost:5530/?calmo`.

## Contatos do simulador

O formulário envia os contatos pelo Web3Forms (chave em `config.js`). Se o envio falhar, a pessoa vê um botão para falar direto no WhatsApp, já com o resumo da simulação.

## Bibliotecas

GSAP e ScrollTrigger (animação) e Lenis (rolagem suave), em `assets/js/vendor`. O site não depende de serviços externos para funcionar, só da página de apresentações para listar as casas.
