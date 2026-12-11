// Gera public/og.png (1200x630), a imagem que aparece quando o link é compartilhado.
// Rode com: npm run og
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="b" cx="82%" cy="10%" r="70%"><stop offset="0" stop-color="#48ACF0" stop-opacity=".45"/><stop offset="1" stop-color="#48ACF0" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#1A181B"/>
  <rect width="1200" height="630" fill="url(#b)"/>
  <g font-family="Manrope, Segoe UI, Arial, sans-serif">
    <circle cx="92" cy="110" r="9" fill="#48ACF0"/>
    <text x="114" y="118" font-size="26" fill="#CFE9FC">Desenvolvedor backend Python · Brasília (DF)</text>
    <text font-size="76" font-weight="800" fill="#F5F7FA" letter-spacing="-3">
      <tspan x="80" y="250">Sites e sistemas pro seu</tspan>
      <tspan x="80" y="340">negócio receber cliente</tspan>
      <tspan x="80" y="430">todo dia.</tspan>
    </text>
    <rect x="80" y="490" width="360" height="72" rx="36" fill="#48ACF0"/>
    <text x="260" y="537" font-size="28" font-weight="700" fill="#1A181B" text-anchor="middle">Samuel Lauro Dev</text>
    <text x="1120" y="537" font-size="24" fill="#9A9DA5" text-anchor="end">samuellauro.github.io</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(fileURLToPath(new URL('../public/og.png', import.meta.url)));
console.log('public/og.png gerado');
