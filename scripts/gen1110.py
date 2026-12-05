# -*- coding: utf-8 -*-
"""生成第1110课（郤璩桑桂）课件内容：以1109课为骨架逐段替换。"""
import io, re

P = 'lessons/1110-xi-qu-sang-gui/index.html'
s = io.open(P, encoding='utf-8').read()


def rep(start, end, new):
    global s
    pat = re.escape(start) + r'.*?' + re.escape(end)
    assert re.search(pat, s, re.S), start[:40]
    s = re.sub(pat, lambda m: new, s, count=1, flags=re.S)


HEAD = '''<meta content="《百家姓》第二十课（百家姓课堂第二十课）：开篇十六姓「郤璩桑桂，濮牛寿通。边扈燕冀，郏浦尚农」逐句讲来历。「郤」读 xì（与「隙」同音，不是「却」）、「璩」读 qú（与「渠」同音）、「濮」读 pú（与「葡」同音）、「燕」作姓读 yān（不读 yàn）、「郏」读 jiá、「扈」读 hù。这一课不添新路，只把最粗的一条「以国、以邑为氏」走一遍：郤（晋大夫食采于郤）、冀（晋郤芮食采于冀，其子冀缺即郤缺）、郏（周定鼎郏鄏，一说郑郏邑）、浦（齐大夫食采于浦）以邑；燕（周封召公奭于燕）、扈（夏有扈氏，战于甘）、濮（古百濮，一说濮国）以国；桑（少昊居穷桑，桑弘羊）、牛（宋司寇牛父，牛僧孺）、寿（吴王寿梦）、边（宋公子城字子边，边韶）、尚（齐太公姜尚）、农（神农氏之后）以名以字；璩（卫蘧伯玉之后，一说玉环）、桂（秦博士桂贞，一说炅改桂）、通（巴国通邑，小姓）来源各异。四个故事：郤克灭此朝食、牛弘见牛被杀只说「作脯」、召公甘棠树下听政、姜尚渭水直钩。落点：一个姓，就是一片土地。配套十道互动测验。" name="description"/>
<meta content="百家姓 · 郤璩桑桂 · 一个姓就是一片土地" property="og:title"/>
<meta content="郤璩桑桂，濮牛寿通。边扈燕冀，郏浦尚农。郤是晋国的采邑，冀是同一家的另一块封地，燕是召公的国——一个姓，就是一片土地。" property="og:description"/>
<meta content="website" property="og:type"/>
<meta content="https://guoxue.8023laozhanshi.cc/lessons/1110-xi-qu-sang-gui/index.html" property="og:url"/>
<link href="https://guoxue.8023laozhanshi.cc/lessons/1110-xi-qu-sang-gui/index.html" rel="canonical"/>
<title>百家姓 · 郤璩桑桂 · 一个姓就是一片土地 · 国学课堂</title>'''

COVER = '''<!-- 1. 封面 -->
<div class="slide active cover-slide" data-page="0" data-section="lecture"><div class="cover-ornament"></div><h2 class="ds-display">百家姓 · 十六姓（二十）</h2><div class="cover-ornament"></div><p class="cover-subtitle">郤璩桑桂，濮牛寿通。边扈燕冀，郏浦尚农</p><p class="cover-desc">这一课的姓，<strong>大多是一片土地</strong>：<strong>郤</strong>是晋国的一块采邑，<strong>冀</strong>是同一家的另一块封地，<strong>燕</strong>是召公的国，<strong>扈</strong>是夏朝不服的那一国。一句收：<strong>一个姓，就是一片土地。</strong>「郤」读 <strong>xì</strong>，「燕」作姓读 <strong>yān</strong>。</p><div class="cover-author"><p class="cover-author__head">这一课讲什么</p><p class="cover-author__body">四层：<strong>正音</strong>（郤 xì、璩 qú、濮 pú、燕 yān、郏 jiá、扈 hù）、<strong>逐句来历</strong>（郤璩桑桂 / 濮牛寿通 / 边扈燕冀 / 郏浦尚农）、<strong>最粗的一条路</strong>（以国以邑为氏）、<strong>落点</strong>（一个姓就是一片土地）。</p></div><div class="cover-seal">姓</div></div>

'''

