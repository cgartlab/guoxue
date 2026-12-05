# -*- coding: utf-8 -*-
"""生成第1111课（温别庄晏）课件内容：以1110课为骨架逐段替换。"""
import io, re

P = 'lessons/1111-wen-bie-zhuang-yan/index.html'
s = io.open(P, encoding='utf-8').read()


def rep(start, end, new):
    global s
    pat = re.escape(start) + r'.*?' + re.escape(end)
    assert re.search(pat, s, re.S), start[:40]
    s = re.sub(pat, lambda m: new, s, count=1, flags=re.S)


HEAD = '''<meta content="《百家姓》第二十一课（百家姓课堂第二十一课）：开篇十六姓「温别庄晏，柴瞿阎充。慕连茹习，宦艾鱼容」逐句讲来历。「瞿」读 qú（与「渠」同音，不读 jù）、「阎」读 yán（与「炎」同音）、「茹」读 rú（与「如」同音）、「宦」读 huàn（与「换」同音）、「艾」作姓读 ài（成语「自怨自艾」才读 yì）、「别」读 bié。这一课添得姓第二十一条路「以谥为氏」：庄姓出自楚庄王之后，拿死后的那个「庄」字当姓——一个姓，就是一句评语。其余：温（晋郤至食采于温，温季、温峤）、晏（齐晏弱食采于晏，晏婴）、柴（齐食采于柴，一说高柴之后）、阎（周封仲奕于阎乡，阎立本）以邑；慕（鲜卑慕容氏省称，慕二仪之德继三光之容）、连（齐连称之后）、鱼（宋公子目夷字子鱼）、容（黄帝时容成）以字以名；茹（柔然之后，一说茹水）、艾（夏女艾之后，一说去斤氏改艾）、习（春秋习国，习凿齿）、庄（庄子）各有来历；别、宦、充为小姓，来源不一。四个故事：晏子使楚「橘生淮南则为橘」、高柴与被砍脚的人、《论语》「柴也愚」、子鱼让国、慕容氏的一句自许。落点：一个姓，就是一句评语。配套十道互动测验。" name="description"/>
<meta content="百家姓 · 温别庄晏 · 一个姓就是一句评语" property="og:title"/>
<meta content="温别庄晏，柴瞿阎充。慕连茹习，宦艾鱼容。庄是楚庄王的谥，温是郤至的封邑，慕是鲜卑人自许的一句话——一个姓，就是一句评语。" property="og:description"/>
<meta content="website" property="og:type"/>
<meta content="https://guoxue.8023laozhanshi.cc/lessons/1111-wen-bie-zhuang-yan/index.html" property="og:url"/>
<link href="https://guoxue.8023laozhanshi.cc/lessons/1111-wen-bie-zhuang-yan/index.html" rel="canonical"/>
<title>百家姓 · 温别庄晏 · 一个姓就是一句评语 · 国学课堂</title>'''

COVER = '''<!-- 1. 封面 -->
<div class="slide active cover-slide" data-page="0" data-section="lecture"><div class="cover-ornament"></div><h2 class="ds-display">百家姓 · 十六姓（二十一）</h2><div class="cover-ornament"></div><p class="cover-subtitle">温别庄晏，柴瞿阎充。慕连茹习，宦艾鱼容</p><p class="cover-desc">这一课的姓，<strong>有些是给人下的一句评语</strong>：<strong>庄</strong>是楚庄王死后得的谥，<strong>温</strong>是郤至的封邑，<strong>慕</strong>是鲜卑人自己说的「慕二仪之德」。一句收：<strong>一个姓，就是一句评语。</strong>「瞿」读 <strong>qú</strong>，「艾」作姓读 <strong>ài</strong>。</p><div class="cover-author"><p class="cover-author__head">这一课讲什么</p><p class="cover-author__body">四层：<strong>正音</strong>（瞿 qú、阎 yán、茹 rú、宦 huàn、艾 ài、别 bié）、<strong>逐句来历</strong>（温别庄晏 / 柴瞿阎充 / 慕连茹习 / 宦艾鱼容）、<strong>新增一条路</strong>（以谥为氏）、<strong>落点</strong>（一个姓就是一句评语）。</p></div><div class="cover-seal">姓</div></div>

'''

