const fs = require('fs');
const path = require('path');
const data = require(path.join(__dirname, 'liweng-catalog.json'));
const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const SECTIONS = [
  { sign: '序', title: '开篇', id: 'layer-0', from: 588, to: 588, cls: 'pre',
    desc: '全书的由来：李渔为什么写这部书，上下两卷三十韵是怎么排的。' },
  { sign: '一', title: '上卷 · 逐段精讲', id: 'layer-1', from: 589, to: 671,
    desc: '从「天对地，雨对风」开头，一段一段往下读。一东到十五韵，字音、典故都在这里打底。' },
  { sign: '二', title: '上卷 · 对韵精讲', id: 'layer-2', from: 672, to: 714,
    desc: '换一种读法：一课挑一段，讲这一段的器物、人物和典故，读的是意思，不只是对仗。' },
  { sign: '三', title: '下卷 · 一先到七阳', id: 'layer-3', from: 715, to: 776,
    desc: '下卷开头七个韵：一先、二萧、三肴、四豪、五歌、六麻、七阳。' },
  { sign: '四', title: '下卷 · 八庚到十五咸', id: 'layer-4', from: 777, to: 833,
    desc: '下卷后八个韵：八庚、九青、十蒸、十一尤、十二侵、十三覃、十四盐、十五咸。' },
  { sign: '结', title: '总结课', id: 'layer-5', from: 834, to: 834, cls: 'end',
    desc: '三十个韵部走一遍，回头看看这条路。' }
];

function parseName(n) {
  const m = n.match(/^(.+?) · (.+)$/);
  const strip = s => s.replace(/（[^）]*）/g, '').trim();
  if (!m) return { tag: '', main: strip(n) };
  return { tag: m[1].trim(), main: strip(m[2]) };
}

function card(x) {
  const p = parseName(x.name);
  const tag = p.tag || (x.yun ? x.yun.replace(/^[上下]平/, '') : '');
  const k = [x.num, x.name, x.cover, x.sub, x.yun, x.quote].join(' ').toLowerCase();
  const head = '<span class="lyd-card__no">第 ' + x.num + ' 课</span>'
    + (tag ? '<span class="lyd-card__tag">' + esc(tag) + '</span>' : '');
  return '<a class="lyd-card" href="' + x.path + '" data-k="' + esc(k) + '">'
    + head
    + '<span class="lyd-card__title">' + esc(p.main || x.cover) + '</span>'
    + '<span class="lyd-card__quote">' + esc(x.quote) + '</span></a>';
}

const used = new Set();
const sections = SECTIONS.map(s => {
  const list = data.filter(x => +x.num >= s.from && +x.num <= s.to).sort((a, b) => +a.num - +b.num);
  list.forEach(x => used.add(x.num));
  return '<section class="lyd-layer' + (s.cls ? ' lyd-layer--' + s.cls : '') + '" id="' + s.id + '">'
    + '<div class="lyd-layer__head"><span class="lyd-layer__sign">' + s.sign + '</span>'
    + '<h2 class="lyd-layer__title">' + s.title + '</h2>'
    + '<span class="lyd-layer__count">' + list.length + ' 课</span></div>'
    + '<p class="lyd-layer__desc">' + s.desc + '</p>'
    + '<div class="lyd-grid">' + list.map(card).join('') + '</div></section>';
}).join('\n');

const missing = data.filter(x => !used.has(x.num));
if (missing.length) console.error('未分组:', missing.map(x => x.num).join(','));

const jump = SECTIONS.map(s => '<a href="#' + s.id + '">' + s.title + '</a>').join('');

