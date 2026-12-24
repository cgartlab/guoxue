// tests/homepage.spec.js
// Playwright E2E tests for homepage v3 (static sidebar + series cover + mobile numstrip)
// Current structure facts:
//   - 1413 lessons (num 01..1413, all status:'ready') in lessons-manifest.js
//   - 34 categories (…/liwengduiyun/zengguangxianwen/qianjiashi/siji/shenglvqimeng/longwenbianying, num 01..34, all ready)
//   - Sidebar rendered by homepage.js: 34 groups, collapsed sub-navs, filter + reset links
//   - Mobile (<771px): sidebar hidden, top numstrip visible (flat sorted chips, 1413 in total)
// Run: npx playwright test tests/homepage.spec.js --workers=1

const { test, expect } = require('@playwright/test');
const path = require('path');
const http = require('http');
const fs = require('fs');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const INDEX_PATH = path.join(PROJECT_ROOT, 'index.html');
const PORT = 7940;

let server;

test.beforeAll(() => {
  const mime = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.ico': 'image/x-icon'
  };
  server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    let filePath = path.join(PROJECT_ROOT, url.pathname);
    if (url.pathname === '/') filePath = INDEX_PATH;
    const ext = path.extname(filePath);
    const contentType = mime[ext] || 'application/octet-stream';
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end('Not found');
      } else {
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
      }
    });
  });
  server.listen(PORT);
});

test.afterAll(() => {
  server && server.close();
});

