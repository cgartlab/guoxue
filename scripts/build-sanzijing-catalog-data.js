const fs = require('fs');
const path = require('path');

global.window = {};
require(path.join(process.cwd(), 'assets/js/lessons-manifest.js'));
const L = window.GUOXUE_LESSONS.filter(x => x.subject === 'sanzijing')
  .sort((a, b) => +a.num - +b.num);

const strip = html => html
  .replace(/<rt>[\s\S]*?<\/rt>/g, '')
  .replace(/<rp>[\s\S]*?<\/rp>/g, '')
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, '')
  .trim();

const out = [];
for (const x of L) {
  const dir = x.path.replace(/^lessons\//, '').replace(/\/index\.html$/, '');
  let html = '';
  try { html = fs.readFileSync(path.join('lessons', dir, 'index.html'), 'utf8'); } catch (e) {}

  const sub = html.match(/<p class="cover-subtitle">([^<]*)<\/p>/);

  // 原文：优先取「原文重温」纯文本块，其次取讲义首屏带拼音的原文块
  let lines = [];
  const warm = html.match(/原文重温<\/p>([\s\S]{0,600}?)<\/div>/);
  if (warm) {
    lines = [...warm[1].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
      .map(m => strip(m[1])).filter(Boolean);
  }
  if (!lines.length) {
    const qm = html.match(/原文呈现<\/h2>[\s\S]{0,80}?<div class="ds-quote"[^>]*>([\s\S]*?)<\/div>/);
    if (qm) {
      lines = [...qm[1].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
        .map(m => strip(m[1])).filter(Boolean);
    }
  }
  // 只留「三字一句」的句子，去掉讲解混入
  lines = lines.filter(s => /^[\u4e00-\u9fa5，。、；？！]{6,60}$/.test(s));

  // 通译
  let trans = '';
  const tm = html.match(/<strong>通译<\/strong>[：:]\s*<strong>([\s\S]*?)<\/strong>/);
  if (tm) trans = strip(tm[1]);

  out.push({
    num: x.num,
    name: x.title,
    sub: sub ? sub[1].trim() : (x.subtitle || ''),
    lines: lines.slice(0, 2),
    trans,
    text: strip((html.split('slide-viewport')[1] || html)
      .replace(/<style[\s\S]*?<\/style>/g, ' ')
      .replace(/<script[\s\S]*?<\/script>/g, ' ')).slice(0, 700),
    path: x.path
  });
}

fs.writeFileSync(path.join(__dirname, 'sanzijing-catalog.json'), JSON.stringify(out, null, 0));
console.log('total', out.length, 'range', out[0].num, '-', out[out.length - 1].num);
console.log('无原文', out.filter(o => !o.lines.length).length,
  out.filter(o => !o.lines.length).map(o => o.num).join(','));
console.log('无通译', out.filter(o => !o.trans).length,
  out.filter(o => !o.trans).map(o => o.num).join(','));
[0, 1, 21, 36, 46].forEach(i => console.log(JSON.stringify(out[i])));
