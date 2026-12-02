const fs = require('fs');
const path = require('path');
const data = require(path.join(__dirname, 'sanzijing-catalog.json'));
const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// 按《三字经》原文脉络分六段
const SECTIONS = [
  { sign: '序', title: '教之道', id: 'layer-0', from: 494, to: 497, tag: '教之道', cls: 'pre',
    desc: '开头二十四字讲人为什么要读书；孟母三迁、窦父教子、玉不琢不成器，说的都是「教」和「学」两个字。' },
  { sign: '一', title: '孝弟为先', id: 'layer-1', from: 498, to: 499, tag: '孝弟',
    desc: '黄香暖席、孔融让梨，先学做人，再长见识——「首孝弟，次见闻」。' },
  { sign: '二', title: '名物常识', id: 'layer-2', from: 500, to: 506, tag: '常识',
    desc: '三才、三光、四时、四方、五行、五常、六谷、六畜、七情、八音、九族、十义，一口气把天地人事的数目讲清。' },
  { sign: '三', title: '典籍与诸子', id: 'layer-3', from: 507, to: 515, tag: '典籍',
    desc: '读书有次第：先小学、再四书、后六经，然后读诸子。荀、扬、文中、老、庄，五位大家点到名。' },
  { sign: '四', title: '读史明兴亡', id: 'layer-4', from: 516, to: 529, tag: '读史', cls: 'wide',
    desc: '从三皇五帝一路数到清朝：夏商周、秦汉三国、南北朝、隋唐五代、宋元明清，十四课把几千年串成一条线。' },
  { sign: '五', title: '勤学有成', id: 'layer-5', from: 530, to: 540, tag: '劝学', cls: 'end',
    desc: '孔子拜七岁小孩为师，孙敬悬梁、苏秦刺股，梁灏八十二岁中状元——最后落在「勤有功，戏无益」。' }
];

// 卡片右上角小标签
const TAGS = [
  { from: 494, to: 497, name: '教之道' },
  { from: 498, to: 499, name: '孝弟' },
  { from: 500, to: 506, name: '常识' },
  { from: 507, to: 515, name: '典籍' },
  { from: 516, to: 529, name: '读史' },
  { from: 530, to: 540, name: '劝学' }
];

// 原文取前两句（三字一句，两句一韵）
function quote(x) {
  const s = (x.lines || []).join('');
  if (!s) return x.sub || '';
  const m = s.match(/^[^。]*。[^。]*。/);
  return (m ? m[0] : s).slice(0, 30);
}

function card(x) {
  const tag = (TAGS.find(t => +x.num >= t.from && +x.num <= t.to) || {}).name || '';
  const k = [x.num, x.name, x.sub, x.lines.join(''), tag, x.text].join(' ').toLowerCase();
  return '<a class="szj-card" href="' + x.path + '" data-k="' + esc(k) + '">'
    + '<span class="szj-card__no">第 ' + x.num + ' 课</span>'
    + (tag ? '<span class="szj-card__tag">' + esc(tag) + '</span>' : '')
    + '<span class="szj-card__title">' + esc(x.name) + '</span>'
    + '<span class="szj-card__quote">' + esc(quote(x)) + '</span>'
    + '<span class="szj-card__sub">' + esc(x.sub) + '</span></a>';
}

const used = new Set();
const sections = SECTIONS.map(s => {
  const list = data.filter(x => +x.num >= s.from && +x.num <= s.to).sort((a, b) => +a.num - +b.num);
  list.forEach(x => used.add(x.num));
  return '<section class="szj-layer' + (s.cls ? ' szj-layer--' + s.cls : '') + '" id="' + s.id + '">'
    + '<div class="szj-layer__head"><span class="szj-layer__sign">' + s.sign + '</span>'
    + '<h2 class="szj-layer__title">' + s.title + '</h2>'
    + '<span class="szj-layer__count">' + list.length + ' 课</span></div>'
    + '<p class="szj-layer__desc">' + s.desc + '</p>'
    + '<div class="szj-grid">' + list.map(card).join('') + '</div></section>';
}).join('\n');

const missing = data.filter(x => !used.has(x.num));
if (missing.length) console.error('未分组:', missing.map(x => x.num).join(','));

const jump = SECTIONS.map(s => '<a href="#' + s.id + '">' + s.title + '</a>').join('');

