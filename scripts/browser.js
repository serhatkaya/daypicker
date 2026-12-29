const fs = require('node:fs');

module.exports = async function launchBrowser() {
  const { default: puppeteer } = await import('puppeteer-core');
  const executablePath = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].find(file => file && fs.existsSync(file));
  if (!executablePath) throw Error('Set CHROME_PATH to Chrome or Chromium');
  return puppeteer.launch({ executablePath, headless: 'new' });
};
