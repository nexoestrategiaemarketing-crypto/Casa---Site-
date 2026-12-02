/*
  Preenche o endereço do site na prévia do WhatsApp (og:url e og:image) de todas as páginas de casas.
  Uso, dentro da pasta casas:
    node ferramentas/definir-dominio.mjs https://seudominio.com.br/casas

  Informe o endereço onde fica esta pasta: com o site da Casa+, termina em /casas.
  Pode rodar de novo quando o endereço mudar.
*/
import fs from 'fs';
import path from 'path';

const endereco = (process.argv[2] || '').replace(/\/+$/, '');
if (!/^https:\/\/[^/\s]+(\/[^\s]*)?$/.test(endereco)) {
  console.error('Informe o endereço completo. Exemplo: node ferramentas/definir-dominio.mjs https://seudominio.com.br/casas');
  process.exit(1);
}
const pastas = ['.', ...fs.readdirSync('.', { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name)];
let total = 0;
for (const p of pastas) {
  const arquivo = path.join(p, 'index.html');
  if (!fs.existsSync(arquivo)) continue;
  const html = fs.readFileSync(arquivo, 'utf8');
  const novo = html.replace(/(property="og:(?:url|image)" content=")(https?:\/\/[^"]+)"/g, (m, inicio, atual) => {
    let caminho;
    try { caminho = new URL(atual.replace('SEU-DOMINIO', 'exemplo.com')).pathname; } catch (e) { return m; }
    caminho = caminho.replace(/^\/casas(?=\/|$)/, '');   // tira o /casas de uma execução anterior
    return inicio + endereco + (caminho || '/') + '"';
  });
  fs.writeFileSync(arquivo, novo);
  total++;
}
console.log('Prévia atualizada em ' + total + ' páginas com ' + endereco);
