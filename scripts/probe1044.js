const { chromium } = require('playwright-core');
const path = require('path');

const targets = [
  ['1043(对照)', 'lessons/1043-zeng-liu-jing-wen/index.html'],
  ['1044(新课)', 'lessons/1044-feng-qiao-ye-bo/index.html'],
];
const viewports = [
  ['桌面 1440x900', { width: 1440, height: 900 }],
  ['手机 375x812', { width: 375, height: 812 }],
];

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Users/Chenzhigang/AppData/Local/ms-playwright/chromium-1223/chrome-win64/chrome.exe',
    args: ['--no-proxy-server'],
  });
  for (const [vpLabel, vp] of viewports) {
    const page = await browser.newPage({ viewport: vp });
    await page.route('**/*', (route) => {
      const u = route.request().url();
      if (u.startsWith('file://')) return route.continue();
      return route.abort();
    });
    page.setDefaultTimeout(5000);
    for (const [label, rel] of targets) {
      const url = 'file:///' + path.resolve(__dirname, '..', rel).replace(/\\/g, '/');
      await page.goto(url, { waitUntil: 'load' });
      await page.waitForTimeout(300);
      const rows = await page.evaluate(() => {
        const slides = Array.from(document.querySelectorAll('.slide-container > .slide'));
        const out = [];
        slides.forEach((el) => {
          slides.forEach((s) => s.classList.remove('active'));
          el.classList.add('active');
          out.push({
            page: el.getAttribute('data-page'),
            sec: el.getAttribute('data-section'),
            overflow: el.scrollHeight - el.clientHeight,
          });
        });
        return out;
      });
      const bad = rows.filter((r) => r.overflow > 2);
      console.log(`\n=== ${vpLabel} · ${label} === 共 ${rows.length} 页`);
      console.log('溢出页:', bad.length ? bad.map((r) => `p${r.page}(${r.sec})+${r.overflow}`).join(' ') : '无');
      console.log('逐页:', rows.map((r) => `p${r.page}:${r.overflow}`).join(' '));
    }
    await page.close();
  }
  await browser.close();
})();