// ===== 桌面端测试 (1470x910) =====
test.describe('Desktop (1470x910)', () => {
  test.use({ viewport: { width: 1470, height: 910 } });

  test('two-column layout with series cover renders', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/`);

    // Sidebar visible (default expanded on desktop, no off-canvas)
    await expect(page.locator('.home-sidebar')).toBeVisible();

    // Main content visible
    await expect(page.locator('.home-content')).toBeVisible();

    // Series cover visible
    const seriesCover = page.locator('.series-cover');
    await expect(seriesCover).toBeVisible();
    await expect(seriesCover.locator('.series-cover__title')).toContainText('系列课程总览');

    // No right aside
    await expect(page.locator('.home-aside')).toHaveCount(0);
  });

  test('top nav shows simple brand and about link without menu/drawer toggles', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/`);

    // 首页导航条使用 ds-navbar--simple,仅含品牌 + "关于本站"
    const brand = page.locator('.ds-btn-nav--brand');
    await expect(brand).toHaveText('国学课堂');

    const aboutLink = page.locator('.ds-navbar__inner a[href="about.html"]');
    await expect(aboutLink).toHaveText('关于本站');

    // 首页无菜单/抽屉切换按钮
    await expect(page.locator('#menu-toggle')).toHaveCount(0);
    await expect(page.locator('#drawer-toggle')).toHaveCount(0);
  });

  test('sidebar renders 34 ready categories (default collapsed)', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/`);

    // 34 category groups
    const groups = page.locator('.home-sidebar__group');
    await expect(groups).toHaveCount(34);

    // 34 category headers
    const headers = page.locator('.home-sidebar__category-header');
    await expect(headers).toHaveCount(34);

    // Header numbers 01..34 in order
    const iconTexts = await page.locator('.home-sidebar__category-icon').allTextContents();
    expect(iconTexts).toEqual(['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34']);

    // Header labels in order: 导论/学而/为政/八佾/里仁/公冶长/雍也/述而/泰伯/子罕/乡党/先进/颜渊/子路/宪问/卫灵公/蒙学
    const labelTexts = await page.locator('.home-sidebar__category-label').allTextContents();
    expect(labelTexts).toEqual(['导论', '学而', '为政', '八佾', '里仁', '公冶长', '雍也', '述而', '泰伯', '子罕', '乡党', '先进', '颜渊', '子路', '宪问', '卫灵公', '季氏', '阳货', '微子', '子张', '尧曰', '蒙学', '三字经课堂', '弟子规课堂', '亲仁课堂', '余力学文课堂', '笠翁对韵课堂', '增广贤文课堂', '千家诗课堂', '四季诗课堂', '千字文课堂', '百家姓课堂', '声律启蒙课堂', '龙文鞭影课堂']);

    // Sub-navs (non-all) hidden by default
    const subNavs = page.locator('.home-sidebar__nav:not(.home-sidebar__nav--all)');
    await expect(subNavs).toHaveCount(34);
    for (let i = 0; i < await subNavs.count(); i++) {
      const isHidden = await subNavs.nth(i).evaluate(el => el.hasAttribute('hidden'));
      expect(isHidden).toBe(true);
    }

    // Per-category filter links: 34
    await expect(page.locator('.home-sidebar__link--filter')).toHaveCount(34);

    // Course sub-links: 1413 (one per ready lesson)
    await expect(page.locator('.home-sidebar__link--sub')).toHaveCount(1413);

    // "全部课程" reset link visible
    const allLink = page.locator('.home-sidebar__nav--all .home-sidebar__link');
    await expect(allLink).toBeVisible();
    await expect(allLink).toContainText('全部课程');
  });

  test('search box renders with placeholder', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/`);

    const searchInput = page.locator('#sidebar-search');
    await expect(searchInput).toBeVisible();
    await expect(searchInput).toHaveAttribute('placeholder', '搜索课程…');
  });

  test('lesson cards render correctly (1413 ready lessons)', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/`);

    const cards = page.locator('#lesson-cards .ds-lesson-card');
    await expect(cards).toHaveCount(1413);

    const firstCard = cards.first();
    await expect(firstCard.locator('.lesson-title')).toContainText('论语');
    await expect(firstCard.locator('.lesson-num')).toBeVisible();
    await expect(firstCard.locator('.lesson-num')).toHaveText('01');

    // 每张卡都必须带可点链接：manifest 条目漏 path 会让 href 为空，点不进去
    const hrefs = await cards.evaluateAll(els => els.map(el => el.getAttribute('href') || ''));
    const badLinks = hrefs.filter(h => !h.startsWith('lessons/'));
    expect(badLinks).toEqual([]);
  });

  test('series cover stats show correct counts (1413/0/34)', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/`);

    const values = page.locator('.series-stat__value');
    await expect(values).toHaveCount(3); // 已上线 / 筹备中 / 学科门类
    const vals = await values.allTextContents();
    expect(vals[0]).toBe('1413'); // 已上线
    expect(vals[1]).toBe('0');  // 筹备中
    expect(vals[2]).toBe('34'); // 学科门类

    // 简介文案末尾的「共 N 课」必须与统计栏一致（曾手写 1011 漏改，与 1021 打架）
    const totalText = (await page.locator('#series-cover-total').innerText()).trim();
    expect(totalText).toBe('共 ' + vals[0] + ' 课');
  });
});

