import type { LucideIcon } from 'lucide-react'
import {
  Blocks,
  Bot,
  FileStack,
  Globe2,
  Languages,
  Layers,
  Layout,
  Server,
  Sparkles,
  TestTube2,
  Trophy,
  Truck,
  Workflow
} from 'lucide-react'

/**
 * 全站文案的單一資料來源
 * 需要更新履歷內容時，只需修改本檔案，元件不必變動
 */

export const profile = {
  name: 'Ivy',
  role: '前端工程師',
  tagline: 'Frontend Engineer / Full-stack Mindset',
  summary:
    '從國際企業的商務現場走進軟體工程，擅長把模糊的業務語言翻譯成可維護的介面與 API。以 React、Vue 打造真實上線的管理系統，並用全端視野收斂前後端的協作成本。',
  location: 'Taiwan',
  email: 'ivy.huang442@gmail.com',
  githubUrl: 'https://github.com/ivyching',
  githubHandle: 'ivyching'
} as const

export const heroHighlights: readonly string[] = [
  'React',
  'Vue',
  'TypeScript',
  'GraphQL',
  'RESTful API',
  'PHP / Symfony',
  'SQL',
  'Jest',
  'Git / GitLab',
  'Claude Code'
]

export const heroStats: readonly { label: string; value: string }[] = [
  { label: '鐵人賽完賽', value: '2 年連續' },
  { label: '上線系統模組', value: '通用字典 / 檔案上傳' },
  { label: '需求對接語言', value: '全英語' }
]

export type SkillGroup = {
  id: string
  title: string
  subtitle: string
  icon: LucideIcon
  items: readonly { name: string; note: string }[]
}

export const skillGroups: readonly SkillGroup[] = [
  {
    id: 'modern-frontend',
    title: '現代前端',
    subtitle: '元件化架構與狀態管理，交付可維護的使用者介面',
    icon: Layout,
    items: [
      { name: 'React', note: 'Hooks、元件組合、狀態切分與效能調校' },
      { name: 'Vue', note: 'Composition API 與元件生命週期實作' },
      { name: 'TypeScript', note: '型別驅動開發，降低跨模組整合風險' },
      { name: 'Tailwind CSS', note: 'Utility-first 設計系統與 RWD 版型' }
    ]
  },
  {
    id: 'fullstack-api',
    title: '全端與 API 整合',
    subtitle: '從資料表設計到前端渲染，完整掌握一條龍資料流',
    icon: Server,
    items: [
      { name: 'GraphQL', note: 'Schema 設計、查詢聚合與過度取用的取捨' },
      { name: 'RESTful API', note: '資源導向設計、狀態碼與錯誤處理規範' },
      { name: 'PHP / Symfony', note: '後端服務、Controller 與資料層實作' },
      { name: 'SQL', note: '關聯設計、查詢優化與報表彙整' }
    ]
  },
  {
    id: 'engineering',
    title: '工程化',
    subtitle: '讓協作與品質可被流程保障，而不是靠人記憶',
    icon: Workflow,
    items: [
      { name: 'Git', note: '分支策略、Rebase 與衝突處理' },
      { name: 'GitLab', note: 'Merge Request 審查與 CI 流程串接' },
      { name: 'Jest', note: '單元測試與元件測試，守住重構安全網' },
      { name: 'Code Review', note: '可讀性與一致性的團隊規範落地' }
    ]
  },
  {
    id: 'ai-enablement',
    title: 'AI 賦能',
    subtitle: '把 AI 納入日常開發流程，換取更多思考架構的時間',
    icon: Sparkles,
    items: [
      { name: 'Claude Code', note: '需求拆解、重構輔助與測試生成' },
      { name: 'Prompt 工作流', note: '將重複性任務標準化為可複用流程' },
      { name: 'AI 輔助審查', note: '快速定位邊界情境與潛在破口' },
      { name: '文件自動化', note: '規格與交接文件的產出與維護' }
    ]
  }
]

export type Project = {
  id: string
  title: string
  role: string
  period: string
  icon: LucideIcon
  summary: string
  highlights: readonly string[]
  tags: readonly string[]
  link?: { label: string; url: string }
}

