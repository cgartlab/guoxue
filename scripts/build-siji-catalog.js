const fs = require('fs');
const path = require('path');
const data = require(path.join(__dirname, 'siji-catalog.json'));
const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const SEASONS = [
  { key: '春', sign: '一', title: '春', id: 'layer-1',
    desc: '从《春晓》开头，一路读到《曲江》。二十九首诗，末尾一场诗会，把一季串起来。' },
  { key: '夏', sign: '二', title: '夏', id: 'layer-2',
    desc: '初夏睡起、约客、山亭，到盛夏的荷与江村。十三首，句句是热天里的清凉。' },
  { key: '秋', sign: '三', title: '秋', id: 'layer-3',
    desc: '秋风、秋月、秋兴。五言绝句起步，走到七言律诗，最后用一课总结收尾。' },
  { key: '冬', sign: '四', title: '冬', id: 'layer-4',
    desc: '寒夜、雪梅、冬至、山园小梅。五首加一场冬日诗会，一年的诗就读完了。' }
];

function special(x) {
  const n = x.name;
  if (n.includes('诗会') || n.includes('总结')) {
    const parts = x.sub.split('·').map(t => t.trim())
      .filter(t => t && !/^四季诗课堂$/.test(t) && !/^[春夏秋冬]季总结课?$/.test(t));
    return { by: '', quote: parts.join(' · ') || '一季读完，串起来' };
  }
  if (n.includes('对比')) return { by: '', quote: '两首七言律诗，放在一起读' };
  return null;
}

function card(x) {
  const sp = special(x);
  const by = sp ? sp.by : (x.by || '');
  const q = sp ? sp.quote : (x.lines.slice(0, 2).join('') || x.sub.split('·').slice(-1)[0].trim());
  const k = [x.num, x.name, x.by, x.lines.join(''), x.sub].join(' ').toLowerCase();
  const title = by
    ? esc(x.name) + '<span class="siji-card__by">' + esc(by) + '</span>'
    : esc(x.name);
  return '<a class="siji-card" href="' + x.path + '" data-k="' + esc(k) + '">'
    + '<span class="siji-card__no">第 ' + x.num + ' 课</span>'
    + '<span class="siji-card__title">' + title + '</span>'
    + '<span class="siji-card__quote">' + esc(q) + '</span></a>';
}

const used = new Set();
const sections = SEASONS.map(s => {
  const list = data.filter(x => x.season === s.key).sort((a, b) => a.num - b.num);
  list.forEach(x => used.add(x.num));
  return '<section class="siji-layer siji-layer--' + s.key + '" id="' + s.id + '">'
    + '<div class="siji-layer__head"><span class="siji-layer__sign">' + s.sign + '</span>'
    + '<h2 class="siji-layer__title">' + s.title + '</h2>'
    + '<span class="siji-layer__count">' + list.length + ' 课</span></div>'
    + '<p class="siji-layer__desc">' + s.desc + '</p>'
    + '<div class="siji-grid">' + list.map(card).join('') + '</div></section>';
}).join('\n');

const missing = data.filter(x => !used.has(x.num));
if (missing.length) console.error('未分组:', missing.map(x => x.num).join(','));

const jump = SEASONS.map(s => '<a href="#' + s.id + '">' + s.sign + ' ' + s.title + '诗</a>').join('');

