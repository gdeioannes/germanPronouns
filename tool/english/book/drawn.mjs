#!/usr/bin/env node
// Five word pictures drawn here as vectors, not by the image model (it adds people to
// numbers and cannot write "§"):  node tool/english/book/drawn.mjs static/img
// Their manifest prompts stay for reference; a --force run of gen-images would overwrite these.
import sharp from 'sharp';
const BG = '#fbf5e4', INK = '#1f3a5f', TC = '#c9683b', MU = '#d9a441', SG = '#7a9a7e', BL = '#9fc3d6';
const wrap = (b) => `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><rect width="512" height="512" fill="${BG}"/>${b}</svg>`;
const num = (t, size) => wrap(`<text x="256" y="${256 + size * 0.35}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="${size}" fill="${TC}" stroke="${INK}" stroke-width="${size > 100 ? 5 : 3}" paint-order="stroke fill" stroke-linejoin="round">${t}</text>`);
const pics = {
  enb_thousand: num('1,000', 150),
  enb_million: num('1,000,000', 92),
  enb_billion: num('1,000,000,000', 66),
  enb_width: wrap(`<rect x="96" y="70" width="320" height="372" rx="26" fill="${SG}" stroke="${INK}" stroke-width="6"/><rect x="150" y="104" width="212" height="304" rx="18" fill="${BL}" stroke="${INK}" stroke-width="6"/>
    <path d="M180 150q14-12 28 0t28 0M276 200q14-12 28 0t28 0M180 340q14-12 28 0t28 0M276 372q14-12 28 0t28 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <g stroke="${TC}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M164 262H348"/><path d="M190 238l-26 24 26 24M322 238l26 24-26 24"/></g>
    <g stroke="${INK}" stroke-width="5" stroke-linecap="round"><path d="M344 96v30M370 96v30M344 108h26M344 120h26"/></g>`),
  enb_clause: wrap(`<rect x="126" y="56" width="260" height="400" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/>
    ${[100, 126, 152].map((y) => `<path d="M160 ${y}H352" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity=".55"/>`).join('')}
    <rect x="146" y="190" width="220" height="118" rx="8" fill="${MU}" opacity=".75"/>
    <text x="186" y="278" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="84" fill="${TC}">§</text>
    ${[218, 248, 278].map((y) => `<path d="M226 ${y}H350" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`).join('')}
    ${[346, 372, 398].map((y, i) => `<path d="M160 ${y}H${i === 2 ? 280 : 352}" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity=".55"/>`).join('')}`),
};
for (const [id, svg] of Object.entries(pics)) await sharp(Buffer.from(svg)).webp({ lossless: true }).toFile(`${process.argv[2]}/${id}.webp`);