// ===== 平板测试 (780x1024) =====
test.describe('Tablet (780x1024)', () => {
  test.use({ viewport: { width: 780, height: 1024 } });

  test('sidebar visible, 1413 lesson cards', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/`);

    await expect(page.locator('.home-sidebar')).toBeVisible();
    const cards = page.locator('#lesson-cards .ds-lesson-card');
    await expect(cards).toHaveCount(1413);
  });
});

// ===== 移动端测试 (375x812) =====
test.describe('Mobile (375x812)', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('sidebar hidden, numstrip visible with 1413 chips and horizontal scroll', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/`);

    // No menu/drawer toggles on homepage
    await expect(page.locator('#menu-toggle')).toHaveCount(0);
    await expect(page.locator('#drawer-toggle')).toHaveCount(0);

    // Sidebar hidden on mobile (<780px, display:none)
    await expect(page.locator('.home-sidebar')).toBeHidden();

    // 顶部序号条可见
    const numstrip = page.locator('#home-numstrip');
    await expect(numstrip).toBeVisible();

    // 按门类分组：34 组
    const groups = page.locator('.home-numstrip__group');
    await expect(groups).toHaveCount(34);

    // 门类标签顺序：导论/学而/为政/八佾/里仁/公冶长/雍也/述而/泰伯/子罕/乡党/先进/颜渊/子路/宪问/卫灵公/蒙学
    const labels = await page.locator('.home-numstrip__label').allTextContents();
    expect(labels).toEqual(['导论', '学而', '为政', '八佾', '里仁', '公冶长', '雍也', '述而', '泰伯', '子罕', '乡党', '先进', '颜渊', '子路', '宪问', '卫灵公', '季氏', '阳货', '微子', '子张', '尧曰', '蒙学', '三字经课堂', '弟子规课堂', '亲仁课堂', '余力学文课堂', '笠翁对韵课堂', '增广贤文课堂', '千家诗课堂', '四季诗课堂', '千字文课堂', '百家姓课堂', '声律启蒙课堂', '龙文鞭影课堂']);

    // 组内 chip 数：导论=2、学而=16、为政=24、八佾=26、里仁=26、公冶长=28、雍也=30、述而=20、泰伯=21、子罕=30、乡党=26、先进=25、颜渊=23、子路=30、宪问=46、卫灵公=41、季氏=14、阳货=22、微子=10、子张=24、尧曰=8、蒙学=1、三字经课堂=47、弟子规课堂=39、亲仁课堂=2、余力学文课堂=6、笠翁对韵课堂=247、增广贤文课堂=153、千家诗课堂=1、四季诗课堂=68、千字文课堂=34、百家姓课堂=36、声律启蒙课堂=181、龙文鞭影课堂=106（合计 1413）
    const expectedChipCounts = [2, 16, 24, 26, 26, 28, 30, 20, 21, 30, 26, 25, 23, 30, 46, 41, 14, 22, 10, 24, 8, 1, 47, 39, 2, 6, 247, 153, 1, 68, 34, 36, 181, 106];
    for (let i = 0; i < expectedChipCounts.length; i++) {
      await expect(groups.nth(i).locator('.home-numstrip__chip')).toHaveCount(expectedChipCounts[i]);
    }

    // 全部 1413 个序号 chip，按门类顺序排列
    const chips = page.locator('.home-numstrip__chip');
    await expect(chips).toHaveCount(1413);
    // 首组「导论」首项 = 01；末组「龙文鞭影课堂」末项 = 1413
    await expect(chips.first()).toHaveText('01');
    await expect(chips.last()).toHaveText('1413');

    // 横向可滑动
    const overflowX = await numstrip.evaluate(el => getComputedStyle(el).overflowX);
    expect(['auto', 'scroll']).toContain(overflowX);

    // 第一个 chip 指向第 01 课
    await expect(chips.first()).toHaveAttribute('href', 'lessons/01-lunyu/index.html');
    await expect(chips.first()).toHaveAttribute('aria-label', /01/);
  });
});

