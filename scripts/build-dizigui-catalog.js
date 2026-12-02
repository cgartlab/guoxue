const fs = require('fs');
const path = require('path');
const data = require(path.join(__dirname, 'dizigui-catalog.json'));
const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const SECTIONS = [
  { sign: '序', title: '总叙 · 走近弟子规', id: 'layer-0', from: 541, to: 541, cls: 'pre',
    desc: '李毓秀原著，康熙年间成书。先认书、认人，再读正文。' },
  { sign: '一', title: '入则孝', id: 'layer-1', from: 542, to: 548,
    desc: '在家怎么待父母：叫就应、交代就做、冬天温被夏天扇凉、父母有错要劝。孝是根。' },
  { sign: '二', title: '出则悌', id: 'layer-2', from: 549, to: 554,
    desc: '出门怎么待兄长和长辈：让先、称呼有礼、见面下车、说话声低。' },
  { sign: '三', title: '谨', id: 'layer-3', from: 555, to: 563,
    desc: '自己的日子怎么过：早起、穿戴整齐、不贪杯、站有站相、借东西及时还。' },
  { sign: '四', title: '信', id: 'layer-4', from: 564, to: 571,
    desc: '说话算不算数：说真话、少论人短、见贤思齐、错了就改。' },
  { sign: '五', title: '泛爱众', id: 'layer-5', from: 572, to: 579,
    desc: '怎么对待别人：人都要爱、不揭短、不传坏话、账要清、记恩放怨。' },
  { sign: '六', title: '亲仁', id: 'layer-6', from: 580, to: 581,
    desc: '跟什么人在一起：人分几等，跟对了人天天长。' },
  { sign: '七', title: '余力学文', id: 'layer-7', from: 582, to: 587, cls: 'end',
    desc: '做完了人，再读书：读书三到、期限放宽功夫抓紧、书有定位。' }
];

function parseName(n) {
  return n.replace(/（[^）]*）/g, '').trim();
}

const MEN = [
  { from: 541, to: 541, name: '总叙' },
  { from: 542, to: 548, name: '入则孝' },
  { from: 549, to: 554, name: '出则悌' },
  { from: 555, to: 563, name: '谨' },
  { from: 564, to: 571, name: '信' },
  { from: 572, to: 579, name: '泛爱众' },
  { from: 580, to: 581, name: '亲仁' },
  { from: 582, to: 587, name: '余力学文' }
];

function card(x) {
  const men = (MEN.find(m => +x.num >= m.from && +x.num <= m.to) || {}).name || '';
  let main = parseName(x.name);
  if (men && main.indexOf(men + ' · ') === 0) main = main.slice(men.length + 3);
  const k = [x.num, x.name, x.cover, x.sub, x.quote, men, x.text].join(' ').toLowerCase();
  const head = '<span class="dzg-card__no">第 ' + x.num + ' 课</span>'
    + (men ? '<span class="dzg-card__tag">' + esc(men) + '</span>' : '');
  return '<a class="dzg-card" href="' + x.path + '" data-k="' + esc(k) + '">'
    + head
    + '<span class="dzg-card__title">' + esc(main || x.cover) + '</span>'
    + '<span class="dzg-card__quote">' + esc(x.quote) + '</span></a>';
}

const used = new Set();
const sections = SECTIONS.map(s => {
  const list = data.filter(x => +x.num >= s.from && +x.num <= s.to).sort((a, b) => +a.num - +b.num);
  list.forEach(x => used.add(x.num));
  return '<section class="dzg-layer' + (s.cls ? ' dzg-layer--' + s.cls : '') + '" id="' + s.id + '">'
    + '<div class="dzg-layer__head"><span class="dzg-layer__sign">' + s.sign + '</span>'
    + '<h2 class="dzg-layer__title">' + s.title + '</h2>'
    + '<span class="dzg-layer__count">' + list.length + ' 课</span></div>'
    + '<p class="dzg-layer__desc">' + s.desc + '</p>'
    + '<div class="dzg-grid">' + list.map(card).join('') + '</div></section>';
}).join('\n');

const missing = data.filter(x => !used.has(x.num));
if (missing.length) console.error('未分组:', missing.map(x => x.num).join(','));

const jump = SECTIONS.map(s => '<a href="#' + s.id + '">' + s.title + '</a>').join('');

