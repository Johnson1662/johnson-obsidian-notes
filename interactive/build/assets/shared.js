/* ============================================================
   Shared runtime: theme, type size, progress, citations, nav
   ============================================================ */
(function () {
  "use strict";

  const d = document;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const motionOK = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pageKey = "fla:" + location.pathname.split("/").pop();

  /* ---------- theme ---------- */
  const themeBtn = d.getElementById("themeBtn");
  const THEMES = ["auto", "light", "dark"];
  const ICON = { auto: "◐", light: "☀", dark: "☾" };
  const TITLE = { auto: "明暗：跟随系统（点击切换）", light: "明暗：浅色（点击切换）", dark: "明暗：深色（点击切换）" };
  function applyTheme(t) {
    d.documentElement.setAttribute("data-theme", t);
    if (themeBtn) { themeBtn.textContent = ICON[t]; themeBtn.title = TITLE[t]; themeBtn.setAttribute("aria-label", TITLE[t]); }
    store.set("fla:theme", t);
  }
  const savedTheme = store.get("fla:theme");
  applyTheme(THEMES.includes(savedTheme) ? savedTheme : "auto");
  if (themeBtn) themeBtn.addEventListener("click", () => {
    const cur = d.documentElement.getAttribute("data-theme") || "auto";
    applyTheme(THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length]);
  });

  /* ---------- type size ---------- */
  const SIZES = [15.5, 17, 18.5, 20];
  let fsIndex = Math.min(SIZES.length - 1, Math.max(0, parseInt(store.get("fla:fs") || "1", 10) || 1));
  function applyFs() {
    d.documentElement.style.setProperty("--fs", SIZES[fsIndex] + "px");
    store.set("fla:fs", String(fsIndex));
  }
  applyFs();
  d.querySelectorAll("[data-font]").forEach(btn => {
    btn.addEventListener("click", () => {
      fsIndex = Math.min(SIZES.length - 1, Math.max(0, fsIndex + parseInt(btn.dataset.font, 10)));
      applyFs();
    });
  });

  /* ---------- reading progress ---------- */
  const bar = d.getElementById("progressBar");
  function updProgress() {
    const h = d.documentElement.scrollHeight - innerHeight;
    const p = h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0;
    if (bar) bar.style.width = (p * 100).toFixed(2) + "%";
  }
  let raf = 0, lastSave = 0;
  addEventListener("scroll", () => {
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; updProgress(); });
    const now = Date.now();
    if (now - lastSave > 500) {
      lastSave = now;
      store.set(pageKey + ":scroll", String(Math.round(scrollY)));
    }
  }, { passive: true });
  updProgress();

  /* ---------- resume ---------- */
  const resumeBtn = d.getElementById("resumeBtn");
  if (resumeBtn) {
    const saved = parseInt(store.get(pageKey + ":scroll") || "0", 10) || 0;
    if (saved > 700) {
      resumeBtn.hidden = false;
      resumeBtn.textContent = "↩ 接着上次读到的地方";
      resumeBtn.addEventListener("click", () => {
        scrollTo({ top: saved, behavior: motionOK() ? "smooth" : "auto" });
        resumeBtn.hidden = true;
      });
    }
  }

  /* ---------- citations ---------- */
  const modal = d.getElementById("citeModal");
  const mQuote = d.getElementById("citeQuote");
  const mZh = d.getElementById("citeZh");
  const mPage = d.getElementById("citePage");
  const mTitle = d.getElementById("citeTitle");
  const mClose = d.getElementById("citeClose");
  let lastCite = null;

  function renderMathIn(el) {
    if (window.renderMathInElement) {
      try {
        renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
            { left: "\\[", right: "\\]", display: true },
            { left: "\\(", right: "\\)", display: false }
          ],
          throwOnError: false, strict: false,
          ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option"]
        });
      } catch (e) {}
    }
  }
  window.flaRenderMath = renderMathIn;

  function openCite(id, trigger) {
    const S = window.SOURCES || {};
    const s = S[id];
    if (!modal) return;
    lastCite = trigger || d.activeElement;
    if (s) {
      mTitle.textContent = s.title || "原文对照";
      mQuote.textContent = s.quote || "";
      mZh.textContent = s.zh || "";
      mPage.textContent = s.page ? (s.deck ? s.deck + " · 第 " + s.page + " 页" : "PDF 第 " + s.page + " 页") : "";
    } else {
      mTitle.textContent = "出处";
      mQuote.textContent = "（这条出处暂未录入）";
      mZh.textContent = "";
      mPage.textContent = "";
    }
    modal.hidden = false;
    d.body.style.overflow = "hidden";
    if (mClose) mClose.focus();
    renderMathIn(mQuote);
    renderMathIn(mZh);
  }
  function closeCite() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    d.body.style.overflow = "";
    if (lastCite && lastCite.focus) lastCite.focus();
  }
  d.querySelectorAll(".cite[data-cite]").forEach(c => {
    if (!c.textContent.trim()) c.textContent = "◈";
    c.setAttribute("role", "button");
    c.setAttribute("tabindex", "0");
    if (!c.title) c.title = "查看原文出处";
  });
  d.addEventListener("click", e => {
    const c = e.target.closest(".cite");
    if (c) { e.preventDefault(); openCite(c.dataset.cite, c); }
  });
  d.addEventListener("keydown", e => {
    if (e.key === "Escape") closeCite();
    const c = e.target.closest && e.target.closest(".cite");
    if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openCite(c.dataset.cite, c); }
  });
  if (modal) modal.addEventListener("click", e => { if (e.target === modal) closeCite(); });
  if (mClose) mClose.addEventListener("click", closeCite);

  /* ---------- in-page jump + back stack ---------- */
  const backBtn = d.getElementById("backBtn");
  const backStack = [];
  function jumpTo(id) {
    const target = d.getElementById(id);
    if (!target) return;
    backStack.push(scrollY);
    try { history.pushState({ y: scrollY }, "", "#" + id); } catch (e) {}
    target.scrollIntoView({ behavior: motionOK() ? "smooth" : "auto", block: "start" });
    if (backBtn) backBtn.hidden = false;
  }
  function goBack() {
    if (history.state && typeof history.state.y === "number") {
      history.back();
    } else {
      const y = backStack.pop();
      if (y != null) scrollTo({ top: y, behavior: motionOK() ? "smooth" : "auto" });
      if (backBtn) backBtn.hidden = backStack.length === 0;
    }
  }
  if (backBtn) backBtn.addEventListener("click", goBack);
  addEventListener("popstate", e => {
    if (e.state && typeof e.state.y === "number") {
      backStack.pop();
      scrollTo(0, e.state.y);
      if (backBtn) backBtn.hidden = false;
    }
  });
  d.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (id && d.getElementById(id)) { e.preventDefault(); jumpTo(id); }
  });

  /* ---------- scene nav highlight + arrow keys ---------- */
  const scenes = Array.from(d.querySelectorAll("[data-scene]"));
  const navLinks = Array.from(d.querySelectorAll(".scene-nav a"));
  function setActive(id) {
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
  }
  if ("IntersectionObserver" in window && scenes.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    scenes.forEach(s => io.observe(s));
  }
  d.addEventListener("keydown", e => {
    if (e.target.matches("input,textarea,select") || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const y = scrollY + innerHeight * 0.35;
    let cur = 0;
    scenes.forEach((s, i) => { if (s.offsetTop <= y) cur = i; });
    const next = e.key === "ArrowRight" ? Math.min(scenes.length - 1, cur + 1) : Math.max(0, cur - 1);
    if (scenes[next]) { e.preventDefault(); jumpTo(scenes[next].id); }
  });

  /* ---------- reveal buttons ---------- */
  d.querySelectorAll("[data-reveal]").forEach(btn => {
    btn.addEventListener("click", () => {
      const box = d.getElementById(btn.dataset.reveal);
      if (box) { box.hidden = !box.hidden; btn.setAttribute("aria-expanded", String(!box.hidden)); }
    });
  });

  /* ---------- guesses ---------- */
  d.querySelectorAll("[data-guess]").forEach(g => {
    const chips = Array.from(g.querySelectorAll(".guess-opts .chip"));
    chips.forEach(c => c.addEventListener("click", () => {
      chips.forEach(x => { x.classList.remove("on", "correct", "wrong"); x.setAttribute("aria-pressed", "false"); });
      c.classList.add("on"); c.setAttribute("aria-pressed", "true");
    }));
    const btn = g.querySelector("[data-reveal]");
    if (btn) btn.addEventListener("click", () => {
      chips.forEach(c => {
        if (c.dataset.ans === "correct") c.classList.add("correct");
        else if (c.classList.contains("on")) c.classList.add("wrong");
      });
    });
  });

  /* ---------- quiz ---------- */
  function updateQuizScore() {
    const qs = Array.from(d.querySelectorAll("[data-quiz] .q"));
    let answered = 0, correct = 0;
    qs.forEach(q => {
      const fb = q.querySelector(".fb");
      if (fb && !fb.hidden) {
        answered++;
        if (!q.querySelector(".opt.wrong")) correct++;
      }
    });
    const el = d.getElementById("quizScore");
    if (el) el.textContent = answered ? "已答 " + answered + "/" + qs.length + "，答对 " + correct : "";
  }
  d.querySelectorAll("[data-quiz] .q").forEach(q => {
    const opts = Array.from(q.querySelectorAll(".opt"));
    let done = false;
    opts.forEach(o => o.addEventListener("click", () => {
      if (done) return;
      done = true;
      opts.forEach(x => {
        x.disabled = true;
        if (x.dataset.correct === "true") x.classList.add("correct");
      });
      if (o.dataset.correct !== "true") o.classList.add("wrong");
      const fb = q.querySelector(".fb");
      if (fb) { fb.hidden = false; renderMathIn(fb); }
      updateQuizScore();
    }));
  });

  /* ---------- math ---------- */
  function initMath() {
    renderMathIn(d.body);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", initMath);
  else initMath();
})();
