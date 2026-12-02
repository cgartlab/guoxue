const { chromium } = require('playwright-core');
const path = require('path');
const fs = require('fs');

const EXE = 'C:/Users/Chenzhigang/AppData/Local/ms-playwright/chromium-1223/chrome-win64/chrome.exe';
const W = Number(process.argv[2] || 1440);
const H = Number(process.argv[3] || 900);
const OUT = process.argv[4] || 'shots1062';
const pagesToShoot = process.argv[5] ? process.argv[5].split(',').map(Number) : [0, 1, 2, 3, 4, 5, 6, 7, 9, 20, 21, 22, 23];

(async () => {
  const browser = await chromium.launch({ executablePath: EXE, args: ['--no-proxy-server'] });
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.route('**/*', (r) => (r.request().url().startsWith('file://') ? r.continue() : r.abort()));

  const url = 'file:///' + path.resolve(__dirname, '..', 'lessons/1062-ming-feng-zai-zhu/index.html').replace(/\\/g, '/');
  await page.addInitScript(() => {
    try { localStorage.setItem('guoxue_unlocked', '1'); } catch (e) {}
  });
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(900);

  const dir = path.resolve(__dirname, '..', OUT);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);

  for (const p of pagesToShoot) {
    await page.evaluate((idx) => {
      const slides = Array.from(document.querySelectorAll('.slide-container > .slide'));
      slides.forEach((s) => s.classList.remove('active'));
      slides[idx].classList.add('active');
    }, p);
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(dir, `p${p}.png`) });
  }
  console.log('shots ->', dir, pagesToShoot.join(','));
  await browser.close();
})();