const css = `
body{background:var(--ds-bg-subtle,#faf8f2);padding-top:60px;}
.szj-hero{position:relative;z-index:1;max-width:1100px;margin:0 auto;padding:var(--ds-space-10) var(--ds-space-6) var(--ds-space-6);text-align:center;}
.szj-hero__kicker{font-size:.85rem;letter-spacing:.18em;color:var(--ds-color-muted,#8a8a7a);margin:0 0 var(--ds-space-3);}
.szj-hero__title{font-family:var(--ds-font-display,serif);font-size:2.6rem;letter-spacing:.06em;margin:0 0 var(--ds-space-4);color:var(--ds-text-strong,#2f2f28);}
.szj-hero__desc{max-width:680px;margin:0 auto var(--ds-space-6);font-size:1rem;line-height:1.85;color:var(--ds-text,#4a4a40);}
.szj-hero__stats{display:flex;justify-content:center;gap:var(--ds-space-8);margin-bottom:var(--ds-space-6);flex-wrap:wrap;}
.szj-hero__stats span{font-size:.9rem;color:var(--ds-color-muted,#8a8a7a);}
.szj-hero__stats b{font-family:var(--ds-font-display,serif);font-size:1.7rem;color:var(--ds-accent,#6b7a4f);margin-right:4px;}
.szj-hero__search{display:flex;align-items:center;justify-content:center;gap:var(--ds-space-3);flex-wrap:wrap;}
#szj-search{width:min(420px,86vw);padding:11px 16px;font-size:.95rem;font-family:var(--ds-font-body,inherit);border:1px solid rgba(120,120,100,.28);border-radius:999px;background:rgba(255,255,255,.85);color:var(--ds-text,#4a4a40);outline:none;}
#szj-search:focus{border-color:var(--ds-accent,#6b7a4f);box-shadow:0 0 0 3px rgba(107,122,79,.12);}
#szj-count{font-size:.85rem;color:var(--ds-color-muted,#8a8a7a);min-width:70px;}
.szj-jump{position:sticky;top:60px;z-index:20;display:flex;gap:10px;overflow-x:auto;padding:12px var(--ds-space-6);background:rgba(250,248,242,.94);backdrop-filter:blur(8px);border-top:1px solid rgba(120,120,100,.12);border-bottom:1px solid rgba(120,120,100,.12);justify-content:center;}
.szj-jump a{flex:0 0 auto;padding:7px 15px;border-radius:999px;border:1px solid rgba(120,120,100,.24);color:var(--ds-text,#4a4a40);text-decoration:none;font-size:.88rem;white-space:nowrap;transition:all .18s ease;}
.szj-jump a:hover{background:var(--ds-accent,#6b7a4f);border-color:var(--ds-accent,#6b7a4f);color:#fff;}
.szj-main{position:relative;z-index:1;max-width:1100px;margin:0 auto;padding:var(--ds-space-8) var(--ds-space-6) var(--ds-space-16);}
.szj-layer{margin-bottom:var(--ds-space-12);scroll-margin-top:126px;}
.szj-layer__head{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;border-bottom:1px solid rgba(120,120,100,.16);padding-bottom:10px;}
.szj-layer__sign{font-family:var(--ds-font-display,serif);font-size:1rem;width:26px;height:26px;line-height:26px;text-align:center;border-radius:50%;background:var(--ds-accent,#6b7a4f);color:#fff;flex:0 0 auto;}
.szj-layer__title{font-family:var(--ds-font-display,serif);font-size:1.6rem;letter-spacing:.06em;margin:0;color:var(--ds-text-strong,#2f2f28);}
.szj-layer__count{font-size:.82rem;color:var(--ds-color-muted,#8a8a7a);margin-left:auto;}
.szj-layer__desc{margin:10px 0 var(--ds-space-5);font-size:.92rem;line-height:1.7;color:var(--ds-color-muted,#7a7a6a);}
.szj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(232px,1fr));gap:12px;}
.szj-card[hidden],.szj-layer[hidden],.szj-empty[hidden]{display:none!important;}
.szj-card{position:relative;display:block;padding:13px 15px 14px;border:1px solid rgba(120,120,100,.18);border-radius:12px;background:rgba(255,255,255,.72);text-decoration:none;transition:all .18s ease;}
.szj-card:hover{border-color:var(--ds-accent,#6b7a4f);background:#fff;transform:translateY(-2px);box-shadow:0 6px 18px rgba(80,80,60,.10);}
.szj-card__no{display:block;font-size:.7rem;letter-spacing:.06em;color:var(--ds-color-muted,#9a9a8a);}
.szj-card__tag{position:absolute;top:12px;right:13px;font-size:.68rem;letter-spacing:.04em;color:var(--ds-accent,#6b7a4f);background:rgba(107,122,79,.10);border-radius:999px;padding:2px 8px;}
.szj-card__title{display:block;margin:4px 0 6px;font-size:1.02rem;font-weight:700;color:var(--ds-text-strong,#2f2f28);letter-spacing:.02em;}
.szj-card__quote{display:block;font-size:.86rem;line-height:1.6;color:var(--ds-text,#5a5a4c);letter-spacing:.03em;}
.szj-card__sub{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden;margin-top:4px;font-size:.78rem;line-height:1.5;color:var(--ds-color-muted,#8a8a7a);}
.szj-layer--pre .szj-layer__sign,.szj-layer--end .szj-layer__sign{background:#b08b5a;}
.szj-layer--end .szj-card{background:#fff8ec;border-color:rgba(176,139,90,.35);}
.szj-empty{text-align:center;padding:var(--ds-space-12) 0;color:var(--ds-color-muted,#8a8a7a);font-size:.95rem;}
@media (max-width:640px){
.szj-hero{padding:var(--ds-space-6) var(--ds-space-4) var(--ds-space-4);}
.szj-hero__title{font-size:1.9rem;}
.szj-hero__desc{font-size:.92rem;}
.szj-hero__stats{gap:var(--ds-space-4);}
.szj-hero__stats b{font-size:1.35rem;}
.szj-jump{justify-content:flex-start;padding:10px var(--ds-space-4);}
.szj-main{padding:var(--ds-space-6) var(--ds-space-4) var(--ds-space-12);}
.szj-layer__title{font-size:1.3rem;}
.szj-grid{grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:9px;}
.szj-card{padding:10px 12px 11px;}
.szj-card__title{font-size:.95rem;}
.szj-card__quote{font-size:.79rem;}
.szj-card__sub{font-size:.74rem;}
.szj-card__tag{top:9px;right:10px;font-size:.64rem;padding:1px 7px;}
}
`;

