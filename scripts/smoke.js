const fs = require('node:fs');
const path = require('node:path');

async function test() {
  const browser = await require('./browser')();
  try {
    for (const dir of ['packages/react-app/dist', 'packages/vue-app/dist', 'packages/angular/dist/angular-demo/browser', 'examples']) {
      const page = await browser.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.setRequestInterception(true);
      page.on('request', req => {
        const url = new URL(req.url());
        const file = path.join(dir, url.pathname === '/' ? 'index.html' : url.pathname);
        const contentType = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' }[path.extname(file)];
        if (url.hostname !== 'daypicker.test' || !contentType || !fs.existsSync(file)) return req.abort();
        return req.respond({ contentType, body: fs.readFileSync(file) });
      });
      console.log('Testing', dir);
      await page.goto('https://daypicker.test/');
      page.setDefaultTimeout(5000);
      try {
        await page.waitForFunction(() => document.querySelector('sk-daypicker')?.shadowRoot?.querySelector('.swiper-initialized'));
        await page.evaluate(() => document.querySelector('sk-daypicker').shadowRoot.querySelector('[data-slide="1"]').click());
        await page.waitForFunction(() => /\b2,/.test(document.querySelector('output').textContent));
        await page.select('select', 'tr');
        await page.waitForFunction(() => document.querySelector('sk-daypicker').language === 'tr');
        await page.evaluate(() => {
          document.querySelector('sk-daypicker').config = {
            mode: 'CUSTOM', customDate: { start: new Date(2025, 0, 6), end: new Date(2025, 0, 8) },
          };
        });
        await page.waitForFunction(() => document.querySelector('sk-daypicker').shadowRoot.querySelectorAll('.swiper-slide').length === 3);
        if (errors.length) throw Error(errors.join('\n'));
      } catch (err) {
        console.error(errors, await page.evaluate(() => document.body.innerText.slice(0, 150)));
        throw err;
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
test().catch(err => { console.error(err); process.exitCode = 1; });
