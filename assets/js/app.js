/* 老林 · 掌上作品集 —— 渲染、筛选、案例弹窗与交互 */
(function () {
  "use strict";

  var DATA = window.PORTFOLIO || { projects: [] };
  var projects = DATA.projects || [];
  var grid = document.getElementById("grid");
  var empty = document.getElementById("empty");
  var modal = document.getElementById("modal");
  var panel = document.getElementById("modalPanel");
  var copyStatus = document.getElementById("copyStatus");
  var lastFocus = null;
  var activeFilter = "all";

  var ICON_ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_EXT = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 11.5l7-7M6 4.5h5.5V10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_X = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isDark(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return false;
    var n = parseInt(m[1], 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) < 118;
  }

  function findProject(id) {
    for (var i = 0; i < projects.length; i++) {
      if (projects[i].id === id) return projects[i];
    }
    return null;
  }

  /* ---------- cards ---------- */
  function visualHTML(p) {
    if (p.layout === "browser") {
      return '<div class="card-browser" aria-hidden="true">' +
        '<div class="browser-bar"><i></i><i></i><i></i><span>' + esc(p.browserUrl || p.en) + '</span></div>' +
        '<div class="browser-shot"><img src="' + esc(p.cover) + '" alt="" loading="lazy"></div>' +
        '</div>';
    }
    return '<figure class="card-phone"><img src="' + esc(p.cover) + '" alt="" loading="lazy"></figure>';
  }

  function cardHTML(p, i) {
    var dark = isDark(p.stageBg);
    return '<article class="card' + (dark ? " is-dark" : "") + '" data-cat="' + esc(p.cat) + '" data-id="' + esc(p.id) + '"' +
      ' style="--accent:' + esc(p.accent) + ';--stage:' + esc(p.stageBg) + ';animation-delay:' + (i * 45) + 'ms">' +
      '<button class="card-hit" type="button" data-open="' + esc(p.id) + '" aria-haspopup="dialog" aria-label="查看「' + esc(p.title) + '」案例"></button>' +
      '<div class="card-stage' + (dark ? " is-dark" : "") + '">' +
        '<span class="card-no" aria-hidden="true">' + esc(p.no) + '</span>' +
        '<span class="card-pill">' + esc(p.catLabel) + '</span>' +
        visualHTML(p) +
      '</div>' +
      '<div class="card-body">' +
        '<div class="card-meta"><span class="card-cat">' + esc(p.catLabel) + '</span>' +
          '<span class="card-status status-' + esc(p.statusTone) + '">' + esc(p.status) + '</span></div>' +
        '<h3 class="card-title">' + esc(p.title) + '</h3>' +
        '<p class="card-sub">' + esc(p.sub) + '</p>' +
        '<p class="card-desc">' + esc(p.desc) + '</p>' +
        '<div class="card-foot"><span class="card-more">查看案例 ' + ICON_ARROW + '</span>' +
          '<span class="card-tech">' + esc(p.tech[0] || "") + '</span></div>' +
      '</div>' +
    '</article>';
  }

  var CTA_HTML =
    '<div class="card-cta" data-static>' +
      '<div>' +
        '<span class="cta-kicker">YOUR TURN · 第 08 个</span>' +
        '<h3>有想做的产品？<br>也许就是下一个作品。</h3>' +
        '<p>小程序、模板买断、H5 互动或工具类小产品，都可以从一句想法聊起。</p>' +
      '</div>' +
      '<a class="cta-link" href="#contact">聊聊你的想法 ' + ICON_ARROW + '</a>' +
    '</div>';

  function renderGrid() {
    grid.innerHTML = projects.map(cardHTML).join("") + CTA_HTML;
  }

  function applyFilter(cat) {
    activeFilter = cat;
    var cards = grid.querySelectorAll(".card");
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var show = cat === "all" || c.getAttribute("data-cat") === cat;
      c.classList.toggle("is-out", !show);
      if (show) {
        c.style.animation = "none";
        void c.offsetWidth;
        c.style.animation = "";
        c.style.animationDelay = (shown * 40) + "ms";
        shown++;
      }
    }
    empty.hidden = shown > 0;
    var btns = document.querySelectorAll(".filter");
    for (var j = 0; j < btns.length; j++) {
      var on = btns[j].getAttribute("data-filter") === cat;
      btns[j].classList.toggle("is-on", on);
      btns[j].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function initFilters() {
    var btns = document.querySelectorAll(".filter");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        applyFilter(this.getAttribute("data-filter"));
      });
    }
  }

  /* ---------- modal ---------- */
  function modalHTML(p) {
    var dark = isDark(p.stageBg);
    var isBrowser = p.layout === "browser";
    var links = "";
    if (p.links && p.links.length) {
      links = '<h3 class="m-sec-title">链接</h3><div class="m-links">' +
        p.links.map(function (l, i) {
          return '<a class="m-link' + (i > 0 ? " is-ghost" : "") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
            esc(l.label) + " " + ICON_EXT + "</a>";
        }).join("") + "</div>";
    }
    return '<div class="m-top">' +
        '<span class="m-no">' + esc(p.no) + '</span>' +
        '<span class="m-cat">' + esc(p.catLabel) + ' · ' + esc(p.en) + '</span>' +
        '<span class="m-status status-' + esc(p.statusTone) + '">' + esc(p.status) + '</span>' +
        '<button class="m-close" type="button" aria-label="关闭案例">' + ICON_X + '</button>' +
      '</div>' +
      '<div class="m-hero">' +
        '<h2 id="modalTitle">' + esc(p.title) + '</h2>' +
        '<p class="m-sub">' + esc(p.sub) + '</p>' +
        '<p class="m-tagline">' + esc(p.tagline) + '</p>' +
      '</div>' +
      '<div class="m-body">' +
        '<div class="m-visual">' +
          '<div class="m-stage ' + (isBrowser ? "is-browser" : "is-phone") + (dark ? " is-dark" : "") + '" style="--stage:' + esc(p.stageBg) + '">' +
            '<img id="mStageImg" src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt) + '">' +
          '</div>' +
          '<div class="m-gallery' + (isBrowser ? " wide" : "") + '" role="group" aria-label="界面截图">' +
            p.gallery.map(function (g, i) {
              return '<button class="m-thumb' + (i === 0 ? " is-on" : "") + '" type="button" data-src="' + esc(g.src) + '" data-cap="' + esc(g.cap) + '"' +
                ' aria-label="查看：' + esc(g.cap) + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' +
                '<img src="' + esc(g.src) + '" alt="" loading="lazy"></button>';
            }).join("") +
          '</div>' +
          '<p class="m-cap" id="mCap">' + esc(p.gallery[0].cap) + '</p>' +
        '</div>' +
        '<div class="m-info">' +
          '<p class="m-intro">' + esc(p.detail.intro) + '</p>' +
          '<div class="m-metrics">' +
            p.metrics.map(function (m) {
              return '<div><b>' + esc(m.v) + '</b><span>' + esc(m.l) + '</span></div>';
            }).join("") +
          '</div>' +
          '<h3 class="m-sec-title">项目亮点</h3>' +
          '<ul class="m-highlights">' + p.highlights.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + '</ul>' +
          '<h3 class="m-sec-title">做了什么</h3>' +
          '<ol class="m-points">' + p.detail.points.map(function (pt) {
            return '<li><div class="p-t">' + esc(pt.t) + '</div><div class="p-d">' + esc(pt.d) + '</div></li>';
          }).join("") + '</ol>' +
          '<h3 class="m-sec-title">技术栈</h3>' +
          '<ul class="m-tech">' + p.tech.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul>' +
          links +
        '</div>' +
      '</div>';
  }

  function openProject(id) {
    var p = findProject(id);
    if (!p || typeof modal.showModal !== "function") return;
    lastFocus = document.activeElement;
    panel.innerHTML = modalHTML(p);
    panel.style.setProperty("--accent", p.accent);
    panel.scrollTop = 0;

    var closeBtn = panel.querySelector(".m-close");
    closeBtn.addEventListener("click", function () { modal.close(); });

    var stageImg = panel.querySelector("#mStageImg");
    var cap = panel.querySelector("#mCap");
    var thumbs = panel.querySelectorAll(".m-thumb");
    for (var i = 0; i < thumbs.length; i++) {
      thumbs[i].addEventListener("click", function () {
        var src = this.getAttribute("data-src");
        var text = this.getAttribute("data-cap");
        stageImg.src = src;
        stageImg.alt = text;
        cap.textContent = text;
        for (var j = 0; j < thumbs.length; j++) {
          var on = thumbs[j] === this;
          thumbs[j].classList.toggle("is-on", on);
          thumbs[j].setAttribute("aria-pressed", on ? "true" : "false");
        }
      });
    }

    modal.showModal();
    document.body.classList.add("modal-open");
    panel.scrollTop = 0;
    closeBtn.focus();
  }

  function initModal() {
    grid.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-open]");
      if (trigger) openProject(trigger.getAttribute("data-open"));
    });

    modal.addEventListener("click", function (e) {
      if (e.target === modal) modal.close();
    });

    modal.addEventListener("close", function () {
      document.body.classList.remove("modal-open");
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    });
  }

  /* ---------- copy contact ---------- */
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function initCopy() {
    var rows = document.querySelectorAll("[data-copy]");
    for (var i = 0; i < rows.length; i++) {
      rows[i].addEventListener("click", function () {
        var btn = this;
        var text = btn.getAttribute("data-copy");
        var label = btn.getAttribute("data-label");
        var done = function (ok) {
          if (ok) {
            btn.classList.add("is-copied");
            copyStatus.textContent = label + "已复制：" + text;
            window.setTimeout(function () {
              btn.classList.remove("is-copied");
              copyStatus.textContent = "";
            }, 2400);
          } else {
            copyStatus.textContent = "复制没成功，请手动复制：" + text;
          }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
        } else {
          done(fallbackCopy(text));
        }
      });
    }
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".sec-head, .craft-card, .craft-strip, .about-card, .about-copy, .contact-card");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (var i = 0; i < els.length; i++) els[i].classList.add("reveal");
    if (reduce || !("IntersectionObserver" in window)) {
      for (var j = 0; j < els.length; j++) els[j].classList.add("is-in");
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      for (var k = 0; k < entries.length; k++) {
        if (entries[k].isIntersecting) {
          entries[k].target.classList.add("is-in");
          io.unobserve(entries[k].target);
        }
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    for (var n = 0; n < els.length; n++) io.observe(els[n]);
  }

  /* ---------- boot ---------- */
  if (grid && projects.length) {
    renderGrid();
    initFilters();
    initModal();
    initCopy();
    initReveal();
    applyFilter(activeFilter);
  } else if (empty) {
    empty.hidden = false;
  }
})();
