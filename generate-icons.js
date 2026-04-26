// Run once: node generate-icons.js
import sharp from 'sharp';
import { mkdirSync, existsSync } from 'fs';

if (!existsSync('./public')) mkdirSync('./public');

// SVG icon: dark bg + bold "T" in blue
const iconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512" fill="#0a0a0b"/>
  <rect x="40" y="40" width="432" height="432" rx="96" fill="#141416"/>
  <rect x="80" y="80" width="352" height="352" rx="72" fill="#1a2744"/>
  <text
    x="256" y="345"
    font-family="Arial Black, Arial, sans-serif"
    font-weight="900"
    font-size="260"
    text-anchor="middle"
    fill="#3b82f6"
  >T</text>
</svg>
`.trim();

const buf = Buffer.from(iconSvg);

console.log('Generating icons...');

await Promise.all([
  sharp(buf).resize(512, 512).png().toFile('./public/icon-512.png'),
  sharp(buf).resize(192, 192).png().toFile('./public/icon-192.png'),
  sharp(buf).resize(180, 180).png().toFile('./public/apple-touch-icon.png'),
]);

console.log('✓ Icons written to ./public/');