P1 = '''<!-- 2. 十六个字先念顺 -->
<div class="slide" data-page="1" data-section="lecture"><span class="ds-badge ds-badge--accent">讲义</span><h2>十六个字，先念顺</h2>
<div class="s16">
<p class="hard"><b>郤</b><i>xì</i></p>
<p class="hard"><b>璩</b><i>qú</i></p>
<p><b>桑</b><i>sāng</i></p>
<p><b>桂</b><i>guì</i></p>
<p class="hard"><b>濮</b><i>pú</i></p>
<p><b>牛</b><i>niú</i></p>
<p><b>寿</b><i>shòu</i></p>
<p><b>通</b><i>tōng</i></p>
<p><b>边</b><i>biān</i></p>
<p class="hard"><b>扈</b><i>hù</i></p>
<p class="hard"><b>燕</b><i>yān</i></p>
<p><b>冀</b><i>jì</i></p>
<p class="hard"><b>郏</b><i>jiá</i></p>
<p><b>浦</b><i>pǔ</i></p>
<p><b>尚</b><i>shàng</i></p>
<p><b>农</b><i>nóng</i></p>
</div>
<p style="margin:0">六个要当心：<strong>「郤」读 xì</strong>（与「隙」同音，不读 què，也不是「却」）、<strong>「璩」读 qú</strong>（与「渠」同音）、<strong>「濮」读 pú</strong>（与「葡」同音，不读 bǔ）、<strong>「燕」作姓读 yān</strong>（不读 yàn）、<strong>「郏」读 jiá</strong>（与「颊」同音）、<strong>「扈」读 hù</strong>（与「户」同音）。</p>
<p style="margin:0">「浦」读 <strong>pǔ</strong>（与「普」同音），不是「捕」；<strong>「冀」读 jì</strong>（与「记」同音）；「桂」读 guì；「寿」读 shòu；「农」读 nóng。</p>
<p style="margin:0">这十六个字<strong>全是单姓</strong>。「郤」「璩」「濮」「扈」「郏」「农」今天都少见——<strong>《百家姓》看的是自古有没有这一家</strong>。</p>
<p style="margin:0;font-size:0.85rem;color:var(--ds-color-muted)">四句、十六个字。这一课要看的是<strong>这些姓的人，当年站在哪一块地上</strong>。</p></div>

'''

P2 = '''<!-- 3. 门道 -->
<div class="slide" data-page="2" data-section="lecture"><span class="ds-badge ds-badge--accent">讲义</span><h2>这一组的门道 · 姓氏里留着一块地</h2>
<div class="quad-grid">
<p><b>一块封地</b>郤 · 冀 · 郏 · 浦<span>晋、郑、齐的采邑</span></p>
<p><b>一个古国</b>燕 · 扈 · 濮<span>召公的燕、夏的有扈、百濮</span></p>
<p><b>一个人的名</b>桑 · 牛 · 寿 · 边 · 尚 · 农<span>穷桑、牛父、寿梦、子边、姜尚、神农</span></p>
<p><b>一件器物</b>璩 · 桂 · 通<span>玉环、炅改桂、小姓</span></p>
</div>
<p style="margin:0">前面十九条路走过了：国、邑、官、物、人、字、谥、族、传说、地、赐姓、技艺、避仇改姓、器物、树木、爵位、谥号、乐、职。这一课<strong>不添新路</strong>——只把最粗的那一条，<strong>以国、以邑为氏</strong>，从头走一遍。</p>
<p style="margin:0">十六姓里有七个是<strong>国与邑</strong>：郤、冀、郏、浦、燕、扈、濮。<strong>郤</strong>和<strong>冀</strong>更特别——它们本来就是<strong>一家</strong>：晋国大夫郤芮封在冀，称冀芮；他儿子冀缺，又叫郤缺。<strong>一个家族，两块封地，两个姓。</strong>上一课胥臣在田头看中的那个人，就是这位冀缺。</p>
<p style="margin:0;font-size:0.85rem;color:var(--ds-color-muted)">所以这一课记住一句话：<strong>一个姓，就是一片土地。</strong></p></div>

'''

