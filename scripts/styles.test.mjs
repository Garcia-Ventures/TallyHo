// @vitest-environment node
import { readFileSync } from 'node:fs';

import tailwindcss from '@tailwindcss/postcss';
import postcss, { parse } from 'postcss';
import { expect, it } from 'vitest';

async function compile(from) {
  const { css } = await postcss([tailwindcss({ optimize: false })]).process(readFileSync(from, 'utf8'), { from });
  return css;
}

it('lets the provider override the OS for both web tokens and dark utilities', async () => {
  const css = await compile('src/web.css');
  expect(css).not.toContain('prefers-color-scheme');
  expect(css).toMatch(/\.dark\s*\{[^}]*--color-background:[^}]*--color-foreground:/);
  expect(css).toContain(':where(.dark, .dark *)');
  for (const token of ['background', 'foreground', 'card', 'muted-foreground', 'secondary-foreground']) {
    expect(css).toContain(`var(--color-${token})`);
  }
});

it('keeps the Appearance media query and dynamic colors for native', async () => {
  const css = await compile('src/global.css');
  expect(css).toMatch(/@media\s*\(prefers-color-scheme: dark\)\s*\{\s*:root\s*\{[^}]*--color-foreground:/);
  expect(css).toContain('var(--color-foreground)');
});

it('keeps layout utilities outside cascade layers so React Native Web defaults cannot override them', async () => {
  const root = parse(await compile('src/web.css'));
  const selectors = root.nodes.filter((node) => node.type === 'rule').map((rule) => rule.selector);
  expect(selectors).toEqual(expect.arrayContaining(['.flex-row', '.absolute', '.items-center', '.font-bold', '.p-3']));
});
