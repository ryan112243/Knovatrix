# Knovatrix 檔案管理服務

Cloudflare Worker 提供圖形化檔案管理，檔案儲存在 Workers KV。管理頁 https://knovatrix-content.yutze0314.workers.dev/admin 需要管理碼。公開檔案可從主站直接開啟新分頁，學生無須輸入碼。公開清單位於 /reader。

管理碼只供管理員使用。本機可執行 .\Open-AccessCodes.ps1 查看 DPAPI 加密保存的管理碼。請勿將碼放入 Git 或公開 JavaScript。

## 開發與部署

~~~powershell
npm install
npm test
npx wrangler deploy
~~~

新環境需設定 wrangler.jsonc 的 KV 綁定與 rate limit namespace，並用 wrangler secret put ADMIN_TOKEN 設定至少 32 字元的隨機管理碼。舊版 /api/files 可繼續使用 READER_TOKEN，學生端使用 /public/files 不需要此碼。

## 使用

管理員上傳單檔上限 20 MiB。可選擇上傳後公開，或從清單切換公開狀態。KV 同步有延遲。PDF、常見圖片與文字檔以瀏覽器可查看的格式回傳。遷移流程見 PROTECTION.md。

公開檔案無法保證免於爬取。服務提供已知訓練爬蟲封鎖、robots 指示與速率限制。費用與配額以 Cloudflare 帳戶方案為準。
