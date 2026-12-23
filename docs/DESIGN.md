# 台灣地層成長史:視覺設計規劃

適用對象:接手實作的人。座標以剖面圖 1600×740 為準,CSS 變數沿用現有 `ui.css` 的名稱(`--paper`、`--ink`、`--ink2`、`--line`、`--block`、`--teal`、`--pick`、`--warn`、`--stage`、`--tip`…),所以換值就能生效;新增的變數另外標出。

我看過的東西:參考站六格截圖、現況桌機與手機截圖、試做底圖 1、2、4、5、5a、6。我只讀了 `new/ui.css` 的選擇器與變數名稱來對齊命名,沒有改任何檔案。

---

## 1. 設計概念

**一句話:這是一本攤開的台灣地質圖鑑,整頁只有一張紙,顏色全部留給岩石。**

三個關鍵決定:

**一、剖面圖的天空就是紙。**
現況的圖是一塊深色方框,試做底圖是藍天白雲的 CG 場景,兩者都把圖和頁面切成兩個世界。新做法是讓底圖上緣 24 px 與頁面底色完全相同(`#F5F1E6`),往下才漸漸出現海霧與地形。圖的上方不畫框,標題可以直接壓在「天空」的位置。這是整個設計裡最重要的一步,也是參考站「圖版浮在紙上」那種氣質的來源。

**二、介面只用三種墨,彩色只出現在地質內容上。**
板岩墨(深藍灰,文字與線)、紅土赭(小眉標與目前位置)、豐田玉綠(連結)。三個顏色都取自台灣的石頭,和參考站的英國植物綠區隔開來。粒徑色、山脈色、選取黃、斷層紅一律不拿來裝飾介面,讀者看到彩色就知道那是地質資訊。

**三、用一條「年代尺」貫穿全頁。**
一條細橫線加七個刻度,刻度下是章號與年代。它出現在首屏圖版下方(可點,跳到該章)、故事章節的固定列、南海張開的四個年代分頁、宜蘭五步分頁。這是地質柱狀圖與地圖圖廓的語言,取代現況的方塊數字鈕與方框按鈕列,也讓「時間」這個全站主題有一個固定的長相。

要拿掉的東西:每個區塊外面的方框與四角括號、黑底表頭、白底方框按鈕牆、深色圖框、文字的粗白描邊。

---

## 2. 色彩變數

對比值以 WCAG 2.x 相對亮度公式實算。底色欄位:紙 `#F5F1E6`/襯紙 `#ECE6D6`/深襯 `#E0D8C4`。

### 介面色

| 變數 | hex | 用途 | 對紙 | 對襯紙 | 對深襯 |
|---|---|---|---|---|---|
| `--paper` | `#F5F1E6` | 頁面底色、剖面圖天空 | – | – | – |
| `--block`(襯紙) | `#ECE6D6` | 小圖的襯底、側欄、提示塊 | 1.10 | – | – |
| `--paper3`(新) | `#E0D8C4` | 表格列懸停、按下狀態 | 1.26 | 1.14 | – |
| `--white` | `#FFFDF7` | 圖中標名牌、輸入框底 | 1.11 | 1.22 | 1.40 |
| `--ink`(板岩墨) | `#1B2A32` | 標題、內文、粗線、主要按鈕底 | 13.07 | 11.84 | 10.39 |
| `--ink2` | `#44535A` | 次要文字、圖說 | 7.07 | 6.41 | 5.62 |
| `--ink3`(新) | `#566162` | 輔助說明、佔位字 | 5.67 | 5.14 | 4.51 |
| `--line` | `#C7BDA8` | 細分隔線(純裝飾,不承載資訊) | 1.65 | 1.50 | 1.31 |
| `--line2`(新) | `#7D7663` | 輸入框、未選分頁等需要 3:1 的邊界 | 4.01 | 3.63 | 3.18 |
| `--rust`(紅土赭,新) | `#94391E` | 小眉標、目前位置、展開記號 | 6.50 | 5.89 | 5.17 |
| `--teal`(改為豐田玉綠) | `#1D5C50` | 連結、次要強調 | 6.89 | 6.25 | 5.48 |
| `--teal2`(新) | `#154539` | 連結懸停 | 9.58 | 8.68 | 7.61 |
| `--tip` | `#F6E9B8` | 提示塊、對照表目前列 | 1.08 | – | – |
| `--tip-ink` | `#6B4700` | 提示塊標題(在 `--tip` 上 6.83) | 7.36 | 6.67 | 5.85 |
| `--stage` | `#17252C` | 只留給立體堆積的三維畫布(若改不成淺底) | 13.91 | 12.60 | 11.06 |

反白文字:紙色字在 `--ink` 上 13.07、在 `--teal` 上 6.89、在 `--rust` 上 6.50、在 `--warn` 上 7.22,全部過 AA。

### 地質語意色(只用在圖與圖例)

| 變數 | hex | 用途 | 對紙 | 對墨 | 處理 |
|---|---|---|---|---|---|
| `--g-gravel` | `#D98F3D` | 礫 | 2.34 | 5.58 | 不改 |
| `--g-sand` | `#E8C75B` | 砂 | 1.46 | 8.96 | 不改 |
| `--g-mud` | `#4C5F73` | 泥 | 5.83 | 2.24 | 不改 |
| `--xs` | `#FFB000` | 雪山山脈 | 1.62 | 8.05 | 不改,但一律加墨色細邊 |
| `--xs-ink`(新) | `#7A4E00` | 雪山山脈的文字 | 6.38 | – | 新增 |
| `--cr` | `#5CC8FF` | 中央山脈 | 1.67 | 7.84 | 不改,但一律加墨色細邊 |
| `--cr-ink`(新) | `#0C5878` | 中央山脈的文字 | 6.94 | – | 新增 |
| `--pick` | `#F2C200` | 選取 | 1.49 | 8.77 | 不改,用「墨線夾黃」 |
| `--warn` | `#9B1C1C` | 斷層 | 7.22 | 1.81 | 不改,在深色岩石上加紙色襯線 |

色值全部保留,理由如下:

- 粒徑三色、山脈兩色、選取黃在紙上對比都低於 3:1(礫 2.34、砂 1.46、橘 1.62、藍 1.67、黃 1.49),所以它們不能單獨當線條或文字。規則是:這些顏色只當「填色」,邊緣一律配 1.5 px 的 `--ink` 線;要寫成文字時改用 `--xs-ink`、`--cr-ink`。這樣不必動色值就能過 3:1 的圖形對比。
- 雪山橘、礫色、選取黃三者相近。靠形狀區分:山脈是 4 px 外框加標名牌,選取是面的外框加雙墨線,礫只出現在岩層填色與圖例色帶。不要只靠顏色傳達,標名牌上都要有字。
- 斷層紅對深色岩石(泥色、板岩)只有 1.8 左右,所以斷層線底下墊一條紙色襯線(見第 5 節)。
- 現況的「黃色虛線箭頭:泥沙搬運方向」與選取黃撞色。改成紙色虛線加墨色襯線,黃色只代表「你選的這一層」。圖例文字同步改成「白色虛線箭頭:泥沙搬運方向」。

---

## 3. 字體

### 決定:用系統字體堆疊,不內嵌字體

理由:繁中襯線字就算只切標題用字,也要 150 字以上、約 50–80 KB,再轉 base64 塞進單一 HTML 會多 30%;而且這台機器上沒有可用的襯線繁中字體檔(只有文泉驛正黑),也沒有 fontTools,無法在離線環境可靠地產生子集。所以設計不依賴內嵌字。

實際結果:

- macOS、iOS:標題是宋體-繁(Songti TC),內文蘋方。
- Android、Linux:標題是思源宋體(有裝的話),內文思源黑體。
- Windows:沒有好看的襯線繁中字(新細明體加粗很糟),所以堆疊刻意把微軟正黑放在任何明體之前,標題退回正黑體粗體。這時書卷氣由「拉丁與數字的襯線字」撐住:章號、年代、圖版編號在所有平台都是 Georgia 系,這是每台機器都有的。
- 本機截圖會顯示成文泉驛(無襯線),看不到襯線效果,這是正常的,不要因此改設計。

若日後拿得到 Noto Serif TC SemiBold(SIL OFL 授權),可以把它當漸進增強內嵌,字集取「網站名稱、11 個區塊標題、7 個章名、六個問題」的所有不重複字,加上 `0–9 . , 、 。 : ? ( ) · / — 億 萬 年 前 約 第 章 圖 版`。`font-display: swap`,檔案超過 90 KB 就放棄。

### 字體堆疊

```css
--serif: "Songti TC","Noto Serif TC","Noto Serif CJK TC","Source Han Serif TC","Source Han Serif TW","PingFang TC","Microsoft JhengHei",serif;
--sans:  "PingFang TC","Microsoft JhengHei","Noto Sans TC","Noto Sans CJK TC","Heiti TC",system-ui,sans-serif;
--num:   "Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,"Noto Serif",serif;
--fig:   "PingFang TC","Microsoft JhengHei","Noto Sans TC","Noto Sans CJK TC",sans-serif;
```

- 標題用 `--serif`,字重 600(宋體-繁沒有 600 會落到 Bold,可接受)。
- 內文用 `--sans`,字重 400。長文不用襯線,手機小字的宋體橫筆太細。
- 數字與拉丁用 `--num`:章號、年代數字、圖版編號、斷層代號以外的所有編號。加 `font-variant-numeric: lining-nums`,表格內再加 `tabular-nums`。
- 圖中標名用 `--fig`,字重 700。小尺寸下黑體最清楚。
- `--mono` 不再使用(現況的「約 600 萬年前」等寬字改成 `--num`)。

### 字級表

