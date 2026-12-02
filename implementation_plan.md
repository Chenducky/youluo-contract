# 實作計畫 (Implementation Plan)：幽羅契約遊戲形象官網

> 依據：`PRD.md`
> 階段：Phase 1 企劃（本文件為規劃工件，**尚未建立任何 HTML 程式碼**）
> 架構：4 個獨立 HTML ＋ 單一外部 `style.css` ＋ 單一外部 `script.js`，無任何前端框架

---

## 1. 專案檔案目錄結構樹

```
youluo-contract/
├── index.html          # 首頁：Hero、核心特色、精選鬼怪、CTA
├── story.html          # 世界觀：故事、主角、鬼怪圖鑑、時間軸
├── gameplay.html       # 玩法：循環、職業、聯機、血脈養成、FAQ
├── contact.html        # 聯絡：試玩候補表單、開發者資訊
├── style.css           # 全站共用樣式
├── script.js           # 全站共用原生 JS
├── PRD.md              # 需求文件
├── implementation_plan.md
├── README.md           # 專案簡介（選配）
└── img/
    ├── hero-forest.webp
    ├── banner-mansion.webp
    ├── protagonist.webp
    ├── ghost-pontianak.webp
    ├── ghost-harimau.webp
    ├── ghost-krasue.webp
    ├── ghost-toyol.webp
    ├── class-swordsman.webp
    ├── class-mage.webp
    ├── class-archer.webp
    ├── class-heavy.webp
    ├── class-summoner.webp
    └── og-cover.webp
```

**確認事項：** 目錄中**沒有** `package.json`、`node_modules/`、`src/`、`.jsx`、`.vue` 或任何前端框架與建置工具檔案。

---

## 2. 全站色彩計畫與 `style.css` 規劃

### 2.1 `:root` CSS 變數

```css
:root {
  /* 色彩 */
  --bg: #14110F;
  --card: #1F1A17;
  --border: #3A322B;
  --primary: #3FD1A5;
  --accent: #C8452D;
  --gold: #E0B25A;
  --text: #EDE6D8;
  --muted: #A39A8C;

  /* 字體 */
  --font-title: "Noto Serif TC", serif;
  --font-body: "Noto Sans TC", sans-serif;
  --font-pixel: "Press Start 2P", monospace;

  /* 版面 */
  --max-width: 1100px;
  --radius: 4px;
  --glow: 0 0 18px rgba(63, 209, 165, 0.35);
}
```

### 2.2 樣式檔結構（依序）
1. Google Fonts 引入與 `:root` 變數
2. Reset 與基礎排版（body、標題、連結、圖片）
3. 共用元件：導覽列、按鈕、卡片、頁尾
4. 各頁專屬區塊：Hero、特色卡片、鬼怪網格、職業網格、時間軸、FAQ、表單
5. 互動與動效：懸停發光、淡入、背景顆粒紋理（透明度 ≤ 8%）
6. RWD 媒體查詢
7. `prefers-reduced-motion` 降級

### 2.3 RWD 斷點規劃

| 斷點 | 寬度 | 行為 |
|---|---|---|
| 桌機 | ≥ 1024px | 特色卡片 3 欄、鬼怪卡片 4 欄、職業卡片 5 欄（或 3+2） |
| 平板 | 769～1023px | 特色卡片 3 欄、鬼怪卡片 2 欄、職業卡片 3 欄 |
| 手機 | ≤ 768px | 所有卡片單欄、導覽列收合為漢堡選單、Hero 文字縮小 |

---

## 3. 4 個分頁的區塊拆解與導覽架構

### 3.1 共用導覽列（4 頁相同）

```html
<header>
  <nav>
    <a href="index.html">幽羅契約</a>
    <button id="menu-toggle">☰</button>
    <ul id="nav-menu">
      <li><a href="index.html">首頁</a></li>
      <li><a href="story.html">世界觀</a></li>
      <li><a href="gameplay.html">玩法</a></li>
      <li><a href="contact.html">聯絡</a></li>
    </ul>
  </nav>
</header>
```

- 當前頁面的 `<a>` 加上 `class="active"`。
- 所有連結使用相對路徑，不以 `/` 開頭。

### 3.2 `index.html` 區塊階層
```
<header> 導覽列
<main>
  <section id="hero">           標語、2 顆 CTA 按鈕、背景大圖
  <section id="features">       3 張特色卡片（輪迴、聯機、職業）
  <section id="intro">          遊戲一句話介紹與參考類型
  <section id="ghost-preview">  3 張精選鬼怪卡片 → story.html
  <section id="cta">            登記試玩候補大按鈕 → contact.html
<footer> 免責聲明、版權、回履歷網站連結
```

### 3.3 `story.html` 區塊階層
```
<header> 導覽列
<main>
  <section id="banner">         老宅廢墟副 Banner 與副標題
  <section id="background">     故事背景文字
  <section id="protagonist">    主角設定卡
  <section id="bestiary">       4 張鬼怪圖鑑卡片
  <section id="timeline">       4 個節點時間軸
  <section id="folklore-note">  民俗改編說明
<footer>
```

