const { chromium } = require('playwright-core');
const path = require('path');
const fs = require('fs');

const rel = 'lessons/1038-xing-jun-jiu-ri/index.html';
const outDir = path.resolve(__dirname, '..', 'shots1038');

(async () => {
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({
    executablePath: 'C:/Users/Chenzhigang/AppData/Local/ms-playwright/chromium-1223/chrome-win64/chrome.exe',
    args: ['--no-proxy-server'],
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.route('**/*', (route) => {
    const u = route.request().url();
    if (u.startsWith('file://')) return route.continue();
    return route.abort();
  });
  const url = 'file:///' + path.resolve(__dirname, '..', rel).replace(/\\/g, '/');
  // 先解锁，再进页面
  await page.addInitScript(() => localStorage.setItem('guoxue_unlocked', '1'));
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(800);

  const targets = [0, 1, 2, 3, 4, 5, 6, 7, 20];
  for (const p of targets) {
    await page.evaluate((i) => {
      const slides = Array.from(document.querySelectorAll('.slide-container > .slide'));
      slides.forEach((s) => s.classList.remove('active'));
      slides[i].classList.add('active');
      const c = document.getElementById('slide-container');
      if (c) c.scrollTop = 0;
    }, p);
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(outDir, `p${String(p).padStart(2, '0')}.png`) });
  }
  await page.close();
  await browser.close();
  console.log('截图完成 ->', outDir);
})();