| 角色 | 桌機(≥1024) | 手機(<768) | 行高 | 字距 | 字體/字重 |
|---|---|---|---|---|---|
| 網站大標(首屏 h1) | 60 px | 36 px | 1.15 | 0.06em | serif 600 |
| 區塊標題 h2 | 36 px | 27 px | 1.25 | 0.03em | serif 600 |
| 章名 h3 | 28 px | 22 px | 1.3 | 0.02em | serif 600 |
| 小標 h4 | 20 px | 18 px | 1.45 | 0.01em | sans 700 |
| 導言 | 20 px | 18 px | 1.75 | 0 | sans 400,色 `--ink2` |
| 內文 | 17 px | 17 px | 1.85(手機 1.8) | 0 | sans 400 |
| 圖說、表格、次要 | 15 px | 15 px | 1.65 | 0 | sans 400 |
| 註腳、來源 | 14 px | 14 px | 1.6 | 0 | sans 400,色 `--ink2` |
| 小眉標 | 13 px | 12.5 px | 1 | 0.16em | sans 700,色 `--rust` |
| 大章號 | 72 px | 44 px | 1 | 0 | num 400,色 `--rust` |
| 年代數字 | 22 px | 18 px | 1.2 | 0 | num 400 |
| 按鈕、分頁 | 15 px | 15 px | 1 | 0.04em | sans 600 |
| 導覽連結 | 15 px | 17 px(目錄面板內) | 1 | 0.04em | sans 500 |

768–1023 px 取兩者中間:h1 46、h2 31、h3 24,其餘同桌機。

內文欄寬上限 `38em`(17 px 時 646 px,約 36–38 個中文字)。導言上限 `30em`。標題不設欄寬但不超過 18 個字換行,用 `text-wrap: balance`。中文段落不加首行縮排,段距 `0.9em`。全形標點用半形的地方(現況出現 `,`、`:`、`?` 這類半形標點夾在中文裡)請改回全形,這對質感的影響比換字體還大。

---

## 4. 版面

### 格線與留白

- 頁面容器 `max-width: 1240px`,左右邊距 `--gutter`:桌機 40、平板 24、手機 18。
- 12 欄,欄距 24。常用分法:文字 5 欄+圖 7 欄;或文字 7 欄置左、右邊留空。大剖面圖一律 12 欄滿寬。
- 垂直節奏用 8 的倍數:區塊上下內距桌機 96、平板 72、手機 56;區塊標題到內容 32;段落群之間 24;圖到圖說 12。
- 圓角一律 2 px,圖片 0。全站不用陰影。

### 區塊分隔

拿掉 `.sheet` 的外框、白底、四角括號。每個區塊的開頭長這樣:

```
────────────────────────────────────────────  ← 1.5px 墨線,滿容器寬
── 02  七章故事                                ← 小眉標:28px 赭色短橫線 + 編號 + 區塊短名
台灣是怎麼長出來的                             ← h2
從 2.7 億年前的石灰岩,到今天還在長高的山        ← 導言
```

區塊之間只靠這條墨線與 96 px 留白分開,底色不交替。11 個區塊編號 01–11,編號也用在目錄面板,讓讀者知道自己在哪。

### 頂部導覽

高度桌機 56、手機 52,底色 `--paper`(不透明),下緣 1 px `--line`,`position: sticky`。

左邊:一個 24×24 的小標誌(三條傾斜的地層線,墨色,內嵌 SVG)加「台灣地層成長史」serif 20 px。

右邊把 11 個連結整理成 6 個項目:

| 項目 | 內容 |
|---|---|
| 從問題找 | 直接連結 |
| 七章故事 | 直接連結 |
| 地質學在學什麼 | 直接連結 |
| 專題 ▾ | 南海張開、宜蘭與龜山島、南北隱沒、三座山脈 |
| 地層 ▾ | 地層立體對比、立體堆積 |
| 更多 ▾ | 還在爭論的事、關於 |

- 下拉選單用 `<details>` 或按鈕加 `aria-expanded`,面板是紙色底、1 px 墨線框、無陰影,每列高 44。
- 目前所在區塊:文字 `--ink` 加粗,下方 2 px `--rust` 底線貼齊導覽列下緣。
- 「減少動態」移到最右邊,改成文字開關「動態 開/關」(`aria-pressed`),外觀是連結樣式不是方框按鈕。
- 寬度 <1100 px:右邊只留一個「目錄」按鈕(44×44 以上,文字加三條線圖示)。點開是滿版目錄面板:01–11 編號加區塊名,每列 52 px 高,細線分隔,分三組加小眉標(開始/專題/地層與其他);「動態 開/關」放在面板底部。現況手機上那塊 4 列 3 欄的格子導覽要拿掉,它佔掉首屏三分之一。

### 首屏(`#start`)

主視覺用第 6 章的剖面(山脈已隆起,最像「台灣」)。圖高 `clamp(280px, 46vh, 520px)`,`object-fit: cover`,`object-position: 56% 60%`,讓山脈落在畫面中央偏右。圖上緣不加框,天空與頁面相融。首屏的圖不放可點選疊圖,只放三到四個不可點的標名(歐亞大陸、中央山脈、花東海岸、菲律賓海板塊),它是封面不是工具。

桌機線框(1440×900):

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ ▨ 台灣地層成長史      從問題找  七章故事  地質學在學什麼  專題▾ 地層▾ 更多▾  動態 開 │ 56
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                    (留白 56)  │
│  ── 2.7 億年 → 今天 / 七章                                                     │
│                                              這個網頁給每個對台灣好奇的人,      │
│  台灣地層成長史                               不需要先學過地質。你可以在這裡看    │
│  (60px serif)                                台灣怎麼形成,也看看地質學在學什麼。 │
│                                                                              │
│                                              [ 從頭看七章故事 → ]  地質學在學什麼 ↓│
│                                                                              │
│  ·  ·  ·  ·  ·  (紙色天空,無框,直接接上剖面圖) ·  ·  ·  ·  ·  ·  ·  ·  ·  ·   │
│  ～～～遠山～～～～～～▲▲中央山脈▲▲～～～～～～～～～～海～～～～～～～～～～～  │
│  ░░歐亞大陸░░▒▒▒褶皺的沉積岩▒▒▓▓板岩與片岩▓▓░░░░海岸山脈░░▒菲律賓海板塊▒▒  │ 圖高
│  ░░░░░░░░░░░░▒▒▒▒▒▒▒▒▒▒▒▒▒▒▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░░░░▒▒▒▒▒▒▒▒▒▒▒▒▒▒  │ 46vh
│  ──────────────────────────────────────────────────────────────────────────  │ 1px 墨線
│  圖版 6 · 今天的台灣,由西向東切開                                  示意圖,非實際比例│
│                                                                              │
│  ●────────○────────○────────○────────○────────○────────○                    │ 年代尺
│  1         2        3        4        5        6        7                    │(可點)
│  2.7 億年   …        …        …      600 萬年    …       今天                   │
└─────────────────────────────── 首屏到此(約 880) ─────────────────────────────┘
│  ────────────────────────────────────────────────────────────────────────    │
│  ── 01  從問題找                                    ⌕ 找地層或地名 __________   │
│  你想知道什麼?                                                                │
│  ─────────────────────────────────  ─────────────────────────────────        │
│  01  台灣是怎麼形成的?           →   02  南海是怎麼張開的?            →         │
│  ─────────────────────────────────  ─────────────────────────────────        │
│  03  台灣的山怎麼長出來的?        →   04  宜蘭平原和龜山島怎麼來的?     →         │
│  ─────────────────────────────────  ─────────────────────────────────        │
│  05  台北盆地怎麼形成的?          →   06  北部的火山從哪裡來?          →         │
│  ─────────────────────────────────  ─────────────────────────────────        │
```

手機線框(390 寬):

```
┌────────────────────────────────┐
│ ▨ 台灣地層成長史        目錄 ≡  │ 52
├────────────────────────────────┤
│                                │
│ ── 2.7 億年 → 今天 / 七章       │
│ 台灣地層                        │
│ 成長史              (36px)     │
│                                │
│ 這個網頁給每個對台灣好奇的人,   │
│ 不需要先學過地質。…             │
│                                │
│ [   從頭看七章故事 →         ]  │ 48 高,滿寬
│  地質學在學什麼 ↓               │ 連結,44 高
│                                │
│ · · (紙色天空接圖,左右出血) · · │
│～～～▲▲中央山脈▲▲～～～海～～～│ 圖高 280
│▒▒▒▒▓▓▓▓▓▓▓▓░░░░▒▒▒▒▒▒▒▒▒▒│ 左右貼齊螢幕邊
│────────────────────────────────│
│ 圖版 6 · 今天的台灣             │
│ ●──○──○──○──○──○──○          │ 年代尺,每格 ≥44
│ 1  2  3  4  5  6  7            │
│                                │
│ ────────────────────────────── │
│ ── 01  從問題找                 │
│ 你想知道什麼?                  │
│ ────────────────────────────── │
│ 01  台灣是怎麼形成的?       →  │ 每列 ≥56
│ ────────────────────────────── │
│ 02  南海是怎麼張開的?       →  │
│ ────────────────────────────── │
│  …(共六列)                    │
│ ⌕ 找地層或地名 ______________   │ 48 高
└────────────────────────────────┘
```

### 六個問題

做成目錄條目,不做成方框按鈕:

- 桌機 2 欄 3 列,手機 1 欄 6 列。每列上方一條 1 px `--line`,最後一列下方也有一條。
- 每列:赭色編號(`--num` 22 px)+ 問題(serif 20 px,手機 18)+ 靠右箭頭 →。整列是一個 `<button>`,最小高 64(手機 56)。
- 懸停:底色變 `--block`,箭頭向右移 4 px,問題文字加底線。按下:`--paper3`。
- 點開後的簡答(現況的 `.qa`)在該列下方展開,左邊 2 px `--rust` 直線,內文 17 px,最後一行是「一步一步看圖 →」主要按鈕,啟動導覽。
- 搜尋框放在區塊標題同一列的右邊(手機放在六個問題下面),見第 6 節。

### 故事章節(`#story`)