P3 = '''<!-- 4. 郤璩桑桂 -->
<div class="slide" data-page="3" data-section="lecture"><span class="ds-badge ds-badge--accent">讲义</span><h2>郤璩桑桂 · 一块地，出了三个掌兵的人</h2>
<div class="xing-grid">
<p><b>郤</b>晋大夫食采于郤<em>以邑为氏 · 读 xì</em></p>
<p><b>璩</b>卫蘧伯玉之后<em>一说去草为璩 · qú</em></p>
<p><b>桑</b>少昊居穷桑<em>以地为氏 · 桑弘羊</em></p>
<p><b>桂</b>秦博士桂贞之后<em>一说炅改桂</em></p>
</div>
<p style="margin:0"><strong>郤</strong>：出自<strong>姬</strong>姓，晋国公族。晋献公时大夫<strong>郤芮</strong>食采于<strong>郤</strong>（今山西沁水下游一带），以邑为氏。郤氏几代掌晋国兵权：<strong>郤芮</strong>、<strong>郤缺</strong>（冀缺）、<strong>郤克</strong>（郤献子）、<strong>郤至</strong>。<strong>璩</strong>：一说与<strong>蘧</strong>（qú）相通，春秋卫国大夫<strong>蘧伯玉</strong>（蘧瑗）之后，字形去草头成「璩」；一说古代有玉器名叫<strong>璩</strong>（一种玉环），以物为氏。</p>
<p style="margin:0"><strong>桑</strong>：出自<strong>嬴</strong>姓（一说子姓）。少昊居于<strong>穷桑</strong>，号穷桑氏，后人以桑为氏；一说秦国公族之后。汉代<strong>桑弘羊</strong>出这一家。<strong>桂</strong>：出自<strong>姬</strong>姓；一说秦朝博士<strong>桂贞</strong>避祸，令四子分姓，把「炅」改成形近的「桂」；一说出自汉代桂褒。</p>
<p class="hist"><strong>一段小史</strong>：晋国大夫<strong>郤克</strong>跛足，出使齐国。齐顷公的母亲在帷后看见他上台阶，<strong>笑出了声</strong>。郤克回国，请兵伐齐。鞍之战，他<strong>血流到鞋</strong>仍击鼓不止，说：<strong>「余姑翦灭此而朝食！」</strong>——先灭了他，再吃早饭。成语<strong>灭此朝食</strong>就出在这儿。齐败，那一笑，他还了。</p></div>

'''

P4 = '''<!-- 5. 濮牛寿通 -->
<div class="slide" data-page="4" data-section="lecture"><span class="ds-badge ds-badge--accent">讲义</span><h2>濮牛寿通 · 一碗牛肉干，咽下一件事</h2>
<div class="xing-grid">
<p><b>濮</b>古百濮 · 一说濮国<em>以族以国 · pú</em></p>
<p><b>牛</b>宋司寇牛父之后<em>以字为氏 · 牛僧孺</em></p>
<p><b>寿</b>吴王寿梦之后<em>以名为氏 · shòu</em></p>
<p><b>通</b>巴国通邑<em>小姓 · 来源不一</em></p>
</div>
<p style="margin:0"><strong>濮</strong>：出自古<strong>百濮</strong>族（南方族群），以族为氏；一说周代有<strong>濮国</strong>，以国为氏；一说卫国大夫食采于<strong>濮水</strong>之阳，以地为氏。<strong>牛</strong>：出自<strong>子</strong>姓，宋国<strong>微子启</strong>之后。宋武公时<strong>司寇牛父</strong>之后，以王父字为氏；唐代宰相<strong>牛僧孺</strong>、南宋大将<strong>牛皋</strong>都出这一家。</p>
<p style="margin:0"><strong>寿</strong>：出自<strong>姬</strong>姓，吴王<strong>寿梦</strong>之后，以名为氏；一说<strong>彭祖</strong>之后——彭祖寿八百，后人以寿为姓。<strong>通</strong>：小姓，来源说法不一：一说春秋<strong>巴国</strong>大夫食采于<strong>通</strong>（今四川通江），以地为氏；一说明代有通姓，出自蒙古族改姓。</p>
<p class="hist"><strong>一段小史</strong>：隋朝<strong>牛弘</strong>官至吏部尚书，宽厚出名。他弟弟<strong>牛弼</strong>喝醉了酒，把他驾车用的牛<strong>一箭射死</strong>。妻子跑来告状：小叔子把牛射死了，这是天大的怪事！牛弘头也不抬，只说两个字：<strong>「作脯。」</strong>——做成肉干吧。过了一会儿妻子又说，他才答：<strong>「已许之矣。」</strong>——已经答应你了。一件本可以吵起来的事，就这么<strong>咽了下去</strong>。</p></div>

'''

