# Casa+ | Casas disponíveis

Esta pasta é o site completo: a página principal com a lista de casas e, dentro dela, uma pasta para cada apresentação. Tudo é publicado junto, num endereço só.

- `/` mostra as casas disponíveis
- `/morada-do-sol-jequitiba/`, `/morada-do-sol-morro-branco/`, `/morada-do-sol-mangubas/`, `/santa-fe-2/` e `/1601-sul/` são as apresentações

## Faz parte do site da Casa+

Esta pasta fica dentro do projeto do site da Casa+ e é publicada junto com ele, em `dominio.com/casas/`. A página inicial do site lê o `config.js` desta pasta para mostrar as casas disponíveis, então incluir, tirar ou mudar o valor de uma casa aqui já atualiza as duas páginas. Não mude o nome nem o lugar do `config.js`, nem os campos de cada casa (`nome`, `link`, `imagem`, `dados`, `aPartirDe`).

O endereço antigo (`apresentacao-casamais.netlify.app`) só redireciona: qualquer link dele leva para a mesma página em `casamais.tec.br/casas/`. Não publique esta pasta lá.

## Como publicar

1. Esta pasta é publicada junto com o site (veja o LEIA-ME da pasta principal do site).
2. Com o endereço final em mãos, rode dentro da pasta, trocando pelo seu endereço:

   `node ferramentas/definir-dominio.mjs https://seudominio.com.br/casas`

   Isso preenche a prévia do WhatsApp de todas as páginas de uma vez.
3. Publique o site de novo.
4. Cole o link numa conversa do WhatsApp para conferir a prévia.

## Como manter

- **Casa vendida ou novo valor:** altere o `config.js` da apresentação e o bloco dela no `config.js` desta pasta.
- **Empreendimento esgotado:** apague o bloco dele no `config.js` desta pasta.
- **Novo empreendimento:** coloque a pasta da apresentação aqui dentro, salve uma foto em `assets/img` e copie um dos blocos em `casas`, no `config.js` desta pasta.