順序:章節標題區 → 固定的章節列 → 剖面圖 → 圖說列 → 圖例 → 對照表 → 地層清單。

桌機線框:

```
│ ──────────────────────────────────────────────────────────────────────────  │
│ ── 02  七章故事                                                              │
│ 台灣是怎麼長出來的                                                           │
│                                                                             │
├═════════════════════════════════════════════════════════════════════════════┤ 固定在導覽列下方
│ ← 上一章      ○───○───○───○───●───○───○       第 5 章 / 共 7 章      下一章 → │ 高 56
│               1   2   3   4   5   6   7                                      │ 下緣 1px 墨線
├═════════════════════════════════════════════════════════════════════════════┤
│                                                                             │
│  5        ── 約 600 萬年前                  菲律賓海板塊往西推,最先受力的是靠外 │
│ (72px     碰撞開始,台灣冒出頭               側的陸坡。第 4 章藍框裡的深水泥被壓 │
│  赭色)    (28px serif)                     成板岩,連同底下更老的基盤一起推高…  │
│  ← 5 欄 →                                  ← 7 欄,欄寬上限 38em →            │
│                                                                             │
│ 西 ──                                                                 ── 東  │
│ · · · · · · · · (紙色天空) · · ┌雪山山脈的材料┐ · · ┌① 脊梁山脈先隆起┐ · · · │
│ ～～～大陸～～～╲～～～～海～～～～～│～～～～～▲▲▲│▲▲～～～～～～～火山島～～～  │
│ ░░░░░░░░░░░░░░╲▒▒▒▒▒▒▒▒▒▒▒▒▒●▒▒▒▒▓▓▓▓▓●▓▓▓▓▒▒▒▒▒▒▒▒░░░▓▓▓▓░░░░░  │ 1600:740
│ ░░歐亞大陸地殼░░░╲▒▒[乾溝層·大桶山層]▒▓▓[廬山層·畢祿山層]▓▒▒▒░░[呂宋島弧]░░  │ 滿 12 欄
│ ░░░░░░░░░░░░░░░░╲▒▒▒▒▒▒F1▒▒▒▒▒F2▓▓▓▓▓▓▓▓F3▒▒▒◁══ 菲律賓海板塊推擠 ░░  │
│ ──────────────────────────────────────────────────────────────────────────  │ 1px 墨線
│ 圖版 5 · 約 600 萬年前                      示意圖,非實際比例,垂直誇大   ⊕ 放大 │ 圖說列
│                                                                             │
│ ── 怎麼讀這張圖                                                              │
│ 沉積物粗細  礫 ▇▇▇▇▓▓▓▒▒▒░░░ 泥    ┄┄▷ 泥沙搬運方向    ▭ 可以點的地層        │ 圖例一列
│                                                                             │
│ ── 先後與山脈                                                                │
│ ═══════════════════════════════════════════════════════════════════════════ │ 1.5px 墨線
│ 山脈          第 4 章的材料                 受擠壓後的岩石                     │ 表頭:小眉標樣式
│ ─────────────────────────────────────────────────────────────────────────── │
│ ▍脊梁山脈     ▨ 外側陸坡的深水泥 廬山層…     ▨ 板岩                            │
│ ─────────────────────────────────────────────────────────────────────────── │
│ ▍雪山山脈     ▨ 張裂盆地的砂與泥…           ▨ 還在海裡,尚未變形                │
│ ─────────────────────────────────────────────────────────────────────────── │
│                                                                             │
│ ── 這一章出現的地層                   (兩欄清單,每條一列,細線分隔)            │
```

手機線框:

```
├────────────────────────────────┤ 固定
│ ←   第 5 章 / 共 7 章       →  │ 高 52,左右箭頭鈕各 48×48
│     碰撞開始,台灣冒出頭         │ 章名 15px,單行截斷
├────────────────────────────────┤
│ 5   ── 約 600 萬年前            │
│     碰撞開始,台灣冒出頭 (22px)  │
│                                │
│ 菲律賓海板塊往西推,最先受力的   │
│ 是靠外側的陸坡。…               │
│                                │
│ 西 ──                 (左右滑動)│
│ · · ┌① 脊梁山脈先隆起┐ · · · · │ 圖區左右出血
│～～～～～～▲▲│▲▲～～～～～～～│ 高 min(62vh, 480px)
│▒▒▒●▒▒▓▓▓●▓▓▓▒▒▒▒▒▒▒▒▒▒│ 可橫向捲動
│▒[大桶山層]▓[廬山層·畢祿山層]▒▒│ 右緣 24px 漸淡成紙色
│▒▒▒F1▒▒▒F2▓▓▓▓▓F3▒▒◁══▒▒▒│ 表示右邊還有
│────────────────────────────────│
│ ▂▂▂▃▃▃▃▃▂▂▂▂▂▂▂▂▂▂▂▂▂▂▂▂  │ 全圖縮圖條,高 44,
│      └──┘ 目前看到的範圍        │ 框出目前視窗,可拖
│ 圖版 5 · 示意圖,非實際比例      │
│ [ 看全圖 ]                     │ 44 高,切換成縮到滿寬
│                                │
│ ── 怎麼讀這張圖                 │
│ 礫 ▇▇▓▓▒▒░░ 泥                │
│ ┄▷ 泥沙搬運方向                 │
│ ▭ 可以點的地層                  │
│                                │
│ ── 先後與山脈                   │
│ ══════════════════════════════ │
│ ▍脊梁山脈                       │
│ 第 4 章的材料                   │ 每格前加小眉標當欄名
│ ▨ 外側陸坡的深水泥…             │
│ 受擠壓後的岩石                  │
│ ▨ 板岩                         │
│ ────────────────────────────── │
```

細節:

- 固定章節列 `top` 等於導覽列高度,底色 `--paper`,下緣 1 px `--ink`。現況的章節列夾在兩條線之間又貼著文字,文字從它底下穿過去時很亂;新版因為底色不透明、下緣有墨線,捲動時乾淨。
- 「上一章」是文字鈕(無框),「下一章」是實心墨色鈕。第 1 章的上一章、第 7 章的下一章用 `aria-disabled` 並降到 `--ink3`,不要隱藏,位置才不會跳。
- 年代尺的刻度等距,不按真實時間比例(2.7 億年到 600 萬年差太多),所以尺的右端加一行 14 px 註記「刻度不等距」。
- 手機版現況在圖下放七個方塊數字鈕;改用固定列的左右箭頭,加上圖下的縮圖條。章節跳選由年代尺負責(手機上年代尺只放在章節標題區,不放進固定列)。
- 圖說列的「放大」:桌機開滿版檢視(`<dialog>`,紙色底,圖置中,Esc 關閉),疊圖功能照常。這是新增的小功能,做不了可以先省略,不影響其他版面。

### 內容分頁(南海張開 4 個年代、宜蘭 5 步)

用年代尺樣式的分頁,不用方框按鈕:一條線、每個刻度一個圓點,下方第一行是年代或步驟號(`--num`),第二行是短名。選中的圓點實心赭色、文字加粗。每個刻度的可點範圍至少 44×44。

分頁下方用「圖 7 欄+文字 5 欄」;圖在左,文字在右並 `position: sticky`。寬度 <1024 改單欄,圖在上。圖一律襯 `--block` 底、無框,下面一行圖說。

三座山脈:三欄,每欄頂端一條 6 px 的色帶(雪山橘、中央藍、海岸山脈用 `--g-mud`),色帶下 1 px 墨線,欄名用 `--xs-ink`/`--cr-ink`/`--ink`。拿掉現況整塊彩色表頭與白底方框,欄與欄之間用 1 px `--line` 直線。

立體堆積的三維畫布:背景改 `--block`(淺色),邊界 1 px `--ink` 只畫下緣。如果三維材質在淺底上不好看,才退回 `--stage` 深底,那是全站唯一的深色塊。

### 地層說明側欄

- 桌機:靠右,寬 400,從導覽列下緣到底,底色 `--block`,左緣 1 px `--ink`,無陰影、無遮罩(圖要能繼續點)。打開時主內容不位移。
- 手機:底部抽屜,最高 72vh,上緣 1.5 px `--ink`,頂端一條 36×3 的 `--line2` 把手,內容可捲動。
- 內容順序:小眉標(年代 · 所屬山脈)→ 地層名(serif 26)→ 粒徑標籤 → 台灣位置小地圖(寬 168,桌機靠右浮動,手機置中)→ 說明(16 px/1.75)→「在哪一章出現」連結列。
- 關閉鈕在右上,44×44,只有 ✕ 圖示加 `aria-label="關閉說明"`。
- 小地圖:紙色海、`--paper3` 的陸地、0.75 px 墨色海岸線、分布範圍用該地層的岩性色加 1 px 墨邊。不要用深色底圖。

### 導覽步驟列(六條導覽)

固定在底部,高 64 加 `env(safe-area-inset-bottom)`,底色 `--paper`,上緣 1.5 px `--ink`。

```
│ ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬───────────────────────────────  │ 3px 進度線:走過的赭色,未走的 --line
│ ── 台灣是怎麼形成的?   步驟 2 / 5      ← 上一步  [ 下一步 → ]   ✕ │
```