P1 = '''<!-- 2. 十六个字先念顺 -->
<div class="slide" data-page="1" data-section="lecture"><span class="ds-badge ds-badge--accent">讲义</span><h2>十六个字，先念顺</h2>
<div class="s16">
<p><b>温</b><i>wēn</i></p>
<p class="hard"><b>别</b><i>bié</i></p>
<p><b>庄</b><i>zhuāng</i></p>
<p><b>晏</b><i>yàn</i></p>
<p><b>柴</b><i>chái</i></p>
<p class="hard"><b>瞿</b><i>qú</i></p>
<p class="hard"><b>阎</b><i>yán</i></p>
<p><b>充</b><i>chōng</i></p>
<p><b>慕</b><i>mù</i></p>
<p><b>连</b><i>lián</i></p>
<p class="hard"><b>茹</b><i>rú</i></p>
<p><b>习</b><i>xí</i></p>
<p class="hard"><b>宦</b><i>huàn</i></p>
<p class="hard"><b>艾</b><i>ài</i></p>
<p><b>鱼</b><i>yú</i></p>
<p><b>容</b><i>róng</i></p>
</div>
<p style="margin:0">六个要当心：<strong>「别」读 bié</strong>（第二声，不读 biè）、<strong>「瞿」读 qú</strong>（与「渠」同音，不读 jù）、<strong>「阎」读 yán</strong>（与「炎」同音，不读 yàn）、<strong>「茹」读 rú</strong>（与「如」同音）、<strong>「宦」读 huàn</strong>（与「换」同音）、<strong>「艾」作姓读 ài</strong>（成语「自怨自艾」才读 yì）。</p>
<p style="margin:0">「温」读 <strong>wēn</strong>；「晏」读 <strong>yàn</strong>（与「雁」同音，不读 ān）；「柴」读 <strong>chái</strong>；「慕」读 <strong>mù</strong>；「容」读 <strong>róng</strong>。</p>
<p style="margin:0">这十六个字<strong>全是单姓</strong>。「别」「瞿」「茹」「宦」「艾」「充」今天都少见——<strong>《百家姓》看的是自古有没有这一家</strong>。</p>
<p style="margin:0;font-size:0.85rem;color:var(--ds-color-muted)">四句、十六个字。这一课要看的是——<strong>有些姓，本来就是一句话</strong>。</p></div>

'''

P2 = '''<!-- 3. 门道 -->
<div class="slide" data-page="2" data-section="lecture"><span class="ds-badge ds-badge--accent">讲义</span><h2>这一组的门道 · 姓氏里留着一句话</h2>
<div class="quad-grid">
<p><b>一块封地</b>温 · 晏 · 柴 · 阎<span>晋、齐的采邑</span></p>
<p><b>一个谥号</b>庄<span>楚庄王 · 一生一句评语</span></p>
<p><b>一个人的名</b>连 · 柴 · 鱼 · 容<span>连称、高柴、子鱼、容成</span></p>
<p><b>一场改姓</b>慕 · 茹 · 艾 · 别 · 宦<span>慕容省称、柔然、去斤氏</span></p>
</div>
<p style="margin:0">前面二十条路走过了：国、邑、官、物、人、字、谥、族、传说、地、赐姓、技艺、避仇改姓、器物、树木、爵位、谥号、乐、职，再加上一课把国与邑又走了一遍。这一课添<strong>第二十一条：以谥为氏</strong>——<strong>庄</strong>姓，来自楚庄王死后的那个「庄」字。</p>
<p style="margin:0">谥号是盖棺定下的那一个字：一生功过，压成一字。楚庄王名侣，问鼎中原，死后谥「庄」。后人拿这个字当姓——<strong>姓里带着祖宗的评语</strong>。同样带字的还有<strong>温</strong>（封邑）、<strong>晏</strong>（封邑）；<strong>慕</strong>更特别，是鲜卑人自己写下的一句自许。</p>
<p style="margin:0;font-size:0.85rem;color:var(--ds-color-muted)">所以这一课记住一句话：<strong>一个姓，就是一句评语。</strong></p></div>

'''

