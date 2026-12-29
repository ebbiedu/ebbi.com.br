// Gera ícones e imagens de compartilhamento (1200x630) em public/. Uso: npm run imagens
// O texto fica nos 630 px centrais: WhatsApp e outros apps cortam a miniatura em quadrado.
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const A = 'src/assets/';
const FONTE = 'Inter, Segoe UI, Arial, sans-serif';
await mkdir('public/og', { recursive: true });

for (const [nome, lado] of [['icon-512', 512], ['icon-192', 192], ['apple-touch-icon', 180]]) {
  const logo = await sharp(`${A}ebbi-logo-oficial.png`).resize({ width: Math.round(lado * 0.76) }).png().toBuffer();
  await sharp({ create: { width: lado, height: lado, channels: 3, background: '#ffffff' } })
    .composite([{ input: logo, gravity: 'centre' }]).png({ compressionLevel: 9 }).toFile(`public/${nome}.png`);
}

// Logo em branco: o alfa original pintado de uma cor só.
const base = sharp(`${A}ebbi-logo.png`).resize({ width: 250 });
const { info } = await base.clone().toBuffer({ resolveWithObject: true });
const alfa = await base.clone().ensureAlpha().extractChannel('alpha').toBuffer();
const logoBranco = await sharp({ create: { width: info.width, height: info.height, channels: 3, background: '#ffffff' } })
  .joinChannel(alfa).png().toBuffer();

async function celular(arquivo, angulo) {
  const w = 250, h = 448, m = 12;
  const mascara = Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="26"/></svg>`);
  const tela = await sharp(A + arquivo).resize(w, h, { fit: 'cover', position: 'top' })
    .composite([{ input: mascara, blend: 'dest-in' }]).png().toBuffer();
  const moldura = Buffer.from(`<svg width="${w + m * 2}" height="${h + m * 2}"><rect width="100%" height="100%" rx="38" fill="#11132a"/></svg>`);
  const montado = await sharp(moldura).composite([{ input: tela, left: m, top: m }]).png().toBuffer();
  return sharp(montado).rotate(angulo, { background: '#00000000' }).png().toBuffer();
}

function arco(cx) {
  const cores = ['#3156e8', '#7b4ce1', '#ef7a52', '#f2b84b', '#1ca6d9', '#6791e9', '#4ca37a', '#8b67d9', '#e66c8b', '#f09b59'];
  const r = 215, c = 2 * Math.PI * r;
  return cores.map((cor, i) => `<circle cx="${cx}" cy="315" r="${r}" fill="none" stroke="${cor}" stroke-width="60" stroke-dasharray="${c / 10} ${c}" transform="rotate(${i * 36} ${cx} 315)"/>`).join('');
}

async function og(id, { kicker, linhas, sub, fundo = '', extras = [] }) {
  const t = linhas.map((l, i) => `<text x="600" y="${300 + i * 66}" font-size="56" font-weight="800" letter-spacing="-2" fill="#fff">${l}</text>`).join('');
  const y = 300 + (linhas.length - 1) * 66;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#201f92"/><stop offset="1" stop-color="#3716df"/></linearGradient></defs>
    <rect width="1200" height="630" fill="url(#g)"/>${fundo}
    <g text-anchor="middle" font-family="${FONTE}">
      <text x="600" y="214" font-size="21" font-weight="700" letter-spacing="3" fill="#ffc18f">${kicker}</text>${t}
      ${sub.map((s, i) => `<text x="600" y="${y + 58 + i * 36}" font-size="26" fill="#e3e6ff">${s}</text>`).join('')}
      <text x="600" y="580" font-size="24" font-weight="700" fill="#fff">ebbi.com.br</text>
    </g></svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: logoBranco, left: 475, top: 74 }, ...extras])
    .png({ compressionLevel: 9, palette: true, quality: 92 }).toFile(`public/og/${id}.png`);
}

await og('inicio', {
  kicker: 'CURSO NR-1 PARA GESTORES',
  linhas: ['Gestores preparados', 'protegem pessoas', 'e resultados.'],
  sub: ['Microaprendizagem prática no celular'],
  extras: [
    { input: await celular('vista-curso.jpg', -6), left: -40, top: 90 },
    { input: await celular('vista-mobile.jpg', 6), left: 918, top: 90 },
  ],
});
await og('autoavaliacao-nr-1', {
  kicker: 'AUTOAVALIAÇÃO GRATUITA',
  linhas: ['Roda NR-1', 'para gestores'],
  sub: ['10 dimensões da', 'liderança preventiva'],
  fundo: arco(20) + arco(1180),
});
