const fs = require('fs');
const path = require('path');
const data = require(path.join(__dirname, 'lunyu-catalog.json'));
const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// 二十篇 + 导论
const SECTIONS = [
  { s: 'daolun', sign: '序', title: '导论', cls: 'pre',
    desc: '先认书、认人：孔子是谁，《论语》是本什么书，二十篇怎么排。' },
  { s: 'xueer', sign: '一', title: '《学而》第一',
    desc: '开篇讲学：学了要练、有朋友来、不怕人不了解你。做人的根在孝悌。' },
  { s: 'weizheng', sign: '二', title: '《为政》第二',
    desc: '怎么管事：以德服人、温故知新、学思并重、知之为知之。' },
  { s: 'bayi', sign: '三', title: '《八佾》第三',
    desc: '礼乐与规矩：季氏僭越、祭如在、尽善尽美——礼是心里的一份敬。' },
  { s: 'liren', sign: '四', title: '《里仁》第四',
    desc: '住在哪儿、跟谁处：仁者安仁、君子喻于义、见贤思齐、父母在不远游。' },
  { s: 'gongyechang', sign: '五', title: '《公冶长》第五',
    desc: '孔子评人：公冶长可妻、瑚琏之器、闻一知十、朽木不可雕。' },
  { s: 'yongye', sign: '六', title: '《雍也》第六',
    desc: '论弟子的德与政：一箪食一瓢饮、文质彬彬、中庸之德。' },
  { s: 'shuer', sign: '七', title: '《述而》第七',
    desc: '孔子自述：述而不作、学而不厌、三人行必有我师、发愤忘食。' },
  { s: 'taibo', sign: '八', title: '《泰伯》第八',
    desc: '论古人与君子：泰伯至德、任重道远、不在其位不谋其政。' },
  { s: 'zihan', sign: '九', title: '《子罕》第九',
    desc: '少谈利与命：毋意毋必毋固毋我、逝者如斯、岁寒知松柏。' },
  { s: 'xiangdang', sign: '十', title: '《乡党》第十',
    desc: '孔子在乡党、宗庙、朝廷的样子：怎么吃、怎么穿、怎么待人，全在细节。' },
  { s: 'xianjin', sign: '十一', title: '《先进》第十一',
    desc: '评弟子优劣：先进于礼乐、过犹不及、未知生焉知死。' },
  { s: 'yanyuan', sign: '十二', title: '《颜渊》第十二',
    desc: '问仁问政最集中的一篇：克己复礼、己所不欲勿施于人、民无信不立。' },
  { s: 'zilu', sign: '十三', title: '《子路》第十三',
    desc: '为政与修身：先之劳之、其身正不令而行、欲速则不达。' },
  { s: 'xianwen', sign: '十四', title: '《宪问》第十四',
    desc: '最长的一篇：论士、论成人、以德报怨还是以直报怨。' },
  { s: 'weilinggong', sign: '十五', title: '《卫灵公》第十五',
    desc: '君子固穷、一以贯之、杀身成仁、工欲善其事必先利其器。' },
  { s: 'jishi', sign: '十六', title: '《季氏》第十六',
    desc: '季氏将伐颛臾、益者三友损者三友、生而知之与学而知之。' },
  { s: 'yanghuo', sign: '十七', title: '《阳货》第十七',
    desc: '性与习：性相近习相远、六言六蔽、宰我问三年之丧。' },
  { s: 'weizi', sign: '十八', title: '《微子》第十八',
    desc: '乱世里的选择：殷有三仁、楚狂接舆、长沮桀溺、无可无不可。' },
  { s: 'zhangz', sign: '十九', title: '《子张》第十九',
    desc: '弟子之言：士见危致命、日知其所亡、大德不逾闲。' },
  { s: 'yaoyue', sign: '二十', title: '《尧曰》第二十', cls: 'end',
    desc: '全书收尾：允执其中、五美四恶、不知命无以为君子。' }
];

function card(x) {
  const k = [x.num, x.name, x.sub, x.quote].join(' ').toLowerCase();
  return '<a class="lyu-card" href="' + x.path + '" data-k="' + esc(k) + '">'
    + '<span class="lyu-card__no">第 ' + x.num + ' 课</span>'
    + '<span class="lyu-card__title">' + esc(x.name) + '</span>'
    + '<span class="lyu-card__quote">' + esc(x.quote) + '</span>'
    + '<span class="lyu-card__sub">' + esc(x.sub) + '</span></a>';
}