P3 = '''<!-- 4. 温别庄晏 -->
<div class="slide" data-page="3" data-section="lecture"><span class="ds-badge ds-badge--accent">讲义</span><h2>温别庄晏 · 一棵橘树，替齐国人说了话</h2>
<div class="xing-grid">
<p><b>温</b>晋郤至食采于温<em>以邑为氏 · 温峤</em></p>
<p><b>别</b>小姓 · 一说别国<em>来源不一 · 读 bié</em></p>
<p><b>庄</b>楚庄王之后<em>以谥为氏 · 庄子</em></p>
<p><b>晏</b>齐大夫食采于晏<em>以邑为氏 · 晏婴</em></p>
</div>
<p style="margin:0"><strong>温</strong>：出自<strong>姬</strong>姓，晋国大夫<strong>郤至</strong>食采于<strong>温</strong>（今河南温县），以邑为氏，郤至又称<strong>温季</strong>；另说周有<strong>温国</strong>（己姓，苏公之后），国灭以国为氏。东晋<strong>温峤</strong>出这一家。<strong>别</strong>：罕见姓，来源不一：一说古代有<strong>别成子</strong>；一说周代诸侯有<strong>别国</strong>，以国为氏。读音 <strong>bié</strong>。</p>
<p style="margin:0"><strong>庄</strong>：出自<strong>芈</strong>姓，<strong>楚庄王</strong>（名侣）之后，以谥为氏；一说宋国庄公之后。战国<strong>庄周</strong>（庄子）、楚国将军<strong>庄蹻</strong>。<strong>晏</strong>：出自<strong>姜</strong>姓（一说子姓），齐国大夫<strong>晏弱</strong>食采于<strong>晏</strong>（今山东齐河），以邑为氏；<strong>晏婴</strong>（晏子）出这一家。</p>
<p class="hist"><strong>一段小史</strong>：晏子使楚。楚人看他矮小，开侧门请他进。晏子说：<strong>「使狗国者从狗门入。」</strong>——出使狗国，才走狗门。楚王只好开大门。后来楚王绑来一个齐国人，说齐人善盗。晏子答：<strong>「橘生淮南则为橘，生于淮北则为枳。」</strong>——一样的橘，水土不同，果子就不同。齐人在齐国不偷，到楚国就偷，怕也是水土的事。楚王只好笑：圣人不能跟他开玩笑。</p></div>

'''

P4 = '''<!-- 5. 柴瞿阎充 -->
<div class="slide" data-page="4" data-section="lecture"><span class="ds-badge ds-badge--accent">讲义</span><h2>柴瞿阎充 · 那个被砍了脚的人，替他守门</h2>
<div class="xing-grid">
<p><b>柴</b>齐食采于柴 · 高柴之后<em>以邑以名 · chái</em></p>
<p><b>瞿</b>商有瞿父<em>以地为氏 · 读 qú</em></p>
<p><b>阎</b>周封仲奕于阎乡<em>以邑为氏 · 阎立本</em></p>
<p><b>充</b>古有充国<em>小姓 · 来源不一</em></p>
</div>
<p style="margin:0"><strong>柴</strong>：出自<strong>姜</strong>姓，齐国大夫食采于<strong>柴</strong>（今山东境内），以邑为氏；一说出自孔子弟子<strong>高柴</strong>（字子羔）之后，以王父名为氏。<strong>瞿</strong>：出自<strong>子</strong>姓，商朝有<strong>瞿父</strong>（一说瞿国，在今四川瞿塘一带），以地为氏；明代<strong>瞿式耜</strong>出这一家。</p>
<p style="margin:0"><strong>阎</strong>：出自<strong>姬</strong>姓，周武王封太伯曾孙<strong>仲奕</strong>于<strong>阎乡</strong>（今山西安邑一带），以邑为氏；一说晋成公之子<strong>懿</strong>封于阎。唐代<strong>阎立本</strong>（画家、宰相）。<strong>充</strong>：小姓，一说古有<strong>充国</strong>，以国为氏；一说齐国大夫<strong>充闾</strong>之后，以名为氏。</p>
<p class="hist"><strong>一段小史</strong>：《论语》里孔子说<strong>「柴也愚」</strong>——高柴这个学生，看着笨。可他在卫国做<strong>士师</strong>（法官），依律砍过一个人的脚。后来卫国大乱，高柴逃到城门，守门的正是那个<strong>被砍了脚的人</strong>，把他藏起来，躲过追兵。高柴问：我砍了你的脚，你不恨我？那人说：<strong>您判我罪是依法，您心里想替我开脱，我知道。</strong>看着笨的人，办的事，人家记一辈子。</p></div>

'''