const css = `
body{background:var(--ds-bg-subtle,#faf8f2);padding-top:60px;}
.siji-hero{position:relative;z-index:1;max-width:1100px;margin:0 auto;padding:var(--ds-space-10) var(--ds-space-6) var(--ds-space-6);text-align:center;}
.siji-hero__kicker{font-size:.85rem;letter-spacing:.18em;color:var(--ds-color-muted,#8a8a7a);margin:0 0 var(--ds-space-3);}
.siji-hero__title{font-family:var(--ds-font-display,serif);font-size:2.6rem;letter-spacing:.06em;margin:0 0 var(--ds-space-4);color:var(--ds-text-strong,#2f2f28);}
.siji-hero__desc{max-width:660px;margin:0 auto var(--ds-space-6);font-size:1rem;line-height:1.85;color:var(--ds-text,#4a4a40);}
.siji-hero__stats{display:flex;justify-content:center;gap:var(--ds-space-8);margin-bottom:var(--ds-space-6);flex-wrap:wrap;}
.siji-hero__stats span{font-size:.9rem;color:var(--ds-color-muted,#8a8a7a);}
.siji-hero__stats b{font-family:var(--ds-font-display,serif);font-size:1.7rem;color:var(--ds-accent,#6b7a4f);margin-right:4px;}
.siji-hero__search{display:flex;align-items:center;justify-content:center;gap:var(--ds-space-3);flex-wrap:wrap;}
#siji-search{width:min(420px,86vw);padding:11px 16px;font-size:.95rem;font-family:var(--ds-font-body,inherit);border:1px solid rgba(120,120,100,.28);border-radius:999px;background:rgba(255,255,255,.85);color:var(--ds-text,#4a4a40);outline:none;}
#siji-search:focus{border-color:var(--ds-accent,#6b7a4f);box-shadow:0 0 0 3px rgba(107,122,79,.12);}
#siji-count{font-size:.85rem;color:var(--ds-color-muted,#8a8a7a);min-width:70px;}
.siji-jump{position:sticky;top:60px;z-index:20;display:flex;gap:10px;overflow-x:auto;padding:12px var(--ds-space-6);background:rgba(250,248,242,.94);backdrop-filter:blur(8px);border-top:1px solid rgba(120,120,100,.12);border-bottom:1px solid rgba(120,120,100,.12);justify-content:center;}
.siji-jump a{flex:0 0 auto;padding:7px 15px;border-radius:999px;border:1px solid rgba(120,120,100,.24);color:var(--ds-text,#4a4a40);text-decoration:none;font-size:.88rem;white-space:nowrap;transition:all .18s ease;}
.siji-jump a:hover{background:var(--ds-accent,#6b7a4f);border-color:var(--ds-accent,#6b7a4f);color:#fff;}
.siji-main{position:relative;z-index:1;max-width:1100px;margin:0 auto;padding:var(--ds-space-8) var(--ds-space-6) var(--ds-space-16);}
.siji-layer{margin-bottom:var(--ds-space-12);scroll-margin-top:126px;}
.siji-layer__head{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;border-bottom:1px solid rgba(120,120,100,.16);padding-bottom:10px;}
.siji-layer__sign{font-family:var(--ds-font-display,serif);font-size:1rem;width:26px;height:26px;line-height:26px;text-align:center;border-radius:50%;background:var(--ds-accent,#6b7a4f);color:#fff;flex:0 0 auto;}
.siji-layer__title{font-family:var(--ds-font-display,serif);font-size:1.6rem;letter-spacing:.06em;margin:0;color:var(--ds-text-strong,#2f2f28);}
.siji-layer__count{font-size:.82rem;color:var(--ds-color-muted,#8a8a7a);margin-left:auto;}
.siji-layer__desc{margin:10px 0 var(--ds-space-5);font-size:.92rem;line-height:1.7;color:var(--ds-color-muted,#7a7a6a);}
.siji-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(232px,1fr));gap:12px;}
.siji-card[hidden],.siji-layer[hidden],.siji-empty[hidden]{display:none!important;}
.siji-card{display:block;padding:13px 15px 14px;border:1px solid rgba(120,120,100,.18);border-radius:12px;background:rgba(255,255,255,.72);text-decoration:none;transition:all .18s ease;}
.siji-card:hover{border-color:var(--ds-accent,#6b7a4f);background:#fff;transform:translateY(-2px);box-shadow:0 6px 18px rgba(80,80,60,.10);}
.siji-card__no{display:block;font-size:.7rem;letter-spacing:.06em;color:var(--ds-color-muted,#9a9a8a);}
.siji-card__title{display:block;margin:3px 0 5px;font-size:1rem;font-weight:700;color:var(--ds-text-strong,#2f2f28);letter-spacing:.02em;}
.siji-card__by{display:block;font-size:.72rem;font-weight:400;color:var(--ds-color-muted,#8a8a7a);margin-top:1px;letter-spacing:0;}
.siji-card__quote{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:.82rem;line-height:1.55;color:var(--ds-color-muted,#7a7a6a);}
.siji-layer--春 .siji-layer__sign{background:#6f9a52;}
.siji-layer--夏 .siji-layer__sign{background:#3f8b78;}
.siji-layer--秋 .siji-layer__sign{background:#b08b5a;}
.siji-layer--冬 .siji-layer__sign{background:#6d7f93;}
.siji-empty{text-align:center;padding:var(--ds-space-12) 0;color:var(--ds-color-muted,#8a8a7a);font-size:.95rem;}
@media (max-width:640px){
.siji-hero{padding:var(--ds-space-6) var(--ds-space-4) var(--ds-space-4);}
.siji-hero__title{font-size:1.9rem;}
.siji-hero__desc{font-size:.92rem;}
.siji-hero__stats{gap:var(--ds-space-4);}
.siji-hero__stats b{font-size:1.35rem;}
.siji-jump{justify-content:flex-start;padding:10px var(--ds-space-4);}
.siji-main{padding:var(--ds-space-6) var(--ds-space-4) var(--ds-space-12);}
.siji-layer__title{font-size:1.3rem;}
.siji-grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:9px;}
.siji-card{padding:10px 12px 11px;}
.siji-card__title{font-size:.94rem;}
.siji-card__quote{font-size:.78rem;-webkit-line-clamp:2;}
}
`;

