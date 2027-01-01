# TallyHo refresh implementation plan

The identity direction is approved. The boards illustrate style. Keep the existing navigation, scoring workflows, settings, purchases and ad placements.

## Design decisions

- [Pencil & Paper](concepts/01-pencil.png) guides the app. Keep the wood pencil, red star, scorepad and vintage serif wordmark. Use faint ruled lines, a red margin and restrained paper grain. Use handwriting for short headings, readable print for names and controls, and aligned tabular digits for scores.
- [Game Night Ledger](concepts/02-ledger.png) supplies burgundy ink, warm ivory and bright yellow. Use warm charcoal in dark mode. Keep dark ink on yellow in both themes. Pair the marker stroke with an explicit label or selection indicator. Never infer a winner from the highest number alone.
- [Parlor Games](concepts/03-parlor.png) guides promotional art. Reserve ornate borders, engraved cards and dice for larger compositions. Keep the score table clear.

## Delivery order

Ship each step independently. Add behavior tests before moving logic. Keep visual changes separate from structural changes.

1. **Logo and theme.** Capture web references for home and settings. Put navigation styling below the existing GVTech ThemeProvider. Read its resolved theme through useTallyHoTheme and map shared semantic colors for ink, paper, rules, marker, controls and elevation. Replace separate PNG imports in the native header, web header and settings with BrandLogo composed from BrandMark and BrandWordmark using react-native-svg. Use one editable geometry source, transparent letter openings, separate ink and accent paths, and no baked background, shadow or glow. Compare at the existing 165 × 48 web header size on both paper and card surfaces. Theme changes must preserve bounds and alignment.
2. **Scorepad and shared styles.** Implement reusable marker and ruled-paper decoration outside the accessibility tree. Keep text live and scalable. Start with scoreboard, play mode and keypad, then apply to home, setup, histories, victory, settings, purchases, ads, privacy and error states. Check long names, negative scores, ties, narrow screens, large text, tablet and desktop. Target 4.5 to 1 contrast for normal text and 3 to 1 for large text and meaningful controls.
3. **Motion.** Reveal the marker once on round advance or victory without delaying input. Start with a 350 ms interruptible flip. Hide inactive faces from touch and assistive technology. Use one confetti renderer per platform, stable particles, responsive bounds and unmount cleanup. Honor reduced motion with a static highlight, immediate face changes and no confetti. Preserve audio and haptics.
4. **Distribution.** Export launcher, adaptive foreground, light and dark splash, favicon, README logo, store icons, lifetime product art and feature graphic from editable sources. Document export commands. Check current store requirements against the [asset reference](../reference/store-metadata.md). Capture real presets, setup, scorepad, keypad, history and victory screens with consistent fictional data across both themes. Prepare Google Play phone and tablet sets first, then iPhone and iPad sets. Use user-provided physical-device captures for native screenshots. Keep publishing separate.
5. **Logic cleanup.** Share home and history summary selection, preserving stored winner and fallback behavior. Extract pure round submission, advancement and completion functions with explicit time inputs. Keep persistence and analytics in Zustand. Test high-score, low-score and fixed-round games, corrections, ties, manual completion, trailing rounds and reloads.
6. **Complex files.** Separate purchase plan mapping, purchase flow and modal rendering. Share only equivalent native and web entitlement decisions. Test cancellation, restore, errors and grant/revoke behavior. Extract root initialization and foreground effects while preserving hydration order. Isolate setup validation and repeated privacy sections. Review audio and storage for independently testable responsibilities before splitting. Keep current folders, service exports, routes, storage format and analytics contracts.

## Verification and handoff

Run focused Vitest suites, TypeScript checking and lint for each change. Compare web captures under light, dark and system settings, including overrides and reloads. Check that rerenders never replay celebration effects. Keep existing coverage floors.

For native sign-off pause for the user's physical-device results. Never launch or automate local simulators or emulators.

- Check launcher, splash, header and settings after switching themes and restarting.
- Enter and correct scores, flip rapidly and finish a match with reduced motion on and off.
- Check purchase presentation and supply the final store captures.

## Export application artwork

Edit the [shared vector paths](../../src/components/brand/brandPaths.ts) and [palette](../../src/constants/colors.ts). From the repository root, run `node scripts/export-brand.mjs` with Node 24 and ImageMagick 7 (`magick` on PATH). This regenerates the light and dark PNGs in `assets/` and leaves store artwork alone.

The launcher and favicon have solid backgrounds. Adaptive foregrounds, splash images and README logos use transparency. Android supplies its adaptive background separately. Expo selects the splash variant at startup before saved app preferences load. Rebuild native apps to check launcher masks and splash screens on physical devices.

## Export store artwork

After generating the application icons, run `node scripts/export-store.mjs` with the same tools. It writes the 1024 × 500 JPEG feature graphic, 512 × 512 RGBA Play icon and 1024 × 1024 lifetime product emblem under `assets/store/`. The illustrated banner uses Georgia Bold Italic from macOS. Set `TALLYHO_STORE_FONT` to the font file on other systems and check the caption width after rendering.

The [Google Play preview asset guide](https://support.google.com/googleplay/android-developer/answer/9866151?hl=en) covers listing requirements. These exports leave screenshots and the live listing unchanged.
