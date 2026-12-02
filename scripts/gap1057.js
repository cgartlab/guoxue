const { chromium } = require('playwright-core');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Users/Chenzhigang/AppData/Local/ms-playwright/chromium-1223/chrome-win64/chrome.exe', args: ['--no-proxy-server'] });
  for (const vp of [{w:1470,h:910,tag:'d'},{w:375,h:812,tag:'m'}]) {
    const p = await b.newPage({ viewport: { width: vp.w, height: vp.h } });
    await p.route('**/*', r => r.request().url().startsWith('file://') ? r.continue() : r.abort());
    await p.addInitScript(() => { try { localStorage.setItem('guoxue_unlocked','1'); } catch(e){} });
    await p.goto('file:///' + path.resolve('lessons/1057-qian-zi-wen-jian-jie/index.html').split(path.sep).join('/'), { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(500);
    console.log('=== '+vp.tag+' ===');
    for (const n of [0,1,2,3,4,5,6,7,20,21,22]) {
      const r = await p.evaluate((n) => {
        const s=[...document.querySelectorAll('.slide-container > .slide')];
        s.forEach(x=>x.classList.remove('active'));
        const t=s.find(x=>x.getAttribute('data-page')===String(n)); t.classList.add('active');
        const cs=getComputedStyle(t); const padB=parseFloat(cs.paddingBottom);
        const kids=[...t.children]; const last=kids[kids.length-1];
        const bottom=last.getBoundingClientRect().bottom - t.getBoundingClientRect().top;
        return { gap: Math.round(t.clientHeight - bottom - padB), ch: t.clientHeight };
      }, n);
      console.log('p'+n, 'bottom gap=', r.gap);
    }
    await p.close();
  }
  await b.close();
})();
