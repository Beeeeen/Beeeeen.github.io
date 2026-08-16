/**
 * The project showcase.
 *
 * Everything on the site is generated from this file: the home page cards,
 * the per-project detail pages, and the sitemap. Add an entry and a page
 * appears at /projects/<slug>/ — no other file needs touching.
 *
 * Honesty rules baked into the shape of this data:
 *
 * - `repo` and `demo` are OPTIONAL. Leave them out when the repository is
 *   private. A card with no link is fine; a card linking to a 404 is not.
 * - `status` is required, and it is deliberately visible on every card.
 *   Saying "開發中" costs you nothing; being caught claiming "已上線" does.
 */

export type ProjectStatus = 'live' | 'building' | 'paused' | 'archived';

export const statusLabel: Record<ProjectStatus, string> = {
  live: '運行中',
  building: '開發中',
  paused: '暫停投入',
  archived: '已封存',
};

export interface Project {
  /** URL segment: /projects/<slug>/ */
  slug: string;
  name: string;
  /** One line for the card. Keep it under ~28 full-width characters. */
  tagline: string;
  /** Two or three sentences. Shown on the card and as the page lede. */
  summary: string;
  /** Body paragraphs for the detail page. */
  body: string[];
  /** The numbers worth showing. Keep to three — more reads as padding. */
  metrics: { value: string; label: string }[];
  /** What it is actually built with. */
  stack: string[];
  status: ProjectStatus;
  /** Displayed as the timeline marker on the card. */
  period: string;
  /** Public repository URL. OMIT while the repo is private. */
  repo?: string;
  /** Anything a stranger can click and verify for themselves. */
  demo?: { url: string; label: string };
  /** Featured projects lead the grid. */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'shipyard',
    name: 'ShipYard',
    tagline: '全自動短影音產線，每天無人值守出片',
    summary:
      '一條用 Go 寫的內容生產線：從腳本生成、語音合成、卡拉 OK 字幕到成片上傳 YouTube，全程無人介入。由 GitHub Actions 排程驅動，目前每天自動產出並排程約兩支影片。',
    body: [
      'ShipYard 是我的 side project 投資組合 —— 一條把想法從市場掃描、事實查核、評分卡一路推到實作的管線，以及通過篩選後真正動工的專案。',
      '其中最成熟的是 content-factory：Gemini 生成腳本後交給 Edge TTS 合成語音，取得逐字時間戳，再由 FFmpeg 搭配 libass 燒上逐字高亮的卡拉 OK 字幕，輸出 1080×1920 直式成片，最後透過 YouTube Data API 完成上傳、排程與留言分流。整條流程掛在 GitHub Actions 的 cron 上，跑在自架 runner。',
      '另外兩個子專案：monday.com 的請假管理 App（核心是一顆有完整單元測試的年假累積計算引擎，MVP 已完成但尚未上架 marketplace），以及一個已凍結的蝦皮賣家利潤診斷頁。另有三個專案在評估後被主動砍掉 —— 管線的價值有一半來自它敢殺掉東西。',
    ],
    metrics: [
      { value: '~2 支/天', label: '全自動產出' },
      { value: '47', label: 'Go 原始檔' },
      { value: '6', label: 'Actions 工作流' },
    ],
    stack: [
      'Go 1.26',
      'FFmpeg / libass',
      'Gemini API',
      'YouTube Data API',
      'SQLite',
      'TypeScript',
      'React 18',
      'GitHub Actions',
    ],
    status: 'live',
    period: '2026',
    demo: {
      url: 'https://www.youtube.com/shorts/ZU0wKnbOQCU',
      label: '看產線輸出的成片',
    },
    featured: true,
  },
  {
    slug: 'quant',
    name: 'Quant',
    tagline: '以科學方法獵殺假 alpha 的量化研究系統',
    summary:
      '一套外匯／黃金／加密貨幣的量化研究框架，重點不在找到策略，而在證偽策略。內建假設預先登記、樣本外資料隔離、前視偏誤回歸測試與 Deflated Sharpe 多重檢定校正。至今 275 個策略被系統否決。',
    body: [
      '大多數回測系統的問題是太容易騙自己 —— 參數調到漂亮為止，然後把過擬合當成 alpha。Quant 是反過來設計的：它的每一道流程都在增加「說服自己」的成本。',
      '八步驟研究 SOP 強制在動手前先預先登記假設；參數搜尋只准在樣本內進行；最近 N 年的資料被鎖進 vault，全程隔離於任何測試之外；再加上前視偏誤回歸測試、Deflated Sharpe 多重檢定校正，以及上線前必經的 MT5 真實 tick 成本驗證。',
      '目前狀態我照實寫：**自動化實盤名單 0 個策略**，1 個人工執行的黃金日線 sleeve 標記為 PROD_READY，MT5 候選 0 個，被否決的策略 275 個。這不是失敗紀錄，這就是產出 —— 一座有據可查的策略墳場，代表這套系統真的擋得住東西。',
    ],
    metrics: [
      { value: '275', label: '策略被證偽否決' },
      { value: '~67k', label: 'Python 行數' },
      { value: '9', label: '不可違反的鐵律' },
    ],
    stack: [
      'Python',
      'pandas / numpy',
      'Streamlit',
      'MQL5 / MetaTrader 5',
      'Dukascopy',
      'Binance Public Data',
    ],
    status: 'paused',
    period: '2026',
    featured: true,
  },
  {
    slug: 'novacraft-studios',
    name: 'NovaCraft Studios',
    tagline: '純裝置端 AI 的 iOS 產品工作室',
    summary:
      '一人工作室的 monorepo，主張隱私優先、零後端：所有 AI 推論都在裝置上完成，資料不出手機。目前包含兩個 App codebase 與六個共用 Swift package。程式碼撰寫完成，尚未編譯與上架。',
    body: [
      'NovaCraft Studios 賭的是一個具體判斷：Apple Foundation Models 讓「不需要後端的 AI App」第一次成立。沒有伺服器，就沒有資料外洩面，也沒有每個使用者的推論成本。',
      'Sotto 是給保密義務在身的專業工作者用的語音筆記 —— 錄音與轉錄全在裝置端完成。Sano 則是把健檢或血液檢驗報告的照片／PDF 轉成看得懂的東西：用 Vision 的文件辨識抽取數值，比對一份人工整理的 124 項檢驗知識庫做出可重現的超標判定，產生白話解釋，再附上一份「該問醫生什麼」的清單。同樣全程離線。',
      '底下是六個共用 Swift package（核心、UI、計費、遙測、語音、AI）、XcodeGen 專案生成、Fastlane 發布流程，以及六國語系的 String Catalog。**誠實揭露：這些 Swift 程式碼是在 Windows 環境下寫的，至今尚未編譯過。** Mac 與 Apple 開發者帳號是目前卡住的關鍵路徑，沒有任何一個 App 上架。',
    ],
    metrics: [
      { value: '2', label: 'App codebase' },
      { value: '~10.8k', label: 'Swift 行數' },
      { value: '6', label: '支援語系' },
    ],
    stack: [
      'Swift 6',
      'SwiftUI',
      'SwiftData',
      'Foundation Models',
      'Vision',
      'StoreKit 2',
      'App Intents',
      'XcodeGen',
      'Fastlane',
    ],
    status: 'building',
    period: '2026',
    featured: true,
  },
];

/** Featured first, then the rest, each group keeping its declared order. */
export const sortedProjects = [
  ...projects.filter((p) => p.featured),
  ...projects.filter((p) => !p.featured),
];