const js = `
(function () {
  var input = document.getElementById('szj-search');
  var countEl = document.getElementById('szj-count');
  var emptyEl = document.getElementById('szj-empty');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.szj-card'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('.szj-layer'));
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
      var vis = s.querySelectorAll('.szj-card:not([hidden])').length;
      s.hidden = vis === 0;
      var cnt = s.querySelector('.szj-layer__count');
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
<title>《三字经》47 课总目录 · 六段读完一千三百年 · 国学课堂</title>
<meta content="三字经课堂 47 课全部讲完。教之道、孝弟、名物常识、典籍诸子、读史、劝学，六段依次排好，一课一张卡，点开就能复习。" name="description"/>
<meta content="《三字经》47 课总目录 · 六段逐段复习" property="og:title"/>
<meta content="教之道 4 · 孝弟 2 · 常识 7 · 典籍 9 · 读史 14 · 劝学 11，点开即复习。" property="og:description"/>
<meta content="website" property="og:type"/>
<meta content="https://guoxue.8023laozhanshi.cc/sanzijing.html" property="og:url"/>
<link href="https://guoxue.8023laozhanshi.cc/sanzijing.html" rel="canonical"/>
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

<header class="szj-hero">
<p class="szj-hero__kicker">三字经课堂 · 全篇讲完</p>
<h1 class="szj-hero__title">47 课 · 六段复习目录</h1>
<p class="szj-hero__desc">《三字经》三字一句，一千多字，从「人之初，性本善」一直讲到「戒之哉，宜勉力」。47 课按原文顺序排成六段——想复习哪一段就点那一段，想重读哪一课就点那一课。课号是网站上的课程序号（494–540）。</p>
<div class="szj-hero__stats">
<span><b>47</b> 课</span>
<span><b>6</b> 段</span>
<span><b>1000</b>+ 字</span>
</div>
<div class="szj-hero__search">
<input aria-label="按关键词搜索课程" id="szj-search" placeholder="找一句：输入「人之初」「孟母」「读史」…" type="search"/>
<span id="szj-count"></span>
</div>
</header>

<nav aria-label="段落导航" class="szj-jump">${jump}</nav>

<main class="szj-main" id="main">
${sections}
<p class="szj-empty" id="szj-empty" hidden>没找到，换个词试试——比如「人之初」「孟母」「勤学」。</p>
</main>

<footer class="ds-footer">
© 2026 <a href="https://8023laozhanshi.cc/" rel="noopener" target="_blank">八〇二三老战士</a> · 国学课堂 · Powered by GitHub Pages
</footer>

<script>${js}</script>
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, '..', 'sanzijing.html'), html);
console.log('written sanzijing.html', html.length, 'bytes; cards', (html.match(/class="szj-card" href=/g) || []).length);