P5 = '''<!-- 6. 边扈燕冀 -->
<div class="slide" data-page="5" data-section="lecture"><span class="ds-badge ds-badge--accent">讲义</span><h2>边扈燕冀 · 一棵甘棠树，替他记了三千年</h2>
<div class="xing-grid">
<p><b>边</b>宋公子城字子边<em>以字为氏 · 边韶</em></p>
<p><b>扈</b>夏有扈氏之后<em>以国为氏 · 读 hù</em></p>
<p><b>燕</b>周封召公奭于燕<em>以国为氏 · 读 yān</em></p>
<p><b>冀</b>晋郤芮食采于冀<em>以邑为氏 · 冀缺之父</em></p>
</div>
<p style="margin:0"><strong>边</strong>：出自<strong>子</strong>姓，宋国公子<strong>城</strong>，字<strong>子边</strong>，其后以王父字为氏；东汉<strong>边韶</strong>以文章名世，唐代画家<strong>边鸾</strong>。<strong>扈</strong>：出自<strong>姒</strong>姓，夏朝有<strong>有扈氏</strong>，与夏启战于<strong>甘</strong>，兵败国亡，后人以国为氏。</p>
<p style="margin:0"><strong>燕</strong>：出自<strong>姬</strong>姓，周武王封<strong>召公奭</strong>于<strong>燕</strong>（今北京一带），以国为氏；另有<strong>姞</strong>姓的南燕。作姓读 <strong>yān</strong>。<strong>冀</strong>：出自<strong>姬</strong>姓，晋国大夫<strong>郤芮</strong>（<strong>冀芮</strong>）食采于<strong>冀</strong>（今山西河津一带），其子<strong>冀缺</strong>（即郤缺）以邑为氏。<strong>郤、冀两姓，同出一家。</strong></p>
<p class="hist"><strong>一段小史</strong>：召公奭巡行南方，<strong>不占民房</strong>，就在一棵<strong>甘棠树</strong>下搭棚听政、断官司。后人舍不得砍这棵树，《诗经·召南·甘棠》唱：<strong>「蔽芾甘棠，勿翦勿伐，召伯所茇。」</strong>——枝叶茂盛的甘棠，别剪别砍，召伯在这儿住过。一棵树，替他记了三千年。成语<strong>甘棠遗爱</strong>，说的就是这样的官。</p></div>

'''

P6 = '''<!-- 7. 郏浦尚农 -->
<div class="slide" data-page="6" data-section="lecture"><span class="ds-badge ds-badge--accent">讲义</span><h2>郏浦尚农 · 渭水边，一根直钩</h2>
<div class="xing-grid">
<p><b>郏</b>周定鼎郏鄏 · 郑郏邑<em>以地以邑 · 读 jiá</em></p>
<p><b>浦</b>齐大夫食采于浦<em>以邑为氏 · 读 pǔ</em></p>
<p><b>尚</b>齐太公姜尚之后<em>以名为氏 · shàng</em></p>
<p><b>农</b>神农氏之后<em>以名为氏 · 一说侬改农</em></p>
</div>
<p style="margin:0"><strong>郏</strong>：出自<strong>姬</strong>姓。周成王定鼎于<strong>郏鄏</strong>（jiá rǔ，今洛阳），后人以地为氏；一说春秋郑国有<strong>郏邑</strong>（今河南郏县），以邑为氏；宋代<strong>郏亶</strong>著《吴门水利书》。<strong>浦</strong>：出自<strong>姜</strong>姓，齐国大夫食采于<strong>浦</strong>（今山东境内），以邑为氏；清代学者<strong>浦起龙</strong>出这一家。</p>
<p style="margin:0"><strong>尚</strong>：出自<strong>姜</strong>姓，齐太公<strong>姜尚</strong>（字子牙，号太公望）之后，以名为氏。<strong>农</strong>：出自<strong>神农氏</strong>之后，以「农」为氏；一说北宋<strong>侬智高</strong>之后，改「侬」为「农」。</p>
<p class="hist"><strong>一段小史</strong>：姜尚年老，在<strong>渭水</strong>边钓鱼，<strong>钩是直的</strong>，也不放饵。有人笑他，他说：<strong>「宁在直中取，不向曲中求。」</strong>周文王出猎遇见他，一谈之下请他上车，说：<strong>「吾太公望子久矣。」</strong>——我父亲太公盼你，盼了很久了。八十岁出山，后来辅周灭商，封于齐。</p></div>

'''