P5 = '''<!-- 6. 慕连茹习 -->
<div class="slide" data-page="5" data-section="lecture"><span class="ds-badge ds-badge--accent">讲义</span><h2>慕连茹习 · 一个姓，是一句自许</h2>
<div class="xing-grid">
<p><b>慕</b>鲜卑慕容氏省称<em>以族为氏 · mù</em></p>
<p><b>连</b>齐大夫连称之后<em>以字为氏 · lián</em></p>
<p><b>茹</b>柔然之后 · 茹水<em>以族以地 · rú</em></p>
<p><b>习</b>春秋习国 · 习凿齿<em>以国为氏 · xí</em></p>
</div>
<p style="margin:0"><strong>慕</strong>：出自<strong>鲜卑慕容氏</strong>，后多省作「慕」。慕容氏自云<strong>「慕二仪之德，继三光之容」</strong>——仰慕天地的德，承接日月的容光，遂以为氏。<strong>连</strong>：出自<strong>姜</strong>姓，齐国大夫<strong>连称</strong>之后，以王父名为氏；一说颛顼裔孙<strong>惠连</strong>之后。</p>
<p style="margin:0"><strong>茹</strong>：出自古代<strong>柔然</strong>族，后改茹氏；一说以<strong>茹水</strong>（今河南境内）为氏。作姓读 <strong>rú</strong>。<strong>习</strong>：出自<strong>姬</strong>姓，春秋有<strong>习国</strong>（今陕西商洛一带），以国为氏；东晋<strong>习凿齿</strong>（襄阳人，著《汉晋春秋》）出这一家。</p>
<p class="hist"><strong>一段小史</strong>：鲜卑一支迁到辽西，首领对族人说：我们这一族，<strong>「慕二仪之德，继三光之容」</strong>——羡慕天地的德行，接续日月的光。于是以<strong>慕容</strong>为氏。三个字，是自己给自己起的一句自许。<strong>别人的姓是祖宗给的，他们的姓，是他们自己许下的。</strong></p></div>

'''

P6 = '''<!-- 7. 宦艾鱼容 -->
<div class="slide" data-page="6" data-section="lecture"><span class="ds-badge ds-badge--accent">讲义</span><h2>宦艾鱼容 · 把国让出去，跑得比谁都快</h2>
<div class="xing-grid">
<p><b>宦</b>仕宦之家 · 内臣之后<em>小姓 · huàn</em></p>
<p><b>艾</b>夏臣女艾之后<em>以名为氏 · 读 ài</em></p>
<p><b>鱼</b>宋公子目夷字子鱼<em>以字为氏 · yú</em></p>
<p><b>容</b>黄帝时容成之后<em>以名为氏 · róng</em></p>
</div>
<p style="margin:0"><strong>宦</strong>：罕见姓。一说出自<strong>仕宦之家</strong>，以官为氏；一说古代<strong>宦者</strong>（宫中内臣）之后。<strong>艾</strong>：出自<strong>夏后氏</strong>，夏少康时大臣<strong>女艾</strong>之后；一说齐国大夫<strong>艾孔</strong>食采于艾（今山东境内）；一说北魏<strong>去斤氏</strong>改艾氏。作姓读 <strong>ài</strong>。</p>
<p style="margin:0"><strong>鱼</strong>：出自<strong>子</strong>姓，宋国公子<strong>目夷</strong>，字<strong>子鱼</strong>，其后以王父字为氏。<strong>容</strong>：出自<strong>姬</strong>姓，黄帝时有<strong>容成</strong>（造历法、作盖天），其后以名为氏；一说周代有<strong>容国</strong>。</p>
<p class="hist"><strong>一段小史</strong>：宋桓公病重，太子<strong>兹甫</strong>是嫡子，却要把君位让给庶兄<strong>目夷</strong>（子鱼）。目夷说：<strong>「能以国让，仁孰大焉？臣不及也。」</strong>——肯把国家让出来，还有比这更大的仁吗？我不如他。说完就<strong>跑了</strong>。兹甫即位，就是宋襄公。一个让，一个跑，兄弟两个都把「仁」字做实了。</p></div>

'''

