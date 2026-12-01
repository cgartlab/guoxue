const { chromium } = require('playwright-core');
const path = require('path');

const rel = 'lessons/1027-xia-ri-deng-che-gai-ting/index.html';
const shots = [0, 1, 2, 3, 4, 5, 6, 7, 9, 20, 21, 22, 23];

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

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);
    for (const n of shots) {
      await page.evaluate((i) => {
        const slides = Array.from(document.querySelectorAll('.slide-container > .slide'));
        slides.forEach((s) => s.classList.remove('active'));
        slides[i].classList.add('active');
        const ids = ['quiz-0', 'quiz-1', 'quiz-2', 'quiz-3', 'quiz-4', 'quiz-5', 'quiz-6', 'quiz-7', 'quiz-8', 'quiz-9'];
        if (window.renderQuiz) window.renderQuiz();
      }, n);
      await page.waitForTimeout(250);
      await page.screenshot({ path: `shots1027/${tag}-p${n}.png` });
    }
    await page.close();
  }
  await browser.close();
})();
