# 台灣數位法治與AI教育推廣協會（籌備中）官方網站

本專案為**台灣數位法治與AI教育推廣協會（籌備中）**之完全非營利（NPO）官方網站，整合協會宗旨、非營利公益成果（《台灣法律急救箱》、《模擬法庭》、數位法治專欄、iOS App、五大專題子站）、依法籌備進度公報、發起人介紹與公益志工／校園合作聯絡窗口。

> **籌備期合規原則**：本協會尚在依法籌備立案中，籌備期間所有數位工具與教材一律 100% 免費，**不收費、不販售商業授權、不以協會名義公開募款或開立抵稅收據**，且與任何營利公司完全獨立。

## 技術架構

- **原生極簡架構**：Vite + Vanilla HTML5 + Modern CSS（`tokens.css` 4-point 規範 + `Newsreader` / `IBM Plex Sans TC`）+ Vanilla ES Modules，零厚重框架、支援 Vercel / Cloudflare Pages 靜態部署。
- **零伺服器個資留存**：公益合作信件產生器採純瀏覽器本機組合並觸發 `mailto:` 或複製草稿，不收集或上傳任何個資。

## 本機開發與驗證

```bash
npm install
npm run dev      # 啟動本機預覽伺服器（http://localhost:3100）
npm run build    # 產出 dist/ 靜態部署檔
npm test         # 執行 NPO 合規、連結與無障礙測試
```
