// Mark Stencil's ESM folders without changing how Node loads its CommonJS files.
const { writeFileSync } = require('node:fs');
for (const dir of ['dist/components', 'dist/esm']) {
  writeFileSync(dir + '/package.json', JSON.stringify({ type: 'module' }));
}
require('node:fs').copyFileSync('loader/index.js', 'loader/index.mjs');
