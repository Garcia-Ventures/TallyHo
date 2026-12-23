# How-To Guide: Testing & Quality Assurance

This guide explains how to execute unit tests, component tests, static analysis, and automated End-to-End (E2E) UI flows in **TallyHo**.

---

## 1. Running Unit Tests

TallyHo uses [Vitest](https://vitest.dev/) for fast unit and state testing.

### Run All Unit Tests

```bash
bun run test
```

### Watch Mode (Interactive Development)

```bash
bun x vitest
```

### Targeted Test Execution

```bash
# Test Game Store logic
bun x vitest src/stores/useGameStore.test.ts

# Test Scoring utility algorithms
bun x vitest src/utils/scoring.test.ts
```

### Coverage

```bash
bun run test:coverage
```

The report includes `src/` only. The thresholds in `vitest.config.ts` fail the run when coverage drops under the floor.

Route tests may sit next to screens under `app/` (`*.test.tsx`). Metro ignores those files, so they are not routes and they are not part of the web or native bundle. Vitest still runs them.

---

## 2. Full Codebase Validation

To run formatting checks, Oxlint linting, TypeScript compilation, and unit tests in one command:

```bash
bun run validate
```

To automatically fix formatting and lint errors:

```bash
bun run validate:fix
# or
bun run format
```

---

## 3. End-to-End (E2E) UI Testing with Maestro

TallyHo uses [Maestro](https://maestro.mobile.dev/) for automated black-box UI interaction testing against running iOS Simulators and Android Emulators.

### Prerequisites

Install the Maestro CLI:

```bash
curl -fsSL "https://get.maestro.mobile.dev" | bash
```

### Running Maestro Golden Paths

1. Start your local Android emulator or iOS simulator:

   ```bash
   bun run android
   # or
   bun run ios
   ```

2. Execute the golden-path flows:

   ```bash
   # Custom Match → Play Mode → End → Victory
   maestro test .maestro/match-flow.yaml

   # Uno preset → scoreboard keypad → Play Mode → round log → Rematch
   maestro test .maestro/comprehensive-game-flow.yaml
   ```

Use `bun run validate:flows` for the same static checks as CI. This runs standard validation and checks YAML and selectors against the source without launching a device. The older `bun run validate:e2e` command remains an alias.

With Maestro installed and a test device connected, `bun run test:e2e` runs all flows against the installed app. These flows create and change matches, so use a test profile.

### What the Maestro Flows Verify

- Home canvas shows **Start a Game** / **Rulebook Presets**.
- Custom match creation and Uno preset setup with default players.
- Scoreboard keypad entry (`+ Score` → Save Round Score) and Play Mode submit.
- Round history log, end-match victory, and rematch navigation.

---

## 4. Continuous Integration (CI)

All PRs and pushes to `main` and `dev` automatically run the validation suite in GitHub Actions ([`.github/workflows/ci.yml`](../../.github/workflows/ci.yml)). CI checks Maestro flow files by parsing their YAML. It does not launch a simulator.

`bun run test:coverage` (and CI) enforces a Vitest coverage floor on `src/`. The floor sits just under the current suite. Raise it when a change covers more of a file. A jump to a round target such as 80% in one pull request adds noise without new tests. Route files under `app/` are not in that coverage include.
