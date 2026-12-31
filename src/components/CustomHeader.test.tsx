import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

const theme = vi.hoisted(() => ({ resolvedTheme: 'light' }));
vi.mock('@gv-tech/ui-native', () => ({ useTheme: () => theme }));

vi.mock('react-native', () => ({
  Platform: { OS: 'web' },
  View: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
  Text: ({ children, ...props }: React.ComponentProps<'span'>) => <span {...props}>{children}</span>,
  Image: ({ alt = '', ...props }: React.ComponentProps<'img'>) => <img alt={alt} {...props} />,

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
    ['light', '#F7F4EE', 'logo-horizontal.png'],
    ['dark', '#232624', 'logo-horizontal-dark.png'],
  ])('uses the resolved %s theme for both card and artwork', (mode, color, asset) => {
    theme.resolvedTheme = mode;
    const html = renderToString(<CustomHeader options={{}} route={{ name: 'index' }} />);
    expect(html).toContain(color);
    expect(html).toContain(asset);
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
