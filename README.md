# beeeeen.github.io

我的專案作品集，網址 **<https://beeeeen.github.io>**。

以 [Astro](https://astro.build) 建置的靜態網站，輸出純 HTML／CSS，**不含任何執行期 JavaScript 框架**。
推送到 `master` 後由 GitHub Actions 自動建置並部署到 GitHub Pages。

---

## 開發

```bash
npm install     # 安裝相依套件
npm run dev     # 開發伺服器 → http://localhost:4321
npm run build   # 型別檢查 + 建置到 dist/
npm run preview # 在本機預覽 dist/ 的建置結果
```

`npm run build` 會先跑 `astro check`（型別與模板檢查），檢查沒過就不會產出，
所以壞掉的東西不會被部署上去。

## 專案結構

```
src/
├── data/
│   ├── site.ts          # 姓名、標語、社群連結 —— 改個人資料只要動這裡
│   └── projects.ts      # 所有專案內容 —— 網站的唯一資料來源
├── layouts/
│   └── BaseLayout.astro # <head>、SEO meta、OG、JSON-LD、主題防閃爍腳本
├── components/
│   ├── Header.astro
│   ├── Footer.astro
│   ├── ProjectCard.astro
│   ├── StatusBadge.astro
│   └── ThemeToggle.astro
├── pages/
│   ├── index.astro              # 首頁
│   ├── projects/[slug].astro    # 由 projects.ts 自動生成每個專案頁
│   └── 404.astro
├── styles/
│   └── global.css       # 設計 token（深淺配色）、reset、共用元件
└── utils/
    └── text.ts

public/                  # 原樣複製到網站根目錄
design/                  # OG 分享圖的原始 SVG 與產生腳本
```

## 新增一個專案

只要改 [`src/data/projects.ts`](src/data/projects.ts) 一個檔案，加一筆物件進去，
`/projects/<slug>/` 頁面、首頁卡片、sitemap 全部會自動生成。

```ts
{
  slug: 'my-project',          // → /projects/my-project/
  name: 'My Project',
  tagline: '一句話講完這是什麼',
  summary: '兩到三句。會出現在卡片和詳細頁的開頭。',
  body: ['第一段。', '第二段。'],
  metrics: [{ value: '42', label: '某個數字' }],
  stack: ['TypeScript', 'Go'],
  status: 'building',          // live | building | paused | archived
  period: '2026',
  repo: 'https://github.com/...',   // 選填 —— repo 是 private 就整個省略
  demo: { url: '...', label: '看實際成果' },  // 選填
  featured: true,
}
```

### 兩個刻意的設計

**`repo` 和 `demo` 是選填的。** repo 還是 private 就不要填 —— 沒有連結的卡片沒問題，
連過去是 404 的卡片才有問題。

**`status` 是必填而且會顯示在每張卡片上。** 寫「開發中」不會損失什麼；
被人發現把「開發中」講成「已上線」才會。

## 重新產生 OG 分享圖

分享圖是 commit 進 repo 的，所以一般建置和 CI 都不需要裝 `sharp`。
只有在改了設計時才要重跑：

```bash
npm install --no-save sharp
node design/make-og.mjs
```

## 部署

推到 `master` 就會觸發 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)：
安裝相依套件 → `npm run build` → 上傳 `dist/` → 部署到 Pages。

> [!IMPORTANT]
> repo 設定的 **Settings → Pages → Build and deployment → Source** 必須設為
> **GitHub Actions**（不是 "Deploy from a branch"），否則這個工作流程不會生效。