const css = `
body{background:var(--ds-bg-subtle,#faf8f2);padding-top:60px;}
.dzg-hero{position:relative;z-index:1;max-width:1100px;margin:0 auto;padding:var(--ds-space-10) var(--ds-space-6) var(--ds-space-6);text-align:center;}
.dzg-hero__kicker{font-size:.85rem;letter-spacing:.18em;color:var(--ds-color-muted,#8a8a7a);margin:0 0 var(--ds-space-3);}
.dzg-hero__title{font-family:var(--ds-font-display,serif);font-size:2.6rem;letter-spacing:.06em;margin:0 0 var(--ds-space-4);color:var(--ds-text-strong,#2f2f28);}
.dzg-hero__desc{max-width:660px;margin:0 auto var(--ds-space-6);font-size:1rem;line-height:1.85;color:var(--ds-text,#4a4a40);}
.dzg-hero__stats{display:flex;justify-content:center;gap:var(--ds-space-8);margin-bottom:var(--ds-space-6);flex-wrap:wrap;}
.dzg-hero__stats span{font-size:.9rem;color:var(--ds-color-muted,#8a8a7a);}
.dzg-hero__stats b{font-family:var(--ds-font-display,serif);font-size:1.7rem;color:var(--ds-accent,#6b7a4f);margin-right:4px;}
.dzg-hero__search{display:flex;align-items:center;justify-content:center;gap:var(--ds-space-3);flex-wrap:wrap;}
#dzg-search{width:min(420px,86vw);padding:11px 16px;font-size:.95rem;font-family:var(--ds-font-body,inherit);border:1px solid rgba(120,120,100,.28);border-radius:999px;background:rgba(255,255,255,.85);color:var(--ds-text,#4a4a40);outline:none;}
#dzg-search:focus{border-color:var(--ds-accent,#6b7a4f);box-shadow:0 0 0 3px rgba(107,122,79,.12);}
#dzg-count{font-size:.85rem;color:var(--ds-color-muted,#8a8a7a);min-width:70px;}
.dzg-jump{position:sticky;top:60px;z-index:20;display:flex;gap:10px;overflow-x:auto;padding:12px var(--ds-space-6);background:rgba(250,248,242,.94);backdrop-filter:blur(8px);border-top:1px solid rgba(120,120,100,.12);border-bottom:1px solid rgba(120,120,100,.12);justify-content:center;}
.dzg-jump a{flex:0 0 auto;padding:7px 15px;border-radius:999px;border:1px solid rgba(120,120,100,.24);color:var(--ds-text,#4a4a40);text-decoration:none;font-size:.88rem;white-space:nowrap;transition:all .18s ease;}
.dzg-jump a:hover{background:var(--ds-accent,#6b7a4f);border-color:var(--ds-accent,#6b7a4f);color:#fff;}
.dzg-main{position:relative;z-index:1;max-width:1100px;margin:0 auto;padding:var(--ds-space-8) var(--ds-space-6) var(--ds-space-16);}
.dzg-layer{margin-bottom:var(--ds-space-12);scroll-margin-top:126px;}
.dzg-layer__head{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;border-bottom:1px solid rgba(120,120,100,.16);padding-bottom:10px;}
.dzg-layer__sign{font-family:var(--ds-font-display,serif);font-size:1rem;width:26px;height:26px;line-height:26px;text-align:center;border-radius:50%;background:var(--ds-accent,#6b7a4f);color:#fff;flex:0 0 auto;}
.dzg-layer__title{font-family:var(--ds-font-display,serif);font-size:1.6rem;letter-spacing:.06em;margin:0;color:var(--ds-text-strong,#2f2f28);}
.dzg-layer__count{font-size:.82rem;color:var(--ds-color-muted,#8a8a7a);margin-left:auto;}
.dzg-layer__desc{margin:10px 0 var(--ds-space-5);font-size:.92rem;line-height:1.7;color:var(--ds-color-muted,#7a7a6a);}
.dzg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(232px,1fr));gap:12px;}
.dzg-card[hidden],.dzg-layer[hidden],.dzg-empty[hidden]{display:none!important;}
.dzg-card{position:relative;display:block;padding:13px 15px 14px;border:1px solid rgba(120,120,100,.18);border-radius:12px;background:rgba(255,255,255,.72);text-decoration:none;transition:all .18s ease;}
.dzg-card:hover{border-color:var(--ds-accent,#6b7a4f);background:#fff;transform:translateY(-2px);box-shadow:0 6px 18px rgba(80,80,60,.10);}
.dzg-card__no{display:block;font-size:.7rem;letter-spacing:.06em;color:var(--ds-color-muted,#9a9a8a);}
.dzg-card__tag{position:absolute;top:12px;right:13px;font-size:.68rem;letter-spacing:.04em;color:var(--ds-accent,#6b7a4f);background:rgba(107,122,79,.10);border-radius:999px;padding:2px 8px;}
.dzg-card__title{display:block;margin:3px 0 5px;font-size:1rem;font-weight:700;color:var(--ds-text-strong,#2f2f28);letter-spacing:.02em;}
.dzg-card__quote{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:.82rem;line-height:1.55;color:var(--ds-color-muted,#7a7a6a);}
.dzg-layer--pre .dzg-layer__sign,.dzg-layer--end .dzg-layer__sign{background:#b08b5a;}
.dzg-layer--end .dzg-card{background:#fff8ec;border-color:rgba(176,139,90,.35);}
.dzg-empty{text-align:center;padding:var(--ds-space-12) 0;color:var(--ds-color-muted,#8a8a7a);font-size:.95rem;}
@media (max-width:640px){
.dzg-hero{padding:var(--ds-space-6) var(--ds-space-4) var(--ds-space-4);}
.dzg-hero__title{font-size:1.9rem;}
.dzg-hero__desc{font-size:.92rem;}
.dzg-hero__stats{gap:var(--ds-space-4);}
.dzg-hero__stats b{font-size:1.35rem;}
.dzg-jump{justify-content:flex-start;padding:10px var(--ds-space-4);}
.dzg-main{padding:var(--ds-space-6) var(--ds-space-4) var(--ds-space-12);}
.dzg-layer__title{font-size:1.3rem;}
.dzg-grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:9px;}
.dzg-card{padding:10px 12px 11px;}
.dzg-card__title{font-size:.94rem;}
.dzg-card__quote{font-size:.78rem;-webkit-line-clamp:2;}
.dzg-card__tag{top:9px;right:10px;font-size:.64rem;padding:1px 7px;}
}
`;

