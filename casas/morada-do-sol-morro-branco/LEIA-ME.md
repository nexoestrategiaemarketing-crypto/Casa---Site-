# Morada do Sol Morro Branco | Site de apresentação

## Como publicar

Esta apresentação é publicada junto com a página de casas disponíveis. Veja o LEIA-ME da pasta principal.

## Onde mudar cada coisa

Tudo fica em `config.js`: nome, situação da obra, contatos, ambientes, lotes da planta, unidades, valores, textos de compra e localização.

- **Marcar uma casa como vendida:** em `planta.lotes`, troque `status: "disponivel"` por `status: "vendida"` e deixe `ficha: ""`. Depois apague a unidade em `unidades`.
- **Incluir as fotos de Quartos, Suíte, Cozinha e Área de serviço:** salve a imagem em `assets/img` e preencha `foto`, `texto`, `alt` e `proporcao` do ambiente. Ele entra sozinho na jornada, com a máscara do símbolo e a câmera andando. Ambientes sem imagem ficam fora do site.
- **Trocar uma foto por vídeo:** preencha `video` com o caminho de um mp4 em loop, sem som. Mantenha `foto`, que vira a capa enquanto o vídeo carrega, e ajuste `proporcao` ao tamanho do vídeo.
- **Ajustar o movimento da câmera num ambiente:** altere `camera.de` e `camera.ate`, no formato `[x, y, zoom]`. `x` e `y` vão de 0 a 1 (0 é esquerda e topo).

## Como duplicar para outro empreendimento

1. Copie a pasta inteira e troque os dados de `config.js`.
2. Troque as imagens em `assets/img`.
3. Ajuste o título, a descrição e a imagem da prévia no topo do `index.html`.
4. Gere o mapa do novo endereço: `node ferramentas/gerar-mapa.mjs LATITUDE LONGITUDE "Nome da rua"`.

**Fachada:** o efeito de profundidade usa três planos recortados da mesma imagem (`ceu`, `casa` e `calcada`). Em `config.js` ficam o tamanho do plano `casa` e os pontos que orientam a câmera. Se tiver só uma imagem, deixe `ceu` e `calcada` vazios e aponte `casa` para ela: o site funciona, apenas sem o parallax entre os planos.

**Planta:** o contorno de cada lote fica em `planta.lotes`, na grade informada em `planta.grade`.

## Fontes

Os títulos usam Montserrat, a substituta prevista para a Neue Gothama. Se tiver os arquivos licenciados da Neue Gothama, declare a fonte em `assets/css/fontes.css`, como explica o comentário no arquivo, e ela passa a valer em todo o site.

## Bibliotecas

GSAP e ScrollTrigger (animação), Lenis (rolagem suave). Os arquivos ficam em `assets/js/vendor`, então o site não depende de serviços externos para funcionar. O mapa usa dados do OpenStreetMap: mantenha o crédito que aparece sobre ele.