// ===== 交互测试 =====
test.describe('Interactions', () => {
  test.use({ viewport: { width: 1470, height: 910 } });

  test('sidebar search filters sidebar links', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/`);

    // 先展开所有门类,让链接可以被命中
    const allLink = page.locator('.home-sidebar__nav--all .home-sidebar__link');
    await allLink.click({ noWaitAfter: true });

    const searchInput = page.locator('#sidebar-search');
    await searchInput.fill('三字经');

    // 命中: 蒙学门类描述行 + 《三字经》课程行
    const hit = page.locator('.home-sidebar__link').filter({ hasText: '三字经' }).first();
    await expect(hit).toBeVisible();

    // 未命中: 学而门类下的课程被隐藏
    const miss = page.locator('.home-sidebar__link').filter({ hasText: '温良恭俭让' }).first();
    await expect(miss).toBeHidden();
  });

  test('click category header expands/collapses sub-items', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/`);

    const xueerHeader = page.locator('.home-sidebar__category-header').filter({ hasText: '学而' }).first();
    const xueerNav = page.locator('.home-sidebar__nav[data-subject-group="xueer"]');

    // Initially hidden
    expect(await xueerNav.evaluate(el => el.hasAttribute('hidden'))).toBe(true);

    // Click to expand
    await xueerHeader.click();
    expect(await xueerNav.evaluate(el => el.hasAttribute('hidden'))).toBe(false);
    expect(await xueerHeader.evaluate(el => el.classList.contains('is-expanded'))).toBe(true);

    // Click to collapse
    await xueerHeader.click();
    expect(await xueerNav.evaluate(el => el.hasAttribute('hidden'))).toBe(true);
    expect(await xueerHeader.evaluate(el => el.classList.contains('is-expanded'))).toBe(false);
  });

  test('click on ready category filters cards', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/`);

    // 展开 八佾 门类
    const bayiHeader = page.locator('.home-sidebar__category-header').filter({ hasText: '八佾' }).first();
    await bayiHeader.click();

    // 点击门类描述行触发过滤
    const bayiFilter = page.locator('.home-sidebar__link--filter').filter({ hasText: '八佾' }).first();
    await bayiFilter.click({ noWaitAfter: true });

    await expect(page.locator('#filter-title')).toContainText('八佾');

    // 八佾门类已有 26 门 ready 课程
    const cards = page.locator('#lesson-cards .ds-lesson-card');
    await expect(cards).toHaveCount(26);
    await expect(page.locator('#lesson-cards')).toBeVisible();
  });

  test('click "全部课程" resets to all', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/`);

    // 先过滤到 蒙学(1 门)
    const mengxueHeader = page.locator('.home-sidebar__category-header').filter({ hasText: '蒙学' }).first();
    await mengxueHeader.click();
    const mengxueFilter = page.locator('.home-sidebar__link--filter').filter({ hasText: '蒙学' }).first();
    await mengxueFilter.click({ noWaitAfter: true });
    await expect(page.locator('#lesson-cards .ds-lesson-card')).toHaveCount(1);

    // 点「全部课程」重置
    const allLink = page.locator('.home-sidebar__nav--all .home-sidebar__link');
    await allLink.click({ noWaitAfter: true });

    await expect(page.locator('#lesson-cards .ds-lesson-card')).toHaveCount(1413);
    await expect(page.locator('#filter-title')).toContainText('全部课程');
  });
});

