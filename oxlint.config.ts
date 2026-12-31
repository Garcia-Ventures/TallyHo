import { configure } from '@gv-tech/oxc-config';
import { defineConfig } from 'oxlint';

// Root config. `configure` keeps env, ignorePatterns, and settings.react.
// Wrapping the preset in `extends` drops those fields.
export default defineConfig(
  configure('expo', {
    typeAware: true,
    rules: {
      // Automatic JSX runtime (tsconfig jsx: react-jsx) — React need not be in scope.
      'react/react-in-jsx-scope': 'off',
      // React Compiler rules are experimental upstream and don't understand
      // Reanimated shared values (.value writes in effects) or intentional
      // impure render reads (Math.random confetti). The previous
      // typescript-eslint setup never enforced them; keep that bar.
      'react/immutability': 'off',
      'react/purity': 'off',
      // Legitimate external-system sync, not derived state: random ad
      // selection + impression tracking on mount (AdBannerCard), RevenueCat
      // offerings fetch on modal open (RemoveAdsModal).
      'react/set-state-in-effect': 'off',
    },
    overrides: [
      {
        // Required side-effect imports: global CSS, CJS shim, RN type augmentation.
        files: [
          'app/_layout.tsx',
          'src/styles.ts',
          'src/styles.web.ts',
          'src/shim-require.test.ts',
          'src/native-types.d.ts',
        ],
        rules: { 'import/no-unassigned-import': 'off' },
      },
      {
        // CLI scripts legitimately log to stdout/stderr (quota badges, build logs, release notes).
        files: ['scripts/**/*.mjs'],
        rules: { 'no-console': 'off' },
      },
    ],
  }),
);
