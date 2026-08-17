# resume

個人履歷與作品集網站 — Vite + React + TypeScript + Tailwind CSS。

線上版本：https://ivyching.github.io/resume/

## 開發

```bash
npm install
npm run dev      # 本機開發
npm run build    # 型別檢查 + 產出 dist/
npm run preview  # 預覽 build 結果（http://localhost:4173/resume/）
```

## 部署

推送到 `main` 後，`.github/workflows/deploy.yml` 會自動建置並部署到 GitHub Pages。

首次部署前需到 **Settings → Pages → Build and deployment → Source** 選擇 **GitHub Actions**。

`vite.config.ts` 的 `base: '/resume/'` 對應 repo 名稱；若日後改名，這裡要一起改。

## 內容維護

所有履歷文案集中在 `src/data/profile.ts`，更新內容不需要動元件。

## 結構

```
src/
├── App.tsx                    # 頁面組裝
├── data/profile.ts            # 全站文案的單一資料來源
├── hooks/
│   ├── useReveal.ts           # 進場淡入
│   └── useScrollSpy.ts        # 導覽列高亮
└── components/
    ├── Navbar.tsx             # 固定導覽列 + 行動版選單
    ├── Hero.tsx               # 定位、技能標籤、聯絡按鈕
    ├── Section.tsx            # 區塊共用外框
    ├── Skills.tsx / SkillCard.tsx
    ├── Experience.tsx / ProjectCard.tsx
    ├── About.tsx
    └── Footer.tsx
```
