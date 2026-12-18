/* =============================================================
 * 国学课堂 — 学科门类清单 (Subject Catalog)
 * -------------------------------------------------------------
 * 用途:首页 index.html 读取此文件渲染侧栏分类导航
 *
 * 字段说明:
 *   key         唯一标识(小写字母 + 数字 + 连字符)
 *   label       显示名称(纯文本,不含图标)
 *   num         门类序号
 *   description 一句话介绍(可空)
 *   status      'ready' = 门类下已有上线课程 / 'coming' = 门类暂未上线
 *   order       排序权重(数字越小越靠前)
 * ============================================================= */
window.GUOXUE_CATEGORIES = [
    {
        key: 'daolun',
        label: '导论',
        num: '01',
        description: '《论语》总述 · 走近孔子',
        status: 'ready',
        order: 1
    },
    {
        key: 'xueer',
        label: '学而',
        num: '02',
        description: '《论语·学而篇》各章精讲',
        status: 'ready',
        order: 2
    },
    {
        key: 'weizheng',
        label: '为政',
        num: '03',
        description: '《论语·为政篇》各章精讲',
        status: 'ready',
        order: 3
    },
    {
        key: 'bayi',
        label: '八佾',
        num: '04',
        description: '《论语·八佾篇》各章精讲',
        status: 'ready',
        order: 4
    },
    {
        key: 'liren',
        label: '里仁',
        num: '05',
        description: '《论语·里仁篇》各章精讲',
        status: 'ready',
        order: 5
    },
    {
        key: 'gongyechang',
        label: '公冶长',
        num: '06',
        description: '《论语·公冶长篇》各章精讲',
        status: 'ready',
        order: 6
    },
    {
        key: 'yongye',
        label: '雍也',
        num: '07',
        description: '《论语·雍也篇》各章精讲',
        status: 'ready',
        order: 7
    },
    {
        key: 'shuer',
        label: '述而',
        num: '08',
        description: '《论语·述而篇》各章精讲',
        status: 'ready',
        order: 8
    },
    {
        key: 'taibo',
        label: '泰伯',
        num: '09',
        description: '《论语·泰伯篇》各章精讲',
        status: 'ready',
        order: 9
    },
    {
        key: 'zihan',
        label: '子罕',
        num: '10',
        description: '《论语·子罕篇》各章精讲',
        status: 'ready',
        order: 10
    },
    {
        key: 'xiangdang',
        label: '乡党',
        num: '11',
        description: '《论语·乡党篇》各章精讲',
        status: 'ready',
        order: 11
    },
    {
        key: 'xianjin',
        label: '先进',
        num: '12',
        description: '《论语·先进篇》各章精讲',
        status: 'ready',
        order: 12
    },
    {
        key: 'yanyuan',
        label: '颜渊',
        num: '13',
        description: '《论语·颜渊篇》各章精讲',
        status: 'ready',
        order: 13
    },
    {
        key: 'zilu',
        label: '子路',
        num: '14',
        description: '《论语·子路篇》各章精讲',
        status: 'ready',
        order: 14
    },
    {
        key: 'xianwen',
        label: '宪问',
        num: '15',
        description: '《论语·宪问篇》各章精讲',
        status: 'ready',
        order: 15
    },
    {
        key: 'weilinggong',
        label: '卫灵公',
        num: '16',
        description: '《论语·卫灵公篇》各章精讲',
        status: 'ready',
        order: 16
    },
    {
        key: 'jishi',
        label: '季氏',
        num: '17',
        description: '《论语·季氏篇》各章精讲',
        status: 'ready',
        order: 17
    },
    {
        key: 'yanghuo',
        label: '阳货',
        num: '18',
        description: '《论语·阳货篇》各章精讲',
        status: 'ready',
        order: 18
    },
    {
        key: 'weizi',
        label: '微子',
        num: '19',
        description: '《论语·微子篇》各章精讲',
        status: 'ready',
        order: 19
    },
    {
        key: 'zhangz',
        label: '子张',
        num: '20',
        description: '《论语·子张篇》各章精讲',
        status: 'ready',
        order: 20
    },
    {
        key: 'yaoyue',
        label: '尧曰',
        num: '21',
        description: '《论语·尧曰篇》各章精讲',
        status: 'ready',
        order: 21
    },
    {
        key: 'mengxue',
        label: '蒙学',
        num: '22',
        description: '蒙学经典 · 三字经 · 百家姓 · 千字文',
        status: 'ready',
        order: 22
    },
    {
        key: 'sanzijing',
        label: '三字经课堂',
        num: '23',
        description: '《三字经》逐句精讲 · 独立课堂',
        status: 'ready',
        order: 23
    },
    {
        key: 'dizigui',
        label: '弟子规课堂',
        num: '24',
        description: '《弟子规》逐句精讲 · 先做人后学文',
        status: 'ready',
        order: 24
    }    ,
    {
        key: 'qinren',
        label: '亲仁课堂',
        num: '25',
        description: '《弟子规·亲仁》逐句精讲 · 先识人再择友',
        status: 'ready',
        order: 25
    }    ,
    {
        key: 'yulixuewen',
        label: '余力学文课堂',
        num: '26',
        description: '《弟子规·余力学文》逐句精讲 · 学与做两条腿',
        status: 'ready',
        order: 26
    }    ,
    {
        key: 'liwengduiyun',
        label: '笠翁对韵课堂',
        num: '27',
        description: '《笠翁对韵》三十韵精讲 · 学对仗、练语感',
        status: 'ready',
        order: 27
    },
    {
        key: 'zengguangxianwen',
        label: '增广贤文课堂',
        num: '28',
        description: '《增广贤文》逐句精讲 · 读了《增广》会说话',
        status: 'ready',
        order: 28
    },
    {
        key: 'qianjiashi',
        label: '千家诗课堂',
        num: '29',
        description: '《千家诗》名句精讲 · 一句记一人',
        status: 'ready',
        order: 29
    },
    {
        key: 'siji',
        label: '四季诗课堂',
        num: '30',
        description: '春夏秋冬 · 一季一组 · 读诗认时节',
        status: 'ready',
        order: 30
    },
    {
        key: 'qianziwen',
        label: '千字文课堂',
        num: '31',
        description: '《千字文》逐段精讲 · 一千个字写尽天下',
        status: 'ready',
        order: 31
    },
    {
        key: 'baijiaxing',
        label: '百家姓课堂',
        num: '32',
        description: '《百家姓》识姓启蒙 · 五百六十八个姓',
        status: 'ready',
        order: 32
    },
    {
        key: 'shenglvqimeng',
        label: '声律启蒙课堂',
        num: '33',
        description: '《声律启蒙》逐韵精讲 · 云对雨，雪对风',
        status: 'ready',
        order: 33
    },
    {
        key: 'longwenbianying',
        label: '龙文鞭影课堂',
        num: '34',
        description: '《龙文鞭影》四字韵语 · 一卷故事一部典故库',
        status: 'ready',
        order: 34
    }
];