手機只留「2 / 5」「←」「下一步 →」「✕」四樣,導覽名稱省略。開啟時 `body` 加等高的 `padding-bottom`。側欄(手機抽屜)與步驟列同時出現時,抽屜的 `bottom` 墊高 64。

### 頁尾

上緣 1.5 px `--ink`,上下內距 48。三欄:左邊標誌加一句話說明;中間資料來源與授權連結;右邊「動態 開/關」與「回到最上面 ↑」。字級 14,色 `--ink2`。手機單欄。

---

## 5. 剖面圖的美術指導

### 對試做底圖的判斷

岩石有質感、地形有立體感,這兩點比現況好很多,方向是對的。問題是它現在是一張「熱帶 CG 風景」:飽和的藍天白雲、土耳其藍的海、鮮綠的陸地、發光的橘色地函。放到米色紙上會像貼了一張螢幕截圖,而且彩度比粒徑語意色還高,讀者分不出哪些顏色有意義。目標是把它拉成「印在紙上的手繪地質圖版」:低彩度、有墨線、有岩性符號。

### 要改的地方(逐項)

1. **天空(y 0–125)**:拿掉藍天與雲。y 0–24 填純 `#F5F1E6`(必須與頁面完全同色,webp 要用無損或高品質存這一帶,避免色差);y 24–125 漸變到海霧色 `#E3E4D8`。地平線不畫線,靠遠山與霧的明度差。
2. **海面**:現在約 `#2FB8C0`,太熱帶。改成灰青,近岸 `#9DB9B4`、遠處 `#6C929A`,往地平線融進 `#E3E4D8`。浪花白邊保留但降到 40% 不透明。
3. **水體剖面**:現在是垂直條紋,看起來像瀑布或布簾。改成平的漸層,海面下 `#8FB1B0`(70% 不透明)到深處 `#3F6672`,條紋全拿掉。可加每 16 px 一條 1 px 的水平淺線(8% 白)表示水層。海平面線 1.5 px `#F5F1E6`、80% 不透明。
4. **陸地植被**:現在約 `#4E9A2E`。改成苔綠 `#869A6E`,亮面 `#B4BC93`,暗面 `#5E7355`。光源固定在左上(西北)。雜訊頻率降一半,不要草皮顆粒感。高山(第 6 章)裸岩用 `#A9A493`。
5. **大陸地殼基盤**:現在是暖橘砂色加大塊陰影斑,像海綿蛋糕,而且佔了畫面四成。改成 `#E4D3B6`,顆粒對比減半,拿掉大塊暗斑;上面加稀疏的短十字符號(長 7 px、0.75 px、墨色 14% 不透明、不規則分布),這是地殼與花崗質岩的慣用符號。
6. **地函**:現在是發光的橘棕 `#B5651D`。改成不發光的褐 `#8E7455` 到底部 `#6F5943`,拿掉橘色光暈。海洋地殼的鵝卵石紋保留,色改 `#5F7C78`。
7. **沉積岩的質感**:現在是被拉長的筆刷紋,像動態模糊。改成明確的「層面線」:0.75 px、墨色 30% 不透明,在該層的頂面與底面之間內插,間距 9–14 px 並帶一點隨機。再疊岩性符號:砂是小圓點(半徑 1.2,間距約 14),礫是橢圓卵石(現在的可留,邊線改墨色 0.75 px),泥是短橫線(長 8,間距約 16),煤層是 3 px 實心墨線。粒徑底色不可動(見下面的規則)。
8. **輪廓線**:現在全部是約 2 px 的純黑。改成 `#1B2A32`,並分三級:地層內的層面 0.75 px;地層之間的界線 1.25 px;地表線與大單元(地殼對地函、板塊對板塊)2.25 px。不整合面用 2 px 波浪線(波長 14、振幅 2.5)。
9. **板岩與片岩帶(第 5、6 章)**:現在是幾條同傾角的平行色帶,像斜放的木板,這就是使用者說的「缺少褶皺」。做法:
   - 每條帶內畫葉理線:0.75–1 px、墨色 38% 不透明。
   - 線要畫成緊密的不對稱褶皺,向西倒(西翼陡、東翼緩),軸面與該帶的傾斜方向平行。波長 60–110 px,振幅 18–40 px。
   - 由西往東越來越緊:板岩帶是緊閉褶皺,片岩帶是等斜褶皺再加細小的皺褶劈理(波長 8–10、振幅 2),大理岩透鏡體畫成被拉斷的香腸狀,兩端收尖。
   - 帶與帶之間的界線本身也要微微起伏,不要是直線。
10. **西部褶皺逆衝帶(第 6、7 章)**:層面線必須跟著構造彎,不能被斷層直接切掉。每一片逆衝岩片是一個斷坡背斜:斷層由深處的滑脫面向上變陡(鏟形),上盤地層在斷層前端拱起成背斜,下盤靠斷層處有一點拖曳向斜。岩片由東往西疊瓦狀排列,最西邊的最年輕、變形最輕。滑脫面畫成一條平緩的 2.25 px 線。
11. **火山**:現在的紅約 `#D9482B`,和斷層紅太近也太亮。改成偏褐的赭紅 `#B65A3C`,內層 `#9C4630`;岩漿通道 3 px `#F0932B`,外暈半徑不超過 6 px。煙改成 `#8C8C84`、25% 不透明。
12. **第 1 章的深成岩與透鏡體**:現在是正橢圓與六邊形,一眼就是幾何圖元。改成不規則的圓瘤狀輪廓(邊緣有 3–5 個凸瓣),花崗岩填 `#D9A79A` 加短十字符號,大理岩填 `#EDEAE2` 加磚紋。
13. **第 4 章的藍色岩塊**:`#2E4BD0` 是全圖最飽和的顏色,改成 `#48669C`。**利吉層的紫色**改 `#9A8FAE`,岩塊邊線 0.75 px 墨色。
14. **圖的邊緣**:上緣融進紙;左右兩側直接切到容器邊;下緣由 HTML 畫 1 px 墨線。圖本身不要畫外框,也不要做暈影。

### 整體調色規則

- 岩石彩度 ×0.7;天空、海、植被彩度 ×0.5。
- 全圖最後疊一層 `#F5F1E6` 色彩增值(multiply),再加 2–3% 的單色細顆粒,讓它有紙的底。
- **粒徑語意色不參與降彩度。** 礫、砂、泥三個底色處理後,在該層中央取樣,每個 RGB 色版與 `#D98F3D`、`#E8C75B`、`#4C5F73` 的差距要在 ±8 以內;疊在上面的層面線與符號造成的明度起伏不超過 ±6%。圖例色帶才對得上。
- 其他岩石的顏色都要比粒徑色「灰」一階,讓粒徑色成為圖上彩度最高的東西。

### 疊圖(SVG,1600×740 座標)

顯示倍率:桌機 1240 寬時是 0.775,手機橫向捲動時最小寬 1040、倍率 0.65。以下尺寸都換算過,最小字在手機上不低於 13 px。

**可點選的地層面**
- 平常:透明填色,無邊線(邊線已在底圖上)。
- 懸停與鍵盤焦點:面的邊線 3 px `#FFFDF7`,外加 1.25 px `#1B2A32`。
- 選取:邊線 5 px `#F2C200`,內外各一條 1.5 px `#1B2A32`(墨線夾黃,因為黃色在砂岩上只有 1.1 的對比)。其他面蓋一層 `#F5F1E6`、35% 不透明,讓選中的浮出來。
- 每個面要有一塊透明的點擊區,最小 68×68(手機上等於 44 px)。面太小的,點擊區以標名牌為中心擴大。

**地層標名牌(可點)**
- 牌子:填 `#FFFDF7`、96% 不透明,邊線 1 px `#1B2A32`,圓角 2,高 38,左右內距 12。
- 字:`--fig` 700,22 px,填 `#1B2A32`,不描邊。現況那種粗白描邊的字全部改成這種牌子,這是最能立刻去掉簡陋感的一步。
- 牌子右端加一個 8 px 的「›」,表示可以點。選取時牌子填 `#F2C200`。
- 兩個地層並列時寫成「廬山層 · 畢祿山層」,間隔號前後各空 6 px。

**不可點的說明字(地名、板塊名、構造名)**
- 不加牌子。`--fig` 500,20 px,填 `#1B2A32`,加 4 px 的 `#F5F1E6` 光暈(`paint-order: stroke`,不透明度 85%)。在深色岩石或地函上改成填 `#FFFDF7`、光暈 `#1B2A32` 3 px。
- 海域與板塊名(台灣海峽、菲律賓海板塊)用地圖寫法:18 px、字距 0.3em、填 `--ink2`,沿水面水平放。

**引線**
- 1.25 px `#1B2A32`,只走垂直或 45°,最多一個折點。岩石端加半徑 3.5 的實心墨點,牌子端直接接牌緣。引線經過深色岩石時,底下墊 3.5 px 的 `#F5F1E6`、70% 不透明。

**山脈範圍框與標名**
- 範圍框:4 px,`#FFB000` 或 `#5CC8FF`,內側加 1 px `#1B2A32`。
- 標名牌:高 36,填山脈色,邊線 1 px 墨色,字 `#1B2A32` 700、20 px(墨色在橘上 8.05、在藍上 7.84)。放在天空區,用 1.5 px 同色引線加墨色細邊往下指。
- 順序編號:半徑 13 的圓,填 `#FFFDF7`,邊線 1.5 px 墨色,數字 `--num` 17 px。不要用 ①②這類字元,各平台字形差太多。