const css = `
body{background:var(--ds-bg-subtle,#faf8f2);padding-top:60px;}
.lyd-hero{position:relative;z-index:1;max-width:1100px;margin:0 auto;padding:var(--ds-space-10) var(--ds-space-6) var(--ds-space-6);text-align:center;}
.lyd-hero__kicker{font-size:.85rem;letter-spacing:.18em;color:var(--ds-color-muted,#8a8a7a);margin:0 0 var(--ds-space-3);}
.lyd-hero__title{font-family:var(--ds-font-display,serif);font-size:2.6rem;letter-spacing:.06em;margin:0 0 var(--ds-space-4);color:var(--ds-text-strong,#2f2f28);}
.lyd-hero__desc{max-width:680px;margin:0 auto var(--ds-space-6);font-size:1rem;line-height:1.85;color:var(--ds-text,#4a4a40);}
.lyd-hero__stats{display:flex;justify-content:center;gap:var(--ds-space-8);margin-bottom:var(--ds-space-6);flex-wrap:wrap;}
.lyd-hero__stats span{font-size:.9rem;color:var(--ds-color-muted,#8a8a7a);}
.lyd-hero__stats b{font-family:var(--ds-font-display,serif);font-size:1.7rem;color:var(--ds-accent,#6b7a4f);margin-right:4px;}
.lyd-hero__search{display:flex;align-items:center;justify-content:center;gap:var(--ds-space-3);flex-wrap:wrap;}
#lyd-search{width:min(420px,86vw);padding:11px 16px;font-size:.95rem;font-family:var(--ds-font-body,inherit);border:1px solid rgba(120,120,100,.28);border-radius:999px;background:rgba(255,255,255,.85);color:var(--ds-text,#4a4a40);outline:none;}
#lyd-search:focus{border-color:var(--ds-accent,#6b7a4f);box-shadow:0 0 0 3px rgba(107,122,79,.12);}
#lyd-count{font-size:.85rem;color:var(--ds-color-muted,#8a8a7a);min-width:70px;}
.lyd-jump{position:sticky;top:60px;z-index:20;display:flex;gap:10px;overflow-x:auto;padding:12px var(--ds-space-6);background:rgba(250,248,242,.94);backdrop-filter:blur(8px);border-top:1px solid rgba(120,120,100,.12);border-bottom:1px solid rgba(120,120,100,.12);justify-content:center;}
.lyd-jump a{flex:0 0 auto;padding:7px 15px;border-radius:999px;border:1px solid rgba(120,120,100,.24);color:var(--ds-text,#4a4a40);text-decoration:none;font-size:.88rem;white-space:nowrap;transition:all .18s ease;}
.lyd-jump a:hover{background:var(--ds-accent,#6b7a4f);border-color:var(--ds-accent,#6b7a4f);color:#fff;}
.lyd-main{position:relative;z-index:1;max-width:1100px;margin:0 auto;padding:var(--ds-space-8) var(--ds-space-6) var(--ds-space-16);}
.lyd-layer{margin-bottom:var(--ds-space-12);scroll-margin-top:126px;}
.lyd-layer__head{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;border-bottom:1px solid rgba(120,120,100,.16);padding-bottom:10px;}
.lyd-layer__sign{font-family:var(--ds-font-display,serif);font-size:1rem;width:26px;height:26px;line-height:26px;text-align:center;border-radius:50%;background:var(--ds-accent,#6b7a4f);color:#fff;flex:0 0 auto;}
.lyd-layer__title{font-family:var(--ds-font-display,serif);font-size:1.6rem;letter-spacing:.06em;margin:0;color:var(--ds-text-strong,#2f2f28);}
.lyd-layer__count{font-size:.82rem;color:var(--ds-color-muted,#8a8a7a);margin-left:auto;}
.lyd-layer__desc{margin:10px 0 var(--ds-space-5);font-size:.92rem;line-height:1.7;color:var(--ds-color-muted,#7a7a6a);}
.lyd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(232px,1fr));gap:12px;}
.lyd-card[hidden],.lyd-layer[hidden],.lyd-empty[hidden]{display:none!important;}
.lyd-card{position:relative;display:block;padding:13px 15px 14px;border:1px solid rgba(120,120,100,.18);border-radius:12px;background:rgba(255,255,255,.72);text-decoration:none;transition:all .18s ease;}
.lyd-card:hover{border-color:var(--ds-accent,#6b7a4f);background:#fff;transform:translateY(-2px);box-shadow:0 6px 18px rgba(80,80,60,.10);}
.lyd-card__no{display:block;font-size:.7rem;letter-spacing:.06em;color:var(--ds-color-muted,#9a9a8a);}
.lyd-card__tag{position:absolute;top:12px;right:13px;font-size:.68rem;letter-spacing:.04em;color:var(--ds-accent,#6b7a4f);background:rgba(107,122,79,.10);border-radius:999px;padding:2px 8px;}
.lyd-card__title{display:block;margin:3px 0 5px;font-size:1rem;font-weight:700;color:var(--ds-text-strong,#2f2f28);letter-spacing:.02em;}
.lyd-card__quote{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:.82rem;line-height:1.55;color:var(--ds-color-muted,#7a7a6a);}
.lyd-layer--pre .lyd-layer__sign,.lyd-layer--end .lyd-layer__sign{background:#b08b5a;}
.lyd-layer--end .lyd-grid{grid-template-columns:repeat(auto-fill,minmax(280px,1fr));}
.lyd-layer--end .lyd-card{background:#fff8ec;border-color:rgba(176,139,90,.35);}
.lyd-empty{text-align:center;padding:var(--ds-space-12) 0;color:var(--ds-color-muted,#8a8a7a);font-size:.95rem;}
@media (max-width:640px){
.lyd-hero{padding:var(--ds-space-6) var(--ds-space-4) var(--ds-space-4);}
.lyd-hero__title{font-size:1.9rem;}
.lyd-hero__desc{font-size:.92rem;}
.lyd-hero__stats{gap:var(--ds-space-4);}
.lyd-hero__stats b{font-size:1.35rem;}
.lyd-jump{justify-content:flex-start;padding:10px var(--ds-space-4);}
.lyd-main{padding:var(--ds-space-6) var(--ds-space-4) var(--ds-space-12);}
.lyd-layer__title{font-size:1.3rem;}
.lyd-grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:9px;}
.lyd-card{padding:10px 12px 11px;}
.lyd-card__title{font-size:.94rem;}
.lyd-card__quote{font-size:.78rem;-webkit-line-clamp:2;}
.lyd-card__tag{top:9px;right:10px;font-size:.64rem;padding:1px 7px;}
}
`;

