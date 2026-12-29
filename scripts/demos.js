const { readFileSync, writeFileSync, mkdirSync } = require('node:fs');
const { join } = require('node:path');
const { buildSync } = require('esbuild');
const read = file => readFileSync(file, 'utf8');
const apps = {};
const folders = {
  react: 'packages/react-app/dist',
  vue: 'packages/vue-app/dist',
  angular: 'packages/angular/dist/angular-demo/browser',
  core: 'examples',
};
for (const [key, dir] of Object.entries(folders)) {
  const html = read(join(dir, 'index.html'));
  const entries = [...html.matchAll(/<script[^>]* src="([^"]+)"/g)].map(m => join(dir, m[1]));
  if (!entries.length) throw Error('No entry for ' + key);
  const scripts = entries.map(entry => buildSync({
    entryPoints: [entry], bundle: true, write: false, format: 'esm', minify: true,
  }).outputFiles[0].text);
  const body = html.split('<body>')[1].split('</body>')[0].replace(/<script[^>]*><\/script>/g, '');
  apps[key] = '<!doctype html><meta charset="utf-8"><style>' + read('examples/demo.css') +
    '</style><body>' + body + scripts.map(js => '<script type="module">' + js + '</script>').join('');
}
mkdirSync('dist', { recursive: true });
writeFileSync('dist/DayPicker.html', read('examples/gallery.html')
  .replace('VERSION', require('../packages/core/package.json').version)
  .replace('APP_DOCUMENTS', () => JSON.stringify(apps).replaceAll('<', '\\u003c')));
console.log('Open dist/DayPicker.html in your browser.');
