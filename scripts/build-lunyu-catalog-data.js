const fs = require('fs');
const path = require('path');

global.window = {};
require(path.join(process.cwd(), 'assets/js/lessons-manifest.js'));
const ORDER = ['daolun', 'xueer', 'weizheng', 'bayi', 'liren', 'gongyechang', 'yongye', 'shuer',
  'taibo', 'zihan', 'xiangdang', 'xianjin', 'yanyuan', 'zilu', 'xianwen', 'weilinggong',
  'jishi', 'yanghuo', 'weizi', 'zhangz', 'yaoyue'];
const L = window.GUOXUE_LESSONS.filter(x => ORDER.includes(x.subject))
  .sort((a, b) => +a.num - +b.num);

const strip = html => html
  .replace(/<rt>[\s\S]*?<\/rt>/g, '')
  .replace(/<rp>[\s\S]*?<\/rp>/g, '')
  .replace(/<br\s*\/?>/g, ' ')
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ')
  .replace(/📜|【[^】]*】/g, '')
  .replace(/原文重温|原文呈现/g, '')
  .replace(/[“”"]/g, '')
  .replace(/\s+/g, '')
  .trim();

const LECTURE = /这一章|本章|这是|总结|体现|告诉我们/;

const OK = s => s.length >= 8 && s.length <= 90 && !/^(——|《)/.test(s) && !LECTURE.test(s);

function pick(html) {
  const key = html.match(/原文呈现<\/h2>[\s\S]{0,200}?<div class="ds-quote"[^>]*>([\s\S]*?)<\/div>/);
  const kq = key ? strip(key[1]) : '';
  if (kq && OK(kq)) return { q: kq, src: 'key' };
  // 全文按顺序找第一条干净的原文章句
  const all = [...html.matchAll(/<div class="ds-quote"[^>]*>([\s\S]*?)<\/div>/g)].map(x => strip(x[1]));
  const hit = all.find(OK);
  if (hit) return { q: hit, src: 'scan' };
  const warm = html.match(/原文重温[\s\S]{0,300}?<div class="ds-quote"[^>]*>([\s\S]*?)<\/div>/);
  const wq = warm ? strip(warm[1]) : '';
  if (wq) return { q: wq, src: 'warm' };
  if (kq) return { q: kq, src: 'key' };
  return { q: all[0] || '', src: all[0] ? 'first' : 'none' };
}

const out = [];
for (const x of L) {
  const dir = x.path.replace(/^lessons\//, '').replace(/\/index\.html$/, '');
  let html = '';
  try { html = fs.readFileSync(path.join('lessons', dir, 'index.html'), 'utf8'); } catch (e) {}
  const p = pick(html);
  let short = p.q;
  const two = p.q.match(/^[^。！？]*[。！？][^。！？]*[。！？]?/);
  if (two && two[0].length >= 8) short = two[0];
  if (short.length > 44) short = short.slice(0, 42) + '…';
  out.push({
    num: x.num,
    subject: x.subject,
    name: x.title,
    sub: x.subtitle || '',
    quote: short,
    full: p.q,
    src: p.src,
    path: x.path
  });
}

const stat = {};
out.forEach(o => { stat[o.src] = (stat[o.src] || 0) + 1; });
fs.writeFileSync(path.join(__dirname, 'lunyu-catalog.json'), JSON.stringify(out, null, 0));
console.log('total', out.length, 'range', out[0].num, '-', out[out.length - 1].num, JSON.stringify(stat));
console.log('无原文', out.filter(o => !o.quote).length);
console.log('赋值到各篇:', ORDER.map(s => s + ':' + out.filter(o => o.subject === s).length).join(' '));