**斷層**
- 線:3.5 px `#9B1C1C`,底下墊 6.5 px `#F5F1E6`、85% 不透明(讓紅線在板岩與地函上看得見)。
- 推測或尚未活動的斷層:虛線 12 實 7 空。
- 逆衝斷層:上盤那一側每 56 px 一個實心三角齒,邊長 12,填 `#9B1C1C`。
- 滑動方向:斷層兩側各一支半箭頭,長 40、線寬 2,`#9B1C1C`。
- 代號牌:矩形高 30、左右內距 9、無圓角,填 `#9B1C1C`,字 `#FFFDF7` 700、19 px,例如「F2 梨山斷層」。牌子壓在線上,不用引線。

**箭頭**
- 板塊推擠:空心箭頭。箭身寬 12、箭頭 34×30,填 `#FFFDF7`,邊線 1.5 px 墨色。旁邊的字用「不可點的說明字」樣式。
- 泥沙搬運:5 px `#FFFDF7` 虛線(16 實 10 空),底下墊 8 px `#1B2A32`、55% 不透明;箭頭 20×18 同色。流動的動畫保留(見第 7 節)。
- 隆起或沉降:垂直空心箭頭,同板塊箭頭但箭身寬 8。

**方向與比例**
- 左上 (28, 44):「西」加一條 36 px 的 1.25 px 墨線;右上 (1572, 44) 靠右對齊:一條線加「東」。字 `--fig` 700、22 px、`--ink`。它們落在紙色天空上,不需要底牌。現況深色角落的白字方塊拿掉。
- 海平面:右緣 (1576, 海平面 y−8) 靠右寫「海平面」,16 px、`--ink2`。
- 「示意圖,非實際比例」和年代移出圖面,放到圖下的圖說列(HTML)。圖內不再有深色資訊條。若圖會被單獨下載或放大檢視,放大檢視的介面同樣要帶這行字。

---

## 6. 元件樣式

**按鈕**(`.btn`)
- 高 44(手機主要按鈕 48),左右內距 18,圓角 2,字 15 px/600/字距 0.04em。
- 主要:底 `--ink`、字 `--paper`。懸停底 `#2A3D47`;按下底 `#101B21`。
- 次要:透明底、1 px `--ink` 框、字 `--ink`。懸停底 `--block`。
- 文字鈕:無框無底,字 `--teal`,底線偏移 4 px。用在「上一章」「地質學在學什麼 ↓」。
- 停用:字 `--ink3`、框 `--line`,`cursor: not-allowed`,仍可被讀屏讀到。
- 一個畫面只能有一個主要按鈕。

**分頁**(`.x-tabs`)
- 底線式:整列下緣 1 px `--line`;每個分頁高 44、左右內距 14,字 `--ink2`。選中:字 `--ink`/700,下緣 2 px `--rust` 蓋在整列的線上。懸停:字 `--ink`,下緣 2 px `--line2`。
- 年代與步驟用年代尺樣式(第 4 節)。
- 分頁超過一列時橫向捲動,不換行;右緣 24 px 漸淡。

**連結**
- 內文連結:字 `--teal`,底線 1 px、偏移 4 px、色為 `--teal` 的 45%。懸停:字 `--teal2`,底線實色。
- 文中可點的地層名(`.in-link`):同上但字重 700,懸停時底色 `--tip`。不要再用整塊黃底。
- 外部來源連結後面加「↗」。

**標籤**
- 高 26,左右內距 8,圓角 2,13 px/600。底 `--block`,邊 1 px `--line`,字 `--ink2`。
- 粒徑標籤:左邊加一個 10×10 的色塊(墨色 1 px 邊),字是「礫」「砂」「泥」。
- 山脈標籤:左邊 4 px 色條,字用 `--xs-ink` 或 `--cr-ink`。

**表格與對照表**(`.rk-g` 等)
- 無外框、無直線、無黑底表頭。表頭上緣 1.5 px `--ink`、下緣 1 px `--ink`,字用小眉標樣式但色 `--ink2`。資料列之間 1 px `--line`。格內距上下 12、左右 16(第一欄左內距 0)。
- 第一欄(山脈或地層名)serif 600、17 px,前面可帶 4 px 色條。
- 目前相關的列(`.on`):底 `--tip`,左緣 3 px `--pick` 加 1 px `--ink`。
- 岩性色塊:44×20,1 px `--ink` 邊,要帶岩性符號(和底圖同一套:點、短橫、十字)。
- 手機:每列改成直排,每格前面用小眉標寫欄名。
- 橫向資料多的表(地層對比)外面包可捲動容器,第一欄 `position: sticky; left: 0`,底色 `--paper`。

**摺疊**(`<details>`)
- `summary` 高至少 52,上緣 1 px `--line`,最後一項下緣也有。字 serif 600、18 px。右邊一個「+」(展開後變「−」),`--rust`、`--num` 22 px。
- 展開內容左右不縮排,下內距 20。不加框、不加底色。
- 「還在爭論的事」每一題用這個樣式,題目前加赭色編號。

**搜尋框**
- 只有底線:高 48,透明底,下緣 1.5 px `--ink`(邊界對比 13.07),左邊 18 px 放大鏡圖示(`--ink2`),字 17 px,佔位字 `--ink3`(5.67)。
- 標籤「找地層或地名」放在框的上方,小眉標樣式但色 `--ink2`。不要只靠佔位字當標籤。
- 聚焦:下緣變 2.5 px `--teal`,不加外框光暈。
- 結果清單:接在框下,每筆一列高 48、1 px `--line` 分隔;地層名 700,後面接年代(`--num`、`--ink2`)。沒有結果時寫「找不到『…』。試試『木山』或『太魯閣』。」

**提示塊**(`.x-guide`)
- 底 `--tip`,左緣 3 px `--tip-ink`,無框,內距 16 20。標題 15 px/700/`--tip-ink`,內文 16 px/`--ink`(12.13)。

**焦點與懸停**
- 鍵盤焦點一律 `outline: 3px solid var(--teal); outline-offset: 3px`,圓角 2。在深色底(`--stage`)上改成 `--paper`。`--teal` 對紙 6.89,過 3:1。
- 用 `:focus-visible`,滑鼠點擊不出現外框。
- 圖中的地層面:焦點樣式等同懸停樣式(紙色 3 px 加墨色 1.25 px)。
- 懸停只改顏色或底色,不位移、不放大;唯一例外是問題列的箭頭右移 4 px。
- 所有可點元素最小 44×44;文字連結行高不足時用上下 `padding` 補。

---

## 7. 動態

只保留這些:

| 動態 | 時間 | 說明 |
|---|---|---|
| 顏色、底色、底線變化 | 140 ms ease-out | 懸停與按下 |
| 側欄滑入 | 220 ms cubic-bezier(.2,.7,.2,1) | 桌機由右、手機由下,位移 16 px 加淡入 |
| 換章 | 240 ms | 舊圖淡出同時新圖淡入;疊圖標名晚 80 ms 出現 |
| 分頁內容切換 | 180 ms | 只淡入 |
| 泥沙搬運虛線流動 | 1.6 s 線性循環 | 只在該圖進入視窗時播放,離開就暫停 |
| 選取地層 | 160 ms | 黃框線寬由 0 到 5 |
| 捲到錨點 | 瀏覽器平滑捲動 | `scroll-behavior: smooth` |

不做的:捲動進場動畫、視差、數字跳動、按鈕彈跳、首屏圖片的任何自動動畫。

減少動態:`@media (prefers-reduced-motion: reduce)` 與手動開關(`html[data-motion="off"]`)套同一組規則。全部轉場與動畫時間歸零,虛線停在靜止狀態,換章直接切換,平滑捲動關閉。開關狀態存 `localStorage`,手動設定優先於系統設定。開關文字寫「動態 開」「動態 關」,用 `aria-pressed`。

---

## 8. CSS

變數名稱沿用現有的;`.sheet`、`.btn`、`#top .top-nav`、`.x-tabs`、`.x-link`、`.x-guide`、`.x-card`、`.evo-t`、`.x-t`、`#story .ch-nav`、`#story .rk-g` 是現有的類別。標了「新」的類別需要在 HTML 或產生器裡加上。貼在現有 `ui.css` 之後即可覆蓋;舊的 `.sheet` 框線、四角括號(用 `--l` 漸層畫的那組背景)要刪掉。

