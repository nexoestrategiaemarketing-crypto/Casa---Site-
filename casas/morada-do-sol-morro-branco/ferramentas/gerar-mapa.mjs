/*
  Gera o mapa estilizado (assets/img/mapa.svg) de outro empreendimento,
  com as ruas reais do entorno e nas cores da marca.

  Uso, dentro da pasta do site:
    node ferramentas/gerar-mapa.mjs -10.3401944 -48.2895556 "Rua Sucupira"

  Latitude e longitude: abra o local no Google Maps, clique com o botão direito no ponto
  e copie os números. O nome da rua é opcional e deixa essa rua destacada em branco.
  Dados: OpenStreetMap. Mantenha o crédito "© OpenStreetMap" no site.
*/
import fs from 'fs';

const lat0 = parseFloat(process.argv[2]);
const lon0 = parseFloat(process.argv[3]);
const rua = process.argv[4] || '';
if (Number.isNaN(lat0) || Number.isNaN(lon0)) {
  console.error('Informe latitude e longitude. Exemplo: node ferramentas/gerar-mapa.mjs -10.34 -48.28 "Rua Sucupira"');
  process.exit(1);
}

const LADO = 1400;      // tamanho do desenho
const RAIO = 1250;      // metros do centro até a borda
const mLat = 110574, mLon = 111320 * Math.cos(lat0 * Math.PI / 180);
const margem = 1.25 * RAIO;
const caixa = [lat0 - margem / mLat, lon0 - margem / mLon, lat0 + margem / mLat, lon0 + margem / mLon].join(',');
const consulta = `[out:json][timeout:60];(way["highway"](${caixa});way["waterway"](${caixa});way["natural"="water"](${caixa}););out geom tags;`;

const resposta = await fetch('https://overpass-api.de/api/interpreter', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'casa-mais-site/1.0' },
  body: 'data=' + encodeURIComponent(consulta)
});
if (!resposta.ok) { console.error('O serviço de mapas não respondeu:', resposta.status); process.exit(1); }
const dados = await resposta.json();

const px = LADO / (2 * RAIO);
const ponto = (lon, lat) => [LADO / 2 + (lon - lon0) * mLon * px, LADO / 2 - (lat - lat0) * mLat * px];

function simplificar(p, tolerancia) {
  if (p.length < 3) return p;
  const manter = new Array(p.length).fill(false);
  manter[0] = manter[p.length - 1] = true;
  const pilha = [[0, p.length - 1]];
  while (pilha.length) {
    const [a, b] = pilha.pop();
    let maior = 0, indice = -1;
    const [ax, ay] = p[a], [bx, by] = p[b];
    const dist = Math.hypot(bx - ax, by - ay) || 1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs((bx - ax) * (ay - p[i][1]) - (ax - p[i][0]) * (by - ay)) / dist;
      if (d > maior) { maior = d; indice = i; }
    }
    if (maior > tolerancia) { manter[indice] = true; pilha.push([a, indice], [indice, b]); }
  }
  return p.filter((_, i) => manter[i]);
}

const camadas = { principal: [], media: [], local: [], agua: [], destaque: [] };
const r1 = v => Math.round(v * 10) / 10;
for (const via of dados.elements) {
  if (!via.geometry) continue;
  const t = via.tags, h = t.highway;
  let camada = null;
  if (rua && t.name === rua) camada = 'destaque';
  else if (['trunk', 'trunk_link', 'primary', 'primary_link'].includes(h)) camada = 'principal';
  else if (['secondary', 'secondary_link', 'tertiary', 'tertiary_link'].includes(h)) camada = 'media';
  else if (['residential', 'unclassified', 'living_street', 'service'].includes(h)) camada = 'local';
  else if (t.waterway === 'stream' || t.natural === 'water') camada = 'agua';
  if (!camada) continue;
  const p = simplificar(via.geometry.map(g => ponto(g.lon, g.lat)), 0.7);
  if (!p.some(q => q[0] > -80 && q[0] < LADO + 80 && q[1] > -80 && q[1] < LADO + 80)) continue;
  camadas[camada].push('M' + p.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L'));
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LADO} ${LADO}" width="${LADO}" height="${LADO}"><rect width="${LADO}" height="${LADO}" fill="#000"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${camadas.agua.join('')}" stroke="#CCCACA" stroke-opacity=".10" stroke-width="2" stroke-dasharray="1 7"/><path d="${camadas.local.join('')}" stroke="#CCCACA" stroke-opacity=".30" stroke-width="1.5"/><path d="${camadas.media.join('')}" stroke="#CCCACA" stroke-opacity=".62" stroke-width="3.2"/><path d="${camadas.principal.join('')}" stroke="#CCCACA" stroke-width="6"/><path d="${camadas.destaque.join('')}" stroke="#fff" stroke-width="4"/></g></svg>`;

fs.writeFileSync('assets/img/mapa.svg', svg);
console.log('Mapa salvo em assets/img/mapa.svg', Math.round(svg.length / 1024) + ' KB');