### 3.4 `gameplay.html` 區塊階層
```
<header> 導覽列
<main>
  <section id="loop">           4 步驟玩法循環
  <section id="classes">        5 張職業卡片
  <section id="multiplayer">    單機與聯機說明
  <section id="bloodline">      血脈養成系統
  <section id="faq">            FAQ 摺疊區塊（≥ 4 題）
<footer>
```

### 3.5 `contact.html` 區塊階層
```
<header> 導覽列
<main>
  <section id="signup">         試玩候補表單
  <section id="developer">      開發者資訊與示範信箱（純文字）
  <section id="feedback">       回饋說明
<footer>
```

### 3.6 `script.js` 基礎規劃
- **導覽選單：** 監聽 `#menu-toggle` 點擊，切換 `#nav-menu` 的 `open` class；點選連結後自動收合。
- **FAQ 摺疊：** 監聽 `.faq-question` 點擊，切換對應 `.faq-answer` 的顯示狀態，並更新 `aria-expanded`。
- **表單驗證：** 攔截 `submit`，檢查暱稱、Email 格式、隱私同意勾選；通過後顯示「已收到候補登記（示範）」並清空表單，不實際傳送資料。
- **擴充預留：** 檔案底部保留 `// TODO: Phase 2 互動擴充區` 註解區塊，並以 `DOMContentLoaded` 包裝初始化函式。
- 各函式需先檢查元素是否存在，避免在沒有該元素的頁面報錯。

---

## 4. 專屬圖片素材清單

| 檔名 | 畫面描述 | 長寬比 | 使用頁面 |
|---|---|---|---|
| `hero-forest.webp` | 夜間東南亞叢林，遠處飄浮鬼火，主角剪影持燈走入畫面 | 16:9 | index |
| `banner-mansion.webp` | 荒廢的守契家老宅，月光與藤蔓，窗內有微光 | 21:9 | story |
| `protagonist.webp` | 人鬼混血的守契家末裔立繪，半身，一側帶鬼靈光暈 | 3:4 | story |
| `ghost-pontianak.webp` | Pontianak 女鬼，白衣長髮，叢林背景 | 3:4 | index, story |
| `ghost-harimau.webp` | Harimau Jadian 虎人，半人半虎的獸化姿態 | 3:4 | index, story |
| `ghost-krasue.webp` | Krasue 飄頭女，頭顱與內臟光影漂浮於夜空 | 3:4 | index, story |
| `ghost-toyol.webp` | Toyol 童靈，小型鬼童，帶一絲詭異可愛 | 3:4 | story |
| `class-swordsman.webp` | 劍士，近戰揮砍動作 | 1:1 | gameplay |
| `class-mage.webp` | 法師，施放鬼火法術 | 1:1 | gameplay |
| `class-archer.webp` | 弓手，拉弓瞄準 | 1:1 | gameplay |
| `class-heavy.webp` | 重甲，持盾守勢姿態 | 1:1 | gameplay |
| `class-summoner.webp` | 召喚系，召喚小鬼靈協戰 | 1:1 | gameplay |
| `og-cover.webp` | 社群分享封面，標題「幽羅契約」與主視覺 | 1.91:1 | 全站 meta |

**素材規範：** 全部為作者原創或 AI 生成並自行標註；單張 ≤ 300 KB；統一像素風搭配暗色調；每張圖皆需 `alt` 文字；不使用任何既有遊戲或品牌素材。

---

## 5. 未定義細節與提問（需作者確認）

1. 遊戲正式中文名稱是否固定為「幽羅契約」？英文名稱要用 Youluo Contract 或其他？
2. 主角是否有正式名字？若無，網站內以「守契家末裔」稱呼是否可以？
3. 5 個職業各自的代表技能名稱與效果，是否已有設定？若無，要由 AI 依 PRD 擬定示範版本嗎？
4. FAQ 中「平台計畫」要如何呈現？建議寫「規劃中，尚未公布」，是否同意？
5. 圖片素材由誰產出？建議以 Blender 渲染、AI 生成或自繪三種方式擇一，請確認風格是否統一為像素風。
6. 首頁是否要加入背景音樂或音效？目前規劃為不加，以避免自動播放問題。
7. 試玩候補表單是否維持純前端示範（不實際收集資料）？預設維持。
8. 頁尾是否放回履歷網站連結 `https://chenducky.github.io/`？預設放置。

---

## 6. 下一階段 (Phase 2) 實作順序建議

1. 建立 `style.css` 與共用導覽列／頁尾，先完成 `index.html`。
2. 依序完成 `story.html`、`gameplay.html`、`contact.html`。
3. 撰寫 `script.js` 並在 4 頁引入。
4. 補齊圖片素材與 `alt` 文字，測試 RWD 與所有相對路徑連結。
5. 逐頁截圖檢查，推送 GitHub 並啟用 GitHub Pages。
