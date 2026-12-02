const { chromium } = require('playwright-core');
const path = require('path');

const targets = [
  ['1061', 'lessons/1061-diao-min-fa-zui/index.html'],
  ['1062', 'lessons/1062-ming-feng-zai-zhu/index.html'],
];

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Users/Chenzhigang/AppData/Local/ms-playwright/chromium-1223/chrome-win64/chrome.exe',
    args: ['--no-proxy-server'],
  });
  const page = await browser.newPage({ viewport: { width: Number(process.argv[2]||1440), height: Number(process.argv[3]||900) } });

  await page.route('**/*', (route) => {
    const u = route.request().url();
    if (u.startsWith('file://')) return route.continue();
    return route.abort();
  });
  page.setDefaultTimeout(5000);

  for (const [label, rel] of targets) {
    const url = 'file:///' + path.resolve(__dirname, '..', rel).replace(/\\/g, '/');
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(800);

    const rows = await page.evaluate(() => {
      const slides = Array.from(document.querySelectorAll('.slide-container > .slide'));
      const out = [];
      slides.forEach((el, i) => {
        slides.forEach((s) => s.classList.remove('active'));
        el.classList.add('active');
        out.push({
          page: el.getAttribute('data-page'),
          sec: el.getAttribute('data-section'),
          overflow: el.scrollHeight - el.clientHeight,
          clientH: el.clientHeight,
        });
      });
      return out;
    });

    const bad = rows.filter((r) => r.overflow > 2);
    console.log(`\n=== ${label} ===  共 ${rows.length} 页  clientH=${rows[1].clientH}`);
    console.log('溢出页:', bad.length ? bad.map((r) => `p${r.page}(+${r.overflow})`).join(' ') : '无');
  }

  await browser.close();
})();
