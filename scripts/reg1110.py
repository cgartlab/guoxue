# -*- coding: utf-8 -*-
"""第1110课上线前的四处登记：manifest / index 计数 / sitemap / tests。"""
import io

# 1) lessons-manifest.js 追加
p = 'assets/js/lessons-manifest.js'
s = io.open(p, encoding='utf-8').read()
entry = """    {
        id: '1110-xi-qu-sang-gui',
        num: '1110',
        title: '百家姓 · 郤璩桑桂',
        subtitle: '百家姓课堂 · 第二十课 · 郤璩桑桂 濮牛寿通 边扈燕冀 郏浦尚农',
        path: 'lessons/1110-xi-qu-sang-gui/index.html',
        grade: '小学中高年级',
        description: '《百家姓》第二十课（百家姓课堂第二十课）：开篇十六姓「郤璩桑桂，濮牛寿通。边扈燕冀，郏浦尚农」逐句讲来历。「郤」读 xì（与「隙」同音，不是「却」）、「璩」读 qú（与「渠」同音）、「濮」读 pú、「燕」作姓读 yān、「郏」读 jiá、「扈」读 hù。这一课不添新路，只把最粗的一条「以国、以邑为氏」走一遍：郤（晋大夫食采于郤）、冀（晋郤芮食采于冀，其子冀缺即郤缺）、郏（周定鼎郏鄏）、浦（齐大夫食采于浦）以邑；燕（周封召公奭于燕）、扈（夏有扈氏，战于甘）、濮（古百濮）以国；桑（少昊居穷桑，桑弘羊）、牛（宋司寇牛父，牛僧孺）、寿（吴王寿梦）、边（宋公子城字子边）、尚（齐太公姜尚）、农（神农氏之后）以名以字；璩（卫蘧伯玉之后，一说玉环）、桂（秦博士桂贞，一说炅改桂）、通（巴国通邑）来源各异。四个故事：郤克灭此朝食、牛弘只说「作脯」、召公甘棠树下听政、姜尚渭水直钩。落点：一个姓，就是一片土地。配套十道互动测验。',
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
assert '共 1109 课' in s
s = s.replace('共 1109 课', '共 1110 课')
io.open(p, 'w', encoding='utf-8').write(s)
print('index ok')

# 3) sitemap
p = 'sitemap.xml'
s = io.open(p, encoding='utf-8').read()
add = """  <url>
    <loc>https://guoxue.8023laozhanshi.cc/lessons/1110-xi-qu-sang-gui/index.html</loc>
    <lastmod>2026-12-05</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>"""
assert s.count('</urlset>') == 1
s = s.replace('</urlset>', add)
io.open(p, 'w', encoding='utf-8').write(s)
print('sitemap ok')

# 4) tests
p = 'tests/homepage.spec.js'
s = io.open(p, encoding='utf-8').read()
s = s.replace('1109 lessons (num 01..1109', '1110 lessons (num 01..1110')
s = s.replace('1109 in total', '1110 in total')
s = s.replace('Course sub-links: 1109', 'Course sub-links: 1110')
s = s.replace("toHaveCount(1109)", "toHaveCount(1110)")
s = s.replace('lesson cards render correctly (1109 ready lessons)', 'lesson cards render correctly (1110 ready lessons)')
s = s.replace('series cover stats show correct counts (1109/0/32)', 'series cover stats show correct counts (1110/0/32)')
s = s.replace("expect(vals[0]).toBe('1109')", "expect(vals[0]).toBe('1110')")
s = s.replace('sidebar visible, 1109 lesson cards', 'sidebar visible, 1110 lesson cards')
s = s.replace('numstrip visible with 1109 chips', 'numstrip visible with 1110 chips')
s = s.replace('百家姓课堂=19（合计 1109）', '百家姓课堂=20（合计 1110）')
s = s.replace('全部 1109 个序号 chip', '全部 1110 个序号 chip')
s = s.replace('末组「百家姓课堂」末项 = 1109', '末组「百家姓课堂」末项 = 1110')
s = s.replace("toHaveText('1109')", "toHaveText('1110')")
io.open(p, 'w', encoding='utf-8').write(s)
print('tests ok', s.count('1109'))
