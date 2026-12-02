const { chromium } = require('playwright-core');
const path = require('path');
const fs = require('fs');

const CHROME = 'C:/Users/Chenzhigang/AppData/Local/ms-playwright/chromium-1223/chrome-win64/chrome.exe';
const fileUrl = 'file:///' + path.resolve('lessons/1057-qian-zi-wen-jian-jie/index.html').split(path.sep).join('/');

(async () => {
  const b = await chromium.launch({ executablePath: CHROME, args: ['--no-proxy-server'] });
  const outDir = path.resolve('shots1057');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

  for (const vp of [{ w: 1470, h: 910, tag: 'd' }, { w: 375, h: 812, tag: 'm' }]) {
    const p = await b.newPage({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 1 });
    await p.route('**/*', r => r.request().url().startsWith('file://') ? r.continue() : r.abort());
    await p.addInitScript(() => { try { localStorage.setItem('guoxue_unlocked', '1'); } catch (e) {} });
    await p.goto(fileUrl, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(600);

    const pages = [0, 1, 2, 3, 4, 5, 6, 7, 8, 20, 21, 22, 23];
    const report = [];
    for (const num of pages) {
      await p.evaluate((n) => {
        const s = [...document.querySelectorAll('.slide-container > .slide')];
        s.forEach(x => x.classList.remove('active'));
        const t = s.find(x => x.getAttribute('data-page') === String(n));
        t.classList.add('active');
      }, num);
      await p.waitForTimeout(160);
      const m = await p.evaluate((n) => {
        const s = [...document.querySelectorAll('.slide-container > .slide')];
        const t = s.find(x => x.getAttribute('data-page') === String(n));
        return { sh: t.scrollHeight, ch: t.clientHeight };
      }, num);
      report.push(`p${num}: ${m.sh}/${m.ch}${m.sh > m.ch ? '  ← 溢出 ' + (m.sh - m.ch) : ''}`);
      await p.screenshot({ path: path.join(outDir, `${vp.tag}-p${num}.png`) });
    }
    console.log('--- viewport ' + vp.w + 'x' + vp.h + ' ---');
    console.log(report.join('\n'));
    await p.close();
  }
  await b.close();
})();