const js = `
(function () {
  var input = document.getElementById('siji-search');
  var countEl = document.getElementById('siji-count');
  var emptyEl = document.getElementById('siji-empty');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.siji-card'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('.siji-layer'));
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
      var vis = s.querySelectorAll('.siji-card:not([hidden])').length;
      s.hidden = vis === 0;
      var cnt = s.querySelector('.siji-layer__count');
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
<title>《四季诗》68 课总目录 · 春夏秋冬四卷 · 国学课堂</title>
<meta content="四季诗课堂 68 课全部讲完。按春、夏、秋、冬四卷排好，一课一张卡，点开就能复习。" name="description"/>
<meta content="《四季诗》68 课总目录 · 春夏秋冬四卷" property="og:title"/>
<meta content="春 31 课 · 夏 13 课 · 秋 18 课 · 冬 6 课，点开即复习。" property="og:description"/>
<meta content="website" property="og:type"/>
<meta content="https://guoxue.8023laozhanshi.cc/siji.html" property="og:url"/>
<link href="https://guoxue.8023laozhanshi.cc/siji.html" rel="canonical"/>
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

<header class="siji-hero">
<p class="siji-hero__kicker">四季诗课堂 · 春 夏 秋 冬</p>
<h1 class="siji-hero__title">68 课 · 四卷复习目录</h1>
<p class="siji-hero__desc">一年四季，一季一卷。春天从《春晓》读到《曲江》，夏天十三首，秋天三体诗，冬天五首加一场诗会。想复习哪一季就点那一季，想重读哪一首就点那一首。课号是网站上的课程序号（989–1056）。</p>
<div class="siji-hero__stats">
<span><b>68</b> 课</span>
<span><b>4</b> 卷</span>
<span><b>66</b> 首诗</span>
</div>
<div class="siji-hero__search">
<input aria-label="按关键词搜索课程" id="siji-search" placeholder="找一首：输入「春晓」「明月」「杜甫」…" type="search"/>
<span id="siji-count"></span>
</div>
</header>

<nav aria-label="季节导航" class="siji-jump">${jump}</nav>

<main class="siji-main" id="main">
${sections}
<p class="siji-empty" id="siji-empty" hidden>没找到，换个词试试——比如「春晓」「明月」「梅花」。</p>
</main>

<footer class="ds-footer">
© 2026 <a href="https://8023laozhanshi.cc/" rel="noopener" target="_blank">八〇二三老战士</a> · 国学课堂 · Powered by GitHub Pages
</footer>

<script>${js}</script>
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, '..', 'siji.html'), html);
console.log('written siji.html', html.length, 'bytes; cards', (html.match(/class="siji-card"/g) || []).length);