const js = `
(function () {
  var input = document.getElementById('lyd-search');
  var countEl = document.getElementById('lyd-count');
  var emptyEl = document.getElementById('lyd-empty');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.lyd-card'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('.lyd-layer'));
  cards.forEach(function (c) { c.dataset.k = (c.dataset.k || '').toLowerCase(); });
  function apply() {
    var q = (input.value || '').trim().toLowerCase();
    var hit = 0;
    cards.forEach(function (c) {
      var ok = !q || c.dataset.k.indexOf(q) >= 0;
      c.hidden = !ok;
      if (ok) hit++;
    });
    sections.forEach(function (s) {
      var vis = s.querySelectorAll('.lyd-card:not([hidden])').length;
      s.hidden = vis === 0;
      var cnt = s.querySelector('.lyd-layer__count');
      if (cnt) {
        if (!cnt.dataset.all) cnt.dataset.all = cnt.textContent;
        cnt.textContent = q ? (vis + ' 课') : cnt.dataset.all;
      }
    });
    countEl.textContent = q ? (hit + ' 课') : '';
    emptyEl.hidden = !(q && hit === 0);
  }
  input.addEventListener('input', apply);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { input.value = ''; apply(); }
  });
})();
`;

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>《笠翁对韵》247 课总目录 · 上下两卷三十韵 · 国学课堂</title>
<meta content="笠翁对韵课堂 247 课全部讲完。上卷、下卷、三十韵依次排好，一课一张卡，点开就能复习。" name="description"/>
<meta content="《笠翁对韵》247 课总目录 · 上下两卷三十韵" property="og:title"/>
<meta content="上卷逐段精讲 · 上卷对韵精讲 · 下卷一先到七阳 · 下卷八庚到十五咸，点开即复习。" property="og:description"/>
<meta content="website" property="og:type"/>
<meta content="https://guoxue.8023laozhanshi.cc/liwengduiyun.html" property="og:url"/>
<link href="https://guoxue.8023laozhanshi.cc/liwengduiyun.html" rel="canonical"/>
<link href="assets/img/favicon.svg?v=yaoyue626" rel="icon" type="image/svg+xml"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="assets/css/ds-design-system.css?v=yaoyue626" rel="stylesheet"/>
<style>${css}</style>
</head>
<body class="scroll-mode">
<a class="skip-link" href="#main">跳过导航</a>
<div aria-hidden="true" class="bg-layer"></div>
<nav aria-label="主导航" class="ds-navbar">
<div class="ds-navbar__inner">
<a class="ds-btn-nav ds-btn-nav--brand" href="index.html">国学课堂</a>
<span style="flex:1"></span>
<a class="ds-btn-nav ds-btn-nav--ghost" href="index.html">全部课程</a>
<a class="ds-btn-nav" href="about.html">关于本站</a>
</div>
</nav>

<header class="lyd-hero">
<p class="lyd-hero__kicker">笠翁对韵课堂 · 上下两卷三十韵</p>
<h1 class="lyd-hero__title">247 课 · 六段复习目录</h1>
<p class="lyd-hero__desc">从「天对地，雨对风」开头，到「金人守口，三缄其口」收尾。上卷、下卷、三十个韵部，247 课排成六段——想复习哪一段就点那一段，想重读哪一课就点那一课。课号是网站上的课程序号（588–834）。</p>
<div class="lyd-hero__stats">
<span><b>247</b> 课</span>
<span><b>30</b> 韵</span>
<span><b>2</b> 卷</span>
</div>
<div class="lyd-hero__search">
<input aria-label="按关键词搜索课程" id="lyd-search" placeholder="找一句：输入「天对地」「一东」「李渔」…" type="search"/>
<span id="lyd-count"></span>
</div>
</header>

<nav aria-label="分段导航" class="lyd-jump">${jump}</nav>

<main class="lyd-main" id="main">
${sections}
<p class="lyd-empty" id="lyd-empty" hidden>没找到，换个词试试——比如「天对地」「一东」「梅花」。</p>
</main>

<footer class="ds-footer">
© 2026 <a href="https://8023laozhanshi.cc/" rel="noopener" target="_blank">八〇二三老战士</a> · 国学课堂 · Powered by GitHub Pages
</footer>

<script>${js}</script>
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, '..', 'liwengduiyun.html'), html);
console.log('written liwengduiyun.html', html.length, 'bytes; cards', (html.match(/class="lyd-card" href=/g) || []).length);
