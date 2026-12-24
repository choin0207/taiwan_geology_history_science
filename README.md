# 台灣地層成長史

給高中生、大學生和地質愛好者看的互動網頁，標題與入口問題寫給一般人：認識台灣怎麼形成，以及地質學在學什麼。
上線網址：https://claude.ai/artifact/VBrDnJb8vtKY26gJtTR6nB

## 資料夾

| 位置 | 內容 |
|---|---|
| `src/` | 網頁原始碼。`slim.html` 是底稿（含地層、事件、文獻資料），其他模組由 `build.py` 注入 |
| `site/` | 成品，也就是上線的檔案：`index.html` 與 `art/*.webp` |
| `tools/art/` | 離線算圖：`export.mjs` 取樣場景，`paint.py` 畫成剖面圖，`texture.py` 產生紙紋 |
| `tools/geomap/` | 由官方五十萬分之一地質圖轉出地層位置圖 `src/geo.json` |
| `tests/` | 瀏覽器測試（Playwright），電腦 1440 與手機 390 兩種寬度 |
| `docs/DESIGN.md` | 視覺設計規劃書 |

## 建置

```sh
python3 build.py        # 輸出 site/index.html（上線）與 site/t.html（測試用，不上線、不進 git）
```

只需要 Python 3。成品可直接用瀏覽器開啟，沒有外部相依。

## 重畫剖面圖

改了 `src/evo-scenes.js` 的岩層形狀後，要重算對應的場景，每張約 30 秒。需要 numpy、scipy、Pillow。

```sh
cd tools/art
node export.mjs ../../src scenes.json      # 取樣全部場景
python3 paint.py scenes.json out 7 il3     # 只畫指定場景
cp out/*.webp ../../site/art/
```

場景代號：1 到 7、5a 是七章故事；r45、r32、r24、r15 是南海；il0 到 il4 是宜蘭；co1 到 co3 是三大煤層；pn、ps 是南北隱沒。

## 測試

```sh
NODE_TOOLS=/path/to/node_modules/ node tests/rt.mjs    # 六條導覽
```

`node tests/view.mjs 寬 高`：逐一點過每個連結，檢查主圖有沒有完整留在畫面內。

其他腳本：`basin` 台北盆地、`il` 宜蘭、`link` 南海連結、`loc` 位置卡、`tb` 盆地單位點選、`strat` 地層學入門子頁面（原始碼 `src/strat.js`）、`match` 連結文字與圖是否相符、`ext` 站外連結、`fin` 總檢查。截圖輸出到 `tests/out/`。

## 版本

- 每次更新上線網頁後，加一個 `live-日期-序號` 的標籤，並在提交說明寫上網頁版本號。
- 重建地質圖向量需要另外從地質雲 API 下載 `k50.json`，沒有收進來。

## 資料來源

地層位置圖改繪自經濟部地質調查及礦業管理中心的地質圖，依政府資料開放授權條款第 1 版使用。其他文獻列在網頁各地層的說明內。
