/* ==========================================================================
   LGY923 · 博客脚本
   1) 明暗主题切换（记忆偏好）
   2) 移动端菜单
   3) 首页搜索与标签筛选
   4) 文章阅读进度条
   ========================================================================== */

(function () {
  "use strict";

  var root = document.documentElement;
  var THEME_KEY = "lgy923-theme";

  /* ---------- 1. 主题 ---------- */
  function currentTheme() {
    return root.dataset.theme === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    if (theme === "dark") {
      root.dataset.theme = "dark";
    } else {
      delete root.dataset.theme;
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (e) {
        /* 隐私模式下忽略 */
      }
    }
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      var isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "切换到浅色模式" : "切换到深色模式");
      btn.title = isDark ? "切换到浅色模式" : "切换到深色模式";
    });
  }

  /* 与 <head> 内联脚本保持同步 */
  applyTheme(currentTheme(), false);

  document.querySelectorAll(".theme-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  });

  /* 系统主题变化时，仅在用户未手动选择过时跟随 */
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onChange = function (e) {
      var saved = null;
      try {
        saved = localStorage.getItem(THEME_KEY);
      } catch (err) {}
      if (!saved) {
        applyTheme(e.matches ? "dark" : "light", false);
      }
    };
    if (mq.addEventListener) {
      mq.addEventListener("change", onChange);
    }
  }

  /* ---------- 2. 移动端菜单 ---------- */
  var menuToggle = document.querySelector(".menu-toggle");
  var siteNav = document.getElementById("site-nav");

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      var open = siteNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    siteNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        siteNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        siteNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- 3. 搜索与标签筛选 ---------- */
  var searchInput = document.getElementById("site-search");
  var postList = document.getElementById("post-list");
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var emptyState = document.getElementById("empty-state");
  var countEl = document.getElementById("post-count");

  if (searchInput && postList) {
    var items = Array.prototype.slice.call(
      postList.querySelectorAll(".post-item")
    );
    var activeTag = "全部";

    var normalize = function (str) {
      return (str || "").toLowerCase().replace(/\s+/g, "");
    };

    var applyFilter = function () {
      var q = normalize(searchInput.value);
      var visible = 0;

      items.forEach(function (item) {
        var haystack = normalize(
          item.getAttribute("data-search") || item.textContent
        );
        var tags = normalize(item.getAttribute("data-tags"));
        var matchText = !q || haystack.indexOf(q) !== -1;
        var matchTag =
          activeTag === "全部" || tags.indexOf(normalize(activeTag)) !== -1;
        var show = matchText && matchTag;
        item.hidden = !show;
        if (show) visible += 1;
      });

      if (emptyState) emptyState.hidden = visible !== 0;
      if (countEl) {
        countEl.textContent =
          visible === items.length
            ? items.length + " 篇文章"
            : visible + " / " + items.length + " 篇";
      }
    };

    searchInput.addEventListener("input", applyFilter);

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        activeTag = chip.getAttribute("data-tag") || "全部";
        chips.forEach(function (c) {
          c.classList.toggle("is-active", c === chip);
        });
        applyFilter();
      });
    });
  }

  /* ---------- 4. 阅读进度 ---------- */
  var progress = document.querySelector(".progress");
  if (progress) {
    var updateProgress = function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      progress.style.transform = "scaleX(" + ratio + ")";
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
  }

  /* ---------- 5. 页脚年份 ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
