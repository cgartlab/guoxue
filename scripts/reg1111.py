# -*- coding: utf-8 -*-
"""第1111课上线前的四处登记：manifest / index 计数 / sitemap / tests。"""
import io

# 1) lessons-manifest.js 追加
p = 'assets/js/lessons-manifest.js'
s = io.open(p, encoding='utf-8').read()
entry = """    {
        id: '1111-wen-bie-zhuang-yan',
        num: '1111',
        title: '百家姓 · 温别庄晏',
        subtitle: '百家姓课堂 · 第二十一课 · 温别庄晏 柴瞿阎充 慕连茹习 宦艾鱼容',
        path: 'lessons/1111-wen-bie-zhuang-yan/index.html',
        grade: '小学中高年级',
        description: '《百家姓》第二十一课（百家姓课堂第二十一课）：开篇十六姓「温别庄晏，柴瞿阎充。慕连茹习，宦艾鱼容」逐句讲来历。「瞿」读 qú（与「渠」同音，不读 jù）、「阎」读 yán（与「炎」同音）、「茹」读 rú（与「如」同音）、「宦」读 huàn、「艾」作姓读 ài（成语「自怨自艾」才读 yì）、「别」读 bié。这一课添得姓第二十一条路「以谥为氏」：庄姓出自楚庄王之后，拿死后的「庄」字当姓。其余：温（晋郤至食采于温，温季、温峤）、晏（齐晏弱食采于晏，晏婴）、柴（齐食采于柴，一说高柴之后）、阎（周封仲奕于阎乡，阎立本）以邑；慕（鲜卑慕容氏省称，「慕二仪之德，继三光之容」）、连（齐连称之后）、鱼（宋公子目夷字子鱼）、容（黄帝时容成）以字以名；茹（柔然之后，一说茹水）、艾（夏女艾之后，一说去斤氏改艾）、习（春秋习国，习凿齿）各有来历；别、宦、充为小姓，来源不一。四个故事：晏子使楚「橘生淮南则为橘」、高柴与被砍脚的人（柴也愚）、慕容氏的一句自许、子鱼让国。落点：一个姓，就是一句评语。配套十道互动测验。',
        status: 'ready',
        duration: '约 18 分钟',
        subject: 'baijiaxing',
        tier: 'core',
        featured: false
    }
"""
marker = "\n];"
idx = s.rfind(marker)
assert idx > 0
s = s[:idx] + ",\n" + entry + "];" + s[idx + len(marker):]
io.open(p, 'w', encoding='utf-8').write(s)
print('manifest ok')

# 2) index.html 计数
p = 'index.html'
s = io.open(p, encoding='utf-8').read()
assert '共 1110 课' in s
s = s.replace('共 1110 课', '共 1111 课')
io.open(p, 'w', encoding='utf-8').write(s)
print('index ok')

# 3) sitemap
p = 'sitemap.xml'
s = io.open(p, encoding='utf-8').read()
add = """  <url>
    <loc>https://guoxue.8023laozhanshi.cc/lessons/1111-wen-bie-zhuang-yan/index.html</loc>
    <lastmod>2026-12-05</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>"""
assert s.count('</urlset>') == 1
s = s.replace('</urlset>', add)
io.open(p, 'w', encoding='utf-8').write(s)
print('sitemap ok')

# 4) tests：1110 -> 1111，百家姓组 20 -> 21
p = 'tests/homepage.spec.js'
s = io.open(p, encoding='utf-8').read()
assert s.count('1110') >= 10
s = s.replace('1110', '1111')
s = s.replace('百家姓课堂=20（合计 1111）', '百家姓课堂=21（合计 1111）')
s = s.replace('[2, 16, 24, 26, 26, 28, 30, 20, 21, 30, 26, 25, 23, 30, 46, 41, 14, 22, 10, 24, 8, 1, 47, 39, 2, 6, 247, 153, 1, 68, 34, 20]',
              '[2, 16, 24, 26, 26, 28, 30, 20, 21, 30, 26, 25, 23, 30, 46, 41, 14, 22, 10, 24, 8, 1, 47, 39, 2, 6, 247, 153, 1, 68, 34, 21]')
io.open(p, 'w', encoding='utf-8').write(s)
print('tests ok')
