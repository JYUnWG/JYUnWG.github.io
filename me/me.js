/*
  君君的小天地：在首頁點六格，內容直接在下方展開（不換頁）
  資料在 me/data.js
*/
(() => {
  "use strict";

  const root = document.getElementById("me");
  if (!root) return;

  const D = window.ME_DATA || {};
  const tabsBox = root.querySelector(".me-tabs");
  const panel = root.querySelector(".me-panel");

  // ---------- 小工具 ----------
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null && text !== "") e.textContent = text;
    return e;
  }

  const empty = (t) => el("div", "me-empty", t || "整理中，敬請期待");
  const safeLink = (u) => (/^https?:\/\//i.test(u || "") ? u : "");
  const favFirst = (a, b) => (b.fav ? 1 : 0) - (a.fav ? 1 : 0);

  function todayStr() {
    const n = new Date();
    return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
  }

  function filterBar(options, onPick) {
    const bar = el("div", "me-filters");
    options.forEach((o, i) => {
      const b = el("button", "me-filter" + (i === 0 ? " active" : ""), o);
      b.type = "button";
      b.addEventListener("click", () => {
        bar.querySelectorAll(".me-filter").forEach((x) => x.classList.toggle("active", x === b));
        onPick(o);
      });
      bar.append(b);
    });
    return bar;
  }

  function linkEl(url, text) {
    const a = el("a", "link", text);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  // ---------- 日本都道府縣（方格地圖位置） ----------
  // [名稱, 欄, 列, 寬]
  const PREFS = [
    ["北海道", 11, 0, 2],
    ["青森", 12, 1], ["秋田", 11, 2], ["岩手", 12, 2],
    ["石川", 8, 3], ["富山", 9, 3], ["新潟", 10, 3], ["山形", 11, 3], ["宮城", 12, 3],
    ["島根", 3, 4], ["鳥取", 4, 4], ["兵庫", 5, 4], ["京都", 6, 4], ["福井", 7, 4],
    ["岐阜", 8, 4], ["長野", 9, 4], ["群馬", 10, 4], ["栃木", 11, 4], ["福島", 12, 4],
    ["佐賀", 0, 5], ["福岡", 1, 5], ["山口", 2, 5], ["廣島", 3, 5], ["岡山", 4, 5],
    ["大阪", 5, 5], ["奈良", 6, 5], ["滋賀", 7, 5], ["愛知", 8, 5], ["山梨", 9, 5],
    ["埼玉", 10, 5], ["茨城", 11, 5],
    ["長崎", 0, 6], ["熊本", 1, 6], ["大分", 2, 6], ["和歌山", 5, 6], ["三重", 7, 6],
    ["靜岡", 8, 6], ["神奈川", 9, 6], ["東京", 10, 6], ["千葉", 11, 6],
    ["鹿兒島", 1, 7], ["宮崎", 2, 7], ["愛媛", 3, 7], ["香川", 4, 7],
    ["高知", 3, 8], ["德島", 4, 8],
    ["沖繩", 0, 9],
  ];

  // 格子太小時用兩個字（點下去會顯示全名）
  const SHORT = { "和歌山": "和歌", "神奈川": "神奈", "鹿兒島": "鹿兒" };

  // 日文、簡體寫法也認得
  const ALIAS = { "静岡": "靜岡", "広島": "廣島", "徳島": "德島", "鹿児島": "鹿兒島", "沖縄": "沖繩" };

  const PREF_NAMES = new Set(PREFS.map((p) => p[0]));

  function normPref(s) {
    s = String(s || "").trim();
    if (PREF_NAMES.has(s)) return s; // 已經是正確寫法（注意「京都」本身就以「都」結尾）
    if (ALIAS[s]) return ALIAS[s];
    const cut = s.replace(/[都道府縣県]$/, ""); // 東京都 → 東京、京都府 → 京都、沖縄県 → 沖縄
    return PREF_NAMES.has(cut) ? cut : ALIAS[cut] || cut;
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

  const fmtYM = (d) => String(d || "").replace(/^(\d{4})-(\d{2}).*$/, "$1/$2");

  // ---------- 各分頁 ----------
  const SECTIONS = {
    anime: {
      title: "看過的動畫",
      count: () => (D.anime || []).length,
      unit: "部",
      render(body) {
        const list = (D.anime || []).slice().sort(favFirst);
        if (!list.length) return body.append(empty());
        const badge = { "看完": "done", "追番中": "watching", "想看": "want" };
        const grid = el("div", "me-grid");
        const draw = (f) => {
          grid.textContent = "";
          const shown = list.filter((a) => f === "全部" || a.status === f);
          if (!shown.length) return grid.append(empty("這個分類還沒有"));
          shown.forEach((a) => {
            const c = el("div", "me-card me-item");
            const t = el("div", "t");
            if (a.fav) t.append(el("span", "star", "★ "));
            t.append(a.title || "");
            const meta = el("div", "meta");
            if (a.status) meta.append(el("span", "me-badge " + (badge[a.status] || ""), a.status));
            if (a.year) meta.append(el("span", "", a.year));
            c.append(t, meta);
            if (a.note) c.append(el("div", "note", a.note));
            grid.append(c);
          });
        };
        body.append(filterBar(["全部", "追番中", "看完", "想看"], draw), grid);
        draw("全部");
      },
    },

    singers: {
      title: "喜歡的歌手",
      count: () => (D.singers || []).length,
      unit: "位",
      render(body) {
        const list = (D.singers || []).slice().sort(favFirst);
        if (!list.length) return body.append(empty());
        const grid = el("div", "me-grid two");
        list.forEach((s) => {
          const url = safeLink(s.link);
          const c = el(url ? "a" : "div", "me-card me-item");
          if (url) { c.href = url; c.target = "_blank"; c.rel = "noopener"; }
          const t = el("div", "t");
          if (s.fav) t.append(el("span", "star", "★ "));
          t.append(s.name || "");
          c.append(t);
          if (s.song) c.append(el("div", "meta", "推薦：" + s.song));
          grid.append(c);
        });
        body.append(grid);
      },
    },

    concerts: {
      title: "看過的演唱會",
      count: () => (D.concerts || []).length,
      unit: "場",
      render(body) {
        const list = (D.concerts || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
        if (!list.length) return body.append(empty());
        const today = todayStr();
        let year = null, ul = null;
        list.forEach((c) => {
          const y = String(c.date).slice(0, 4);
          if (y !== year) {
            year = y;
            body.append(el("div", "me-year", y));
            ul = el("ul", "me-timeline");
            body.append(ul);
          }
          const upcoming = String(c.date) >= today;
          const li = el("li", upcoming ? "upcoming" : "");
          const d = el("div", "d", String(c.date).replace(/-/g, "/"));
          if (upcoming) { d.append(" "); d.append(el("span", "me-badge soon", "即將參加")); }
          li.append(d, el("div", "t", c.title || ""));
          const sub = [c.artist, c.place].filter(Boolean).join("・");
          if (sub) li.append(el("div", "a", sub));
          if (c.note) li.append(el("div", "note", c.note));
          ul.append(li);
        });
      },
    },

    japan: {
      title: "日本足跡",
      count: () => Object.keys(japanVisits()).filter((k) => PREFS.some((p) => p[0] === k)).length,
      label: (n) => `${n} / 47`,
      render(body) {
        const visits = japanVisits();
        const narrow = window.innerWidth < 600; // 手機格子小，長名字改用兩個字
        const trips = (D.japan || []).length;
        let n = 0;

        const top = el("div", "me-japan-top");
        const num = el("div", "me-japan-num");
        const right = el("div", "me-japan-right");
        const bar = el("div", "me-bar");
        const fill = el("i");
        bar.append(fill);
        const goal = el("div", "me-japan-goal");
        right.append(goal, bar);
        top.append(num, right);

        const map = el("div", "me-map");
        map.setAttribute("role", "list");
        map.setAttribute("aria-label", "日本都道府縣地圖");
        const detail = el("div", "me-card me-pref-detail");
        detail.setAttribute("aria-live", "polite");
        detail.append(el("p", "muted", "點一個縣，看看去過幾次、去了哪裡"));

        PREFS.forEach(([name, c, r, w]) => {
          const b = el("button", "me-pref" + (w ? " wide" : ""), (narrow && SHORT[name]) || name);
          b.type = "button";
          b.style.gridColumn = `${c + 1} / span ${w || 1}`;
          b.style.gridRow = String(r + 1);
          b.setAttribute("role", "listitem");
          const list = visits[name] || [];
          if (list.length) {
            n++;
            b.classList.add("visited", list.length >= 5 ? "lv3" : list.length >= 2 ? "lv2" : "lv1");
          }
          b.setAttribute("aria-label", name + (list.length ? `（去過 ${list.length} 次）` : ""));
          b.addEventListener("click", () => {
            map.querySelectorAll(".selected").forEach((x) => x.classList.remove("selected"));
            b.classList.add("selected");
            detail.textContent = "";
            const h = el("h4", "", name);
            if (list.length) h.append(el("span", "times", `去過 ${list.length} 次`));
            detail.append(h);
            if (!list.length) return detail.append(el("p", "muted", "還沒去過，總有一天！"));
            const ul = el("ul", "me-trips");
            list.slice().sort((a, b) => String(b.date).localeCompare(String(a.date))).forEach((t) => {
              const li = el("li");
              li.append(el("span", "d", fmtYM(t.date)), el("span", "t", t.title || ""));
              const spots = (t.spots || []).filter(Boolean);
              if (spots.length) li.append(el("span", "s", spots.join("、")));
              ul.append(li);
            });
            detail.append(ul);
          });
          map.append(b);
        });

        num.textContent = String(n);
        num.append(el("small", "", " / 47"));
        goal.textContent = trips ? `去了 ${trips} 次日本・目標踏遍 47 都道府縣` : "目標：踏遍日本 47 個都道府縣";
        body.append(top, map);
        const legend = el("div", "me-legend");
        legend.append(el("span", "v1", "1 次"), el("span", "v2", "2–4 次"), el("span", "v3", "5 次以上"), el("span", "", "還沒去"));
        body.append(legend, detail);
        requestAnimationFrame(() => requestAnimationFrame(() => { fill.style.width = (n / 47 * 100).toFixed(1) + "%"; }));
      },
    },

    food: {
      title: "推薦的餐廳",
      count: () => (D.food || []).length,
      unit: "間",
      render(body) {
        const list = D.food || [];
        if (!list.length) return body.append(empty());
        const grid = el("div", "me-grid");
        const draw = (area) => {
          grid.textContent = "";
          list.filter((f) => area === "全部" || f.area === area).forEach((f) => {
            const c = el("div", "me-card me-item");
            c.append(el("div", "t", f.name || ""));
            const meta = [f.area, f.type].filter(Boolean).join("・");
            if (meta) c.append(el("div", "meta", meta));
            if (f.dish) c.append(el("div", "note", "推薦：" + f.dish));
            if (f.note) c.append(el("div", "meta", f.note));
            const url = safeLink(f.map);
            if (url) c.append(linkEl(url, "Google 地圖 ›"));
            grid.append(c);
          });
        };
        const areas = [...new Set(list.map((f) => f.area).filter(Boolean))];
        if (areas.length > 1) body.append(filterBar(["全部", ...areas], draw));
        body.append(grid);
        draw("全部");
      },
    },

    mailbox: {
      title: "推薦信箱",
      label: () => "匿名也可以",
      render(body) {
        const M = D.mailbox || {};
        const ready = /^https:\/\/docs\.google\.com\/forms\//.test(M.formAction || "") && M.entryType && M.entryContent;

        const form = el("form", "me-mail");
        form.noValidate = true;
        const intro = el("p", "intro");
        intro.append("推薦我好看的動畫、好聽的歌，或是有什麼想對我說的話，都可以丟進來！", el("br"), "名字可以不填，不填就是匿名。");

        const types = el("fieldset", "me-types");
        const hints = { "推薦動畫": "動畫名稱、為什麼推薦", "推薦歌曲": "歌名、歌手、為什麼推薦", "想說的話": "想對君君說的話" };
        Object.keys(hints).forEach((t, i) => {
          const lab = el("label");
          const r = el("input");
          r.type = "radio"; r.name = "me-type"; r.value = t; r.checked = i === 0;
          lab.append(r, t);
          types.append(lab);
        });

        const f1 = el("label", "me-field");
        const hint = el("span", "", hints["推薦動畫"]);
        const ta = el("textarea");
        ta.maxLength = 1000;
        f1.append(hint, ta);

        const f2 = el("label", "me-field");
        const nm = el("input");
        nm.maxLength = 50;
        nm.autocomplete = "nickname";
        f2.append(el("span", "", "你的名字（選填，不填就是匿名）"), nm);

        const send = el("button", "me-send", "送出");
        send.type = "submit";
        const status = el("p", "me-status");
        status.setAttribute("role", "status");

        form.append(intro, types, f1, f2, send, status);
        body.append(form);

        types.addEventListener("change", (e) => { hint.textContent = hints[e.target.value] || "內容"; });

        if (!ready) {
          send.disabled = true;
          status.textContent = "信箱準備中，很快就會開放！";
          return;
        }

        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          const content = ta.value.trim();
          if (!content) {
            status.className = "me-status err";
            status.textContent = "內容還是空的喔";
            ta.focus();
            return;
          }
          const data = new URLSearchParams();
          data.set(M.entryType, form.querySelector("input[name=me-type]:checked").value);
          data.set(M.entryContent, content);
          if (M.entryName) data.set(M.entryName, nm.value.trim());
          send.disabled = true;
          status.className = "me-status";
          status.textContent = "送出中…";
          try {
            // Google 表單不回傳結果（no-cors），沒有網路錯誤就當作成功
            await fetch(M.formAction, { method: "POST", mode: "no-cors", body: data });
            status.className = "me-status ok";
            status.textContent = "收到了，謝謝你！";
            ta.value = "";
          } catch (err) {
            status.className = "me-status err";
            status.textContent = "送出失敗，請稍後再試一次";
          } finally {
            send.disabled = false;
          }
        });
      },
    },
  };

  // ---------- 格子上的數量 ----------
  tabsBox.querySelectorAll(".me-tab").forEach((b) => {
    const s = SECTIONS[b.dataset.tab];
    const small = b.querySelector("small");
    if (!s || !small) return;
    if (s.label) {
      small.textContent = s.label(s.count ? s.count() : 0);
    } else {
      const n = s.count();
      small.textContent = n ? `${n} ${s.unit}` : "整理中";
    }
  });

  // ---------- 展開 / 收合 ----------
  let current = null;

  function open(id, scroll) {
    const s = SECTIONS[id];
    if (!s) return;
    current = id;
    tabsBox.querySelectorAll(".me-tab").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === id)));

    panel.textContent = "";
    panel.hidden = false;
    panel.setAttribute("aria-labelledby", "me-tab-" + id);

    const head = el("div", "me-panel-head");
    head.append(el("h3", "", s.title));
    const n = s.count ? s.count() : 0;
    if (n && !s.label) head.append(el("span", "count", `共 ${n} ${s.unit}`));
    const close = el("button", "me-close", "✕");
    close.type = "button";
    close.setAttribute("aria-label", "收起");
    close.addEventListener("click", () => shut(true));
    head.append(close);

    const body = el("div", "me-body");
    panel.append(head, body);
    s.render(body);

    history.replaceState(null, "", "#" + id);
    if (scroll) {
      const top = tabsBox.getBoundingClientRect().top + window.scrollY - 12;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }

  function shut(clearHash) {
    current = null;
    panel.hidden = true;
    panel.textContent = "";
    tabsBox.querySelectorAll(".me-tab").forEach((b) => b.setAttribute("aria-selected", "false"));
    if (clearHash) history.replaceState(null, "", location.pathname + location.search);
  }

  tabsBox.addEventListener("click", (e) => {
    const b = e.target.closest(".me-tab");
    if (!b) return;
    if (current === b.dataset.tab) shut(true);
    else open(b.dataset.tab, false);
  });

  // 網址帶 #anime、#japan 之類的話，直接打開那一格
  const fromHash = () => {
    const id = location.hash.slice(1);
    if (SECTIONS[id]) open(id, true);
  };
  window.addEventListener("hashchange", fromHash);
  fromHash();
})();
