const { chromium } = require('playwright-core');
const path = require('path');
(async () => {
  const b = await chromium.launch({
    executablePath: 'C:/Users/Chenzhigang/AppData/Local/ms-playwright/chromium-1223/chrome-win64/chrome.exe',
    args: ['--no-proxy-server']
  });
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await p.route('**/*', r => r.request().url().startsWith('file://') ? r.continue() : r.abort());
  await p.addInitScript(() => { try { localStorage.setItem('guoxue_unlocked', '1'); } catch (e) {} });
  const fileUrl = 'file:///' + path.resolve('lessons/1054-dong-zhi/index.html').split(path.sep).join('/');
  await p.goto(fileUrl, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(700);
  for (const n of ['6', '4', '20']) {
    await p.evaluate((num) => {
      const s = [...document.querySelectorAll('.slide-container > .slide')];
      s.forEach(x => x.classList.remove('active'));
      s.find(x => x.getAttribute('data-page') === num).classList.add('active');
    }, n);
    await p.waitForTimeout(250);
    await p.screenshot({ path: 'shots1054/m-p' + n + '.png' });
  }
  await b.close();
  console.log('done');
})();
