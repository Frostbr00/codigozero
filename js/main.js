/**
 * codigozero — main.js
 * Comportamentos compartilhados por todas as páginas do curso:
 * menu mobile, modo escuro, barra de progresso de leitura,
 * botão "voltar ao topo", busca e progresso do curso.
 * Sem dependências externas — apenas JavaScript puro.
 */

(function () {
  "use strict";

  var STORAGE_THEME = "codigozero_theme";
  var STORAGE_PROGRESS = "codigozero_progress";
  var TOTAL_LESSONS = 10;

  /* ---------------- Modo escuro ---------------- */
  function initTheme() {
    var toggle = document.querySelector("[data-theme-toggle]");
    var saved = localStorage.getItem(STORAGE_THEME);
    if (saved) document.documentElement.setAttribute("data-theme", saved);

    if (!toggle) return;
    updateThemeIcon(toggle);

    toggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      var isDark = current === "dark" || (!current && window.matchMedia("(prefers-color-scheme: dark)").matches);
      var next = isDark ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(STORAGE_THEME, next);
      updateThemeIcon(toggle);
    });
  }

  function updateThemeIcon(toggle) {
    var current = document.documentElement.getAttribute("data-theme");
    var isDark = current === "dark" || (!current && window.matchMedia("(prefers-color-scheme: dark)").matches);
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("title", isDark ? "Ativar modo claro" : "Ativar modo escuro");
  }

  /* ---------------- Menu mobile ---------------- */
  function initMobileNav() {
    var button = document.querySelector("[data-nav-toggle]");
    var nav = document.querySelector("[data-main-nav]");
    if (!button || !nav) return;

    button.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        button.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------------- Barra de progresso de leitura ---------------- */
  function initReadingProgress() {
    var bar = document.querySelector("[data-reading-progress]");
    if (!bar) return;

    function update() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = percent + "%";
    }

    document.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------------- Voltar ao topo ---------------- */
  function initBackToTop() {
    var button = document.querySelector("[data-back-to-top]");
    if (!button) return;

    document.addEventListener("scroll", function () {
      button.classList.toggle("is-visible", window.scrollY > 480);
    }, { passive: true });

    button.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------------- Busca ---------------- */
  function initSearch() {
    var toggle = document.querySelector("[data-search-toggle]");
    var box = document.querySelector("[data-search-box]");
    var input = document.querySelector("[data-search-input]");
    var results = document.querySelector("[data-search-results]");
    if (!toggle || !box || !input || !results || !window.SEARCH_INDEX) return;

    var basePath = window.location.pathname.indexOf("/pages/") !== -1 ? "../" : "./";

    toggle.addEventListener("click", function () {
      var isOpen = box.classList.toggle("is-open");
      if (isOpen) input.focus();
    });

    document.addEventListener("click", function (event) {
      if (!box.contains(event.target) && event.target !== toggle && !toggle.contains(event.target)) {
        box.classList.remove("is-open");
      }
    });

    input.addEventListener("input", function () {
      var query = input.value.trim().toLowerCase();
      results.innerHTML = "";

      if (query.length < 2) return;

      var matches = window.SEARCH_INDEX.filter(function (item) {
        var haystack = (item.title + " " + item.desc + " " + item.keywords.join(" ")).toLowerCase();
        return haystack.indexOf(query) !== -1;
      }).slice(0, 8);

      if (matches.length === 0) {
        var empty = document.createElement("p");
        empty.className = "search-results__empty";
        empty.textContent = "Nenhum resultado para \"" + input.value + "\".";
        results.appendChild(empty);
        return;
      }

      matches.forEach(function (item) {
        var link = document.createElement("a");
        link.className = "search-results__item";
        link.href = basePath + item.url;
        link.innerHTML = "<strong>" + item.title + "</strong><span>" + item.desc + "</span>";
        results.appendChild(link);
      });
    });
  }

  /* ---------------- Progresso do curso ---------------- */
  function getProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_PROGRESS);
      return raw ? JSON.parse(raw) : [];
    } catch (error) {
      return [];
    }
  }

  function markLessonVisited() {
    var lessonId = document.body.getAttribute("data-lesson-id");
    if (!lessonId) return;

    var visited = getProgress();
    if (visited.indexOf(lessonId) === -1) {
      visited.push(lessonId);
      localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(visited));
    }
  }

  function renderCourseProgress() {
    var fill = document.querySelector("[data-progress-fill]");
    var label = document.querySelector("[data-progress-label]");
    if (!fill || !label) return;

    var visited = getProgress();
    var percent = Math.round((visited.length / TOTAL_LESSONS) * 100);
    fill.style.width = percent + "%";
    label.textContent = visited.length + " de " + TOTAL_LESSONS + " aulas concluídas (" + percent + "%)";
  }

  /* ---------------- Inicialização ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initMobileNav();
    initReadingProgress();
    initBackToTop();
    initSearch();
    markLessonVisited();
    renderCourseProgress();
  });
})();
