# Knovatrix 檔案管理服務

這個獨立的 Cloudflare Worker 提供圖形化上傳、分類、清單與下載。檔案存放在 Workers KV，讀取需要存取碼。GitHub Pages 仍可提供公開的介紹、導覽與推廣資訊。

## 目前狀態

Worker 已部署至 https://knovatrix-content.yutze0314.workers.dev 。管理頁為 /admin，閱覽頁為 /reader。管理頁需要管理碼，閱覽頁需要另一組閱覽碼。網站頁尾入口已在本機設定，尚未推送至 GitHub。原有公開檔案仍需另行遷移。

在此目錄執行 .\Open-AccessCodes.ps1 可開啟本機存取碼視窗。存取碼以 Windows 使用者的 DPAPI 加密保存在 .access-codes.dpapi.json，該檔已加入 .gitignore。管理碼請勿分享。若遺失本機加密檔，需重新設定 Worker secrets。

## 部署

使用 Node.js 20 或更新的支援版本，在本目錄執行下列命令。登入時由帳號持有人在瀏覽器完成授權。

~~~powershell
npm install
npx wrangler login
npx wrangler kv namespace create CONTENT
~~~

把建立命名空間取得的 ID 填入 wrangler.jsonc 的 CONTENT 綁定。若帳號已使用 rate limit namespace 1001，請換成未使用的整數字串。

~~~powershell
npm test
npx wrangler deploy
npx wrangler secret put ADMIN_TOKEN
npx wrangler secret put READER_TOKEN
~~~

分別輸入兩組不同、由密碼管理器產生的隨機存取碼，每組至少 32 字元。請勿放入 Git、公開網頁或對話。初次部署到設定完成之間，檔案 API 會拒絕存取。若命令要求付費升級，先停止並檢查帳戶方案。

## 使用

開啟 /admin，輸入管理碼，選擇分類與檔案後上傳。單檔限制為 20 MiB。清單可分頁載入並下載。開啟 /reader 並輸入閱覽碼即可查看與下載。存取碼只存在頁面記憶體，重新整理後需再輸入。

目前提供新增與下載，沒有刪除或覆寫介面。Workers KV 為最終一致性，上傳後其他位置的清單可能延遲更新。共用閱覽碼無法識別個別學生，外流時須更換；若需要個別帳號、撤銷權限或付費會員，需另做身分驗證。

## 費用與限制

Cloudflare Workers Free 與 KV Free 有每日及容量配額。官方目前列出 Workers 每日 100,000 請求，KV 1 GB 儲存、每日 100,000 次讀取及 1,000 次寫入，單值上限 25 MiB。實際額度、費用及限制以帳戶方案和官方公告為準。超額時請檢查方案與用量，避免自行升級付費方案。速率限制依 Cloudflare 位置近似計算，同一網路的學生可能共用限制。

官方說明 https://developers.cloudflare.com/kv/platform/limits/ 與 https://developers.cloudflare.com/workers/platform/limits/

## 與網站接合

Worker 的 GET /api/files 和 GET /api/files/{id} 需要 Authorization: Bearer 閱覽碼。僅允許設定的 GitHub Pages 來源進行跨來源瀏覽器讀取。請勿把任何存取碼寫進公開 JavaScript。確認部署後，將 Worker 的 HTTPS 網址填入網站根目錄 content-service-link.js 的 KNOVATRIX_CONTENT_ORIGIN，即可顯示頁尾的受保護檔案入口。原本各單元的檔案連結仍需逐項遷移。

現有 GitHub Pages、公開儲存庫和 Git 歷史中的檔案仍可能被直接取得。必須逐項盤點並遷移受保護內容、移除公開部署來源，並評估既有歷史與快取的處理方式。已公開或下載的副本無法收回。搜尋引擎與 AI 爬蟲也可能忽略 robots.txt；存取驗證可阻止未持碼的請求，無法阻止有權限的人轉存。

## 本機檢查

npm test 使用模擬 KV 驗證權限、上傳下載、速率限制及 CORS。正式部署後仍需在瀏覽器實測上傳、下載及實際的 Cloudflare 綁定。