P7 = '''<!-- 8. 核心 -->
<div class="slide" data-page="7" data-section="lecture"><span class="ds-badge ds-badge--accent">讲义</span><h2>核心 · 一个姓，就是一片土地</h2>
<p style="margin:0">上一课添的是<strong>以职为氏</strong>，这一课不添新路，只把最粗的一条——<strong>国与邑</strong>——走一遍。二十条路，归成三样——</p>
<div class="trio">
<p><b>一块封地</b>郤 · 冀<br/>郏（郏鄏）· 浦</p>
<p><b>一个古国</b>燕（召公）<br/>扈（有扈氏）· 濮（百濮）</p>
<p><b>一个名字</b>桑（穷桑）· 牛（牛父）<br/>寿（寿梦）· 边（子边）· 尚（姜尚）· 农（神农）</p>
</div>
<p style="margin:0">郤、冀、郏、浦拿<strong>采邑</strong>当姓；燕、扈、濮拿<strong>国</strong>当姓；桑、牛、寿、边、尚、农拿<strong>祖先的名、字、号</strong>当姓。<strong>璩</strong>最特别——一块<strong>玉</strong>；<strong>桂</strong>也特别——由「炅」改来的一个字。</p>
<p style="margin:0">再记六个音：<strong>郤 xì、璩 qú、濮 pú、燕 yān、郏 jiá、扈 hù</strong>。跟上一课比：那一课的名字是<strong>一门手艺</strong>，这一课的名字是<strong>一片土地</strong>——手艺在人手上，<strong>土地在人脚下</strong>。</p>
<p style="margin:var(--ds-space-2) 0 0;text-align:center;font-size:0.92rem">📜 落点：<strong>一个姓，就是一片土地。</strong></p></div>
'''

