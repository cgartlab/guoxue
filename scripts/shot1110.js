const { chromium } = require('playwright-core');
const path = require('path');
const fs = require('fs');

const CH = process.env.CHROME_PATH || 'C:/Users/Chenzhigang/AppData/Local/ms-playwright/chromium-1223/chrome-win64/chrome.exe';
const rel = process.argv[2] || 'lessons/1110-xi-qu-sang-gui/index.html';
const label = process.argv[3] || '1110';
const pages = (process.argv[4] || '0,1,2,3,4,5,6,7,20,21,22').split(',').map(Number);
const outDir = path.resolve(__dirname, '..', 'shots' + label);

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ executablePath: CH });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => {
    try {
      localStorage.setItem('guoxue_unlocked', '1');
      localStorage.setItem('guoxue_unlock_all', '1');
    } catch (e) {}
  });
  const page = await ctx.newPage();
  await page.route('**/fonts.googleapis.com/**', (r) => r.abort());
  await page.route('**/fonts.gstatic.com/**', (r) => r.abort());

  const url = 'file:///' + path.resolve(__dirname, '..', rel).replace(/\\/g, '/');
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(700);

  for (const n of pages) {
    await page.evaluate((idx) => {
      const slides = Array.from(document.querySelectorAll('.slide-container > .slide'));
      slides.forEach((s) => s.classList.remove('active'));
      if (slides[idx]) slides[idx].classList.add('active');
    }, n);
    await page.waitForTimeout(220);
    const f = path.join(outDir, `p${n}.png`);
    await page.screenshot({ path: f });
    console.log('shot', f);
  }
  await browser.close();
})();
