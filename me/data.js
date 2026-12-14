/*
  君君的小天地：資料都寫在這個檔案
  ------------------------------------------------------------
  每一區都是一個清單，照著範例格式加一行就好。
  清單是空的時候，網頁會顯示「整理中」。
  文字裡如果要用雙引號，請改用「」。
*/
window.ME_DATA = {

  /* ---------- 遊戲 ----------
     name : 遊戲名稱
     info : 補充（伺服器等，可留空）
     id   : 遊戲 ID（可留空；有填的話點一下就能複製）

     範例：
     { name: "遊戲名稱", info: "伺服器", id: "我的ID" },
  */
  games: [
    { name: "FF14", info: "繁中・鳳凰", id: "W君" },
    { name: "FF14", info: "國際服・Typhoon", id: "Woo Jyun" },
    { name: "英雄聯盟", info: "", id: "福樂鈣多多#tw2" },
    { name: "激鬥峽谷", info: "", id: "君君ッ" },
    { name: "世界計畫", info: "", id: "" },
    { name: "Shadowverse: Worlds Beyond", info: "", id: "" },
  ],

  /* ---------- 出沒時間（輪班） ----------
     每兩週換一班，三班輪完一次是六週。網頁會用台灣時間自動算出「現在是哪一班」。
     start : 某一個中班的第一天（星期一）
     weeks : 每一班連續幾週
     cycle : 輪班順序（第一個要和 start 那天的班別一樣）
  */
  shifts: {
    start: "2026-12-07",
    weeks: 2,
    cycle: [
      { name: "中班", time: "16:00–00:00" },
      { name: "夜班", time: "00:00–08:00" },
      { name: "早班", time: "08:00–16:00" },
    ],
  },

  /* ---------- 看過的動畫 ----------
     title  : 動畫名稱
     year   : 年份或季度，例如 "2024" 或 "2024 秋"（可留空）
     status : "看完"、"追番中"、"想看" 三選一
     fav    : true = 特別喜歡（會加星星、排在前面）
     note   : 一句心得（可留空）

     範例：
     { title: "動畫名稱", year: "2024", status: "看完", fav: true, note: "一句心得" },
  */
  anime: [
    { title: "魔法少女小圓", fav: true },
    { title: "進擊的巨人", fav: true },
    { title: "無職轉生", fav: true },
    { title: "Re:從零開始的異世界生活", fav: true },
    { title: "關於我轉生變成史萊姆這檔事", fav: true },
    { title: "搖曳露營△", fav: true },
    { title: "貓與龍", fav: true },
    { title: "相反的你與我", fav: true },
    { title: "葬送的芙莉蓮", fav: true },
    { title: "Fate/strange Fake", fav: true },
    { title: "獵人", fav: true },
    { title: "OVERLORD", fav: true },
    { title: "來自深淵", fav: true },
    { title: "藥師少女的獨語", fav: true },
  ],

  /* ---------- 喜歡的歌手 ----------
     name : 歌手 / 團體名稱
     fav  : true = 最喜歡（會加星星、排在前面）
     song : 推薦的一首歌（可留空）
     link : 連到 YouTube、Spotify 等（可留空）

     範例：
     { name: "歌手名稱", fav: true, song: "推薦的歌", link: "" },
  */
  singers: [
    { name: "ずっと真夜中でいいのに。", fav: true },
    { name: "優里", fav: true },
    { name: "米津玄師", fav: true },
    { name: "ILLIT", fav: true },
    { name: "ヨルシカ", fav: true },
    { name: "LiSA", fav: true },
    { name: "澤野弘之", fav: true },
    { name: "梶浦由記", fav: true },
    { name: "Vaundy", fav: true },
  ],

  /* ---------- 看過的演唱會 ----------
     date   : 日期 "YYYY-MM-DD"（還沒到的日期會顯示在「即將參加」）
     title  : 演唱會名稱
     artist : 歌手
     place  : 城市或場地
     note   : 一句心得（可留空）
     who    : 標題看不出是誰的演唱會時才填，會顯示在標題前面（可留空）

     範例：
     { date: "2025-05-17", title: "演唱會名稱", artist: "歌手", place: "台北", note: "" },
  */
  concerts: [
    { date: "2026-05-16", who: "ZUTOMAYO", title: "INTENSE II坐・ZOMBIE CRAB LABO（TAIPEI）", artist: "ずっと真夜中でいいのに。", place: "台北" },
    { date: "2026-05-17", who: "ZUTOMAYO", title: "INTENSE II坐・ZOMBIE CRAB LABO（TAIPEI）", artist: "ずっと真夜中でいいのに。", place: "台北" },
    { date: "2026-06-03", who: "ZUTOMAYO", title: "INTENSE II坐・ZOMBIE CRAB LABO（横浜）", artist: "ずっと真夜中でいいのに。", place: "橫濱" },
    { date: "2026-10-11", who: "ZUTOMAYO", title: "「文禍伝雷」奈良・平城京", artist: "ずっと真夜中でいいのに。", place: "奈良" },
    { date: "2027-05-12", title: "ZUTOMAYO Hall Tour 2027「アピクラ電機」", artist: "ずっと真夜中でいいのに。", place: "" },
    { date: "2026-04-11", title: "BanG Dream! Special LIVE in TAIPEI", artist: "BanG Dream!", place: "台北" },
    { date: "2026-06-16", title: "LiSA－LiVE is Smile Always～15～ in Taipei", artist: "LiSA", place: "台北" },
    { date: "2026-08-31", title: "Official髭男dism 2026 亞洲巡迴演唱會", artist: "Official髭男dism", place: "" },
    { date: "2026-12-27", title: "KENSHI YONEZU 2026-2027 WORLD TOUR / GHOST", artist: "米津玄師", place: "" },
    { date: "2027-01-09", title: "YOASOBI ASIA 10-CITY DOME IN TAIPEI", artist: "YOASOBI", place: "台北" },
    { date: "2025-10-23", title: "進擊的巨人音樂會－Beyond the Walls 世界巡演", artist: "進擊的巨人", place: "" },
    { date: "2026-11-02", title: "UNDERTALE：The Determination Symphony", artist: "UNDERTALE", place: "" },
    { date: "2027-02-20", title: "NieR:Orchestra Concert 12026 [YoRHa]", artist: "NieR", place: "" },
  ],

  /* ---------- 日本旅行（一趟一行） ----------
     date  : 出發年月 "YYYY-MM"
     title : 這趟的簡短名稱
     prefs : 這趟去過的都道府縣（地圖會自動亮起來、計算次數）
             北海道 青森 岩手 宮城 秋田 山形 福島 茨城 栃木 群馬 埼玉 千葉 東京 神奈川
             新潟 富山 石川 福井 山梨 長野 岐阜 靜岡 愛知 三重 滋賀 京都 大阪 兵庫
             奈良 和歌山 鳥取 島根 岡山 廣島 山口 德島 香川 愛媛 高知 福岡 佐賀 長崎
             熊本 大分 宮崎 鹿兒島 沖繩
     spots : 去過的地方（可留空）

     資料來源：Notion「過去日本旅程列表」，只整理日期、地點，不放個人細節。
  */
  japan: [
    { date: "2015-04", title: "東京・富士山周邊（第一次去日本）", prefs: ["東京"], spots: [] },
    { date: "2016-05", title: "東京", prefs: ["東京"], spots: [] },
    { date: "2017-01", title: "大阪", prefs: ["大阪"], spots: [] },
    { date: "2017-09", title: "京都・大阪", prefs: ["京都", "大阪"], spots: ["伏見稻荷", "清水寺", "嵐山", "金閣寺"] },
    { date: "2017-10", title: "東京・箱根", prefs: ["東京", "神奈川", "千葉", "埼玉"], spots: ["箱根", "江之島", "橫濱", "東京迪士尼海洋", "川越", "台場", "明治神宮"] },
    { date: "2018-04", title: "東京・河口湖", prefs: ["東京", "山梨", "靜岡"], spots: ["河口湖", "御殿場 Outlet"] },
    { date: "2018-06", title: "東京", prefs: ["東京", "千葉"], spots: ["東京迪士尼", "上野", "淺草寺"] },
    { date: "2018-09", title: "東京・草津", prefs: ["東京", "群馬", "千葉"], spots: ["草津溫泉", "東京迪士尼海洋"] },
    { date: "2018-12", title: "關西（Kansai-Hokuriku 7 日券）", prefs: ["京都", "奈良", "大阪", "兵庫"], spots: [] },
    { date: "2019-02", title: "東京", prefs: ["東京"], spots: [] },
    { date: "2019-04", title: "新橫濱・鎌倉・東京", prefs: ["東京", "神奈川"], spots: ["新橫濱", "鎌倉大佛"] },
    { date: "2019-07", title: "沖繩（郵輪）", prefs: ["沖繩"], spots: [] },
    { date: "2020-01", title: "東京", prefs: ["東京"], spots: ["上野"] },
    { date: "2023-01", title: "東京・河口湖・橫濱", prefs: ["東京", "山梨", "神奈川"], spots: ["河口湖", "橫濱", "上野"] },
    { date: "2023-03", title: "沖繩（獨旅）", prefs: ["沖繩"], spots: [] },
    { date: "2023-10", title: "大阪（獨旅）", prefs: ["大阪"], spots: [] },
    { date: "2024-03", title: "仙台・銀山溫泉・藏王", prefs: ["宮城", "山形"], spots: ["仙台", "銀山溫泉", "藏王樹冰"] },
    { date: "2024-05", title: "九州自駕", prefs: ["福岡", "大分", "宮崎", "熊本"], spots: ["福岡", "太宰府", "別府", "高千穗峽", "阿蘇", "熊本", "柳川"] },
    { date: "2024-08", title: "東京快閃", prefs: ["東京"], spots: ["上野"] },
    { date: "2025-03", title: "札幌・小樽・函館", prefs: ["北海道"], spots: ["札幌", "小樽", "函館"] },
    { date: "2025-07", title: "橫濱（獨旅）", prefs: ["神奈川"], spots: ["橫濱"] },
    { date: "2025-09", title: "名古屋・岐阜", prefs: ["愛知", "岐阜"], spots: ["名古屋城", "岐阜城", "吉卜力公園"] },
    { date: "2025-12", title: "大阪（獨旅）", prefs: ["大阪"], spots: [] },
    { date: "2026-06", title: "東京・橫濱（演唱會）", prefs: ["東京", "神奈川"], spots: ["大森", "橫濱"] },
    { date: "2026-10", title: "奈良・大阪・京都", prefs: ["奈良", "大阪", "京都"], spots: [] },
  ],

  /* ---------- 英文、日文名稱 ----------
     切換成 EN / 日本語 時，動畫、歌手、遊戲、地名會用這裡的寫法。
     沒列在這裡的名字（例如 LiSA、ILLIT），各語言都顯示原本的寫法。
     新增動畫或歌手時，記得在這裡也加一行。
  */
  names: {
    "魔法少女小圓": { en: "Puella Magi Madoka Magica", ja: "魔法少女まどか☆マギカ" },
    "進擊的巨人": { en: "Attack on Titan", ja: "進撃の巨人" },
    "無職轉生": { en: "Mushoku Tensei: Jobless Reincarnation", ja: "無職転生 ～異世界行ったら本気だす～" },
    "Re:從零開始的異世界生活": { en: "Re:ZERO -Starting Life in Another World-", ja: "Re:ゼロから始める異世界生活" },
    "關於我轉生變成史萊姆這檔事": { en: "That Time I Got Reincarnated as a Slime", ja: "転生したらスライムだった件" },
    "搖曳露營△": { en: "Laid-Back Camp", ja: "ゆるキャン△" },
    "貓與龍": { en: "The Cat and the Dragon", ja: "猫と竜" },
    "相反的你與我": { en: "You and I Are Polar Opposites", ja: "相反な君と僕" },
    "葬送的芙莉蓮": { en: "Frieren: Beyond Journey's End", ja: "葬送のフリーレン" },
    "獵人": { en: "Hunter x Hunter", ja: "HUNTER×HUNTER" },
    "OVERLORD": { en: "Overlord", ja: "オーバーロード" },
    "來自深淵": { en: "Made in Abyss", ja: "メイドインアビス" },
    "藥師少女的獨語": { en: "The Apothecary Diaries", ja: "薬屋のひとりごと" },
    "ずっと真夜中でいいのに。": { en: "ZUTOMAYO", ja: "ずっと真夜中でいいのに。" },
    "優里": { en: "Yuuri", ja: "優里" },
    "米津玄師": { en: "Kenshi Yonezu", ja: "米津玄師" },
    "ヨルシカ": { en: "Yorushika", ja: "ヨルシカ" },
    "澤野弘之": { en: "Hiroyuki Sawano", ja: "澤野弘之" },
    "梶浦由記": { en: "Yuki Kajiura", ja: "梶浦由記" },
    "FF14": { en: "FINAL FANTASY XIV", ja: "ファイナルファンタジーXIV" },
    "英雄聯盟": { en: "League of Legends", ja: "リーグ・オブ・レジェンド" },
    "激鬥峽谷": { en: "League of Legends: Wild Rift", ja: "ワイルドリフト" },
    "世界計畫": { en: "Project SEKAI", ja: "プロジェクトセカイ" },
    "繁中・鳳凰": { en: "Traditional Chinese server・Phoenix", ja: "繁体字版・鳳凰サーバー" },
    "國際服・Typhoon": { en: "Global server・Typhoon", ja: "グローバル版・Typhoon" },
    "台北": { en: "Taipei", ja: "台北" },
    "橫濱": { en: "Yokohama", ja: "横浜" },
    "奈良": { en: "Nara", ja: "奈良" },
    "伏見稻荷": { en: "Fushimi Inari Taisha", ja: "伏見稲荷大社" },
    "清水寺": { en: "Kiyomizu-dera", ja: "清水寺" },
    "嵐山": { en: "Arashiyama", ja: "嵐山" },
    "金閣寺": { en: "Kinkaku-ji", ja: "金閣寺" },
    "箱根": { en: "Hakone", ja: "箱根" },
    "江之島": { en: "Enoshima", ja: "江の島" },
    "東京迪士尼海洋": { en: "Tokyo DisneySea", ja: "東京ディズニーシー" },
    "東京迪士尼": { en: "Tokyo Disneyland", ja: "東京ディズニーランド" },
    "川越": { en: "Kawagoe", ja: "川越" },
    "台場": { en: "Odaiba", ja: "お台場" },
    "明治神宮": { en: "Meiji Jingu", ja: "明治神宮" },
    "河口湖": { en: "Lake Kawaguchi", ja: "河口湖" },
    "御殿場 Outlet": { en: "Gotemba Premium Outlets", ja: "御殿場プレミアム・アウトレット" },
    "上野": { en: "Ueno", ja: "上野" },
    "淺草寺": { en: "Senso-ji", ja: "浅草寺" },
    "草津溫泉": { en: "Kusatsu Onsen", ja: "草津温泉" },
    "新橫濱": { en: "Shin-Yokohama", ja: "新横浜" },
    "鎌倉大佛": { en: "Great Buddha of Kamakura", ja: "鎌倉大仏" },
    "仙台": { en: "Sendai", ja: "仙台" },
    "銀山溫泉": { en: "Ginzan Onsen", ja: "銀山温泉" },
    "藏王樹冰": { en: "Zao snow monsters", ja: "蔵王の樹氷" },
    "福岡": { en: "Fukuoka", ja: "福岡" },
    "太宰府": { en: "Dazaifu", ja: "太宰府" },
    "別府": { en: "Beppu", ja: "別府" },
    "高千穗峽": { en: "Takachiho Gorge", ja: "高千穂峡" },
    "阿蘇": { en: "Aso", ja: "阿蘇" },
    "熊本": { en: "Kumamoto", ja: "熊本" },
    "柳川": { en: "Yanagawa", ja: "柳川" },
    "札幌": { en: "Sapporo", ja: "札幌" },
    "小樽": { en: "Otaru", ja: "小樽" },
    "函館": { en: "Hakodate", ja: "函館" },
    "名古屋城": { en: "Nagoya Castle", ja: "名古屋城" },
    "岐阜城": { en: "Gifu Castle", ja: "岐阜城" },
    "吉卜力公園": { en: "Ghibli Park", ja: "ジブリパーク" },
    "大森": { en: "Omori", ja: "大森" },
    "褌": { en: "Fundoshi", ja: "褌" },
    "中班": { en: "evening shift", ja: "遅番" },
    "夜班": { en: "night shift", ja: "夜勤" },
    "早班": { en: "day shift", ja: "早番" },
    "壽司": { en: "Sushi", ja: "寿司" },
  },

  /* ---------- 悄悄話（匿名信箱，送到 Google 表單） ----------
     表單網址和欄位代號；清空的話網頁會顯示「信箱準備中」。
  */
  mailbox: {
    // Google 表單「悄悄話」：回覆只有網站主人看得到；表單設定為不收集 Email、不需登入
    formAction: "https://docs.google.com/forms/d/e/1FAIpQLSdAErfH7Ein_DZBB1v0qAcSSKi5batg1W6KUpiN17UtB2TDkg/formResponse",
    entryType: "entry.625064764",     // 「類型」：推薦動畫／推薦歌曲／悄悄話（選項文字要和表單一字不差）
    entryContent: "entry.1939847251", // 「內容」
    entryName: "entry.1668018974",    // 「名字」（選填，沒填就是匿名）
  },
};
