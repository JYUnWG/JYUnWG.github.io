/*
  君君的網站：選單切換、語言切換、委託作品、複製 ID
*/
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);

  // ================================================================
  // 介面文字（中文 / English / 日本語）
  // 對應 index.html 裡的 data-i18n="…"
  // ================================================================
  const UI = {
    zh: {
      title: "君君(Jyun) 傳送門",
      name: "君君",
      "menu.about": "關於我", "menu.works": "委託作品", "menu.mailbox": "悄悄話",
      "sec.intro": "介紹", "card.sona": "獸設", "sona.hint": "點圖看全圖", "sona.by": "作者：", "sec.interests": "興趣", "sec.friends": "一起玩！加好友",
      "card.games": "遊戲", "card.anime": "動畫", "card.singers": "音樂", "card.concerts": "演唱會", "card.japan": "日本足跡",
      "info.nick": "暱稱", "info.nickV": "君君・ｗ君",
      "info.hours": "今天上班時間",
      "info.goal": "目標", "info.goalV": "踏遍日本 47 都道府縣",
      "friend.steam": "Steam 好友代碼",
      "friend.hint": "點圖示直接加好友・點 ID 可以複製",
      "tools.title": "小工具", "tool.blur": "模糊 / 馬賽克", "tool.reader": "TXT / PDF 閱讀器",
      worksCount: (n) => `共 ${n} 張`,
      artist: "繪師：",
      work: (n) => `作品 ${n}`,
      copied: (label, id) => `已複製 ${label}：${id}`,
    },
    en: {
      title: "JYUN · Links & more",
      name: "JYUN",
      "menu.about": "About me", "menu.works": "Commissions", "menu.mailbox": "Whispers",
      "sec.intro": "Intro", "card.sona": "Fursona ref", "sona.hint": "Tap to view full size", "sona.by": "Art by ", "sec.interests": "Interests", "sec.friends": "Let's play! Add me",
      "card.games": "Games", "card.anime": "Anime", "card.singers": "Music", "card.concerts": "Concerts", "card.japan": "Japan travels",
      "info.nick": "Nickname", "info.nickV": "JYUN",
      "info.hours": "Today's shift",
      "info.goal": "Goal", "info.goalV": "All 47 prefectures of Japan",
      "friend.steam": "Steam friend code",
      "friend.hint": "Tap an icon to add me・Tap an ID to copy",
      "tools.title": "TOOLS", "tool.blur": "Blur / Mosaic", "tool.reader": "TXT / PDF Reader",
      worksCount: (n) => `${n} pieces`,
      artist: "Art by ",
      work: (n) => `Artwork ${n}`,
      copied: (label, id) => `Copied ${label}: ${id}`,
    },
    ja: {
      title: "ジュンのページ",
      name: "ジュン",
      "menu.about": "自己紹介", "menu.works": "依頼イラスト", "menu.mailbox": "ないしょ話",
      "sec.intro": "紹介", "card.sona": "ケモノ設定", "sona.hint": "タップで全体を表示", "sona.by": "作者：", "sec.interests": "好きなもの", "sec.friends": "一緒に遊ぼう！フレンド追加",
      "card.games": "ゲーム", "card.anime": "アニメ", "card.singers": "音楽", "card.concerts": "ライブ", "card.japan": "日本の足あと",
      "info.nick": "ニックネーム", "info.nickV": "ジュン",
      "info.hours": "今日の勤務時間",
      "info.goal": "目標", "info.goalV": "47都道府県制覇",
      "friend.steam": "Steam フレンドコード",
      "friend.hint": "アイコンでフレンド追加・IDタップでコピー",
      "tools.title": "ツール", "tool.blur": "ぼかし・モザイク", "tool.reader": "TXT・PDFリーダー",
      worksCount: (n) => `全 ${n} 枚`,
      artist: "絵：",
      work: (n) => `作品 ${n}`,
      copied: (label, id) => `${label} をコピーしました：${id}`,
    },
  };

  const HTML_LANG = { zh: "zh-Hant", en: "en", ja: "ja" };

  const FOOT = { zh: "5aSi5oOz77ya6IiH5L2g5pOB5pyJ5oiR5YCR55qE5a62", en: "RHJlYW06IGEgaG9tZSBvZiBvdXIgb3duLCB3aXRoIHlvdQ==", ja: "5aSi77ya44GC44Gq44Gf44Go44CB44G144Gf44KK44Gu5a6244KS5oyB44Gk44GT44Go" };
  const decodeFoot = (v) => {
    try { return new TextDecoder().decode(Uint8Array.from(atob(v), (c) => c.charCodeAt(0))); } catch (e) { return ""; }
  };
  const NAMES = (window.ME_DATA && window.ME_DATA.names) || {};
  let lang = "zh";
  const L = () => UI[lang];
  const nm = (zh) => (lang !== "zh" && NAMES[zh] && NAMES[zh][lang]) || zh || "";

  function savedLang() {
    try { return localStorage.getItem("lang"); } catch (e) { return null; }
  }

  function setLang(next, save) {
    lang = UI[next] ? next : "zh";
    if (save) { try { localStorage.setItem("lang", lang); } catch (e) { /* 無痕模式可能存不了 */ } }

    document.documentElement.lang = HTML_LANG[lang];
    document.title = L().title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = L()[el.dataset.i18n];
      if (typeof v === "string") el.textContent = v;
    });

    // 自我介紹：中文是原本那段；英文、日文是翻譯
    const zhAbout = document.querySelector(".about-content:not([data-lang-block])");
    if (zhAbout) zhAbout.hidden = lang !== "zh";
    document.querySelectorAll("[data-lang-block]").forEach((el) => { el.hidden = el.dataset.langBlock !== lang; });

    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

    const foot = $("sonaFoot");
    if (foot) foot.textContent = decodeFoot(FOOT[lang]);

    if (window.ME) window.ME.render(lang);
    drawWorks();
    if (lbCur >= 0) drawLb(lbCur);
  }

  document.querySelectorAll(".lang button").forEach((b) => {
    b.addEventListener("click", () => setLang(b.dataset.lang, true));
  });

  // ================================================================
  // 選單：切換內容，不換頁
  // ================================================================
  const PAGES = ["about", "works", "mailbox"];
  // 舊網址也能用：#anime 之類會打開「關於我」並捲到那張卡
  const OLD = { anime: "card-anime", singers: "card-singers", concerts: "card-concerts", games: "card-games", japan: "card-japan" };
  const menuLinks = [...document.querySelectorAll("#menu a")];

  function show(hash, fromClick) {
    let id = hash, scrollTo = null;
    if (OLD[hash]) { id = "about"; scrollTo = OLD[hash]; }
    if (!PAGES.includes(id)) id = "about";

    PAGES.forEach((p) => $("page-" + p).classList.toggle("active", p === id));
    menuLinks.forEach((a) => {
      if (a.dataset.page === id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });

    if (scrollTo) {
      requestAnimationFrame(() => $(scrollTo).scrollIntoView({ block: "start" }));
    } else if (fromClick) {
      // 換頁後回到內容最上面（手機：停在選單下面）
      const menu = $("menu");
      const sticky = getComputedStyle(menu).position === "sticky";
      const top = sticky ? $("content").getBoundingClientRect().top + window.scrollY - menu.offsetHeight - 8 : 0;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "auto" });
    }
  }

  window.addEventListener("hashchange", () => show(location.hash.slice(1), true));


  // ================================================================
  // 委託作品：格子＋浮動大圖
  // ================================================================
  const works = window.WORKS || [];
  const grid = $("worksGrid");
  let lbCur = -1, lastFocus = null;

  function caption(w, i) {
    return [w.title && nm(w.title), w.artist && L().artist + w.artist].filter(Boolean).join("・") || L().work(i + 1);
  }

  function drawWorks() {
    if (!grid) return;
    grid.textContent = "";
    $("worksCount").textContent = works.length ? L().worksCount(works.length) : "";
    works.forEach((w, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "work";
      const img = document.createElement("img");
      img.src = `gallery/thumb/${w.file}`;
      img.alt = caption(w, i);
      img.loading = "lazy";
      const cap = document.createElement("span");
      cap.textContent = caption(w, i);
      b.append(img, cap);
      b.addEventListener("click", () => openLb(workItems(), i));
      grid.append(b);
    });
  }

  const lb = $("lb"), big = $("lbImg"), info = $("lbInfo"), idx = $("lbIndex");

  // 浮動大圖可以顯示「一組圖」（委託作品）或「單張圖」（獸設）
  // 每一項：{ src, title()：標題, artist, link }
  let lbList = [];

  const workItems = () => works.map((w) => ({
    src: `gallery/img/${w.file}`,
    title: () => (w.title ? nm(w.title) : ""),
    alt: (i) => caption(w, i),
    artist: w.artist,
    link: w.link,
  }));

  function drawLb(i) {
    const n = lbList.length;
    if (!n) return;
    lbCur = (i + n) % n;
    const it = lbList[lbCur];
    big.src = it.src;
    big.alt = it.alt ? it.alt(lbCur) : it.title();
    idx.textContent = n > 1 ? `${lbCur + 1} / ${n}` : "";
    $("lbPrev").hidden = $("lbNext").hidden = n < 2;
    info.textContent = "";
    const title = it.title();
    if (title) {
      const t = document.createElement("strong");
      t.textContent = title;
      info.append(t);
    }
    if (it.artist) {
      info.append(it.by ? it.by() : L().artist);
      if (/^https?:\/\//.test(it.link || "")) {
        const a = document.createElement("a");
        a.href = it.link; a.target = "_blank"; a.rel = "noopener"; a.textContent = it.artist;
        info.append(a);
      } else {
        info.append(it.artist);
      }
    }
    if (n > 1) {
      [lbCur - 1, lbCur + 1].forEach((k) => { new Image().src = lbList[(k + n) % n].src; });
    }
  }

  function openLb(list, i) {
    lastFocus = document.activeElement;
    lbList = list;
    drawLb(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $("lbClose").focus();
  }

  // 獸設：點縮圖看全圖
  const sonaBtn = $("sonaBtn");
  if (sonaBtn) {
    sonaBtn.addEventListener("click", () => openLb([{ src: "me/ref.webp", title: () => L()["card.sona"], by: () => L()["sona.by"], artist: "阿爾毛", link: "https://x.com/capybaraarumao" }], 0));
  }

  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = "";
    lbCur = -1;
    if (lastFocus) lastFocus.focus();
  }

  $("lbClose").addEventListener("click", closeLb);
  $("lbPrev").addEventListener("click", () => drawLb(lbCur - 1));
  $("lbNext").addEventListener("click", () => drawLb(lbCur + 1));
  $("lbStage").addEventListener("click", (e) => { if (e.target.id === "lbStage") closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (lbCur < 0) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowLeft") drawLb(lbCur - 1);
    else if (e.key === "ArrowRight") drawLb(lbCur + 1);
  });

  // 手機左右滑換圖
  let sx = null, sy = 0;
  const stage = $("lbStage");
  stage.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) { sx = null; return; }
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener("touchmove", (e) => {
    if (sx === null || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - sx;
    if (Math.abs(dx) > Math.abs(e.touches[0].clientY - sy)) {
      big.style.transition = "none";
      big.style.transform = `translateX(${dx * 0.6}px)`;
    }
  }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - sx, dy = t.clientY - sy;
    big.style.transition = "";
    big.style.transform = "";
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) drawLb(lbCur + (dx < 0 ? 1 : -1));
    sx = null;
  });

  // ================================================================
  // 點 ID 複製（包含遊戲卡片裡的 ID，所以用事件委派）
  // ================================================================
  const toastEl = $("toast");
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => toastEl.classList.remove("show"), 2000);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand("copy");
      ta.remove();
      ok ? resolve() : reject();
    });
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const id = btn.dataset.copy, label = btn.dataset.label || "ID";
    copyText(id).then(() => toast(L().copied(label, id))).catch(() => toast(`${label}：${id}`));
  });

  // ================================================================
  // 開始
  // ================================================================
  $("y").textContent = new Date().getFullYear();
  setLang(savedLang() || "zh", false);

  const S = window.ME ? window.ME.stats() : {};
  document.querySelectorAll("[data-stat]").forEach((el) => { el.textContent = String(S[el.dataset.stat] || 0); });

  show(location.hash.slice(1), false);
})();
