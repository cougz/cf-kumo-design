/**
 * Build script for cf-kumo-design.
 *
 * Produces the ./public directory served by the Worker:
 *   - website/index.html + website/fonts  -> public/
 *   - content/*.md                        -> public/*.md   (lowercase, clean URLs)
 *   - llms.txt                            -> public/llms.txt
 *   - llms-full.txt (generated)           -> public/llms-full.txt
 *
 * Kumo-only. There are intentionally no legacy "cream" content files.
 *
 * Usage: npx tsx scripts/build.ts  (or: npm run build)
 */
import {
  copyFileSync,
  mkdirSync,
  cpSync,
  existsSync,
  rmSync,
  writeFileSync,
  readFileSync,
} from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const CONTENT = join(ROOT, 'content');
const WEBSITE = join(ROOT, 'website');
const PUBLIC = join(ROOT, 'public');

// Canonical page order. The keys are the tab ids used by the SPA, the MCP
// server, and the /api/md/:page route. Served at clean lowercase URLs.
const PAGES = ['tokens', 'components', 'patterns', 'templates', 'prompting'];

console.log('Building cf-kumo-design (Kumo-only)...\n');

if (existsSync(PUBLIC)) {
  rmSync(PUBLIC, { recursive: true });
  console.log('Cleaned existing public/');
}
mkdirSync(PUBLIC);

// 1. Website shell + fonts
copyFileSync(join(WEBSITE, 'index.html'), join(PUBLIC, 'index.html'));
console.log('  + index.html');
if (existsSync(join(WEBSITE, 'fonts'))) {
  cpSync(join(WEBSITE, 'fonts'), join(PUBLIC, 'fonts'), { recursive: true });
  console.log('  + fonts/');
}

// 2. Content markdown (lowercase, 1:1 with tab ids)
console.log('\nContent files:');
for (const page of PAGES) {
  const src = join(CONTENT, `${page}.md`);
  if (!existsSync(src)) {
    console.error(`  ERROR: missing content/${page}.md`);
    process.exit(1);
  }
  copyFileSync(src, join(PUBLIC, `${page}.md`));
  console.log(`  + ${page}.md`);
}

// 3. llms.txt (hand-authored executive summary)
const llmsTxtPath = join(ROOT, 'llms.txt');
if (existsSync(llmsTxtPath)) {
  copyFileSync(llmsTxtPath, join(PUBLIC, 'llms.txt'));
  console.log('\n  + llms.txt');
}

// 4. llms-full.txt (generated, Kumo-only full dump)
const header = existsSync(llmsTxtPath) ? readFileSync(llmsTxtPath, 'utf8') : '';
const parts: string[] = [
  header.trim(),
  '\n\n' + '='.repeat(72),
  '# FULL KUMO REFERENCE (cf-kumo-design)',
  'Kumo-only. No legacy cream tokens (#FF4801, #FFFBF5, #521000) appear below.',
  '='.repeat(72) + '\n',
];
for (const page of PAGES) {
  const md = readFileSync(join(CONTENT, `${page}.md`), 'utf8');
  parts.push(`\n\n${'='.repeat(72)}\n# FILE: content/${page}.md\n${'='.repeat(72)}\n\n${md}`);
}
writeFileSync(join(PUBLIC, 'llms-full.txt'), parts.join('\n'));
console.log('  + llms-full.txt (generated)');

console.log('\nBuild complete -> public/');