FAQ = '''<!-- 21. FAQ -->
<div class="slide" data-page="20" data-section="review"><span class="ds-badge ds-badge--accent">答疑解惑</span><h2>常见问题</h2><h3>❓ 「郤」读 xì 还是 què？</h3><p>读 <strong>xì</strong>，与「隙」同音。<strong>郤</strong>是姓，<strong>却</strong>是「退却」的却，两个字不是一个。「郤」右边是「谷」，不是「去」。</p><h3>❓ 「燕」作姓为什么读 yān？</h3><p>作姓读 <strong>yān</strong>，与国名、地名同音；屋檐下的「燕子」才读 yàn。<strong>念姓名时读 yān 更稳</strong>。</p><h3>❓ 「郤」和「冀」真是一家？</h3><p>是。晋国大夫<strong>郤芮</strong>封于<strong>冀</strong>，称<strong>冀芮</strong>；他儿子<strong>冀缺</strong>又叫<strong>郤缺</strong>。<strong>一块封地给出一姓，本姓是另一姓</strong>——上一课胥臣在田头看中的，就是这位冀缺。</p><h3>❓ 「璩」和「蘧」是一个姓吗？</h3><p>相通。春秋卫国大夫<strong>蘧伯玉</strong>（蘧瑗）之后，字形去草头成「璩」；另一说说古代玉器<strong>璩</strong>（玉环），以物为氏。两说并存，<strong>读音都是 qú</strong>。</p></div>

<!-- 22. 生活应用 -->
<div class="slide" data-page="21" data-section="review"><span class="ds-badge ds-badge--accent">答疑解惑</span><h2>生活应用</h2><p>这一课练三样——</p>
<p>📖 念十六字，念准「郤 xì」「璩 qú」「濮 pú」「燕 yān」</p>
<p style="margin:var(--ds-space-1) 0 0"><strong>郤璩桑桂，濮牛寿通。边扈燕冀，郏浦尚农。</strong>四个字念准了，就认对了四家人。<strong>「郤」与「隙」同音，「燕」作姓读 yān。</strong></p><p>🔍 找一个封地姓</p>
<p style="margin:var(--ds-space-1) 0 0">郤、冀、郏、浦都是采邑名。<strong>翻翻自己家乡的老地名——说不定就有一个姓，是从那儿来的。</strong></p><p>👨‍🏫 学一句「甘棠遗爱」</p>
<p style="margin:var(--ds-space-1) 0 0">召公在甘棠树下听政，百姓连树都舍不得砍。<strong>做官做事，留下的不是碑，是人家舍不得动的那棵树。</strong></p></div>

<!-- 23. 课程总结 -->
<div class="slide" data-page="22" data-section="review"><span class="ds-badge ds-badge--accent">答疑解惑</span><h2>课程总结</h2><p>十六个字，十六个家，大半是一片土地。</p><p><strong>正音</strong>：「郤」读 <strong>xì</strong>（与「隙」同音，不是「却」）、「璩」读 <strong>qú</strong>（与「渠」同音）、「濮」读 <strong>pú</strong>、「燕」作姓读 <strong>yān</strong>、「郏」读 <strong>jiá</strong>、「扈」读 <strong>hù</strong>。十六字全是单姓。</p><p><strong>逐句</strong>：郤（晋大夫食采于郤，郤克灭此朝食）、璩（卫蘧伯玉之后，一说玉环）、桑（少昊居穷桑，桑弘羊）、桂（秦博士桂贞，一说炅改桂）；濮（古百濮，一说濮国）、牛（宋司寇牛父，牛僧孺）、寿（吴王寿梦）、通（巴国通邑，小姓）；边（宋公子城字子边，边韶）、扈（夏有扈氏，战于甘）、燕（周封召公奭于燕，甘棠遗爱）、冀（晋郤芮食采于冀，冀缺）；郏（周定鼎郏鄏，一说郑郏邑）、浦（齐大夫食采于浦）、尚（齐太公姜尚）、农（神农氏之后，一说侬改农）。</p><p><strong>不添新路</strong>：国与邑是最粗的一条——郤、冀、郏、浦以邑，燕、扈、濮以国。加上前十九条，共二十条。</p><p><strong>四个故事</strong>：郤克灭此朝食、牛弘只说「作脯」、召公甘棠听政、姜尚渭水直钩——<strong>前两个讲争与忍，后两个讲留下什么。</strong></p><p><strong>位置:</strong>百家姓课堂第二十课（开篇十六姓 · 一片土地）。<strong>课后:</strong>① 念准「郤 xì、璩 qú、濮 pú、燕 yān」 ② 找一个封地姓 ③ 学一句「甘棠遗爱」</p><p style="text-align:center">📜 一句话收本课：<strong>一个姓，就是一片土地。</strong></p></div>

<!-- ====== 结束页 ====== -->
<div class="slide end-slide" data-page="23" data-section="review">
<div class="cover-ornament"></div>
<h2 class="ds-display">谢谢大家</h2>
<div class="cover-ornament"></div>
<div class="end-quote">
            "郤璩桑桂，濮牛寿通。"<br/>
            "边扈燕冀，郏浦尚农。"<br/>
            "——《百家姓》开篇十六姓"<br/>
<span style="font-size:0.875rem;color:var(--ds-color-muted);">百家姓课堂 · 第二十课 · 郤璩桑桂</span>
</div>
<div class="cover-seal">国学</div>
</div>
</div>
</div><!-- slide-viewport -->
'''

