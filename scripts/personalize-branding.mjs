import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0d0b09"/><path d="M75 90H1125M75 530H1125" stroke="#c9a852" opacity=".3"/><text x="75" y="165" font-family="monospace" font-size="22" fill="#c9a852">AI / MACHINE LEARNING / RESEARCH</text><text x="70" y="300" font-family="Arial" font-weight="700" font-size="110" fill="#ede5d8">Ansuman</text><text x="70" y="415" font-family="Arial" font-weight="700" font-size="110" fill="#ede5d8">Patra</text><text x="75" y="495" font-family="monospace" font-size="22" fill="#9a9b98">IIT (BHU), Varanasi / Class of 2028</text></svg>`);
for (const name of ['opengraph-image.jpeg', 'twitter-image.jpeg']) {
  await sharp(svg).jpeg({ quality: 90 }).toFile(`${root}app/${name}`);
}
const icon = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><rect width="180" height="180" rx="40" fill="#0d0b09"/><text x="90" y="118" text-anchor="middle" font-family="Arial" font-size="85" font-weight="700" fill="#ede5d8">A</text></svg>`);
await sharp(icon).png().toFile(`${root}app/apple-icon.png`);
await sharp(icon).resize(64, 64).png().toFile(`${root}app/icon.png`);
console.log('Generated Ansuman Patra social cards and icons.');
