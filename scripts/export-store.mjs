import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { markPaths, wordmarkPaths } from '../src/components/brand/brandPaths.ts';
import { PALETTE } from '../src/constants/colors.ts';

const cream = '#FFF1CE';
const wine = '#651B2A';
const gold = '#E7B65D';
const red = '#AC3329';
const ink = '#332827';
const font = process.env.TALLYHO_STORE_FONT || '/System/Library/Fonts/Supplemental/Georgia Bold Italic.ttf';

function paths(items) {
  return items.map((props) => renderToStaticMarkup(createElement('path', props))).join('');
}

function render(name, width, height, art, extra = []) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width * 2}" height="${height * 2}" viewBox="0 0 ${width} ${height}">${art}</svg>`;
  const data = execFileSync(
    'magick',
    [
      '-background',
      wine,
      'svg:-',
      ...extra,
      '-resize',
      `${width}x${height}`,
      '-strip',
      '-quality',
      '96',
      name.endsWith('.jpg') ? 'jpeg:-' : 'PNG24:-',
    ],
    { input: svg, maxBuffer: 8 * 1024 * 1024 },
  );
  writeFileSync(new URL(`../assets/store/${name}`, import.meta.url), data);
}

function frame(w, h) {
  const corner = '<path d="M30 69Q30 32 70 30Q46 40 30 69M39 60L57 42L54 53Z"/>';
  return `<g fill="none" stroke="${gold}">
    <rect x="15" y="15" width="${w - 30}" height="${h - 30}" stroke-width="3"/>
    <rect x="22" y="22" width="${w - 44}" height="${h - 44}"/>
  </g><g fill="${gold}">${corner}
    <g transform="translate(${w} 0) scale(-1 1)">${corner}</g>
    <g transform="translate(0 ${h}) scale(1 -1)">${corner}</g>
    <g transform="translate(${w} ${h}) scale(-1 -1)">${corner}</g>
  </g>`;
}

const star = '<path d="M0 -18Q2 -2 14 0Q2 2 0 18Q-2 2 -14 0Q-2 -2 0 -18"/>';
function pose(x, y, degrees) {
  const radians = (degrees * Math.PI) / 180;
  const c = Math.cos(radians);
  const s = Math.sin(radians);
  return `matrix(${c} ${s} ${-s} ${c} ${x} ${y})`;
}

function card(x, y, angle, suit, color) {
  return `<g transform="${pose(x, y, angle)}">
    <rect x="-77" y="-117" width="154" height="234" rx="12" fill="${cream}" stroke="${ink}" stroke-width="3"/>
    <rect x="-69" y="-109" width="138" height="218" rx="8" fill="none" stroke="${color}" stroke-width="2"/>
    <g fill="${color}"><path d="${suit}"/>
    <path transform="translate(-49 -87) scale(.23)" d="${suit}"/>
    <path transform="translate(49 87) scale(-.23)" d="${suit}"/></g>
  </g>`;
}

function die(x, y, angle, pips) {
  return `<g transform="${pose(x, y, angle)}">
    <rect x="-46" y="-38" width="92" height="92" rx="16" fill="${gold}" stroke="${ink}" stroke-width="3"/>
    <rect x="-46" y="-46" width="92" height="92" rx="16" fill="${cream}" stroke="${ink}" stroke-width="3"/>
    ${pips.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="8" fill="${ink}"/>`).join('')}
  </g>`;
}

const banner = `${frame(1024, 500)}
  <g fill="${gold}">
    ${[
      [137, 120],
      [353, 118],
      [575, 380],
      [961, 305],
      [636, 85],
      [68, 289],
      [914, 90],
    ]
      .map(([x, y]) => `<g transform="translate(${x} ${y})">${star}</g>`)
      .join('')}
    <path d="M165 120H323L251 122ZM382 120H542L454 122Z"/>
  </g>
  <g transform="translate(-157 87) scale(.57)">${paths(wordmarkPaths(cream))}</g>
  <path fill="${PALETTE.stationery.marker}" d="M338 363Q441 344 541 350L534 354L544 357Q436 356 346 371Z"/>
  ${card(737, 210, -19, 'M0 -53L39 0L0 53L-39 0Z', red)}
  ${card(801, 196, 2, 'M0 -52C-7 -35 -49 -18 -45 9C-42 34 -16 34 -5 19L-15 46H15L5 19C16 34 42 34 45 9C49 -18 7 -35 0 -52Z', ink)}
  ${card(867, 230, 20, 'M0 50C-10 34 -62 -2 -43 -32C-32 -49 -10 -45 0 -26C10 -45 32 -49 43 -32C62 -2 10 34 0 50Z', red)}
  ${die(699, 349, -14, [
    [-23, -23],
    [0, 0],
    [23, 23],
  ])}
  ${die(819, 366, 12, [
    [-23, -23],
    [23, -23],
    [0, 0],
    [-23, 23],
    [23, 23],
  ])}`;
render('feature_graphic.jpg', 1024, 500, banner, [
  '-font',
  font,
  '-pointsize',
  '82',
  '-fill',
  cream,
  '-annotate',
  '+192+684',
  'Game night, on paper.',
]);

const seal = `${frame(1024, 1024)}
  <circle cx="512" cy="512" r="421" fill="none" stroke="${gold}" stroke-width="5"/>
  <circle cx="512" cy="512" r="395" fill="${cream}" stroke="${gold}" stroke-width="10"/>
  <g transform="translate(239 156) scale(1.28)">${paths(markPaths(PALETTE.ink.primary))}</g>
  <path fill="none" stroke="${wine}" stroke-width="32" d="M512 726C447 647 373 664 373 728C373 794 447 802 512 726C577 647 651 664 651 728C651 794 577 802 512 726Z"/>
  <g fill="${gold}"><g transform="translate(308 708) scale(2)">${star}</g><g transform="translate(716 708) scale(2)">${star}</g></g>`;
render('product_lifetime_icon.png', 1024, 1024, seal);

// Keep the launcher's opaque pixels but supply the Play listing's RGBA container.
writeFileSync(
  new URL('../assets/store/play_store_icon.png', import.meta.url),
  execFileSync('magick', [
    fileURLToPath(new URL('../assets/icon-512.png', import.meta.url)),
    '-alpha',
    'on',
    '-strip',
    'PNG32:-',
  ]),
);