QUIZ = '''<script>
    window.GUOXUE_COURSE_ID = '1110-xi-qu-sang-gui';
    window.GUOXUE_COURSE_SUBJECT = 'baijiaxing';
const QUIZ = [
  {q: '1. 「郤」读什么？', opts: ['xì', 'què', 'xī'], ans: 0, exp: '读 xì，与“隙”同音。出自姬姓，晋国大夫郤芮食采于郤（今山西沁水下游一带），以邑为氏。“郤”右边是“谷”，不是“去”'},
  {q: '2. 「燕」作姓读什么？', opts: ['yān', 'yàn', 'yǎn'], ans: 0, exp: '作姓读 yān，与国名、地名同音；“燕子”才读 yàn。出自姬姓，周武王封召公奭于燕（今北京一带），以国为氏'},
  {q: '3. 「郤」和「冀」是什么关系？', opts: ['同出一家，两块封地两个姓', '两个毫不相干的姓', '一对父子，各立一国'], ans: 0, exp: '晋国大夫郤芮封于冀，称冀芮；其子冀缺又叫郤缺。一块封地给出一姓，本姓是另一姓'},
  {q: '4. 「扈」姓出自哪一族？', opts: ['夏朝的有扈氏', '周代的燕国', '商代的百濮'], ans: 0, exp: '出自姒姓。夏朝有有扈氏，与夏启战于甘（《尚书·甘誓》），兵败国亡，后人以国为氏'},
  {q: '5. 「牛」姓出自谁之后？', opts: ['宋国司寇牛父', '秦国贩牛的商人', '隋朝的牛弘'], ans: 0, exp: '出自子姓，宋国微子启之后。宋武公时司寇牛父之后，以王父字为氏。唐相牛僧孺、宋将牛皋出这一家'},
  {q: '6. 成语「灭此朝食」是谁说的？', opts: ['晋国郤克', '齐国顷公', '楚国子玉'], ans: 0, exp: '鞍之战，郤克血流到鞋仍击鼓不止，说“余姑翦灭此而朝食”——先灭了他再吃早饭。“灭此朝食”由此而来'},
  {q: '7. 牛弘见弟弟射死自家驾车牛，只说了哪两个字？', opts: ['作脯', '无礼', '报官'], ans: 0, exp: '《隋书》载牛弘只说“作脯”（做成肉干），妻子再说，他答“已许之矣”。一件可吵起来的事，就此咽下'},
  {q: '8. 召公在甘棠树下做什么？', opts: ['听政断讼', '乘凉钓鱼', '教人种树'], ans: 0, exp: '召公巡行不占民房，在甘棠树下听政。《诗经·召南·甘棠》：“蔽芾甘棠，勿翦勿伐，召伯所茇。”成语甘棠遗爱'},
  {q: '9. 姜尚在渭水边钓鱼，用的是什么？', opts: ['直钩无饵', '弯钩上饵', '一张大网'], ans: 0, exp: '传说姜太公直钩无饵钓鱼，说“宁在直中取，不向曲中求”。周文王遇见他，说“吾太公望子久矣”'},
  {q: '10. 「璩」姓传说与哪个姓相通？', opts: ['蘧', '瞿', '渠'], ans: 0, exp: '春秋卫国大夫蘧伯玉（蘧瑗）之后，字形去草头成“璩”，读 qú；另一说说古代玉器“璩”（玉环），以物为氏'}
];
window.GUOXUE_QUIZ_OVERRIDE = QUIZ;
</script>'''

rep('<meta content="《百家姓》第十九课', '<title>百家姓 · 索咸籍赖 · 一个姓就是一门手艺 · 国学课堂</title>', HEAD)
rep('<!-- 1. 封面 -->', '<!-- 2. 十六个字先念顺 -->', COVER + '<!-- 2. 十六个字先念顺 -->\n\n')
rep('<!-- 2. 十六个字先念顺 -->', '<!-- 3. 门道 -->', P1 + '<!-- 3. 门道 -->\n\n')
rep('<!-- 3. 门道 -->', '<!-- 4. 索咸籍赖 -->', P2 + '<!-- 4. 郤璩桑桂 -->\n\n')
rep('<!-- 4. 郤璩桑桂 -->', '<!-- 5. 卓蔺屠蒙 -->', P3 + '<!-- 5. 濮牛寿通 -->\n\n')
rep('<!-- 5. 濮牛寿通 -->', '<!-- 6. 池乔阴郁 -->', P4 + '<!-- 6. 边扈燕冀 -->\n\n')
rep('<!-- 6. 边扈燕冀 -->', '<!-- 7. 胥能苍双 -->', P5 + '<!-- 7. 郏浦尚农 -->\n\n')
rep('<!-- 7. 郏浦尚农 -->', '<!-- 8. 核心 -->', P6 + '<!-- 8. 核心 -->\n')
rep('<!-- 8. 核心 -->', '<!-- ====== 测验 ====== -->', P7 + '<!-- ====== 测验 ====== -->')
rep('<!-- 21. FAQ -->', '</div><!-- slide-viewport -->', FAQ)
rep('<script>\n    window.GUOXUE_COURSE_ID', '</script>', QUIZ)

io.open(P, 'w', encoding='utf-8').write(s)
print('done', len(s))
