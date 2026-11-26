/** Windows-safe production build: invoke JS binaries through Node directly. */
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

function run(name, args) {
  const r = spawnSync(process.execPath, args, {stdio: 'inherit'});
  if (r.error) {
    console.error(`${name} could not start:`, r.error.message);
    process.exit(1);
  }
  if (r.signal || r.status !== 0) {
    console.error(`${name} failed (${r.signal || r.status}).`);
    process.exit(r.status || 1);
  }
}
const tsc = resolve('node_modules/typescript/bin/tsc');
const vite = resolve('node_modules/vite/bin/vite.js');
if (!existsSync(tsc) || !existsSync(vite)) {
  console.error('Build dependencies missing. Run npm install in the project folder.');
  process.exit(1);
}
run('Social preview generation', ['scripts/generate-meta.mjs']);
run('TypeScript validation', [tsc,'--noEmit']);
run('Vite production build', [vite,'build']);
console.log('Production build completed in dist/.');
