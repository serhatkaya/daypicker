const { execFileSync } = require('node:child_process');
const { mkdirSync, copyFileSync } = require('node:fs');

const angular = 'packages/angular/dist/@serhatkaya/daypicker-angular';
copyFileSync('packages/angular/README.md', angular + '/README.md');
mkdirSync('release', { recursive: true });
for (const folder of ['packages/core', 'packages/react-lib', 'packages/vue-lib', angular]) {
  execFileSync(process.execPath, [process.env.npm_execpath, 'pack', './' + folder, '--pack-destination', 'release', '--silent'], { stdio: 'inherit' });
}
