const {pathToFileURL} = require('node:url');
async function testGallery() {
  const browser = await require('./browser')();
  try {
    const page = await browser.newPage();
    await page.setViewport({width:1000,height:660});
    page.on('pageerror', console.error);
    await page.goto(pathToFileURL('dist/DayPicker.html').href);
    for (const key of ['react','vue','angular','core']) {
      if (key !== 'react') {
        const loaded = new Promise(resolve => page.once('framenavigated', frame => {
          if (frame.parentFrame()) resolve();
          else page.once('framenavigated',resolve);
        }));
        await page.click('[data-key="'+key+'"]');
        await loaded;
      }
      const frame = page.frames()[1];
      await frame.waitForFunction(() => document.querySelector('sk-daypicker')?.shadowRoot?.querySelector('.swiper-initialized'), {timeout:5000});
      await frame.evaluate(() => document.querySelector('sk-daypicker').shadowRoot.querySelector('[data-slide="6"]').click());
      await frame.waitForFunction(() => /\b7,/.test(document.querySelector('output').textContent), {timeout:5000});
      await new Promise(resolve => setTimeout(resolve,800));
      await page.screenshot({path:'dist/'+key+'.png'});
      console.log(key,await frame.evaluate(()=>document.querySelector('output').textContent));
    }
  } finally { await browser.close(); }
}
testGallery().catch(e=>{console.error(e);process.exitCode=1});