export const projects: readonly Project[] = [
  {
    id: 'trade-logistics',
    title: '貿易物流管理系統',
    role: '前端主要開發 / 全端協作',
    period: '核心產品',
    icon: Truck,
    summary:
      '面向國際貿易流程的內部管理系統，涵蓋訂單、出貨、單據與報表。將複雜且多分支的物流狀態，收斂成可操作、可追蹤的介面流程。',
    highlights: [
      '拆解多階段物流狀態機，設計一致的列表、詳情與編輯操作模式',
      '串接 GraphQL 與 RESTful API，統整跨服務資料來源並處理錯誤邊界',
      '以元件化架構降低重複版型，讓新頁面開發成本明顯下降'
    ],
    tags: ['React', 'TypeScript', 'GraphQL', 'RESTful', 'SQL']
  },
  {
    id: 'shared-modules',
    title: '通用字典與檔案上傳模組',
    role: '模組設計與實作',
    period: '平台共用元件',
    icon: FileStack,
    summary:
      '把散落在各頁面的下拉選項與檔案上傳邏輯，抽取為跨專案共用模組，統一資料來源與互動行為。',
    highlights: [
      '通用字典集中管理選項資料，避免各頁面各自維護造成的不一致',
      '檔案上傳模組統一處理格式驗證、上傳進度與失敗重試',
      '以可設定的 props 介面支援多情境沿用，減少複製貼上的維護成本'
    ],
    tags: ['元件抽象化', '可重用設計', 'API 整合']
  },
  {
    id: 'jp-dynamic-form',
    title: '跨國日本客戶動態填報系統',
    role: '需求對接 / 前端實作',
    period: '跨國專案',
    icon: Globe2,
    summary:
      '為日本客戶打造的動態表單填報系統，表單欄位與驗證規則由設定驅動，讓業務端能因應不同申報情境調整內容。',
    highlights: [
      '設計設定驅動的動態表單渲染，欄位、驗證與連動關係皆可組態',
      '全英語直接與跨國客戶對接需求，將商務語言轉譯為技術規格',
      '處理跨時區與多語系情境下的資料呈現與提交流程'
    ],
    tags: ['動態表單', '需求訪談', '跨國協作', 'i18n']
  },
  {
    id: 'ithome-react-jest',
    title: 'iThome 鐵人賽 — React + Jest 測試實戰',
    role: '個人挑戰 / 連續 30 天技術寫作',
    period: '第一年',
    icon: TestTube2,
    summary:
      '以 React 元件測試為主軸，連續 30 天輸出從測試思維、測試替身到整合測試的完整系列，將實務經驗系統化整理。',
    highlights: [
      '完成連續 30 天不中斷的技術寫作與範例程式碼實作',
      '梳理單元測試與元件測試的分界，建立可落地的測試策略',
      '把測試習慣帶回團隊，成為重構時的安全網'
    ],
    tags: ['React', 'Jest', '技術寫作'],
    link: { label: '查看系列文章', url: 'https://ithelp.ithome.com.tw/users/20120662/ironman' }
  },
  {
    id: 'ithome-symfony',
    title: 'iThome 鐵人賽 — Symfony 後端實戰',
    role: '個人挑戰 / 連續 30 天技術寫作',
    period: '第二年',
    icon: Trophy,
    summary:
      '延伸至後端領域，以 Symfony 建構服務並輸出 30 天系列文，補齊全端視野與後端工程的實作理解。',
    highlights: [
      '連續第二年完賽，跨出前端舒適圈補強後端能力',
      '從路由、服務容器到資料層，完整走過一次後端開發流程',
      '培養與後端協作時的共同語言，讓 API 討論更精準'
    ],
    tags: ['PHP', 'Symfony', '全端視野'],
    link: { label: '查看系列文章', url: 'https://ithelp.ithome.com.tw/users/20120662/ironman' }
  }
]

export type AboutPoint = {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

export const aboutPoints: readonly AboutPoint[] = [
  {
    id: 'career-shift',
    title: '國際企業背景轉換至軟體工程',
    description:
      '在國際企業累積的商務與流程經驗，讓我習慣先理解「為什麼要做」再動手寫程式。轉職後把這份問題意識帶進開發，需求討論時更容易抓到真正的痛點。',
    icon: Blocks
  },
  {
    id: 'english-communication',
    title: '全英語需求對接能力',
    description:
      '能直接以英語與跨國客戶進行需求訪談、規格確認與問題釐清，減少中間轉譯造成的資訊落差，也讓開發與商務端的期待更早對齊。',
    icon: Languages
  },
  {
    id: 'fullstack-view',
    title: '全端視野',
    description:
      '從資料表、API 設計到前端渲染都實際動手過，討論介面時會同時考慮後端成本與資料結構，做出對整體系統更合理的取捨。',
    icon: Layers
  },
  {
    id: 'keep-shipping',
    title: '持續輸出與學習',
    description:
      '連續兩年完成 30 天技術寫作挑戰，習慣把學到的東西整理成可分享的形式；近期把 AI 工具納入開發流程，讓時間更多花在架構與設計上。',
    icon: Bot
  }
]

export const navItems: readonly { id: string; label: string }[] = [
  { id: 'home', label: '首頁' },
  { id: 'skills', label: '專業技能' },
  { id: 'experience', label: '經歷與專案' },
  { id: 'about', label: '關於我' }
]