P7 = '''<!-- 8. 核心 -->
<div class="slide" data-page="7" data-section="lecture"><span class="ds-badge ds-badge--accent">讲义</span><h2>核心 · 一个姓，就是一句评语</h2>
<p style="margin:0">上一课把<strong>国与邑</strong>走了一遍，这一课添第二十一条路：<strong>以谥为氏</strong>。二十一条路，归成三样——</p>
<div class="trio">
<p><b>一块封地</b>温 · 晏<br/>柴 · 阎</p>
<p><b>一个谥号</b>庄（楚庄王）<br/>胜敌克乱曰庄</p>
<p><b>一句自许</b>慕（慕容）<br/>慕二仪之德</p>
</div>
<p style="margin:0">温、晏、柴、阎拿<strong>采邑</strong>当姓；<strong>庄</strong>拿<strong>死后的评语</strong>当姓；<strong>慕</strong>拿<strong>自己许下的一句话</strong>当姓。连、柴（高柴）、鱼、容拿<strong>祖先的名与字</strong>当姓；茹、艾是<strong>改姓</strong>；别、宦、充是小姓，来源不一。</p>
<p style="margin:0">再记五个音：<strong>瞿 qú、阎 yán、茹 rú、宦 huàn、艾 ài</strong>。跟上一课比：那一课的名字是<strong>一片土地</strong>，这一课的名字是<strong>一句评语</strong>——土地在人脚下，<strong>评语在人身后</strong>。</p>
<p style="margin:var(--ds-space-2) 0 0;text-align:center;font-size:0.92rem">📜 落点：<strong>一个姓，就是一句评语。</strong></p></div>
'''

