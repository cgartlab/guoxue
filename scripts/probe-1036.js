const { chromium } = require('playwright-core');
const path = require('path');

const rel = 'lessons/1036-fen-shang-jing-qiu/index.html';

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Users/Chenzhigang/AppData/Local/ms-playwright/chromium-1223/chrome-win64/chrome.exe',
    args: ['--no-proxy-server'],
  });

  for (const [tag, vp] of [['d', { width: 1440, height: 900 }], ['m', { width: 390, height: 844 }]]) {
    const page = await browser.newPage({ viewport: vp });
    await page.route('**/*', (route) => {
      const u = route.request().url();
      if (u.startsWith('file://')) return route.continue();
      return route.abort();
    });
    page.setDefaultTimeout(6000);
    const url = 'file:///' + path.resolve(__dirname, '..', rel).replace(/\\/g, '/');
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => localStorage.setItem('guoxue_unlocked', '1'));
    await page.waitForTimeout(600);

    const rows = await page.evaluate(() => {
      const slides = Array.from(document.querySelectorAll('.slide-container > .slide'));
      return slides.map((el) => {
        slides.forEach((s) => s.classList.remove('active'));
        el.classList.add('active');
        return {
          page: el.getAttribute('data-page'),
          overflow: el.scrollHeight - el.clientHeight,
          scrollH: el.scrollHeight,
          clientH: el.clientHeight,
        };
      });
    });
    const bad = rows.filter((r) => r.overflow > 2);
    console.log(`\n=== ${tag} ${vp.width}x${vp.height} === 共 ${rows.length} 页  clientH=${rows[1].clientH}`);
    console.log('溢出:', bad.length ? bad.map((r) => `p${r.page}(+${r.overflow}: ${r.scrollH}/${r.clientH})`).join(' ') : '无');
    await page.close();
  }
  await browser.close();
})();
