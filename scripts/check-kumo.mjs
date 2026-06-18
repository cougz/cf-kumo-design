#!/usr/bin/env node
/**
 * Kumo-only validator.
 *
 * Goal: ensure no *shippable code* uses legacy cream values
 * (#FF4801 #FFFBF5 #521000 #19E306) in CSS value position.
 *
 * Cream is intentionally NAMED (to forbid it / show migrations) in prose and in
 * prompting.md / skill / llms.txt - that is correct and must NOT fail the gate.
 *
 * Scope:
 *   - website/index.html             (whole file - it is shipped code)
 *   - content/tokens.md, components.md, patterns.md, templates.md
 *       -> only the fenced ``` code blocks ``` (the snippets users copy)
 *
 * A violation = cream hex immediately after `:` `=` `(` or `,` (a real value),
 * e.g. `background:#FFFBF5`, `fill="#FF4801"`, `light-dark(#FF4801,...)`.
 */
import { readFileSync } from 'fs';

const CREAM = ['FF4801', 'FFFBF5', '521000', '19E306'];
const USAGE = new RegExp(String.raw`[:=(,]\s*["']?#(?:${CREAM.join('|')})\b`, 'i');

let violations = 0;

function report(file, lineNo, line) {
  console.error(`  ✗ ${file}:${lineNo}  ${line.trim()}`);
  violations++;
}

// 1. Whole shipped HTML
for (const file of ['website/index.html']) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (USAGE.test(line)) report(file, i + 1, line);
  });
}

// 2. Fenced code blocks only, in the snippet-bearing content files
for (const file of [
  'content/tokens.md',
  'content/components.md',
  'content/patterns.md',
  'content/templates.md',
]) {
  const lines = readFileSync(file, 'utf8').split('\n');
  let inFence = false;
  lines.forEach((line, i) => {
    if (/^\s*```/.test(line)) { inFence = !inFence; return; }
    if (inFence && USAGE.test(line)) report(file, i + 1, line);
  });
}

if (violations > 0) {
  console.error(`\n❌ Kumo-only check FAILED: ${violations} cream usage(s) in shippable code.`);
  process.exit(1);
}
console.log('✅ Kumo-only check passed: no cream tokens in any shippable code/snippet.');