const used = new Set();
const sections = SECTIONS.map(sec => {
  const list = data.filter(x => x.subject === sec.s).sort((a, b) => +a.num - +b.num);
  list.forEach(x => used.add(x.num));
  return '<section class="lyu-layer' + (sec.cls ? ' lyu-layer--' + sec.cls : '') + '" id="layer-' + sec.s + '">'
    + '<div class="lyu-layer__head"><span class="lyu-layer__sign">' + sec.sign + '</span>'
    + '<h2 class="lyu-layer__title">' + sec.title + '</h2>'
    + '<span class="lyu-layer__count">' + list.length + ' 课</span></div>'
    + '<p class="lyu-layer__desc">' + sec.desc + '</p>'
    + '<div class="lyu-grid">' + list.map(card).join('') + '</div></section>';
}).join('\n');

const missing = data.filter(x => !used.has(x.num));
if (missing.length) console.error('未分组:', missing.map(x => x.num).join(','));

const jump = SECTIONS.map(s => '<a data-t="layer-' + s.s + '" href="#layer-' + s.s + '">' + s.title + '</a>').join('');

const css = `
body{background:var(--ds-bg-subtle,#faf8f2);padding-top:60px;}
.lyu-hero{position:relative;z-index:1;max-width:1100px;margin:0 auto;padding:var(--ds-space-10) var(--ds-space-6) var(--ds-space-6);text-align:center;}
.lyu-hero__kicker{font-size:.85rem;letter-spacing:.18em;color:var(--ds-color-muted,#8a8a7a);margin:0 0 var(--ds-space-3);}
.lyu-hero__title{font-family:var(--ds-font-display,serif);font-size:2.6rem;letter-spacing:.06em;margin:0 0 var(--ds-space-4);color:var(--ds-text-strong,#2f2f28);}
.lyu-hero__desc{max-width:700px;margin:0 auto var(--ds-space-6);font-size:1rem;line-height:1.85;color:var(--ds-text,#4a4a40);}
.lyu-hero__stats{display:flex;justify-content:center;gap:var(--ds-space-8);margin-bottom:var(--ds-space-6);flex-wrap:wrap;}
.lyu-hero__stats span{font-size:.9rem;color:var(--ds-color-muted,#8a8a7a);}
.lyu-hero__stats b{font-family:var(--ds-font-display,serif);font-size:1.7rem;color:var(--ds-accent,#6b7a4f);margin-right:4px;}
.lyu-hero__search{display:flex;align-items:center;justify-content:center;gap:var(--ds-space-3);flex-wrap:wrap;}
#lyu-search{width:min(440px,86vw);padding:11px 16px;font-size:.95rem;font-family:var(--ds-font-body,inherit);border:1px solid rgba(120,120,100,.28);border-radius:999px;background:rgba(255,255,255,.85);color:var(--ds-text,#4a4a40);outline:none;}
#lyu-search:focus{border-color:var(--ds-accent,#6b7a4f);box-shadow:0 0 0 3px rgba(107,122,79,.12);}
#lyu-count{font-size:.85rem;color:var(--ds-color-muted,#8a8a7a);min-width:70px;}
.lyu-jump{position:sticky;top:60px;z-index:20;overflow-x:auto;padding:12px 0;background:rgba(250,248,242,.94);backdrop-filter:blur(8px);border-top:1px solid rgba(120,120,100,.12);border-bottom:1px solid rgba(120,120,100,.12);}
.lyu-jump__inner{display:flex;gap:10px;width:max-content;margin:0 auto;padding:0 var(--ds-space-6);}
.lyu-jump a{flex:0 0 auto;padding:7px 15px;border-radius:999px;border:1px solid rgba(120,120,100,.24);color:var(--ds-text,#4a4a40);text-decoration:none;font-size:.88rem;white-space:nowrap;transition:all .18s ease;}
.lyu-jump a:hover{background:var(--ds-accent,#6b7a4f);border-color:var(--ds-accent,#6b7a4f);color:#fff;}
.lyu-main{position:relative;z-index:1;max-width:1100px;margin:0 auto;padding:var(--ds-space-8) var(--ds-space-6) var(--ds-space-16);}
.lyu-layer{margin-bottom:var(--ds-space-12);scroll-margin-top:126px;}
.lyu-layer__head{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;border-bottom:1px solid rgba(120,120,100,.16);padding-bottom:10px;}
.lyu-layer__sign{font-family:var(--ds-font-display,serif);font-size:.92rem;min-width:28px;height:26px;line-height:26px;text-align:center;border-radius:13px;background:var(--ds-accent,#6b7a4f);color:#fff;flex:0 0 auto;padding:0 7px;box-sizing:border-box;}
.lyu-layer__title{font-family:var(--ds-font-display,serif);font-size:1.6rem;letter-spacing:.06em;margin:0;color:var(--ds-text-strong,#2f2f28);}
.lyu-layer__count{font-size:.82rem;color:var(--ds-color-muted,#8a8a7a);margin-left:auto;}
.lyu-layer__desc{margin:10px 0 var(--ds-space-5);font-size:.92rem;line-height:1.7;color:var(--ds-color-muted,#7a7a6a);}
.lyu-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(248px,1fr));gap:12px;}
.lyu-card[hidden],.lyu-layer[hidden],.lyu-jump a[hidden],.lyu-empty[hidden]{display:none!important;}
.lyu-card{display:block;padding:13px 15px 14px;border:1px solid rgba(120,120,100,.18);border-radius:12px;background:rgba(255,255,255,.72);text-decoration:none;transition:all .18s ease;}
.lyu-card:hover{border-color:var(--ds-accent,#6b7a4f);background:#fff;transform:translateY(-2px);box-shadow:0 6px 18px rgba(80,80,60,.10);}
.lyu-card__no{display:block;font-size:.7rem;letter-spacing:.06em;color:var(--ds-color-muted,#9a9a8a);}
.lyu-card__title{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:3px 0 6px;font-size:1rem;font-weight:700;line-height:1.4;color:var(--ds-text-strong,#2f2f28);letter-spacing:.02em;}
.lyu-card__quote{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:.85rem;line-height:1.6;color:var(--ds-text,#5a5a4c);letter-spacing:.03em;}
.lyu-card__sub{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden;margin-top:5px;font-size:.76rem;line-height:1.5;color:var(--ds-color-muted,#8a8a7a);}
.lyu-layer--pre .lyu-layer__sign,.lyu-layer--end .lyu-layer__sign{background:#b08b5a;}
.lyu-layer--end .lyu-card{background:#fff8ec;border-color:rgba(176,139,90,.35);}
.lyu-empty{text-align:center;padding:var(--ds-space-12) 0;color:var(--ds-color-muted,#8a8a7a);font-size:.95rem;}
.lyu-top{position:fixed;right:22px;bottom:26px;z-index:30;width:42px;height:42px;line-height:40px;text-align:center;border-radius:50%;border:1px solid rgba(120,120,100,.24);background:rgba(255,255,255,.92);color:var(--ds-accent,#6b7a4f);text-decoration:none;font-size:1rem;box-shadow:0 4px 14px rgba(80,80,60,.10);}
.lyu-top:hover{background:var(--ds-accent,#6b7a4f);color:#fff;}
@media (max-width:640px){
.lyu-hero{padding:var(--ds-space-6) var(--ds-space-4) var(--ds-space-4);}
.lyu-hero__title{font-size:1.55rem;letter-spacing:.04em;}
.lyu-hero__desc{font-size:.92rem;}
.lyu-hero__stats{gap:var(--ds-space-4);}
.lyu-hero__stats b{font-size:1.35rem;}
.lyu-jump{padding:10px 0;}
.lyu-jump__inner{padding:0 var(--ds-space-4);}
.lyu-main{padding:var(--ds-space-6) var(--ds-space-4) var(--ds-space-12);}
.lyu-layer__title{font-size:1.3rem;}
.lyu-grid{grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:9px;}
.lyu-card{padding:10px 12px 11px;}
.lyu-card__title{font-size:.94rem;}
.lyu-card__quote{font-size:.78rem;}
.lyu-card__sub{font-size:.72rem;}
.lyu-top{right:12px;bottom:16px;width:38px;height:38px;line-height:36px;}
}
`;

