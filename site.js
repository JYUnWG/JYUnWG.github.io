/*
  君君的網站：選單切換、委託作品、複製 ID
*/
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);

  // ---------- 選單：切換內容，不換頁 ----------
  const pages = [...document.querySelectorAll(".page")].map((p) => p.id.replace(/^page-/, ""));
  const menuLinks = [...document.querySelectorAll("#menu a")];

  function show(id, fromClick) {
    if (!pages.includes(id)) id = "about";
    pages.forEach((p) => $("page-" + p).classList.toggle("active", p === id));
    menuLinks.forEach((a) => {
      const on = a.dataset.page === id;
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
      // 手機的橫向選單：把目前這格捲到看得見的地方
      if (on) a.scrollIntoView({ block: "nearest", inline: "center", behavior: fromClick ? "smooth" : "auto" });
    });

    // 換頁後回到內容最上面（手機：停在選單下面）
    if (fromClick) {
      const menu = $("menu");
      const sticky = getComputedStyle(menu).position === "sticky";
      const top = sticky ? $("content").getBoundingClientRect().top + window.scrollY - menu.offsetHeight - 8 : 0;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "auto" });
    }
  }

  window.addEventListener("hashchange", () => show(location.hash.slice(1), true));
  show(location.hash.slice(1), false);

  // ---------- 關於我：快速數字 ----------
  const S = window.ME_STATS || {};
  document.querySelectorAll("[data-stat]").forEach((el) => {
    el.textContent = String(S[el.dataset.stat] || 0);
  });

  // ---------- 委託作品：格子＋浮動大圖 ----------
  (() => {
    const works = window.WORKS || [];
    const grid = $("worksGrid");
    if (!grid) return;
    $("worksCount").textContent = works.length ? `共 ${works.length} 張` : "";

    works.forEach((w, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "work";
      const img = document.createElement("img");
      img.src = `gallery/thumb/${w.file}`;
      img.alt = w.title || `委託作品 ${i + 1}`;
      img.loading = "lazy";
      const cap = document.createElement("span");
      cap.textContent = [w.title, w.artist && `繪師：${w.artist}`].filter(Boolean).join("・") || `作品 ${i + 1}`;
      b.append(img, cap);
      b.addEventListener("click", () => open(i));
      grid.append(b);
    });

    const lb = $("lb"), big = $("lbImg"), info = $("lbInfo"), idx = $("lbIndex");
    let cur = -1, lastFocus = null;

    function draw(i) {
      cur = (i + works.length) % works.length;
      const w = works[cur];
      big.src = `gallery/img/${w.file}`;
      big.alt = w.title || `委託作品 ${cur + 1}`;
      idx.textContent = `${cur + 1} / ${works.length}`;
      info.textContent = "";
      if (w.title) {
        const t = document.createElement("strong");
        t.textContent = w.title;
        info.append(t);
      }
      if (w.artist) {
        info.append("繪師：");
        if (/^https?:\/\//.test(w.link || "")) {
          const a = document.createElement("a");
          a.href = w.link; a.target = "_blank"; a.rel = "noopener"; a.textContent = w.artist;
          info.append(a);
        } else {
          info.append(w.artist);
        }
      }
      [cur - 1, cur + 1].forEach((k) => {
        const n = works[(k + works.length) % works.length];
        if (n) new Image().src = `gallery/img/${n.file}`;
      });
    }

    function open(i) {
      lastFocus = document.activeElement;
      draw(i);
      lb.hidden = false;
      document.body.style.overflow = "hidden";
      $("lbClose").focus();
    }

    function close() {
      lb.hidden = true;
      document.body.style.overflow = "";
      cur = -1;
      if (lastFocus) lastFocus.focus();
    }

    $("lbClose").addEventListener("click", close);
    $("lbPrev").addEventListener("click", () => draw(cur - 1));
    $("lbNext").addEventListener("click", () => draw(cur + 1));
    $("lbStage").addEventListener("click", (e) => { if (e.target.id === "lbStage") close(); });
    document.addEventListener("keydown", (e) => {
      if (cur < 0) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") draw(cur - 1);
      else if (e.key === "ArrowRight") draw(cur + 1);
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
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) draw(cur + (dx < 0 ? 1 : -1));
      sx = null;
    });
  })();

  // ---------- 點 ID 複製 ----------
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

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.copy, label = btn.dataset.label;
      copyText(id).then(() => toast(`已複製 ${label}：${id}`)).catch(() => toast(`${label}：${id}`));
    });
  });

  $("y").textContent = new Date().getFullYear();
})();
