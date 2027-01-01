import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { markPaths, wordmarkPaths } from '../src/components/brand/brandPaths.ts';
import { PALETTE } from '../src/constants/colors.ts';

function paths(items) {
  return items.map((props) => renderToStaticMarkup(createElement('path', props))).join('');
}

function exportPng(names, width, height, viewBox, art, background = 'none') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width * 2}" height="${height * 2}" viewBox="${viewBox}">${art}</svg>`;
  const format = background === 'none' ? 'PNG32' : 'PNG24';
  const png = execFileSync(
    'magick',
    [
      '-background',
      background,
      'svg:-',
      '-resize',
      `${width}x${height}`,
      '-strip',
      '-define',
      'png:exclude-chunks=date,time',
      `${format}:-`,
    ],
    { input: svg, maxBuffer: 8 * 1024 * 1024 },
  );
  for (const name of names) writeFileSync(new URL(`../assets/${name}.png`, import.meta.url), png);
}

for (const dark of [false, true]) {
  const suffix = dark ? '-dark' : '';
  const ink = dark ? PALETTE.dark.foreground : PALETTE.ink.primary;
  const paper = dark ? PALETTE.dark.background : PALETTE.paper[50];
  const mark = paths(markPaths(ink));
  const letters = paths(wordmarkPaths(ink));
  exportPng([`icon${suffix}`], 1024, 1024, '4 -6 420 420', mark, paper);
  exportPng([`icon${suffix}-512`], 512, 512, '4 -6 420 420', mark, paper);
  // Keep even the scorepad corners within the central circular safe area.
  exportPng([`adaptive-icon${suffix}`], 1024, 1024, '-166 -176 760 760', mark);
  exportPng([`favicon${suffix}`], 192, 192, '30 20 368 368', mark, paper);
  exportPng([`logo${suffix}`, `logo-horizontal${suffix}`], 1376, 405, '0 0 1376 405', mark + letters);
  const stacked = `<g transform="translate(279 -22) scale(1.5)">${mark}</g><g transform="translate(-278 480)">${letters}</g>`;
  exportPng([`logo-stacked${suffix}`, `splash-icon${suffix}`], 1200, 896, '0 0 1200 896', stacked);
}