const js = `
(function () {
  var input = document.getElementById('lyu-search');
  var countEl = document.getElementById('lyu-count');
  var emptyEl = document.getElementById('lyu-empty');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.lyu-card'));
  var layers = Array.prototype.slice.call(document.querySelectorAll('.lyu-layer'));
  var jumpLinks = Array.prototype.slice.call(document.querySelectorAll('.lyu-jump a'));
  cards.forEach(function (c) { c.dataset.k = (c.dataset.k || '').toLowerCase(); });
  function apply() {
    var q = (input.value || '').trim().toLowerCase();
    var hit = 0;
    cards.forEach(function (c) {
      var ok = !q || c.dataset.k.indexOf(q) >= 0;
      c.hidden = !ok;
      if (ok) hit++;
    });
    layers.forEach(function (s) {
      var vis = s.querySelectorAll('.lyu-card:not([hidden])').length;
      s.hidden = vis === 0;
      var cnt = s.querySelector('.lyu-layer__count');
      if (cnt) {
        if (!cnt.dataset.all) cnt.dataset.all = cnt.textContent;
        cnt.textContent = q ? (vis + ' 课') : cnt.dataset.all;
      }
    });
    jumpLinks.forEach(function (a) {
      var t = document.getElementById(a.dataset.t);
      a.hidden = !!(t && t.hidden);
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
<title>《论语》492 课总目录 · 二十篇逐篇复习 · 国学课堂</title>
<meta content="论语课堂 492 课全部讲完。学而到尧曰二十篇依次排开，一课一张卡，章句原文都在卡上，点开就能复习。" name="description"/>
<meta content="《论语》492 课总目录 · 二十篇逐篇复习" property="og:title"/>
<meta content="学而 16 · 为政 24 · 八佾 26 · 里仁 26 …… 尧曰 8，共 492 课，点开即复习。" property="og:description"/>
<meta content="website" property="og:type"/>
<meta content="https://guoxue.8023laozhanshi.cc/lunyu.html" property="og:url"/>
<link href="https://guoxue.8023laozhanshi.cc/lunyu.html" rel="canonical"/>
<link href="assets/img/favicon.svg?v=yaoyue626" rel="icon" type="image/svg+xml"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="assets/css/ds-design-system.css?v=yaoyue626" rel="stylesheet"/>
<style>${css}</style>
</head>
<body class="scroll-mode" id="top">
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

<header class="lyu-hero">
<p class="lyu-hero__kicker">论语课堂 · 二十篇讲完</p>
<h1 class="lyu-hero__title">492 课 · 二十篇复习目录</h1>
<p class="lyu-hero__desc">《论语》二十篇、四百九十二章，从「学而时习之」讲到「不知命，无以为君子」。492 课按篇目顺序排开，每一课都带着章句原文——想复习哪一篇就点那一篇，想重读哪一章就点那一章。课号是网站上的课程序号（01–493）。</p>
<div class="lyu-hero__stats">
<span><b>492</b> 课</span>
<span><b>20</b> 篇</span>
<span><b>16000</b> 字</span>
</div>
<div class="lyu-hero__search">
<input aria-label="按关键词搜索课程" id="lyu-search" placeholder="找一章：输入「巧言令色」「君子」「孝」…" type="search"/>
<span id="lyu-count"></span>
</div>
</header>

<nav aria-label="篇目导航" class="lyu-jump"><div class="lyu-jump__inner">${jump}</div></nav>

<main class="lyu-main" id="main">
${sections}
<p class="lyu-empty" id="lyu-empty" hidden>没找到，换个词试试——比如「巧言令色」「温故知新」「孝」。</p>
</main>

<a aria-label="回到顶部" class="lyu-top" href="#top">↑</a>

<footer class="ds-footer">
© 2026 <a href="https://8023laozhanshi.cc/" rel="noopener" target="_blank">八〇二三老战士</a> · 国学课堂 · Powered by GitHub Pages
</footer>

<script>${js}</script>
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, '..', 'lunyu.html'), html);
console.log('written lunyu.html', Math.round(html.length / 1024), 'KB; cards', (html.match(/class="lyu-card" href=/g) || []).length);
