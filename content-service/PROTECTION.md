# 教材存取與遷移

學生從主站點選檔案即可開啟新分頁。已發布到 Worker 的 PDF、圖片與文字檔可直接在瀏覽器查看，其他格式由瀏覽器下載。學生無須登入、輸入存取碼或通過機器人驗證。

管理頁 https://knovatrix-content.yutze0314.workers.dev/admin 需輸入管理碼。上傳預設為私有，可勾選公開，或在清單按「公開給學生」。取消公開後，KV 各地同步可能需要約一分鐘或更久。管理碼保存在本機 DPAPI 加密檔，請勿放入網站程式碼。

## 遷移

以下命令在工作區根目錄執行，使用 Node.js 20 以上與 PowerShell 7。準備結果存於 Git 忽略的 content-service/.migration。

~~~powershell
node content-service/tools/prepare-protected-notes.mjs
node content-service/tools/prepare-protected-files.mjs
node content-service/tools/prepare-protected-practice.mjs
node content-service/tools/verify-staged-content.mjs
~~~

檔案清單的 approved 欄位決定批次上傳範圍。確認公開範圍後，使用 -Publish 讓學生免碼讀取。未加此參數的上傳會維持私有。

~~~powershell
.\content-service\Upload-ProtectedContent.ps1 -Kind Files -Publish
.\content-service\Upload-ProtectedContent.ps1 -Kind Notes -Publish
.\content-service\Upload-ProtectedContent.ps1 -Kind Practice -Publish
~~~

上傳會驗證 SHA-256 並儲存檢查點。完成後可啟用本機主站或刷題站資產。

~~~powershell
node content-service/tools/activate-protected-content.mjs --notes --files
node content-service/tools/activate-protected-practice.mjs --activate
~~~

啟用會備份並替換本機檔案，不會自動提交或推送。原件預設保留，須先核對連結才可使用 archive-protected-files.mjs 封存。刷題站為獨立儲存庫。Git 歷史與已下載副本可能繼續包含教材。

## 限制

公開檔案可由任何人讀取。Worker 對部分已知訓練爬蟲的 User-Agent 回傳 403，並提供 robots.txt、X-Robots-Tag 與速率限制。爬蟲可偽裝成一般瀏覽器，無法保證教材不被收集或用於 AI 訓練。搜尋與推廣頁面仍可公開瀏覽。

Cloudflare KV 免費方案有每日寫入、讀取與容量配額。大量檔案可能需分日上傳，遇限流可續跑。官方限制 https://developers.cloudflare.com/kv/platform/limits/
