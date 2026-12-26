# 科普三不五時

互動科普作品集網站，使用 Astro、Tailwind CSS 與 Supabase。

```sh
npm install
cp .env.example .env   # 填入 Supabase 網址與 publishable key
npm run dev            # http://localhost:4321
```

第一次使用前，請在 Supabase 的 SQL Editor 執行 [`supabase/permissions.sql`](supabase/permissions.sql)。上架流程見 [`CLAUDE.md`](../CLAUDE.md)。

## 管理後台

`/admin/` 可以看統計，也能新增、編輯、下架與刪除作品，手機也能用。頁面沒有從網站其他地方連過去，但網址是公開的，安全性靠登入用的 GitHub 權杖。

- 登入：用 fine-grained personal access token，只選這個 repo，Contents 設為 Read and write。頁面上有已填好設定的建立連結。權杖只存在瀏覽器，不要寫進 repo。
- 每次儲存都是一個推送到 `main` 的 commit，GitHub Actions 會接著部署。
- 下架是在作品檔加上 `hidden: true`，網站不再產生頁面，但檔案仍在公開的 repo 裡看得到。
- 刪除會移除作品檔與它專用的封面、內文圖片和影片。需要時可從 git 歷史找回。
- 欄位規則放在 `src/lib/work-rules.ts`，後台與建置檢查共用。
