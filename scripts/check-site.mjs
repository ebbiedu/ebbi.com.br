// Confere dist/: links internos e âncoras, SEO por página, JSON-LD, alt, sitemap, robots e llms.txt.
// Uso: npm run build && npm run check:site
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://ebbi.com.br';
const erros = [];
const ler = (f) => fs.readFileSync(path.join('dist', f), 'utf8');
const existe = (f) => fs.existsSync(f) && fs.statSync(f).isFile();
// Mesma resolução do GitHub Pages: arquivo exato, .html ou index.html.
const resolver = (p) => [p, `${p}.html`, path.join(p, 'index.html')].map((c) => path.join('dist', c)).find(existe);

const paginas = fs.readdirSync('dist').filter((f) => f.endsWith('.html'));
const titulos = new Set();
for (const pagina of paginas) {
  const html = ler(pagina);
  const falha = (m) => erros.push(`${pagina}: ${m}`);
  const meta = (n) => html.match(new RegExp(`<meta (?:name|property)="${n}" content="([^"]*)"`))?.[1];
  const titulo = html.match(/<title>([^<]+)<\/title>/)?.[1];
  if (!titulo || titulos.has(titulo)) falha('title ausente ou repetido');
  titulos.add(titulo);
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) falha('deve ter exatamente um <h1>');
  if (!html.includes('<html lang="pt-BR"')) falha('lang ausente');
  if (/<img\b(?![^>]*\balt[=\s>])[^>]*>/.test(html)) falha('<img> sem alt');
  for (const n of ['description', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt', 'twitter:card'])
    if (!meta(n)) falha(`meta ${n} ausente`);
  if (!existe(path.join('dist', new URL(meta('og:image')).pathname))) falha('og:image não existe');
  if (pagina !== '404.html' && !new RegExp(`rel="canonical" href="${SITE}/`).test(html)) falha('canonical ausente');
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) falha('id repetido');
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  for (const m of html.matchAll(/\s(?:href|src|poster)="((?:\/(?!\/)|#)[^"]*)"/g)) {
    const [caminho, ancora] = m[1].split('#');
    const alvo = caminho ? resolver(caminho) : path.join('dist', pagina);
    if (!alvo) falha(`link quebrado ${m[1]}`);
    else if (ancora && !fs.readFileSync(alvo, 'utf8').includes(`id="${ancora}"`)) falha(`âncora inexistente ${m[1]}`);
  }
}

const locs = [...ler('sitemap.xml').matchAll(/<loc>([^<]+)</g)].map((m) => m[1]);
if (locs.length !== paginas.length - 1) erros.push('sitemap.xml não lista todas as páginas');
if (!ler('robots.txt').includes(`Sitemap: ${SITE}/sitemap.xml`)) erros.push('robots.txt sem Sitemap');
for (const f of ['llms.txt', 'llms-full.txt']) if (!ler(f).startsWith('# ')) erros.push(`${f} sem título`);
const citadas = [...ler('llms.txt').matchAll(/https:\/\/ebbi\.com\.br(\/[^\s)]*)/g)].map((m) => SITE + m[1]);
for (const u of [...locs, ...citadas]) if (!resolver(new URL(u).pathname)) erros.push(`URL inexistente: ${u}`);

if (erros.length) {
  console.error(erros.join('\n'));
  process.exit(1);
}
console.log(`Tudo certo: ${paginas.length} páginas, ${locs.length} URLs no sitemap.`);
