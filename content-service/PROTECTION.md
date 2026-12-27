# 教材保護與遷移

## 使用方式

網站首頁、分類、搜尋索引與推廣資訊可直接瀏覽。程式沒有加入 Turnstile、CAPTCHA 或網站入口驗證。已遷移的重點、檔案與練習題在開啟時才要求閱覽碼。同一分頁會暫存閱覽碼於記憶體，重新整理後需再次輸入。

Cloudflare Worker 會檢查閱覽碼與管理碼。API 有依 IP 的速率限制，超量可能回傳 429。共用閱覽碼可被持有人轉傳，也無法防止持有人下載與轉存。需要個別帳號、停權或更細的出題權限時，須另行設計身分驗證。

## 本機準備

以下命令在工作區根目錄執行，使用 Node.js 20 以上及 PowerShell 7。準備命令僅寫入被 Git 忽略的 content-service/.migration。

~~~powershell
node content-service/tools/prepare-protected-notes.mjs
node content-service/tools/prepare-protected-files.mjs
node content-service/tools/prepare-protected-practice.mjs
node content-service/tools/verify-staged-content.mjs
~~~

重點會依學段、科目與單元分開。檔案盤點產生 .migration/file-plan.json，所有 approved 預設為 false，請先核對分類並選定要保護的檔案。重跑檔案盤點不會覆蓋既有審核清單。刷題站會產生公開索引、私有題組與題圖清單，來源為工作區中的獨立 practice-site 儲存庫。

## 上傳與驗證

上傳命令會把指定內容傳到 Cloudflare KV，使用本機 DPAPI 加密保存的管理碼。每個項目上傳後會下載並比對 SHA-256。已取得識別碼的項目會記錄於本機檢查點，重新執行時會繼續驗證。若請求逾時而未取得識別碼，請先查管理後台是否已有該檔，避免重複上傳。

~~~powershell
.\content-service\Upload-ProtectedContent.ps1 -Kind Notes
.\content-service\Upload-ProtectedContent.ps1 -Kind Files
.\content-service\Upload-ProtectedContent.ps1 -Kind Practice
~~~

請依免費配額分批執行。KV 免費額度目前為每日 1,000 次寫入及 1 GB 儲存空間，實際額度以帳戶與官方說明為準。題圖、題組、重點及檔案合計可能超過單日寫入額度。遇到限流或配額錯誤可稍後續跑。工具不會開通付費方案。

## 本機啟用

上傳完成並驗證後，以下命令會備份並替換本機公開資產。請先測試，再提交網站。這些命令不會執行 Git commit 或 push。

~~~powershell
node content-service/tools/activate-protected-content.mjs --notes --files
node content-service/tools/activate-protected-practice.mjs --activate
~~~

主站會為符合清單的靜態索引頁加入存取處理。動態產生的連結與其他頁面仍需人工核對。檔案原件預設保留；完成連結檢查後，可先執行以下盤點，再視需要將已啟用的檔案移至本機備份。

~~~powershell
node content-service/tools/archive-protected-files.mjs
node content-service/tools/archive-protected-files.mjs --move-to-backup
~~~

刷題站題圖預設保留。確認題圖沒有其他公開用途後，可在首次啟用時加入 --move-images-to-backup。備份位於 .migration/backups。主站已移動檔案可使用 archive-protected-files.mjs --restore 備份名稱還原。刷題站需從對應備份手動還原。兩個儲存庫需分別檢查並發布。

## 重要限制

本機啟用前，既有公開教材仍可直接取得。即使移除目前版本的原件，Git 歷史、快取與已下載副本仍可能含有內容。改寫 Git 歷史會影響其他使用者與部署流程，需要另行規劃。外部網站的檔案由原網站管理。

刷題站會依所選題目載入題組，題組包含答案與詳解。持有有效閱覽碼的人仍可擷取題組。搜尋僅使用公開索引中的單元資訊，未載入的題幹不參與搜尋。已授權內容會暫存在分頁記憶體。

官方配額 https://developers.cloudflare.com/kv/platform/limits/
