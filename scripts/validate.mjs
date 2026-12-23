import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { parseDocument } from 'yaml';

const args = process.argv.slice(2);

const showHelp = args.includes('--help') || args.includes('-h');
const isFix = args.includes('--fix') || args.includes('-f');
const isCI = args.includes('--ci');
const withCoverage = isCI || args.includes('--coverage') || args.includes('-c');
const withBuild = isCI || args.includes('--build') || args.includes('--full') || args.includes('-b');
const withMaestro = isCI || args.includes('--maestro') || args.includes('-m');

if (showHelp) {
  console.log(`
TallyHo Project Validation Suite

Usage:
  bun run validate [flags]

Flags:
  -f, --fix         Automatically fix formatting (Oxfmt) and linting (Oxlint) errors
  -c, --coverage    Run unit & component test suite with coverage report
  -b, --build       Run full production web export build (Expo Web)
  -m, --maestro     Validate syntax and structure of Maestro E2E test flows
  --ci              Run full CI gate (Format Check + Lint + Types + Coverage + Static Maestro checks + Build)
  -h, --help        Show this help message

Helper Scripts:
  bun run validate            Standard pre-push validation (Format, Lint, Types, Tests)
  bun run validate:fix        Auto-fix and validate
  bun run validate:coverage   Validation with full test coverage summary
  bun run validate:full       Full validation including production web build
  bun run validate:ci         Comprehensive CI pipeline validation
`);
  process.exit(0);
}

console.log(
  `\n🔍 Running project validation suite${isFix ? ' (with auto-fix enabled)' : ''}${withCoverage ? ' (with coverage)' : ''}${withBuild ? ' (with production build)' : ''}...\n`,
);

/** Keypad / chrome labels that are intentionally short and always present in UI code. */
const MAESTRO_SELECTOR_ALLOWLIST = new Set(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', 'CLR', 'DEL']);

/**
 * Recursively collect files under a directory matching an extension predicate.
 */
function collectSourceFiles(dir, extensions, out = []) {
  if (!existsSync(dir)) {
    return out;
  }
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'coverage') {
        continue;
      }
      collectSourceFiles(fullPath, extensions, out);
    } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
      out.push(fullPath);
    }
  }
  return out;
}

/**
 * Build a single haystack of app/src UI source so Maestro selectors can be checked for drift.
 */
function loadUiSourceHaystack() {
  const roots = [join(process.cwd(), 'app'), join(process.cwd(), 'src')];
  const files = roots.flatMap((root) => collectSourceFiles(root, ['.tsx', '.ts', '.jsx', '.js']));
  return files.map((file) => readFileSync(file, 'utf8')).join('\n');
}

/**
 * True when a Maestro selector is grounded in UI source (exact or static fragments around digits).
 * Lets "Round 1 in progress" match `Round ${n} in progress` style template source.
 */
function selectorGroundedInUi(selector, haystack) {
  if (haystack.includes(selector)) {
    return true;
  }
  const staticParts = selector
    .split(/\d+/)
    .map((part) => part.trim())
    .filter((part) => part.length >= 2);
  if (staticParts.length === 0) {
    return false;
  }
  return staticParts.every((part) => haystack.includes(part));
}

/**
 * Extract user-facing selector strings from Maestro step documents.
 */
function extractMaestroSelectors(stepsDoc) {
  const selectors = [];
  const walk = (node) => {
    if (node === null || node === undefined) {
      return;
    }
    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }
    if (typeof node !== 'object') {
      return;
    }
    for (const [key, value] of Object.entries(node)) {
      if ((key === 'tapOn' || key === 'assertVisible' || key === 'assertNotVisible') && typeof value === 'string') {
        selectors.push(value);
      } else if (
        (key === 'tapOn' || key === 'assertVisible' || key === 'assertNotVisible') &&
        value &&
        typeof value === 'object' &&
        typeof value.text === 'string'
      ) {
        selectors.push(value.text);
      } else {
        walk(value);
      }
    }
  };
  walk(stepsDoc);
  return selectors;
}

/**
 * Validates YAML syntax for Maestro E2E flow files and checks selectors against UI source.
 */
