const { execFileSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const { createHash } = require('node:crypto');

const version = require('../packages/core/package.json').version;
const archives = ['core', 'react', 'vue', 'angular'].map(framework => {
  const name = '@serhatkaya/daypicker-' + framework;
  const file = './release/serhatkaya-daypicker-' + framework + '-' + version + '.tgz';
  const integrity = 'sha512-' + createHash('sha512').update(readFileSync(file)).digest('base64');
  return { name, file, integrity };
});

const npm = (args, stdio) => execFileSync(process.execPath, [process.env.npm_execpath, ...args], { stdio, encoding: 'utf8' });

async function publish() {
  for (const { name, file, integrity } of archives) {
    const versions = JSON.parse(npm(['view', name, 'versions', '--json', '--prefer-online']));
    if (!versions.includes(version)) {
      npm(['publish', file, '--access', 'public'], 'inherit');
    }

    // The metadata can appear several minutes before the tarball is downloadable.
    let verified = false;
    for (let attempt = 0; attempt < 60; attempt++) {
      const response = await fetch('https://registry.npmjs.org/' + name.replace('/', '%2f'));
      if (!response.ok) throw Error('Registry metadata error ' + response.status);
      const entry = (await response.json()).versions[version];
      if (entry) {
        if (entry.dist.integrity !== integrity) throw Error('Registry integrity mismatch for ' + name);
        const archive = await fetch(entry.dist.tarball);
        if (archive.ok) {
          const hash = createHash('sha512').update(Buffer.from(await archive.arrayBuffer())).digest('base64');
          if ('sha512-' + hash !== integrity) throw Error('Download mismatch for ' + name);
          verified = true;
          break;
        }
        if (archive.status !== 404) throw Error('Download error ' + archive.status);
      }
      console.log('Waiting for registry propagation...', name);
      await new Promise(resolve => setTimeout(resolve, 10000));
    }
    if (!verified) throw Error('Registry download unavailable for ' + name);
    console.log('Verified', name, version);
  }
}

publish().catch(error => { console.error(error.message); process.exitCode = 1; });
