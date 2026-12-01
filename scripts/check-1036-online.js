const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Users/Chenzhigang/AppData/Local/ms-playwright/chromium-1223/chrome-win64/chrome.exe',
    args: ['--no-proxy-server'],
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(45000);
  await page.goto('https://guoxue.8023laozhanshi.cc/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  const cards = await page.locator('#lesson-cards .ds-lesson-card').count();
  const stat = await page.locator('.series-cover__stat-value, .series-stat__value, .home-series__value').allTextContents();
  const lastTitle = await page.locator('#lesson-cards .ds-lesson-card h3, #lesson-cards .ds-lesson-card .ds-lesson-card__title').last().textContent().catch(() => null);
  console.log('cards:', cards);
  console.log('stats:', stat.join(' | '));
  console.log('last card:', lastTitle);
  await page.screenshot({ path: 'shots1036/online-home.png', fullPage: false });

  await page.goto('https://guoxue.8023laozhanshi.cc/lessons/1036-fen-shang-jing-qiu/index.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  const total = await page.locator('.slide-container > .slide').count();
  console.log('slides:', total);
  await page.screenshot({ path: 'shots1036/online-p0.png' });
  await browser.close();
})();
