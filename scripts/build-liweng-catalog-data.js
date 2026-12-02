const fs = require('fs');
const path = require('path');

global.window = {};
require(path.join(process.cwd(), 'assets/js/lessons-manifest.js'));
const L = window.GUOXUE_LESSONS.filter(x => x.subject === 'liwengduiyun');

const strip = html => html
  .replace(/<rt>[\s\S]*?<\/rt>/g, '')
  .replace(/<rp>[\s\S]*?<\/rp>/g, '')
  .replace(/<[^>]+>/g, '')
  .replace(/\s+/g, ' ')
  .trim();

const out = [];
for (const x of L) {
  const dir = x.path.replace(/^lessons\//, '').replace(/\/index\.html$/, '');
  let html = '';
  try { html = fs.readFileSync(path.join('lessons', dir, 'index.html'), 'utf8'); } catch (e) {}

  // 韵名
  const ym = html.match(/(上平|下平)([一二三四五六七八九十]+)([东冬江支微鱼虞齐佳灰真文元寒删先萧肴豪歌麻阳庚青蒸尤侵覃盐咸])/);
  let yun = ym ? ym[1] + ym[2] + ym[3] : '';

  // 封面标题 / 副标题
  const cov = html.match(/<h2 class="ds-display">([^<]*)<\/h2>/);
  const sub = html.match(/<p class="cover-subtitle">([^<]*)<\/p>/);

  // 原文首两行
  let quote = '';
  const qm = html.match(/原文[\s\S]{0,3000}?<div class="ds-quote"[\s\S]*?>([\s\S]*?)<\/div>/);
  if (qm) {
    const lines = [...qm[1].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(m => strip(m[1])).filter(Boolean);
    quote = lines.slice(0, 2).join('');
  }
  if (!quote) {
    const desc = html.match(/<p class="cover-desc">([^<]*)<\/p>/);
    quote = desc ? desc[1].slice(0, 40) : '';
  }

  out.push({
    num: x.num,
    name: x.title.replace(/^(笠翁对韵|对韵) · /, ''),
    cover: cov ? cov[1].trim() : '',
    sub: sub ? sub[1].replace(/^(对韵|总结课) · /, '').trim() : '',
    yun,
    quote,
    path: x.path
  });
}

fs.writeFileSync(path.join(__dirname, 'liweng-catalog.json'), JSON.stringify(out, null, 0));
console.log('total', out.length);
console.log('无引文', out.filter(o => !o.quote).length);
out.slice(0, 4).forEach(o => console.log(JSON.stringify(o)));
console.log('---');
out.slice(-3).forEach(o => console.log(JSON.stringify(o)));
