/*
  更多關於我：遊戲、動畫、音樂、演唱會、日本足跡、推薦信箱
  首頁上的 <div data-me="anime"></div> 之類的容器會被填入內容。
  支援中文 / English / 日本語：site.js 切換語言時會呼叫 ME.render(lang)。
  資料在 me/data.js
*/
(() => {
  "use strict";

  const D = window.ME_DATA || {};
  const NAMES = D.names || {};
  let LANG = "zh";

  // ---------- 介面文字 ----------
  const T = {
    zh: {
      empty: "整理中，敬請期待",
      favAnime: "以下都是我大推的動畫！",
      favSingers: "以下都是我大推的歌手！",
      upcoming: "即將參加",
      past: "看過了",
      soon: "即將參加",
      copyHint: "點 ID 可以複製",
      japanGoal: (n) => (n ? `去了 ${n} 次日本・目標踏遍 47 都道府縣` : "目標：踏遍日本 47 個都道府縣"),
      times: (n) => `${n} 次`,
      timesLong: (n) => `去過 ${n} 次`,
      lv: ["1 次", "2–4 次", "5 次以上", "還沒去"],
      tapPref: "點一個縣，看看去過幾次、去了哪裡",
      notYet: "還沒去過，總有一天！",
      mapLabel: "日本都道府縣地圖",
      visited: (n) => `（去過 ${n} 次）`,
      mailIntro: ["推薦我好看的動畫、好聽的歌，或是想偷偷跟我說的話，都可以丟進來！", "名字可以不填，不填就是匿名。訊息只有君君看得到。"],
      mailTypes: { "推薦動畫": "推薦動畫", "推薦歌曲": "推薦歌曲", "悄悄話": "悄悄話" },
      mailHints: { "推薦動畫": "動畫名稱、為什麼推薦", "推薦歌曲": "歌名、歌手、為什麼推薦", "悄悄話": "想偷偷跟君君說的話" },
      mailName: "你的名字（選填，不填就是匿名）",
      send: "送出",
      notReady: "信箱準備中，很快就會開放！",
      emptyContent: "內容還是空的喔",
      sending: "送出中…",
      sent: "收到了，謝謝你！",
      failed: "送出失敗，請稍後再試一次",
      shiftNow: (n, t) => ["我現在是", n, "，上班時間：", t],
      shiftNext: (d, n) => `${d} 起換${n}`,
      shiftShort: (n, t) => `${n} ${t}`,
      weekdays: ["一", "二", "三", "四", "五", "六", "日"],
      today: "今天",
      rotate: "每兩週換一班，六週一輪",
    },
    en: {
      empty: "Coming soon",
      favAnime: "All of these are my top picks!",
      favSingers: "All of these are my top picks!",
      upcoming: "Upcoming",
      past: "Attended",
      soon: "Upcoming",
      copyHint: "Tap an ID to copy",
      japanGoal: (n) => (n ? `${n} trips to Japan・Goal: all 47 prefectures` : "Goal: visit all 47 prefectures"),
      times: (n) => `${n}×`,
      timesLong: (n) => `Visited ${n} time${n > 1 ? "s" : ""}`,
      lv: ["1 visit", "2–4 visits", "5+ visits", "Not yet"],
      tapPref: "Tap a prefecture to see the trips",
      notYet: "Not yet — someday!",
      mapLabel: "Map of Japan's prefectures",
      visited: (n) => ` (visited ${n}×)`,
      mailIntro: ["Recommend me an anime or a song, or whisper me a secret!", "Your name is optional — leave it blank to stay anonymous. Only JYUN can read the messages."],
      mailTypes: { "推薦動畫": "Anime", "推薦歌曲": "Song", "悄悄話": "Whisper" },
      mailHints: { "推薦動畫": "Anime title and why you recommend it", "推薦歌曲": "Song, artist, and why you recommend it", "悄悄話": "What you'd like to tell JYUN" },
      mailName: "Your name (optional — blank means anonymous)",
      send: "Send",
      notReady: "The mailbox opens soon!",
      emptyContent: "Please write something first",
      sending: "Sending…",
      sent: "Got it, thank you!",
      failed: "Couldn't send. Please try again later.",
      shiftNow: (n, t) => ["I'm on the ", n, " right now — working ", t],
      shiftNext: (d, n) => `Switching to the ${n} on ${d}`,
      shiftShort: (n, t) => `${n[0].toUpperCase() + n.slice(1)}, ${t}`,
      weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      today: "Today",
      rotate: "Shifts change every 2 weeks (6-week cycle)",
    },
    ja: {
      empty: "準備中です",
      favAnime: "ぜんぶ激推しのアニメです！",
      favSingers: "ぜんぶ激推しのアーティストです！",
      upcoming: "これから参加",
      past: "参加済み",
      soon: "参加予定",
      copyHint: "IDをタップでコピー",
      japanGoal: (n) => (n ? `日本旅行 ${n} 回・目標は47都道府県制覇` : "目標：47都道府県制覇"),
      times: (n) => `${n} 回`,
      timesLong: (n) => `${n} 回訪問`,
      lv: ["1 回", "2〜4 回", "5 回以上", "未訪問"],
      tapPref: "都道府県をタップすると旅の記録が見られます",
      notYet: "まだ行ったことがありません。いつか必ず！",
      mapLabel: "日本の都道府県マップ",
      visited: (n) => `（${n} 回訪問）`,
      mailIntro: ["おすすめのアニメや曲、こっそり伝えたいことがあれば気軽にどうぞ！", "名前は空欄でもOK。空欄なら匿名になります。メッセージはジュンだけが読めます。"],
      mailTypes: { "推薦動畫": "アニメ", "推薦歌曲": "曲", "悄悄話": "ないしょ話" },
      mailHints: { "推薦動畫": "アニメのタイトルとおすすめ理由", "推薦歌曲": "曲名・アーティスト・おすすめ理由", "悄悄話": "ジュンにこっそり伝えたいこと" },
      mailName: "お名前（任意・空欄なら匿名）",
      send: "送信",
      notReady: "メールボックスはまもなくオープンします！",
      emptyContent: "内容がまだ空です",
      sending: "送信中…",
      sent: "届きました、ありがとう！",
      failed: "送信できませんでした。また後で試してください。",
      shiftNow: (n, t) => ["今は", n, "です。勤務時間：", t],
      shiftNext: (d, n) => `${d}から${n}`,
      shiftShort: (n, t) => `${n} ${t}`,
      weekdays: ["月", "火", "水", "木", "金", "土", "日"],
      today: "今日",
      rotate: "2週間ごとにシフト交代・6週間で一巡",
    },
  };
  const t = () => T[LANG] || T.zh;

  // 專有名詞：用 data.js 的 names 換成英文 / 日文
  function nm(zh) {
    if (LANG === "zh" || !zh) return zh || "";
    const n = NAMES[zh];
    return (n && n[LANG]) || zh;
  }

  // ---------- 小工具 ----------
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null && text !== "") e.textContent = text;
    return e;
  }

  const empty = (text) => el("div", "me-empty", text || t().empty);
  const safeLink = (u) => (/^https?:\/\//i.test(u || "") ? u : "");
  const favFirst = (a, b) => (b.fav ? 1 : 0) - (a.fav ? 1 : 0);
  const fmtDate = (d) => String(d || "").replace(/-/g, "/");
  const fmtYM = (d) => String(d || "").replace(/^(\d{4})-(\d{2}).*$/, "$1/$2");

  function todayStr() {
    const n = new Date();
    return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
  }

  function favNote(text) {
    const p = el("p", "me-fav-note");
    p.append(el("span", "me-badge fav", LANG === "en" ? "Top pick" : LANG === "ja" ? "激推し" : "大推"), " " + text);
    return p;
  }

  // ---------- 日本都道府縣 ----------
  // [中文, 欄, 列, 寬, English, 日本語]
  const PREFS = [
    ["北海道", 11, 0, 2, "Hokkaido", "北海道"],
    ["青森", 12, 1, 0, "Aomori", "青森"], ["秋田", 11, 2, 0, "Akita", "秋田"], ["岩手", 12, 2, 0, "Iwate", "岩手"],
    ["石川", 8, 3, 0, "Ishikawa", "石川"], ["富山", 9, 3, 0, "Toyama", "富山"], ["新潟", 10, 3, 0, "Niigata", "新潟"],
    ["山形", 11, 3, 0, "Yamagata", "山形"], ["宮城", 12, 3, 0, "Miyagi", "宮城"],
    ["島根", 3, 4, 0, "Shimane", "島根"], ["鳥取", 4, 4, 0, "Tottori", "鳥取"], ["兵庫", 5, 4, 0, "Hyogo", "兵庫"],
    ["京都", 6, 4, 0, "Kyoto", "京都"], ["福井", 7, 4, 0, "Fukui", "福井"], ["岐阜", 8, 4, 0, "Gifu", "岐阜"],
    ["長野", 9, 4, 0, "Nagano", "長野"], ["群馬", 10, 4, 0, "Gunma", "群馬"], ["栃木", 11, 4, 0, "Tochigi", "栃木"],
    ["福島", 12, 4, 0, "Fukushima", "福島"],
    ["佐賀", 0, 5, 0, "Saga", "佐賀"], ["福岡", 1, 5, 0, "Fukuoka", "福岡"], ["山口", 2, 5, 0, "Yamaguchi", "山口"],
    ["廣島", 3, 5, 0, "Hiroshima", "広島"], ["岡山", 4, 5, 0, "Okayama", "岡山"], ["大阪", 5, 5, 0, "Osaka", "大阪"],
    ["奈良", 6, 5, 0, "Nara", "奈良"], ["滋賀", 7, 5, 0, "Shiga", "滋賀"], ["愛知", 8, 5, 0, "Aichi", "愛知"],
    ["山梨", 9, 5, 0, "Yamanashi", "山梨"], ["埼玉", 10, 5, 0, "Saitama", "埼玉"], ["茨城", 11, 5, 0, "Ibaraki", "茨城"],
    ["長崎", 0, 6, 0, "Nagasaki", "長崎"], ["熊本", 1, 6, 0, "Kumamoto", "熊本"], ["大分", 2, 6, 0, "Oita", "大分"],
    ["和歌山", 5, 6, 0, "Wakayama", "和歌山"], ["三重", 7, 6, 0, "Mie", "三重"], ["靜岡", 8, 6, 0, "Shizuoka", "静岡"],
    ["神奈川", 9, 6, 0, "Kanagawa", "神奈川"], ["東京", 10, 6, 0, "Tokyo", "東京"], ["千葉", 11, 6, 0, "Chiba", "千葉"],
    ["鹿兒島", 1, 7, 0, "Kagoshima", "鹿児島"], ["宮崎", 2, 7, 0, "Miyazaki", "宮崎"], ["愛媛", 3, 7, 0, "Ehime", "愛媛"],
    ["香川", 4, 7, 0, "Kagawa", "香川"],
    ["高知", 3, 8, 0, "Kochi", "高知"], ["德島", 4, 8, 0, "Tokushima", "徳島"],
    ["沖繩", 0, 9, 0, "Okinawa", "沖縄"],
  ];
  const PREF = Object.fromEntries(PREFS.map((p) => [p[0], p]));
  const prefName = (zh) => (LANG === "en" ? PREF[zh][4] : LANG === "ja" ? PREF[zh][5] : zh);

  // 格子太小時，長名字用兩個字（點下去會顯示全名）
  const SHORT = { "和歌山": "和歌", "神奈川": "神奈", "鹿兒島": "鹿兒" };
  const SHORT_JA = { "和歌山": "和歌", "神奈川": "神奈", "鹿兒島": "鹿児" };

  // 日文、簡體寫法也認得
  const ALIAS = { "静岡": "靜岡", "広島": "廣島", "徳島": "德島", "鹿児島": "鹿兒島", "沖縄": "沖繩" };

  function normPref(s) {
    s = String(s || "").trim();
    if (PREF[s]) return s; // 已經是正確寫法（注意「京都」本身就以「都」結尾）
    if (ALIAS[s]) return ALIAS[s];
    const cut = s.replace(/[都道府縣県]$/, ""); // 東京都 → 東京、京都府 → 京都、沖縄県 → 沖繩
    return PREF[cut] ? cut : ALIAS[cut] || cut;
  }

  // 每個縣去過哪幾趟：{ 東京: [trip, trip, ...] }
  function japanVisits() {
    const v = {};
    (D.japan || []).forEach((trip) => {
      const prefs = trip.prefs || (trip.pref ? [trip.pref] : []);
      [...new Set(prefs.map(normPref))].forEach((k) => (v[k] = v[k] || []).push(trip));
    });
    return v;
  }

  // 旅程名稱：中文用自己寫的標題；英文 / 日文用去過的都道府縣
  function tripTitle(trip) {
    if (LANG === "zh") return trip.title || "";
    const prefs = [...new Set((trip.prefs || []).map(normPref))].filter((p) => PREF[p]);
    return prefs.map(prefName).join(LANG === "en" ? " · " : "・");
  }

  // ---------- 輪班 ----------
  // 一律用台灣時間算「今天」，不管訪客在哪個時區
  function taipeiToday() {
    const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    return parts; // YYYY-MM-DD
  }

  const DAY = 86400000;
  const toUTC = (ymd) => { const [y, m, d] = ymd.split("-").map(Number); return Date.UTC(y, m - 1, d); };
  const fromUTC = (ms) => new Date(ms).toISOString().slice(0, 10);
  const md = (ymd) => `${Number(ymd.slice(5, 7))}/${Number(ymd.slice(8, 10))}`;

  // 某一天是第幾班（回傳 cycle 裡的 index）
  function shiftIndexOn(ymd) {
    const S = D.shifts;
    const days = Math.round((toUTC(ymd) - toUTC(S.start)) / DAY);
    const block = Math.floor(days / (S.weeks * 7));
    const n = S.cycle.length;
    return ((block % n) + n) % n;
  }

  // 目前這一班從哪天開始、到哪天
  function currentBlock() {
    const S = D.shifts;
    const today = taipeiToday();
    const len = S.weeks * 7;
    const days = Math.round((toUTC(today) - toUTC(S.start)) / DAY);
    const startMs = toUTC(S.start) + Math.floor(days / len) * len * DAY;
    return { today, start: fromUTC(startMs), end: fromUTC(startMs + (len - 1) * DAY), next: fromUTC(startMs + len * DAY) };
  }

  const shiftName = (i) => nm(D.shifts.cycle[i].name);

  // ---------- 各區塊 ----------
  const SECTIONS = {

    // 小資料卡「出沒時間」：目前的班
    shiftNow(body) {
      if (!D.shifts) return body.append("—");
      const i = shiftIndexOn(taipeiToday());
      body.append(t().shiftShort(shiftName(i), D.shifts.cycle[i].time));
    },

    // 出沒時間：現在是哪一班＋六週日曆
    shift(body) {
      const S = D.shifts;
      if (!S) return body.append(empty());
      const L = t();
      const b = currentBlock();
      const i = shiftIndexOn(b.today);
      const cur = S.cycle[i];

      const now = el("p", "me-shift-now");
      const parts = L.shiftNow(shiftName(i), cur.time);
      now.append(parts[0], el("strong", "s" + i, parts[1]), parts[2], el("strong", "", parts[3]));
      body.append(now);

      const sub = el("p", "me-shift-sub");
      sub.append(`${md(b.start)}–${md(b.end)}・`, L.shiftNext(md(b.next), shiftName(shiftIndexOn(b.next))));
      body.append(sub);

      // 六週日曆：從這一班的第一天（星期一）開始
      const cal = el("div", "me-cal");
      cal.setAttribute("role", "table");
      const head = el("div", "me-cal-row head");
      L.weekdays.forEach((w) => head.append(el("span", "", w)));
      cal.append(head);
      const startMs = toUTC(b.start);
      for (let w = 0; w < S.weeks * S.cycle.length; w++) {
        const row = el("div", "me-cal-row");
        for (let d = 0; d < 7; d++) {
          const ymd = fromUTC(startMs + (w * 7 + d) * DAY);
          const k = shiftIndexOn(ymd);
          const cell = el("span", "day s" + k);
          const day = Number(ymd.slice(8, 10));
          cell.textContent = day === 1 || (w === 0 && d === 0) ? md(ymd) : String(day);
          cell.title = `${md(ymd)} ${shiftName(k)} ${S.cycle[k].time}`;
          if (ymd === b.today) { cell.classList.add("today"); cell.setAttribute("aria-current", "date"); }
          row.append(cell);
        }
        cal.append(row);
      }
      body.append(cal);

      const legend = el("div", "me-shift-legend");
      S.cycle.forEach((c, k) => {
        const it = el("span", "s" + k);
        it.append(el("i"), `${shiftName(k)} ${c.time}`);
        legend.append(it);
      });
      body.append(legend, el("p", "me-shift-note", L.rotate));
    },

    // 遊戲（關於我頁面的小卡）
    games(body) {
      const list = D.games || [];
      if (!list.length) return body.append(empty());
      const ul = el("ul", "me-list games");
      list.forEach((g) => {
        const li = el("li");
        li.append(el("span", "name", nm(g.name)));
        if (g.info) li.append(el("span", "info", nm(g.info)));
        if (g.id) {
          const b = el("button", "me-id", g.id);
          b.type = "button";
          b.dataset.copy = g.id;
          b.dataset.label = nm(g.name);
          li.append(b);
        }
        ul.append(li);
      });
      body.append(ul);
    },

    // 動畫（關於我頁面的小卡）
    anime(body) {
      const list = (D.anime || []).slice().sort(favFirst);
      if (!list.length) return body.append(empty());
      const allFav = list.every((a) => a.fav);
      if (allFav) body.append(favNote(t().favAnime));
      const ul = el("ul", "me-list");
      list.forEach((a) => {
        const li = el("li");
        if (a.fav && !allFav) li.append(el("span", "star", "★ "));
        li.append(nm(a.title));
        ul.append(li);
      });
      body.append(ul);
    },

    // 音樂（關於我頁面的小卡）
    singers(body) {
      const list = (D.singers || []).slice().sort(favFirst);
      if (!list.length) return body.append(empty());
      const allFav = list.every((x) => x.fav);
      if (allFav) body.append(favNote(t().favSingers));
      const ul = el("ul", "me-list");
      list.forEach((x) => {
        const li = el("li");
        if (x.fav && !allFav) li.append(el("span", "star", "★ "));
        const url = safeLink(x.link);
        if (url) {
          const a = el("a", "", nm(x.name));
          a.href = url; a.target = "_blank"; a.rel = "noopener";
          li.append(a);
        } else {
          li.append(nm(x.name));
        }
        ul.append(li);
      });
      body.append(ul);
    },

    // 演唱會（關於我頁面的小卡）：依時間，還沒到的放最上面
    concerts(body) {
      const all = D.concerts || [];
      if (!all.length) return body.append(empty());
      const today = todayStr();
      const next = all.filter((c) => String(c.date) >= today).sort((a, b) => String(a.date).localeCompare(String(b.date)));
      const past = all.filter((c) => String(c.date) < today).sort((a, b) => String(b.date).localeCompare(String(a.date)));

      function group(title, list, upcoming) {
        if (!list.length) return;
        body.append(el("h4", "me-sub-h" + (upcoming ? " soon" : ""), `${title}・${list.length}`));
        const ul = el("ul", "me-concerts");
        list.forEach((c) => {
          const li = el("li", upcoming ? "upcoming" : "");
          li.append(el("span", "d", fmtDate(c.date)));
          const main = el("span", "m");
          main.append(el("span", "t", c.title || ""));
          const sub = [nm(c.artist), nm(c.place)].filter(Boolean).join("・");
          if (sub) main.append(el("span", "a", sub));
          li.append(main);
          ul.append(li);
        });
        body.append(ul);
      }

      group(t().upcoming, next, true);
      group(t().past, past, false);
    },

    // 日本足跡（獨立頁面）
    japan(body) {
      const visits = japanVisits();
      const trips = (D.japan || []).length;
      const narrow = window.innerWidth < 600;
      let n = 0;

      const top = el("div", "me-japan-top");
      const num = el("div", "me-japan-num");
      const right = el("div", "me-japan-right");
      const bar = el("div", "me-bar");
      const fill = el("i");
      bar.append(fill);
      right.append(el("div", "me-japan-goal", t().japanGoal(trips)), bar);
      top.append(num, right);

      const map = el("div", "me-map");
      map.setAttribute("role", "list");
      map.setAttribute("aria-label", t().mapLabel);
      const detail = el("div", "me-card me-pref-detail");
      detail.setAttribute("aria-live", "polite");
      detail.append(el("p", "muted", t().tapPref));

      PREFS.forEach(([zh, c, r, w]) => {
        // 地圖格子：中文、日文顯示漢字；英文格子太小，顯示漢字，點下去顯示英文全名
        const label = LANG === "ja" ? (narrow && SHORT_JA[zh]) || PREF[zh][5] : (narrow && SHORT[zh]) || zh;
        const b = el("button", "me-pref" + (w ? " wide" : ""), label);
        b.type = "button";
        b.style.gridColumn = `${c + 1} / span ${w || 1}`;
        b.style.gridRow = String(r + 1);
        b.setAttribute("role", "listitem");
        b.title = prefName(zh);
        const list = visits[zh] || [];
        if (list.length) {
          n++;
          b.classList.add("visited", list.length >= 5 ? "lv3" : list.length >= 2 ? "lv2" : "lv1");
        }
        b.setAttribute("aria-label", prefName(zh) + (list.length ? t().visited(list.length) : ""));
        b.addEventListener("click", () => {
          map.querySelectorAll(".selected").forEach((x) => x.classList.remove("selected"));
          b.classList.add("selected");
          detail.textContent = "";
          const h = el("h4", "", prefName(zh));
          if (list.length) h.append(el("span", "times", t().timesLong(list.length)));
          detail.append(h);
          if (!list.length) return detail.append(el("p", "muted", t().notYet));
          const ul = el("ul", "me-trips");
          list.slice().sort((a, b2) => String(b2.date).localeCompare(String(a.date))).forEach((trip) => {
            const li = el("li");
            li.append(el("span", "d", fmtYM(trip.date)), el("span", "t", tripTitle(trip)));
            const spots = (trip.spots || []).filter(Boolean).map(nm);
            if (spots.length) li.append(el("span", "s", spots.join(LANG === "en" ? ", " : "、")));
            ul.append(li);
          });
          detail.append(ul);
        });
        map.append(b);
      });

      num.textContent = String(n);
      num.append(el("small", "", " / 47"));
      body.append(top, map);
      const legend = el("div", "me-legend");
      const lv = t().lv;
      legend.append(el("span", "v1", lv[0]), el("span", "v2", lv[1]), el("span", "v3", lv[2]), el("span", "", lv[3]));
      body.append(legend, detail);
      requestAnimationFrame(() => requestAnimationFrame(() => { fill.style.width = (n / 47 * 100).toFixed(1) + "%"; }));
    },

    // 推薦信箱（獨立頁面）
    mailbox(body) {
      const L = t();
      const M = D.mailbox || {};
      const ready = /^https:\/\/docs\.google\.com\/forms\//.test(M.formAction || "") && M.entryType && M.entryContent;

      const form = el("form", "me-mail");
      form.noValidate = true;
      const intro = el("p", "intro");
      intro.append(L.mailIntro[0], el("br"), L.mailIntro[1]);

      // 送到 Google 表單的值固定用中文，表單那邊才對得上
      const types = el("fieldset", "me-types");
      Object.keys(L.mailTypes).forEach((v, i) => {
        const lab = el("label");
        const r = el("input");
        r.type = "radio"; r.name = "me-type"; r.value = v; r.checked = i === 0;
        lab.append(r, L.mailTypes[v]);
        types.append(lab);
      });

      const f1 = el("label", "me-field");
      const hint = el("span", "", L.mailHints["推薦動畫"]);
      const ta = el("textarea");
      ta.maxLength = 1000;
      f1.append(hint, ta);

      const f2 = el("label", "me-field");
      const nmInput = el("input");
      nmInput.maxLength = 50;
      nmInput.autocomplete = "nickname";
      f2.append(el("span", "", L.mailName), nmInput);

      const send = el("button", "me-send", L.send);
      send.type = "submit";
      const status = el("p", "me-status");
      status.setAttribute("role", "status");

      form.append(intro, types, f1, f2, send, status);
      body.append(form);

      types.addEventListener("change", (e) => { hint.textContent = L.mailHints[e.target.value] || ""; });

      if (!ready) {
        send.disabled = true;
        status.textContent = L.notReady;
        return;
      }

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const content = ta.value.trim();
        if (!content) {
          status.className = "me-status err";
          status.textContent = L.emptyContent;
          ta.focus();
          return;
        }
        const data = new URLSearchParams();
        data.set(M.entryType, form.querySelector("input[name=me-type]:checked").value);
        data.set(M.entryContent, content);
        if (M.entryName) data.set(M.entryName, nmInput.value.trim());
        send.disabled = true;
        status.className = "me-status";
        status.textContent = L.sending;
        try {
          // Google 表單不回傳結果（no-cors），沒有網路錯誤就當作成功
          await fetch(M.formAction, { method: "POST", mode: "no-cors", body: data });
          status.className = "me-status ok";
          status.textContent = L.sent;
          ta.value = "";
        } catch (err) {
          status.className = "me-status err";
          status.textContent = L.failed;
        } finally {
          send.disabled = false;
        }
      });
    },
  };

  // ---------- 對外：畫出所有區塊（切換語言時重畫） ----------
  function render(lang) {
    LANG = T[lang] ? lang : "zh";
    document.querySelectorAll("[data-me]").forEach((box) => {
      const fn = SECTIONS[box.dataset.me];
      if (!fn) return;
      box.textContent = "";
      fn(box);
    });
  }

  window.ME = {
    render,
    stats: () => ({
      anime: (D.anime || []).length,
      singers: (D.singers || []).length,
      concerts: (D.concerts || []).length,
      trips: (D.japan || []).length,
      prefs: Object.keys(japanVisits()).filter((k) => PREF[k]).length,
    }),
  };
})();
