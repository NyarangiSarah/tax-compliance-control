import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const packageJson = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const rootFiles = await readdir(root);
const failures = [];

const lockfiles = ['package-lock.json', 'pnpm-lock.yaml', 'yarn.lock', 'bun.lock', 'bun.lockb']
  .filter((name) => rootFiles.includes(name));

if (packageJson.private !== true) failures.push('Root package must remain private.');
if (packageJson.engines?.node !== '20.x') failures.push('Node.js must remain pinned to 20.x.');
if (packageJson.packageManager !== 'npm@10.8.2') failures.push('npm 10.8.2 must remain the package manager.');
if (packageJson.dependencies?.react !== '18.3.1') failures.push('React must remain pinned to 18.3.1.');
if (lockfiles.length !== 1 || lockfiles[0] !== 'package-lock.json') failures.push('Exactly one npm lockfile is required.');
if (rootFiles.includes('node_modules')) failures.push('Installed dependencies must not be committed.');

const markerParts = [
  ['TO', 'DO'],
  ['FIX', 'ME'],
  ['lorem', ' ipsum'],
  ['after', 'query'],
  ['mini', 'rva'],
  ['benchmark', ' task'],
  ['example', '.com']
];
const suspicious = new RegExp(markerParts.map((part) => part.join('')).join('|'), 'i');

async function collect(directory, relative = '') {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (['.git', 'node_modules', 'playwright-report', 'test-results', 'coverage'].includes(entry.name)) continue;
    const next = path.join(relative, entry.name);
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collect(absolute, next));
    else files.push(next);
  }
  return files;
}

for (const relative of await collect(root)) {
  const absolute = path.join(root, relative);
  try {
    const text = await readFile(absolute, 'utf8');
    if (suspicious.test(text)) {
      failures.push(`${relative} contains unfinished or repository-external placeholder text.`);
    }
  } catch {
    // Binary or unsupported text decoding is ignored by this source-focused check.
  }
}

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join('\n'));
  process.exit(1);
}

console.log(`Repository structure and hygiene check passed across ${rootFiles.length} root entries.`);
