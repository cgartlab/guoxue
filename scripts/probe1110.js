const { chromium } = require('playwright-core');
const path = require('path');

const targets = [
  ['1109', 'lessons/1109-suo-xian-ji-lai/index.html'],
  ['1110', 'lessons/1110-xi-qu-sang-gui/index.html'],
];

(async () => {
  const CH = process.env.CHROME_PATH || 'C:/Users/Chenzhigang/AppData/Local/ms-playwright/chromium-1223/chrome-win64/chrome.exe';
  const browser = await chromium.launch({ executablePath: CH });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.route('**/fonts.googleapis.com/**', (route) => route.abort());
  await page.setDefaultTimeout(5000);

  for (const [label, rel] of targets) {
    const url = 'file:///' + path.resolve(__dirname, '..', rel).replace(/\\/g, '/');
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(600);

    const rows = await page.evaluate(() => {
      const slides = Array.from(document.querySelectorAll('.slide-container > .slide'));
      const out = [];
      slides.forEach((el, i) => {
        slides.forEach((s) => s.classList.remove('active'));
        el.classList.add('active');
        out.push({
          i,
          page: el.getAttribute('data-page'),
          sec: el.getAttribute('data-section'),
          overflow: el.scrollHeight - el.clientHeight,
          clientH: el.clientHeight,
        });
      });
      return out;
    });

    const bad = rows.filter((r) => r.overflow > 2);
    console.log(`\n=== ${label} === 共 ${rows.length} 页  clientH=${rows[1] && rows[1].clientH}`);
    console.log('溢出页:', bad.length ? bad.map((r) => `p${r.page}(+${r.overflow})`).join(' ') : '无');
    console.log('逐页:', rows.map((r) => `p${r.page}:${r.overflow}`).join(' '));
  }

  await browser.close();
})();