function validateMaestroFlows() {
  const maestroDir = join(process.cwd(), '.maestro');
  if (!existsSync(maestroDir)) {
    return { passed: true, message: 'No .maestro directory found' };
  }

  const files = readdirSync(maestroDir).filter((f) => f.endsWith('.yaml') || f.endsWith('.yml'));
  if (files.length === 0) {
    return { passed: true, message: 'No Maestro flow YAML files found' };
  }

  const errors = [];
  const uiHaystack = loadUiSourceHaystack();
  let selectorCount = 0;

  for (const file of files) {
    const fullPath = join(maestroDir, file);
    try {
      const content = readFileSync(fullPath, 'utf8');
      if (!content.trim()) {
        errors.push(`${file}: File is empty`);
        continue;
      }
      const documents = content
        .split(/^---\s*$/m)
        .map((part) => part.trim())
        .filter(Boolean);
      if (documents.length < 2) {
        errors.push(`${file}: Expected an appId header and a step list separated by ---`);
        continue;
      }
      const parsedDocs = [];
      for (const part of documents) {
        const partDoc = parseDocument(part);
        if (partDoc.errors.length > 0) {
          for (const error of partDoc.errors) {
            errors.push(`${file}: ${error.message}`);
          }
        } else {
          parsedDocs.push(partDoc.toJS());
        }
      }

      // Second document is the step list for our golden-path flows.
      const stepsDoc = parsedDocs[1];
      if (stepsDoc) {
        const selectors = extractMaestroSelectors(stepsDoc);
        selectorCount += selectors.length;
        for (const selector of selectors) {
          if (MAESTRO_SELECTOR_ALLOWLIST.has(selector)) {
            continue;
          }
          if (!selectorGroundedInUi(selector, uiHaystack)) {
            errors.push(
              `${file}: Selector "${selector}" was not found in app/ or src/ UI source (golden path may be stale)`,
            );
          }
        }
      }
    } catch (err) {
      errors.push(`${file}: Failed to read (${err.message})`);
    }
  }

  if (errors.length > 0) {
    return { passed: false, errors };
  }

  return { passed: true, count: files.length, selectorCount };
}

const steps = [
  {
    name: 'Formatting (Oxfmt)',
    command: 'bun',
    args: isFix ? ['x', 'oxfmt', '--write', '.'] : ['x', 'oxfmt', '--check', '.'],
  },
  {
    name: 'Linting (Oxlint)',
    command: 'bun',
    args: isFix ? ['x', 'oxlint', '--fix', '.'] : ['x', 'oxlint', '.'],
  },
  {
    name: 'Type Check (TypeScript)',
    command: 'bun',
    args: ['x', 'tsc', '--noEmit'],
  },
  {
    name: withCoverage ? 'Unit & Component Tests with Coverage (Vitest)' : 'Unit & Component Tests (Vitest)',
    command: 'bun',
    args: withCoverage ? ['x', 'vitest', 'run', '--coverage'] : ['x', 'vitest', 'run'],
  },
  ...(withMaestro
    ? [
        {
          name: 'Maestro flow syntax and selectors (static only)',
          customRunner: () => {
            const result = validateMaestroFlows();
            if (!result.passed) {
              console.error('❌ Maestro flow errors:');
              result.errors.forEach((err) => console.error(`   - ${err}`));
              return 1;
            }
            console.log(
              `   ✓ Verified ${result.count} Maestro flow definition(s)` +
                (result.selectorCount !== undefined ? ` and ${result.selectorCount} UI selector(s)` : ''),
            );
            return 0;
          },
        },
      ]
    : []),
  ...(withBuild
    ? [
        {
          name: 'Production Web Export (Expo Web Build)',
          command: 'bun',
          args: ['x', 'expo', 'export', '-p', 'web'],
        },
      ]
    : []),
];

const results = [];

for (const step of steps) {
  console.log(`▶ Running ${step.name}...`);
  const startTime = Date.now();

  let passed = false;
  let exitCode = 0;

  if (step.customRunner) {
    exitCode = step.customRunner();
    passed = exitCode === 0;
  } else {
    const processResult = spawnSync(step.command, step.args, {
      stdio: 'inherit',
      shell: true,
    });
    exitCode = processResult.status;
    passed = exitCode === 0;
  }

  const duration = ((Date.now() - startTime) / 1000).toFixed(2);

  results.push({
    name: step.name,
    passed,
    duration,
    exitCode,
  });

  if (passed) {
    console.log(`✅ ${step.name} passed (${duration}s)\n`);
  } else {
    console.log(`❌ ${step.name} failed (${duration}s)\n`);
  }
}

console.log('='.repeat(50));
console.log('📋 VALIDATION SUMMARY REPORT');
console.log('='.repeat(50));

let hasFailures = false;

for (const res of results) {
  const statusSymbol = res.passed ? '✅ PASS' : '❌ FAIL (BLOCKED)';
  console.log(`${statusSymbol.padEnd(16)} | ${res.name} (${res.duration}s)`);
  if (!res.passed) {
    hasFailures = true;
  }
}

console.log('='.repeat(50));

if (hasFailures) {
  console.error('\n🚨 Validation failed! Please fix the blocked items above before pushing.\n');
  process.exit(1);
} else {
  console.log('\n✨ All validation checks passed successfully!\n');
  process.exit(0);
}