// ===== 回归测试 =====
test.describe('Regression', () => {
  test.use({ viewport: { width: 1470, height: 910 } });

  test('about.html still works', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/about.html`);

    // About page should not use home-wrapper
    const hasHomeWrapper = await page.evaluate(() =>
      document.querySelector('.home-wrapper') !== null
    );
    expect(hasHomeWrapper).toBe(false);

    const title = page.locator('h1');
    await expect(title).toBeVisible();
    await expect(title).toContainText('关于本站');
  });

  test('zengguangxianwen.html 目录页可用', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/zengguangxianwen.html`, { waitUntil: 'domcontentloaded' });

    await expect(page.locator('.zgw-layer')).toHaveCount(7);
    await expect(page.locator('.zgw-card')).toHaveCount(153);
    await expect(page.locator('.zgw-hero__title')).toContainText('五层复习目录');

    // 点第一张卡能进课件
    await page.locator('.zgw-card').first().click();
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('.slide-viewport')).toBeVisible();
  });

  test('siji.html 目录页可用', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/siji.html`, { waitUntil: 'domcontentloaded' });

    await expect(page.locator('.siji-layer')).toHaveCount(4);
    await expect(page.locator('.siji-card')).toHaveCount(68);
    await expect(page.locator('.siji-hero__title')).toContainText('四卷复习目录');

    // 点第一张卡能进课件
    await page.locator('.siji-card').first().click();
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('.slide-viewport')).toBeVisible();
  });

  test('liwengduiyun.html 目录页可用', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/liwengduiyun.html`, { waitUntil: 'domcontentloaded' });

    await expect(page.locator('.lyd-layer')).toHaveCount(6);
    await expect(page.locator('.lyd-card')).toHaveCount(247);
    await expect(page.locator('.lyd-hero__title')).toContainText('六段复习目录');

    // 点第一张卡能进课件
    await page.locator('.lyd-card').first().click();
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('.slide-viewport')).toBeVisible();
  });

  test('shenglvqimeng.html 目录页可用', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/shenglvqimeng.html`, { waitUntil: 'domcontentloaded' });

    await expect(page.locator('.lyd-layer')).toHaveCount(7);
    await expect(page.locator('.lyd-card')).toHaveCount(181);
    await expect(page.locator('.lyd-hero__title')).toContainText('七段复习目录');

    // 点第一张卡能进课件
    await page.locator('.lyd-card').first().click();
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('.slide-viewport')).toBeVisible();
  });

  test('dizigui.html 目录页可用', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/dizigui.html`, { waitUntil: 'domcontentloaded' });

    await expect(page.locator('.dzg-layer')).toHaveCount(8);
    await expect(page.locator('.dzg-card')).toHaveCount(47);
    await expect(page.locator('.dzg-hero__title')).toContainText('七门复习目录');

    // 点第一张卡能进课件
    await page.locator('.dzg-card').first().click();
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('.slide-viewport')).toBeVisible();
  });

  test('lunyu.html 目录页可用', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/lunyu.html`, { waitUntil: 'domcontentloaded' });

    await expect(page.locator('.lyu-layer')).toHaveCount(21);
    await expect(page.locator('.lyu-card')).toHaveCount(492);
    await expect(page.locator('.lyu-hero__title')).toContainText('二十篇复习目录');

    // 点第一张卡能进课件
    await page.locator('.lyu-card').first().click();
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('.slide-viewport')).toBeVisible();
  });

  test('qianziwen.html 目录页可用', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/qianziwen.html`, { waitUntil: 'domcontentloaded' });

    await expect(page.locator('.lyu-layer')).toHaveCount(6);
    await expect(page.locator('.lyu-card')).toHaveCount(34);
    await expect(page.locator('.lyu-hero__title')).toContainText('千字文总目录');

    // 点第一张卡能进课件
    await page.locator('.lyu-card').first().click();
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('.slide-viewport')).toBeVisible();
  });

  test('sanzijing.html 目录页可用', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/sanzijing.html`, { waitUntil: 'domcontentloaded' });

    await expect(page.locator('.szj-layer')).toHaveCount(6);
    await expect(page.locator('.szj-card')).toHaveCount(47);
    await expect(page.locator('.szj-hero__title')).toContainText('六段复习目录');

    // 点第一张卡能进课件
    await page.locator('.szj-card').first().click();
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('.slide-viewport')).toBeVisible();
  });

  test('lesson page still works', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/lessons/01-lunyu/index.html`, { waitUntil: 'domcontentloaded' });

    const hasHomeWrapper = await page.evaluate(() =>
      document.querySelector('.home-wrapper') !== null
    );
    expect(hasHomeWrapper).toBe(false);

    const slideViewport = page.locator('.slide-viewport');
    await expect(slideViewport).toBeVisible();
  });

  test('404.html still works', async ({ page }) => {
    await page.goto(`http://localhost:${PORT}/404.html`);

    const title = await page.title();
    expect(title).toMatch(/404|页面不存在/i);

    const heading = page.locator('h1');
    await expect(heading).toContainText('抱歉，这个页面不存在');

    const fourOhFour = page.locator('text=/^404$/');
    await expect(fourOhFour).toBeVisible();
  });
});