```css
/* ========== 變數 ========== */
:root{
  --paper:#F5F1E6; --block:#ECE6D6; --paper3:#E0D8C4; --white:#FFFDF7;
  --ink:#1B2A32; --ink2:#44535A; --ink3:#566162;
  --line:#C7BDA8; --line2:#7D7663;
  --rust:#94391E; --teal:#1D5C50; --teal2:#154539;
  --tip:#F6E9B8; --tip-ink:#6B4700;
  --stage:#17252C; --stage-text:#F5F1E6; --stage-text2:#C3CCC8;
  --pick:#F2C200; --warn:#9B1C1C;
  --g-gravel:#D98F3D; --g-sand:#E8C75B; --g-mud:#4C5F73;
  --xs:#FFB000; --xs-ink:#7A4E00; --cr:#5CC8FF; --cr-ink:#0C5878;

  --serif:"Songti TC","Noto Serif TC","Noto Serif CJK TC","Source Han Serif TC","Source Han Serif TW","PingFang TC","Microsoft JhengHei",serif;
  --sans:"PingFang TC","Microsoft JhengHei","Noto Sans TC","Noto Sans CJK TC","Heiti TC",system-ui,sans-serif;
  --num:"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,"Noto Serif",serif;
  --fig:"PingFang TC","Microsoft JhengHei","Noto Sans TC","Noto Sans CJK TC",sans-serif;

  --page:1240px; --gutter:40px; --nav-h:56px; --bar-h:56px;
  --sec-y:96px; --r:2px;
  --t-fast:140ms; --t-mid:220ms; --ease:cubic-bezier(.2,.7,.2,1);

  --fs-h1:60px; --fs-h2:36px; --fs-h3:28px; --fs-h4:20px;
  --fs-lead:20px; --fs-body:17px; --fs-sm:15px; --fs-xs:14px; --fs-eyebrow:13px; --fs-chno:72px;
}
@media(max-width:1023px){:root{--gutter:24px;--sec-y:72px;--fs-h1:46px;--fs-h2:31px;--fs-h3:24px}}
@media(max-width:767px){:root{--gutter:18px;--nav-h:52px;--bar-h:52px;--sec-y:56px;
  --fs-h1:36px;--fs-h2:27px;--fs-h3:22px;--fs-h4:18px;--fs-lead:18px;--fs-eyebrow:12.5px;--fs-chno:44px}}

/* ========== 基礎 ========== */
html{scroll-behavior:smooth;scroll-padding-top:calc(var(--nav-h) + var(--bar-h) + 16px);-webkit-text-size-adjust:100%}
body{margin:0;background:var(--paper);color:var(--ink);font:400 var(--fs-body)/1.85 var(--sans);
  font-variant-numeric:lining-nums;text-rendering:optimizeLegibility;-webkit-font-smoothing:antialiased}
h1,h2,h3{margin:0;font-family:var(--serif);font-weight:600;text-wrap:balance}
h1{font-size:var(--fs-h1);line-height:1.15;letter-spacing:.06em}
h2{font-size:var(--fs-h2);line-height:1.25;letter-spacing:.03em}
h3{font-size:var(--fs-h3);line-height:1.3;letter-spacing:.02em}
h4{margin:0;font:700 var(--fs-h4)/1.45 var(--sans);letter-spacing:.01em}
p{margin:0 0 .9em;max-width:38em}
.lead{max-width:30em;font-size:var(--fs-lead);line-height:1.75;color:var(--ink2)}          /* 新 */
.num{font-family:var(--num);font-variant-numeric:lining-nums tabular-nums}                 /* 新 */
:focus{outline:0}
:focus-visible{outline:3px solid var(--teal);outline-offset:3px;border-radius:var(--r)}

/* 小眉標:赭色短橫線 + 文字 */
.eyebrow{display:flex;align-items:center;gap:12px;margin:0 0 14px;                         /* 新 */
  font:700 var(--fs-eyebrow)/1 var(--sans);letter-spacing:.16em;color:var(--rust)}
.eyebrow::before{content:"";flex:none;width:28px;height:1px;background:currentColor}
.eyebrow .num{font-size:1.15em;letter-spacing:.04em}

/* ========== 區塊:拿掉方框,只留一條墨線 ========== */
.sheet{max-width:var(--page);margin:0 auto;padding:var(--sec-y) var(--gutter);
  background:none;border:0;border-top:1.5px solid var(--ink);box-shadow:none}
.sheet:first-of-type{border-top:0;padding-top:56px}
.sheet>h2+.lead{margin-top:14px}
.sheet>h2,.sheet>.lead{margin-bottom:32px}

/* ========== 頂部導覽 ========== */
#top{position:sticky;top:0;z-index:40;height:var(--nav-h);display:flex;align-items:center;gap:24px;
  padding:0 var(--gutter);background:var(--paper);border-bottom:1px solid var(--line)}
#top h1,#top .brand{display:flex;align-items:center;gap:10px;margin:0;
  font:600 20px/1 var(--serif);letter-spacing:.06em;color:var(--ink);text-decoration:none}
#top .top-nav{display:flex;align-items:stretch;gap:4px;height:100%;margin-left:auto}
#top .top-nav a,#top .top-nav summary,#top .top-nav button{
  display:flex;align-items:center;min-height:44px;padding:0 12px;border:0;background:none;cursor:pointer;
  font:500 15px/1 var(--sans);letter-spacing:.04em;color:var(--ink2);text-decoration:none;
  border-bottom:2px solid transparent;margin-bottom:-1px;transition:color var(--t-fast),border-color var(--t-fast)}
#top .top-nav a:hover,#top .top-nav summary:hover{color:var(--ink);border-bottom-color:var(--line2)}
#top .top-nav [aria-current]{color:var(--ink);font-weight:700;border-bottom-color:var(--rust)}
#top .top-nav details{position:relative;display:flex}
#top .top-nav summary{list-style:none}#top .top-nav summary::-webkit-details-marker{display:none}
#top .top-nav summary::after{content:"";width:6px;height:6px;margin-left:8px;
  border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(-2px) rotate(45deg)}
#top .top-nav .menu{position:absolute;top:100%;right:0;min-width:220px;padding:6px 0;                 /* 新 */
  background:var(--paper);border:1px solid var(--ink)}
#top .top-nav .menu a{min-height:44px;padding:0 18px;border:0;margin:0}
#top .top-nav .menu a:hover{background:var(--block)}
#top .toc-btn{display:none}                                                                            /* 新 */
@media(max-width:1099px){
  #top .top-nav{display:none}
  #top .toc-btn{display:flex;align-items:center;gap:8px;min-width:44px;min-height:44px;margin-left:auto;
    padding:0 4px;border:0;background:none;font:600 15px/1 var(--sans);letter-spacing:.08em;color:var(--ink)}
}
/* 目錄面板(窄螢幕) */
.toc{position:fixed;inset:var(--nav-h) 0 0;z-index:39;overflow:auto;padding:24px var(--gutter) 40px;   /* 新 */
  background:var(--paper)}
.toc[hidden]{display:none}
.toc a{display:flex;align-items:baseline;gap:16px;min-height:52px;padding:14px 0;
  border-top:1px solid var(--line);font:600 18px/1.4 var(--serif);color:var(--ink);text-decoration:none}
.toc a .num{width:2ch;font-size:17px;font-weight:400;color:var(--rust)}
.toc .eyebrow{margin:28px 0 10px}

/* ========== 按鈕 ========== */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 18px;
  border:1px solid var(--ink);border-radius:var(--r);background:transparent;color:var(--ink);cursor:pointer;
  font:600 15px/1 var(--sans);letter-spacing:.04em;text-decoration:none;white-space:nowrap;box-shadow:none;
  transition:background-color var(--t-fast),color var(--t-fast),border-color var(--t-fast)}
.btn:hover{background:var(--block)}
.btn:active{background:var(--paper3)}
.btn.pri,.btn.on,.btn[aria-pressed="true"]{background:var(--ink);color:var(--paper)}
.btn.pri:hover{background:#2A3D47}.btn.pri:active{background:#101B21}
.btn.txt{padding:0 4px;border-color:transparent;color:var(--teal);                                     /* 新 */
  text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}
.btn.txt:hover{background:none;color:var(--teal2)}
.btn[disabled],.btn[aria-disabled="true"]{border-color:var(--line);background:none;color:var(--ink3);cursor:not-allowed}
@media(max-width:767px){.btn.pri{height:48px}}

/* ========== 連結 ========== */
a{color:var(--teal);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;
  text-decoration-color:color-mix(in srgb,var(--teal) 45%,transparent);transition:color var(--t-fast)}
a:hover{color:var(--teal2);text-decoration-color:currentColor}
.x-link,#story .in-link{color:var(--teal);font-weight:700;text-underline-offset:4px;min-height:44px}
#story .in-link{min-height:0}
#story .in-link:hover{background:var(--tip);color:var(--ink)}

/* ========== 首屏 ========== */
.hero{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:end}     /* 新 */
.hero-t{grid-column:1/8}.hero-s{grid-column:8/13;padding-bottom:6px}
.hero-s .acts{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;margin-top:20px}
.hero-fig{grid-column:1/-1;margin:28px 0 0}
@media(max-width:1023px){.hero-t,.hero-s{grid-column:1/-1}.hero-s{margin-top:18px}}

/* 圖版:上緣無框與紙相融,下緣一條墨線,圖說在下 */
.plate{margin:0}                                                                                        /* 新 */
.plate img,.plate .st-stage{display:block;width:100%}
.plate.hero-fig img{height:clamp(280px,46vh,520px);object-fit:cover;object-position:56% 60%}
.plate figcaption{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 16px;padding-top:12px;
  border-top:1px solid var(--ink);font-size:var(--fs-sm);line-height:1.65;color:var(--ink2)}
.plate figcaption b{font:700 var(--fs-eyebrow)/1.6 var(--sans);letter-spacing:.12em;color:var(--rust)}
.plate figcaption .note{margin-left:auto;font-size:var(--fs-xs)}
@media(max-width:767px){.plate.bleed{margin-left:calc(var(--gutter)*-1);margin-right:calc(var(--gutter)*-1)}
  .plate.bleed figcaption{padding-left:var(--gutter);padding-right:var(--gutter)}}

/* ========== 年代尺(章節、年代分頁、步驟分頁共用) ========== */
.ruler{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(44px,1fr);          /* 新 */
  margin:24px 0 0;padding:0;list-style:none}
.ruler::before{content:"";position:absolute;left:0;right:0;top:21px;height:1px;background:var(--ink)}
.ruler button{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:6px;
  width:100%;min-height:44px;padding:16px 8px 0 0;border:0;background:none;color:var(--ink2);cursor:pointer;text-align:left}
.ruler button::before{content:"";position:absolute;left:0;top:16px;width:11px;height:11px;border-radius:50%;
  background:var(--paper);border:1.5px solid var(--ink);box-sizing:border-box;
  transition:background-color var(--t-fast),border-color var(--t-fast)}
.ruler .n{margin-top:18px;font:400 22px/1 var(--num);color:var(--ink)}
.ruler .a{font:400 var(--fs-xs)/1.3 var(--sans)}
.ruler button:hover::before{background:var(--line)}
.ruler [aria-current]::before,.ruler [aria-selected="true"]::before{background:var(--rust);border-color:var(--rust)}
.ruler [aria-current] .n,.ruler [aria-selected="true"] .n{color:var(--rust)}
.ruler [aria-current] .a,.ruler [aria-selected="true"] .a{color:var(--ink);font-weight:700}
@media(max-width:767px){.ruler .a{display:none}.ruler [aria-current] .a,.ruler [aria-selected="true"] .a{display:block;white-space:nowrap}
  .ruler .n{font-size:18px}}

/* ========== 六個問題 ========== */
.q-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:24px;margin:0;padding:0;list-style:none;
  border-bottom:1px solid var(--line)}
.q-g>li{border-top:1px solid var(--line)}
.q-g .q{display:grid;grid-template-columns:2.4ch minmax(0,1fr) 24px;align-items:baseline;gap:14px;        /* 新 */
  width:100%;min-height:64px;padding:18px 8px 18px 0;border:0;border-radius:0;background:none;color:var(--ink);
  text-align:left;cursor:pointer;transition:background-color var(--t-fast)}
.q-g .q .num{font-size:22px;color:var(--rust)}
.q-g .q .t{font:600 20px/1.4 var(--serif)}
.q-g .q .go{justify-self:end;color:var(--ink2);transition:transform var(--t-fast)}
.q-g .q:hover{background:var(--block)}.q-g .q:hover .t{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.q-g .q:hover .go{transform:translateX(4px)}
.q-g .q:active{background:var(--paper3)}
.qa{margin:0 0 20px calc(2.4ch + 14px);padding:2px 0 2px 18px;border-left:2px solid var(--rust)}
@media(max-width:767px){.q-g{grid-template-columns:minmax(0,1fr)}.q-g .q{min-height:56px;padding:14px 4px 14px 0}
  .q-g .q .t{font-size:18px}.qa{margin-left:0}}

/* ========== 搜尋框 ========== */
.find{display:grid;gap:6px;max-width:340px}                                                              /* 新 */
.find label{font:700 var(--fs-eyebrow)/1 var(--sans);letter-spacing:.12em;color:var(--ink2)}
.find input{height:48px;padding:0 4px 0 30px;border:0;border-bottom:1.5px solid var(--ink);border-radius:0;
  background:no-repeat 2px 50%/18px url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2344535A' stroke-width='2'%3E%3Ccircle cx='10.5' cy='10.5' r='6.5'/%3E%3Cpath d='m20 20-4.8-4.8'/%3E%3C/svg%3E");
  color:var(--ink);font:400 17px/1 var(--sans)}
.find input::placeholder{color:var(--ink3);opacity:1}
.find input:focus-visible{outline:0;border-bottom:2.5px solid var(--teal)}
.hit{display:flex;align-items:baseline;gap:12px;min-height:48px;padding:10px 0;border-bottom:1px solid var(--line)}

/* ========== 故事章節 ========== */
#story .ch-nav{position:sticky;top:var(--nav-h);z-index:30;display:grid;grid-template-columns:auto minmax(0,1fr) auto;
  align-items:center;gap:16px;height:var(--bar-h);margin:0 calc(var(--gutter)*-1);padding:0 var(--gutter);
  background:var(--paper);border:0;border-bottom:1px solid var(--ink)}
#story .ch-nav .nav-lab{text-align:center;font-size:var(--fs-sm);color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#story .ch-nav .nav-lab b{font:400 17px/1 var(--num);color:var(--ink)}
@media(max-width:767px){#story .ch-nav .btn{width:48px;height:48px;padding:0;border-color:transparent}
  #story .ch-nav .btn.pri{background:var(--ink)}}

.ch-head{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:start;margin:40px 0 28px}  /* 新 */
.ch-head .no{grid-column:1/2;font:400 var(--fs-chno)/.9 var(--num);color:var(--rust)}
.ch-head .ti{grid-column:2/6}.ch-head .tx{grid-column:6/13}
@media(max-width:1023px){.ch-head{grid-template-columns:auto minmax(0,1fr);column-gap:16px}
  .ch-head .no,.ch-head .ti{grid-column:auto}.ch-head .tx{grid-column:1/-1;margin-top:16px}}

/* 剖面圖容器:不要深色底、不要框 */
.evo-svg{background:none}
#story .st-wrap{overflow-x:auto;overflow-y:hidden;scrollbar-width:thin;scrollbar-color:var(--line2) transparent}
#story .st-stage{position:relative;aspect-ratio:1600/740;min-width:1040px;background:var(--paper)}
@media(max-width:767px){#story .st-stage{height:min(62vh,480px);min-width:0;width:auto;aspect-ratio:1600/740}
  #story .st-wrap{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 24px),transparent);
    mask-image:linear-gradient(90deg,#000 calc(100% - 24px),transparent)}
  #story .st-wrap.fit .st-stage{height:auto;width:100%}#story .st-wrap.fit{-webkit-mask-image:none;mask-image:none}}

/* 圖例列 */
#story .st-gr{display:flex;flex-wrap:wrap;align-items:center;gap:10px 28px;margin-top:20px;font-size:var(--fs-sm);color:var(--ink2)}
#story .gr-bar{display:block;width:200px;height:14px;border:1px solid var(--ink);
  background:linear-gradient(90deg,var(--g-gravel),var(--g-sand) 45%,var(--g-mud))}

/* 目前選到的地層(圖下那一列) */
#story .st-pick{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;min-height:56px;margin-top:16px;padding:10px 0;
  background:none;border:0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);font-size:var(--fs-sm)}
#story .st-pick b{font:600 20px/1.3 var(--serif)}

/* ========== 表格、對照表 ========== */
table,#story .rk-g{width:100%;border-collapse:collapse;font-size:var(--fs-sm);line-height:1.65}
th{padding:10px 16px 10px 0;border-top:1.5px solid var(--ink);border-bottom:1px solid var(--ink);text-align:left;
  font:700 var(--fs-eyebrow)/1.4 var(--sans);letter-spacing:.12em;color:var(--ink2)}
td{padding:12px 16px 12px 0;border-bottom:1px solid var(--line);vertical-align:top}
tbody tr:hover td{background:var(--block)}
#story .rk-g{display:grid;gap:0;border:0;border-top:1.5px solid var(--ink);background:none}
#story .rk-g>*{padding:12px 16px 12px 0;background:none;border-bottom:1px solid var(--line)}
#story .rk-g>b{background:none;border-bottom-color:var(--ink);
  font:700 var(--fs-eyebrow)/1.4 var(--sans);letter-spacing:.12em;color:var(--ink2)}
#story .rk-n{font:600 17px/1.4 var(--serif)}
#story .rk-c.on{background:var(--tip);box-shadow:inset 3px 0 0 var(--pick),inset 4px 0 0 var(--ink);padding-left:16px}
#story .rk-s i,.x-sw{border:1px solid var(--ink)}
#story .rk-c::before{font:700 var(--fs-eyebrow)/1.6 var(--sans);letter-spacing:.12em;color:var(--ink2)}

/* ========== 分頁 ========== */
.x-tabs{display:flex;flex-wrap:nowrap;gap:0;margin:0 0 24px;overflow-x:auto;border-bottom:1px solid var(--line);scrollbar-width:none}
.x-tabs .btn{flex:none;height:44px;padding:0 14px;border:0;border-bottom:2px solid transparent;border-radius:0;margin-bottom:-1px;
  background:none;color:var(--ink2);font-weight:500}
.x-tabs .btn:hover{background:none;color:var(--ink);border-bottom-color:var(--line2)}
.x-tabs .btn.on,.x-tabs .btn[aria-selected="true"],.x-tabs .btn[aria-pressed="true"]{
  background:none;color:var(--ink);font-weight:700;border-bottom-color:var(--rust)}

/* ========== 小圖、地圖、卡片:去框,用襯紙 ========== */
.x-map,.x-model,.x-scroll .evo-svg{border:0;background:var(--block)}
.x-two figcaption{margin-top:10px;font-size:var(--fs-xs);color:var(--ink2)}
.x-card{padding:20px 0 0;background:none;border:0;border-top:1px solid var(--ink)}
.x-three{gap:0 32px}
.x-env li{background:none;border:0;border-top:6px solid var(--c);box-shadow:0 1px 0 var(--ink) inset;padding:14px 16px 14px 0}
.x-env li+li{border-left:0}
.x-ranges .x-card{padding:0;border-top:6px solid var(--c)}
.x-ranges h3{margin:0 0 12px;padding:14px 0 0;background:none;border:0;border-top:1px solid var(--ink);font:600 24px/1.3 var(--serif)}
.x-ranges .x-card:last-child h3{color:var(--ink)}
.x-ranges dt{font:700 var(--fs-eyebrow)/1.4 var(--sans);letter-spacing:.12em;color:var(--ink2)}
.x-n{background:none;border:1.5px solid var(--ink);color:var(--ink);font:400 16px/1 var(--num)}
.x-h{font:700 var(--fs-h4)/1.45 var(--sans)}
.x-src{font-size:var(--fs-xs);color:var(--ink2)}

/* ========== 標籤 ========== */
.tag{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 8px;border:1px solid var(--line);border-radius:var(--r);  /* 新 */
  background:var(--block);color:var(--ink2);font:600 13px/1 var(--sans)}
.tag i{width:10px;height:10px;border:1px solid var(--ink);background:var(--c)}
.tag.xs{border-left:4px solid var(--xs);color:var(--xs-ink)}.tag.cr{border-left:4px solid var(--cr);color:var(--cr-ink)}

/* ========== 提示塊、摺疊 ========== */
.x-guide{margin:0 0 24px;padding:16px 20px;background:var(--tip);border:0;border-left:3px solid var(--tip-ink)}
.x-guide .x-guide-t{font:700 var(--fs-sm)/1.5 var(--sans);color:var(--tip-ink)}
details.more,.more details{border-top:1px solid var(--line)}
details.more:last-of-type{border-bottom:1px solid var(--line)}
details.more>summary{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:52px;padding:10px 0;
  list-style:none;cursor:pointer;font:600 18px/1.4 var(--serif)}
details.more>summary::-webkit-details-marker{display:none}
details.more>summary::after{content:"+";flex:none;width:24px;text-align:center;font:400 22px/1 var(--num);color:var(--rust)}
details.more[open]>summary::after{content:"\2212"}
details.more>:not(summary){padding-bottom:20px}

/* ========== 地層說明側欄 ========== */
.loc-card{position:fixed;top:var(--nav-h);right:0;bottom:0;z-index:35;width:400px;max-width:100vw;overflow:auto;
  padding:28px 28px 40px;background:var(--block);border:0;border-left:1px solid var(--ink);box-shadow:none;
  transition:transform var(--t-mid) var(--ease),opacity var(--t-mid) var(--ease)}
.loc-card[hidden]{display:block;visibility:hidden;transform:translateX(16px);opacity:0}
.loc-card h3{font-size:26px}
.loc-card .loc-tx{font-size:16px;line-height:1.75}
.loc-card .loc-map{width:168px;float:right;margin:0 0 12px 16px;background:var(--paper)}
.loc-card .x{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;background:none;color:var(--ink);font-size:20px;cursor:pointer}  /* 新 */
@media(max-width:767px){
  .loc-card{top:auto;left:0;width:auto;max-height:72vh;padding:26px var(--gutter) 28px;border-left:0;border-top:1.5px solid var(--ink)}
  .loc-card::before{content:"";position:absolute;top:9px;left:50%;width:36px;height:3px;margin-left:-18px;background:var(--line2)}
  .loc-card[hidden]{transform:translateY(16px)}
  .loc-card .loc-map{float:none;display:block;margin:0 auto 12px}
  body.has-rt .loc-card{bottom:calc(64px + env(safe-area-inset-bottom))}
}

/* ========== 導覽步驟列 ========== */
.rt{position:fixed;left:0;right:0;bottom:0;z-index:45;display:flex;align-items:center;gap:16px;
  min-height:64px;padding:0 var(--gutter) env(safe-area-inset-bottom);background:var(--paper);border:0;border-top:1.5px solid var(--ink);box-shadow:none}
.rt::before{content:"";position:absolute;left:0;top:-1.5px;height:3px;width:calc(var(--p,0)*100%);background:var(--rust);
  transition:width var(--t-mid) var(--ease)}                    /* --p = 目前步驟 / 總步驟,由 JS 設定 */
.rt .rt-s{font:400 17px/1 var(--num);color:var(--ink2)}
.rt .btn:last-of-type{margin-left:auto}
body.has-rt{padding-bottom:calc(64px + env(safe-area-inset-bottom))}

/* ========== 頁尾 ========== */
footer{max-width:var(--page);margin:0 auto;padding:48px var(--gutter) 64px;border-top:1.5px solid var(--ink);
  display:grid;grid-template-columns:5fr 4fr 3fr;gap:24px;font-size:var(--fs-xs);line-height:1.7;color:var(--ink2)}
@media(max-width:767px){footer{grid-template-columns:minmax(0,1fr)}}

/* ========== 圖中疊圖(SVG,單位為 1600×740 座標) ========== */
.evo-t,.x-t,.evo-tag{font-family:var(--fig);font-weight:500;font-size:20px;fill:var(--ink);
  stroke:var(--paper);stroke-width:4px;stroke-opacity:.85;paint-order:stroke;stroke-linejoin:round;pointer-events:none}
.evo-t.w,.x-t.w{fill:var(--white);stroke:var(--ink);stroke-width:3px}
.evo-t.sea{font-size:18px;letter-spacing:.3em;fill:var(--ink2)}                                   /* 新:海域、板塊名 */
.evo-t.dir{font-size:22px;font-weight:700;stroke:none}                                            /* 新:西、東 */
.evo-t.evo-lab{font-size:22px;font-weight:700;fill:var(--ink);stroke:none}                        /* 可點地層名,放在牌子上 */
.evo-plate{fill:var(--white);fill-opacity:.96;stroke:var(--ink);stroke-width:1px}                 /* 新:標名牌 rect,rx=2 高 38 */
.evo-lead{fill:none;stroke:var(--ink);stroke-width:1.25px}                                        /* 新:引線 */
.evo-lead-dot{fill:var(--ink)}                                                                    /* 新:r=3.5 */
.evo-no circle{fill:var(--white);stroke:var(--ink);stroke-width:1.5px}                            /* 新:編號圓 r=13 */
.evo-no text{font:400 17px var(--num);fill:var(--ink);stroke:none;text-anchor:middle;dominant-baseline:central}

.evo-u{cursor:pointer;outline:0}
.evo-face{fill:transparent;stroke:none;transition:stroke-width var(--t-fast)}
.evo-u:hover .evo-face,.evo-u:focus-visible .evo-face{stroke:var(--white);stroke-width:3px;filter:drop-shadow(0 0 .6px var(--ink)) drop-shadow(0 0 .6px var(--ink))}
.evo-u.sel .evo-face{stroke:var(--pick);stroke-width:5px;filter:drop-shadow(0 0 .75px var(--ink)) drop-shadow(0 0 .75px var(--ink))}
.evo-u.sel .evo-plate{fill:var(--pick)}
.evo-old .evo-face{fill:var(--paper);fill-opacity:.35}
.evo-has-sel .evo-u:not(.sel) .evo-face{fill:var(--paper);fill-opacity:.35}                       /* 新:有選取時其他面退後 */

.evo-fault-bg{fill:none;stroke:var(--paper);stroke-width:6.5px;stroke-opacity:.85;stroke-linecap:round}   /* 新 */
.evo-fault{fill:none;stroke:var(--warn);stroke-width:3.5px;stroke-linecap:round}                          /* 新 */
.evo-fault.inf{stroke-dasharray:12 7}
.evo-fault-tooth{fill:var(--warn)}                                                                        /* 邊長 12,每 56 一個 */
.evo-ftag rect{fill:var(--warn)}                                                                          /* 高 30,無圓角 */
.evo-ftag text{font:700 19px var(--fig);fill:var(--white);stroke:none}

.evo-push{fill:var(--white);stroke:var(--ink);stroke-width:1.5px;stroke-linejoin:round}                   /* 新:板塊推擠空心箭頭 */
.evo-flow-bg{fill:none;stroke:var(--ink);stroke-opacity:.55;stroke-width:8px;stroke-linecap:round}        /* 新 */
.evo-flow{fill:none;stroke:var(--white);stroke-width:5px;stroke-dasharray:16 10;animation:evo-flow 1.6s linear infinite}
@keyframes evo-flow{to{stroke-dashoffset:-26}}

.evo-range{fill:none;stroke-width:4px;filter:drop-shadow(0 0 .5px var(--ink))}                            /* 新:山脈範圍框 */
.evo-range.xs{stroke:var(--xs)}.evo-range.cr{stroke:var(--cr)}
.evo-rtag rect{stroke:var(--ink);stroke-width:1px}.evo-rtag.xs rect{fill:var(--xs)}.evo-rtag.cr rect{fill:var(--cr)}
.evo-rtag text{font:700 20px var(--fig);fill:var(--ink);stroke:none}

/* ========== 深色舞台(只剩立體堆積,若保留) ========== */
.on-stage{background:var(--stage);color:var(--stage-text)}
.on-stage :focus-visible{outline-color:var(--paper)}

/* ========== 動態 ========== */
#story .st-art{transition:opacity 240ms ease}
#story .ev-item.flash,.x-guide.flash{animation:evflash 1.8s ease-out}
@keyframes evflash{0%,40%{background:var(--tip)}100%{}}

@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{transition-duration:0s!important;animation-duration:0s!important;animation-iteration-count:1!important}
  .evo-flow{animation:none}
}
html[data-motion="off"]{scroll-behavior:auto}
html[data-motion="off"] *,html[data-motion="off"] *::before,html[data-motion="off"] *::after{
  transition-duration:0s!important;animation-duration:0s!important;animation-iteration-count:1!important}
html[data-motion="off"] .evo-flow{animation:none}
```

### 實作時要注意

- `color-mix()` 在很舊的瀏覽器不支援,連結底線會退回預設色,不影響可讀性。
- `.evo-face` 的墨色細邊用 `drop-shadow` 做,是為了不必多畫一條路徑;如果效能差(手機上面數多),改成在每個面底下多畫一條 `stroke: var(--ink)`、線寬加 2.5 的路徑。
- `.loc-card[hidden]` 被改成「看不見但保留版面」才能做滑入;要確認關閉時焦點會回到剛才點的地層,而且隱藏時內容不會被讀屏讀到(`visibility: hidden` 已處理)。
- 底圖 webp 上緣 24 px 一定要驗色:在瀏覽器裡取樣必須是 `#F5F1E6`,差一點就會看到一條接縫。保險做法是底圖上緣 60 px 用透明漸層(alpha)而不是實色,讓頁面底色透上來。
- 我沒有實際套用這份 CSS 跑過頁面;選擇器是照 `ui.css` 現有名稱寫的,但 HTML 結構我只看了區塊層級,`.q-g`、`.loc-card`、`.rt`、`#story .ch-nav` 內部的子元素名稱需要對照實際標記調整。