FAQ = '''<!-- 21. FAQ -->
<div class="slide" data-page="20" data-section="review"><span class="ds-badge ds-badge--accent">答疑解惑</span><h2>常见问题</h2><h3>❓ 「艾」作姓读 ài 还是 yì？</h3><p>作姓读 <strong>ài</strong>，与「爱」同音。成语<strong>自怨自艾</strong>才读 yì（艾是割草、改过的意思）。同一个字两个音，<strong>念姓名读 ài</strong>。</p><h3>❓ 「瞿」读 qú 还是 jù？</h3><p>作姓读 <strong>qú</strong>，与「渠」同音。<strong>瞿然</strong>（惊视的样子）才读 jù。<strong>瞿塘峡</strong>也读 qú。</p><h3>❓ 「温」和「郤」是一家吗？</h3><p>是。晋国大夫<strong>郤至</strong>食采于<strong>温</strong>，称<strong>温季</strong>，温氏出郤氏一支。上一课讲郤、冀，这一课讲温——<strong>三块封地，本来就是一家人</strong>。</p><h3>❓ 「慕」和「慕容」是一个姓吗？</h3><p>同源。鲜卑<strong>慕容氏</strong>自云「慕二仪之德，继三光之容」，后多<strong>省作「慕」</strong>。这个姓里，有祖宗的一句自许。</p></div>

<!-- 22. 生活应用 -->
<div class="slide" data-page="21" data-section="review"><span class="ds-badge ds-badge--accent">答疑解惑</span><h2>生活应用</h2><p>这一课练三样——</p>
<p>📖 念十六字，念准「瞿 qú」「阎 yán」「茹 rú」「宦 huàn」「艾 ài」</p>
<p style="margin:var(--ds-space-1) 0 0"><strong>温别庄晏，柴瞿阎充。慕连茹习，宦艾鱼容。</strong>五个字念准了，就认对了五家人。<strong>艾作姓读 ài，自怨自艾才读 yì。</strong></p><p>🔍 找一个「评语姓」</p>
<p style="margin:var(--ds-space-1) 0 0">庄是谥号，温、晏是封地，慕是自许。<strong>翻翻自己家的姓——它当初是一块地、一个官，还是一句评语？</strong></p><p>👨‍🏫 学一句「橘生淮南则为橘」</p>
<p style="margin:var(--ds-space-1) 0 0">晏子一句话，替齐国人讨回了脸面。<strong>水土不同，果子就不同；话说明白了，人也站直了。</strong></p></div>

<!-- 23. 课程总结 -->
<div class="slide" data-page="22" data-section="review"><span class="ds-badge ds-badge--accent">答疑解惑</span><h2>课程总结</h2><p>十六个字，十六个家，有几个姓，本来就是一句评语。</p><p><strong>正音</strong>：「瞿」读 <strong>qú</strong>（与「渠」同音，不读 jù）、「阎」读 <strong>yán</strong>（与「炎」同音）、「茹」读 <strong>rú</strong>（与「如」同音）、「宦」读 <strong>huàn</strong>、「艾」作姓读 <strong>ài</strong>（自怨自艾读 yì）、「别」读 bié。十六字全是单姓。</p><p><strong>逐句</strong>：温（晋郤至食采于温，温峤）、别（小姓，一说别国）、庄（楚庄王之后，以谥为氏，庄子）、晏（齐晏弱食采于晏，晏婴）；柴（齐食采于柴，一说高柴之后）、瞿（商瞿父，瞿式耜）、阎（周封仲奕于阎乡，阎立本）、充（古充国，一说充闾之后）；慕（鲜卑慕容省称）、连（齐连称之后）、茹（柔然之后，一说茹水）、习（春秋习国，习凿齿）；宦（仕宦之家，小姓）、艾（夏女艾之后，一说艾孔、去斤氏）、鱼（宋公子目夷字子鱼）、容（黄帝时容成）。</p><p><strong>第二十一条路</strong>：<strong>以谥为氏</strong>（庄：楚庄王）。前面二十条——国、邑、官、物、人、字、谥、族、传说、地、赐姓、技艺、避仇改姓、器物、树木、爵位、谥号、乐、职，再加国与邑一轮。</p><p><strong>四个故事</strong>：晏子使楚「橘生淮南则为橘」、高柴与被砍脚的人（柴也愚）、慕容氏的一句自许、子鱼让国——<strong>前两个讲说与做，后两个讲名与让。</strong></p><p><strong>位置:</strong>百家姓课堂第二十一课（开篇十六姓 · 一句评语）。<strong>课后:</strong>① 念准「瞿 qú、阎 yán、茹 rú、宦 huàn、艾 ài」 ② 找一个评语姓 ③ 学一句「橘生淮南则为橘」</p><p style="text-align:center">📜 一句话收本课：<strong>一个姓，就是一句评语。</strong></p></div>

<!-- ====== 结束页 ====== -->
<div class="slide end-slide" data-page="23" data-section="review">
<div class="cover-ornament"></div>
<h2 class="ds-display">谢谢大家</h2>
<div class="cover-ornament"></div>
<div class="end-quote">
            "温别庄晏，柴瞿阎充。"<br/>
            "慕连茹习，宦艾鱼容。"<br/>
            "——《百家姓》开篇十六姓"<br/>
<span style="font-size:0.875rem;color:var(--ds-color-muted);">百家姓课堂 · 第二十一课 · 温别庄晏</span>
</div>
<div class="cover-seal">国学</div>
</div>
</div>
</div><!-- slide-viewport -->
'''