const js = `
(function () {
  var input = document.getElementById('dzg-search');
  var countEl = document.getElementById('dzg-count');
  var emptyEl = document.getElementById('dzg-empty');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.dzg-card'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('.dzg-layer'));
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
      var vis = s.querySelectorAll('.dzg-card:not([hidden])').length;
      s.hidden = vis === 0;
      var cnt = s.querySelector('.dzg-layer__count');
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
<title>《弟子规》47 课总目录 · 七个门类逐段复习 · 国学课堂</title>
<meta content="弟子规课堂 47 课全部讲完。入则孝、出则悌、谨、信、泛爱众、亲仁、余力学文，七门依次排好，一课一张卡，点开就能复习。" name="description"/>
<meta content="《弟子规》47 课总目录 · 七门逐段复习" property="og:title"/>
<meta content="入则孝 7 · 出则悌 6 · 谨 9 · 信 8 · 泛爱众 8 · 亲仁 2 · 余力学文 6，点开即复习。" property="og:description"/>
<meta content="website" property="og:type"/>
<meta content="https://guoxue.8023laozhanshi.cc/dizigui.html" property="og:url"/>
<link href="https://guoxue.8023laozhanshi.cc/dizigui.html" rel="canonical"/>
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

<header class="dzg-hero">
<p class="dzg-hero__kicker">弟子规课堂 · 全篇讲完</p>
<h1 class="dzg-hero__title">47 课 · 七门复习目录</h1>
<p class="dzg-hero__desc">《弟子规》一共七门，从「父母呼，应勿缓」讲到「非圣书，屏勿视」。47 课按原文顺序排开——想复习哪一门就点那一门，想重读哪一课就点那一课。课号是网站上的课程序号（541–587）。</p>
<div class="dzg-hero__stats">
<span><b>47</b> 课</span>
<span><b>7</b> 门</span>
<span><b>1080</b> 字</span>
</div>
<div class="dzg-hero__search">
<input aria-label="按关键词搜索课程" id="dzg-search" placeholder="找一句：输入「父母呼」「读书法」「早起」…" type="search"/>
<span id="dzg-count"></span>
</div>
</header>

<nav aria-label="门类导航" class="dzg-jump">${jump}</nav>

<main class="dzg-main" id="main">
${sections}
<p class="dzg-empty" id="dzg-empty" hidden>没找到，换个词试试——比如「父母呼」「读书法」「借人物」。</p>
</main>

<footer class="ds-footer">
© 2026 <a href="https://8023laozhanshi.cc/" rel="noopener" target="_blank">八〇二三老战士</a> · 国学课堂 · Powered by GitHub Pages
</footer>

<script>${js}</script>
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, '..', 'dizigui.html'), html);
console.log('written dizigui.html', html.length, 'bytes; cards', (html.match(/class="dzg-card" href=/g) || []).length);
