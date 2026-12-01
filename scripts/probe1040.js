const { chromium } = require('playwright-core');
const path = require('path');

const files = ['1027-xia-ri-deng-che-gai-ting', '1039-san-lv-miao', '1040-qiu-yue'];

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Users/Chenzhigang/AppData/Local/ms-playwright/chromium-1223/chrome-win64/chrome.exe',
    args: ['--no-proxy-server'],
  });
  for (const f of files) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.route('**/*', (r) => (r.request().url().startsWith('file://') ? r.continue() : r.abort()));
    await page.addInitScript(() => { try { localStorage.setItem('guoxue_unlocked', '1'); } catch (e) {} });
    const url = 'file:///' + path.resolve(__dirname, '..', 'lessons', f, 'index.html').split(path.sep).join('/');
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(700);
    const res = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll('.slide-container > .slide').forEach((s, i) => {
        const prev = s.classList.contains('active');
        s.classList.add('active');
        const over = s.scrollHeight - s.clientHeight;
        if (over > 2) out.push(i + ':' + over);
        if (!prev) s.classList.remove('active');
      });
      return out;
    });
    console.log(f, '->', res.join(', ') || 'no overflow');
    await page.close();
  }
  await browser.close();
})();
