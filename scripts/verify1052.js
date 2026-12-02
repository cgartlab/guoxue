const { chromium } = require('playwright-core');
const path = require('path');
const fs = require('fs');
const EXE = 'C:/Users/Chenzhigang/AppData/Local/ms-playwright/chromium-1223/chrome-win64/chrome.exe';
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'shots1052');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

const targets = [
  ['1052', 'lessons/1052-xue-mei-qi-yi/index.html'],
  ['1051', 'lessons/1051-zao-chun-bai-yuchan/index.html'],
];

async function measure(page) {
  return page.evaluate(() => {
    const slides = Array.from(document.querySelectorAll('.slide-container > .slide'));
    const out = [];
    slides.forEach((el) => {
      slides.forEach((s) => s.classList.remove('active'));
      el.classList.add('active');
      out.push({
        page: el.getAttribute('data-page'),
        sec: el.getAttribute('data-section'),
        over: el.scrollHeight - el.clientHeight,
      });
    });
    slides.forEach((s, i) => { if (i === 0) s.classList.add('active'); });
    return out;
  });
}

(async () => {
  const browser = await chromium.launch({ executablePath: EXE, args: ['--no-proxy-server'] });
  for (const [label, rel] of targets) {
    const url = 'file:///' + path.join(root, rel).split(path.sep).join('/');
    // 桌面
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errs = [];
    page.on('pageerror', (e) => errs.push(String(e)));
    await page.route('**/*', (r) => (r.request().url().startsWith('file://') ? r.continue() : r.abort()));
    await page.addInitScript(() => { try { localStorage.setItem('guoxue_unlocked', '1'); } catch (e) {} });
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(900);
    const total = await page.locator('.slide-container > .slide').count();
    const quizCount = await page.locator('.slide[data-section="quiz"]').count();
    const qRendered = await page.evaluate(() =>
      Array.from({ length: 10 }, (_, i) => {
        const el = document.getElementById('quiz-' + i);
        return el ? el.querySelectorAll('button, .quiz-option').length : -1;
      })
    );
    const rows = await measure(page);
    const bad = rows.filter((r) => r.over > 2);
    console.log(`\n=== ${label} 桌面 1440x900 ===`);
    console.log('总页数:', total, '测验页:', quizCount);
    console.log('每题选项数:', qRendered.join(','));
    console.log('溢出页:', bad.length ? bad.map((r) => `p${r.page}(+${r.over})`).join(' ') : '无');
    console.log('逐页:', rows.map((r) => `p${r.page}:${r.over}`).join(' '));
    console.log('JS 错误:', errs.length ? errs.slice(0, 3) : '无');

    if (label === '1052') {
      for (const n of [0, 1, 2, 3, 4, 5, 6, 7, 20, 21, 22, 23]) {
        await page.evaluate((x) => {
          const slides = Array.from(document.querySelectorAll('.slide-container > .slide'));
          slides.forEach((s) => s.classList.remove('active'));
          const t = slides.find((s) => s.getAttribute('data-page') === String(x));
          if (t) t.classList.add('active');
        }, n);
        await page.waitForTimeout(150);
        await page.screenshot({ path: path.join(outDir, `d-p${n}.png`) });
      }
    }
    await page.close();

    // 手机
    const mp = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await mp.route('**/*', (r) => (r.request().url().startsWith('file://') ? r.continue() : r.abort()));
    await mp.addInitScript(() => { try { localStorage.setItem('guoxue_unlocked', '1'); } catch (e) {} });
    await mp.goto(url, { waitUntil: 'domcontentloaded' });
    await mp.waitForTimeout(900);
    const mrows = await measure(mp);
    const mbad = mrows.filter((r) => r.over > 2);
    console.log(`--- ${label} 手机 390x844 ---`);
    console.log('溢出页:', mbad.length ? mbad.map((r) => `p${r.page}(+${r.over})`).join(' ') : '无');
    console.log('逐页:', mrows.map((r) => `p${r.page}:${r.over}`).join(' '));
    if (label === '1052') {
      for (const n of [0, 1, 2, 3, 5, 7, 20]) {
        await mp.evaluate((x) => {
          const slides = Array.from(document.querySelectorAll('.slide-container > .slide'));
          slides.forEach((s) => s.classList.remove('active'));
          const t = slides.find((s) => s.getAttribute('data-page') === String(x));
          if (t) t.classList.add('active');
        }, n);
        await mp.waitForTimeout(150);
        await mp.screenshot({ path: path.join(outDir, `m-p${n}.png`) });
      }
    }
    await mp.close();
  }
  await browser.close();
})();
