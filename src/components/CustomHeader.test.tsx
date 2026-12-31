import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

const theme = vi.hoisted(() => ({ resolvedTheme: 'light' }));
vi.mock('@gv-tech/ui-native', () => ({ useTheme: () => theme }));

vi.mock('react-native-svg', () => ({
  default: ({
    children,
    accessibilityLabel,
    viewBox,
    width,
    height,
  }: React.ComponentProps<'svg'> & { accessibilityLabel: string }) => (
    <svg aria-label={accessibilityLabel} viewBox={viewBox} width={width} height={height}>
      {children}
    </svg>
  ),
  G: 'g',
  Path: 'path',
}));

vi.mock('react-native', () => ({
  Platform: { OS: 'web' },
  View: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
  Text: ({ children, ...props }: React.ComponentProps<'span'>) => <span {...props}>{children}</span>,

  StyleSheet: {
    flatten: (style: unknown) => {
      if (Array.isArray(style)) {
        return Object.assign({}, ...style.filter((item) => item && typeof item === 'object'));
      }
      return style && typeof style === 'object' ? style : undefined;
    },
  },
}));

import { CustomHeader } from './CustomHeader';

describe('CustomHeader Component', () => {
  it.each([
    ['light', '#F7F4EE', '#2C302E'],
    ['dark', '#232624', '#F0ECE1'],
  ])('uses the resolved %s theme for both card and artwork', (mode, color, ink) => {
    theme.resolvedTheme = mode;
    const html = renderToString(<CustomHeader options={{}} route={{ name: 'index' }} />);
    expect(html).toContain(color);
    expect(html).toContain(`fill="${ink}"`);
  });

  it('keeps the logo geometry and transparent background across themes', () => {
    const logos = ['light', 'dark'].map((mode) => {
      theme.resolvedTheme = mode;
      const html = renderToString(<CustomHeader options={{}} route={{ name: 'index' }} />);
      const svg = new DOMParser().parseFromString(html, 'text/html').querySelector('svg');
      if (!svg) throw new Error('Missing header logo');
      expect(svg.getAttribute('width')).toBe('165');
      expect(svg.getAttribute('height')).toBe('48');
      expect(svg.getAttribute('viewBox')).toBe('0 0 1376 405');
      expect(svg.querySelector('rect, image, filter')).toBeNull();
      return Array.from(svg.querySelectorAll('path'), (path) => path.getAttribute('d'));
    });
    expect(logos[0].length).toBeGreaterThan(0);
    expect(logos[0]).toEqual(logos[1]);
  });

  it('renders web header with logo on home route', () => {
    const html = renderToString(<CustomHeader options={{ title: 'Home' }} route={{ name: 'index' }} />);

    expect(html).toContain('TallyHo Logo');
  });

  it('renders web header with custom title on inner screen route', () => {
    const html = renderToString(<CustomHeader options={{ title: 'Game Match #42' }} route={{ name: 'match' }} />);

    expect(html).toContain('Game Match #42');
  });
});
