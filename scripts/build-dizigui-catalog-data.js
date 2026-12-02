const fs = require('fs');
const path = require('path');

global.window = {};
require(path.join(process.cwd(), 'assets/js/lessons-manifest.js'));
const ALL = window.GUOXUE_LESSONS;
const L = ALL.filter(x => ['dizigui', 'qinren', 'yulixuewen'].includes(x.subject))
  .sort((a, b) => +a.num - +b.num);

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

  const cov = html.match(/<h2 class="ds-display">([^<]*)<\/h2>/);
  const sub = html.match(/<p class="cover-subtitle">([^<]*)<\/p>/);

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
    subject: x.subject,
    name: x.title,
    cover: cov ? cov[1].trim() : '',
    sub: sub ? sub[1].trim() : '',
    quote,
    text: strip((html.split('slide-viewport')[1] || html)
      .replace(/<style[\s\S]*?<\/style>/g, ' ')
      .replace(/<script[\s\S]*?<\/script>/g, ' ')).slice(0, 700),
    path: x.path
  });
}

fs.writeFileSync(path.join(__dirname, 'dizigui-catalog.json'), JSON.stringify(out, null, 0));
console.log('total', out.length, 'range', out[0].num, '-', out[out.length - 1].num);
console.log('无引文', out.filter(o => !o.quote).length);
out.slice(0, 3).forEach(o => console.log(JSON.stringify(o)));
console.log('---');
out.slice(-2).forEach(o => console.log(JSON.stringify(o)));