QUIZ = '''<script>
    window.GUOXUE_COURSE_ID = '1111-wen-bie-zhuang-yan';
    window.GUOXUE_COURSE_SUBJECT = 'baijiaxing';
const QUIZ = [
  {q: '1. 「艾」作姓读什么？', opts: ['ài', 'yì', 'àn'], ans: 0, exp: '作姓读 ài，与“爱”同音。成语“自怨自艾”才读 yì（艾是割草、改过的意思）。同一个字两个音'},
  {q: '2. 「瞿」读什么？', opts: ['qú', 'jù', 'qū'], ans: 0, exp: '作姓读 qú，与“渠”同音。“瞿然”（惊视的样子）才读 jù。瞿塘峡也读 qú'},
  {q: '3. 这一课添的第二十一条得姓路是什么？', opts: ['以谥为氏', '以国为氏', '以字为氏'], ans: 0, exp: '以谥为氏——庄姓出自楚庄王之后，拿死后的那个“庄”字当姓。加上前面二十条，共二十一条'},
  {q: '4. 「庄」姓主源出自谁之后？', opts: ['楚庄王', '齐桓公', '晋文公'], ans: 0, exp: '出自芈姓，楚庄王（名侣）之后，以谥为氏；一说宋国庄公之后。战国庄周（庄子）、楚将庄蹻出这一家'},
  {q: '5. 晏子说「橘生淮南则为橘」是为了回答什么？', opts: ['齐人是不是善盗', '楚国有没有人才', '橘子的价钱'], ans: 0, exp: '楚王绑来一个齐国人说“齐人善盗”，晏子以橘枳水土不同作答：齐人在齐不偷，入楚就偷，怕也是水土的事'},
  {q: '6. 「温」姓出自哪一家的封邑？', opts: ['晋国郤至', '齐国晏婴', '楚国庄蹻'], ans: 0, exp: '出自姬姓。晋国大夫郤至食采于温（今河南温县），以邑为氏，郤至又称温季。东晋温峤出这一家'},
  {q: '7. 「柴也愚」是谁说的？', opts: ['孔子', '孟子', '晏子'], ans: 0, exp: '《论语·先进》孔子评弟子高柴（字子羔）：“柴也愚，参也鲁。”看上去笨的人，办事却让人记一辈子'},
  {q: '8. 「慕」姓来自哪个复姓？', opts: ['慕容', '慕利', '慕延'], ans: 0, exp: '鲜卑慕容氏自云“慕二仪之德，继三光之容”，后多省作“慕”。一个姓，是族人自己许下的一句话'},
  {q: '9. 「鱼」姓出自谁的字？', opts: ['宋公子目夷（子鱼）', '楚国太师', '汉代鱼翁叔'], ans: 0, exp: '出自子姓。宋国公子目夷，字子鱼，其后以王父字为氏。他曾把君位让给弟弟宋襄公'},
  {q: '10. 「阎立本」以什么著名？', opts: ['绘画', '治水', '带兵'], ans: 0, exp: '唐代阎立本，画家兼宰相，代表作《步辇图》《历代帝王图》。阎姓出自姬姓，周封仲奕于阎乡，以邑为氏'}
];
window.GUOXUE_QUIZ_OVERRIDE = QUIZ;
</script>'''

rep('<meta content="《百家姓》第二十课', '<title>百家姓 · 郤璩桑桂 · 一个姓就是一片土地 · 国学课堂</title>', HEAD)
rep('<!-- 1. 封面 -->', '<!-- 2. 十六个字先念顺 -->', COVER + '<!-- 2. 十六个字先念顺 -->\n\n')
rep('<!-- 2. 十六个字先念顺 -->', '<!-- 3. 门道 -->', P1 + '<!-- 3. 门道 -->\n\n')
rep('<!-- 3. 门道 -->', '<!-- 4. 郤璩桑桂 -->', P2 + '<!-- 4. 温别庄晏 -->\n\n')
rep('<!-- 4. 温别庄晏 -->', '<!-- 5. 濮牛寿通 -->', P3 + '<!-- 5. 柴瞿阎充 -->\n\n')
rep('<!-- 5. 柴瞿阎充 -->', '<!-- 6. 边扈燕冀 -->', P4 + '<!-- 6. 慕连茹习 -->\n\n')
rep('<!-- 6. 慕连茹习 -->', '<!-- 7. 郏浦尚农 -->', P5 + '<!-- 7. 宦艾鱼容 -->\n\n')
rep('<!-- 7. 宦艾鱼容 -->', '<!-- 8. 核心 -->', P6 + '<!-- 8. 核心 -->\n')
rep('<!-- 8. 核心 -->', '<!-- ====== 测验 ====== -->', P7 + '<!-- ====== 测验 ====== -->')
rep('<!-- 21. FAQ -->', '</div><!-- slide-viewport -->', FAQ)
rep('<script>\n    window.GUOXUE_COURSE_ID', '</script>', QUIZ)

io.open(P, 'w', encoding='utf-8').write(s)
print('done', len(s))
