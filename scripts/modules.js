// Mark Stencil's ESM folders without changing how Node loads its CommonJS files.
const { writeFileSync } = require('node:fs');
for (const dir of ['dist/components', 'dist/esm']) {
  writeFileSync(dir + '/package.json', JSON.stringify({ type: 'module' }));
}
require('node:fs').copyFileSync('loader/index.js', 'loader/index.mjs');

// Normalize generator whitespace to avoid a dirty checkout after a rebuild.
const { readFileSync } = require('node:fs');
const vue = '../vue-lib/lib/components.ts';
writeFileSync(vue, readFileSync(vue, 'utf8').trimEnd() + '\n');
