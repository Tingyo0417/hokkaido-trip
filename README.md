# 北海道五天四夜旅行網站

這是一份手機優先的 2026/9/3–9/7 北海道旅行手冊，住宿為 alphabed inn 札幌大通公園。

## 內容

- 行前準備條列與交通支付提醒
- Day 1–Day 5 分頁、每日路線概覽與時間軸
- 每站 Google Maps「從目前位置導航」
- Open-Meteo 目前天氣 API；接近旅程日期後自動顯示逐日預報
- Day 5 先到新千歲機場寄放行李，再視狀況短逛千歲
- GitHub Pages／PWA 部署檔案
- JR 時刻表分頁：行程快捷入口與 JR 北海道官方運行資訊

## 本機預覽

直接開啟 `index.html` 可以查看版面。若要啟用天氣 API、PWA 與離線快取，請透過 HTTPS 網站或本機伺服器開啟。

## GitHub Pages

1. 建立新的 GitHub repository。
2. 上傳 `outputs` 裡的所有檔案，保留 `icons/` 結構。
3. Repository → Settings → Pages。
4. Source 選 `Deploy from a branch`，Branch 選 `main`、資料夾選 `/ (root)`。
5. 儲存並等待部署完成。

## 自訂子網域

在網域 DNS 建立 CNAME，例如 `hokkaido` 指向 `你的帳號.github.io`，再於 GitHub Pages 的 Custom domain 填入完整子網域。請依 GitHub 顯示完成 DNS 驗證後開啟 HTTPS。

## 注意

- 天氣使用 Open-Meteo；目前天氣會立即顯示，9/3–9/7 逐日預報則約出發前 16 天才有資料。
- 導航按鈕不傳入起點，Google Maps 會以裝置目前位置作為起點。
- PWA 可離線顯示已快取的網站，但 Google Maps 與即時天氣仍需網路。
- 行程資料中的營業時間、JR 班次與餐廳候位，出發前請再次確認。
- JR 北海道未提供一般網站可直接使用的公開時刻表 API，因此 JR 分頁會開啟官方即時時刻／運行頁面，不自行快取可能過期的班次。
