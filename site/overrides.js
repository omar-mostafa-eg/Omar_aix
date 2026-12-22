/* Omar_aix site fixes.
   1. Release entrance animations that never finish (content stays at opacity 0).
   2. Rebuild the portfolio grid: two real projects, then a deliberate placeholder.
   Runs after the app mounts, and re-runs when the language or the DOM changes. */
(function () {
  "use strict";

  var T = {
    en: {
      projects: "Projects",
      soon: "Design work",
      soonTitle: "Selected design work is being prepared",
      soonBody: "New pieces go up here as they are finished.",
      open: "Open project \u2197",
      evT: "Evacurate",
      evD: "Two-room emergency exit system: an Arduino Uno reads fire and gas in each room and opens both exit doors.",
      evC: ["Arduino", "C++", "Sensors"],
      nxT: "Nexus",
      nxD: "Local-first encrypted CRM for a small team: SQLite storage, an AES-256-GCM vault and role-based access.",
      nxC: [".NET", "SQLite", "Security"]
    },
    ar: {
      projects: "\u0627\u0644\u0645\u0634\u0627\u0631\u064a\u0639",
      soon: "\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u062a\u0635\u0645\u064a\u0645",
      soonTitle: "\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u062a\u0635\u0645\u064a\u0645 \u0627\u0644\u0645\u062e\u062a\u0627\u0631\u0629 \u0642\u064a\u062f \u0627\u0644\u062a\u062c\u0647\u064a\u0632",
      soonBody: "\u062a\u064f\u0636\u0627\u0641 \u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u062c\u062f\u064a\u062f\u0629 \u0647\u0646\u0627 \u0628\u0639\u062f \u0627\u0646\u062a\u0647\u0627\u0626\u0647\u0627.",
      open: "\u0627\u0641\u062a\u062d \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u2197",
      evT: "\u0625\u064a\u0641\u0627\u0643\u064a\u0648\u0631\u064a\u062a",
      evD: "\u0646\u0638\u0627\u0645 \u062e\u0631\u0648\u062c \u0637\u0648\u0627\u0631\u0626 \u0644\u063a\u0631\u0641\u062a\u064a\u0646: \u0623\u0631\u062f\u0648\u064a\u0646\u0648 \u064a\u0642\u0631\u0623 \u0627\u0644\u062d\u0631\u064a\u0642 \u0648\u0627\u0644\u063a\u0627\u0632 \u0641\u064a \u0643\u0644 \u063a\u0631\u0641\u0629 \u0648\u064a\u0641\u062a\u062d \u0628\u0627\u0628\u064a \u0627\u0644\u062e\u0631\u0648\u062c.",
      evC: ["\u0623\u0631\u062f\u0648\u064a\u0646\u0648", "C++", "\u062d\u0633\u0627\u0633\u0627\u062a"],
      nxT: "\u0646\u064a\u0643\u0633\u0633",
      nxD: "\u0646\u0638\u0627\u0645 CRM \u0645\u0634\u0641\u0631 \u064a\u0639\u0645\u0644 \u0645\u062d\u0644\u064a\u0627\u064b: \u062a\u062e\u0632\u064a\u0646 SQLite\u060c \u062e\u0632\u0646\u0629 AES-256-GCM \u0648\u0635\u0644\u0627\u062d\u064a\u0627\u062a \u0628\u062d\u0633\u0628 \u0627\u0644\u062f\u0648\u0631.",
      nxC: [".NET", "SQLite", "\u0623\u0645\u0627\u0646"]
    },
    zh: {
      projects: "\u9879\u76ee",
      soon: "\u8bbe\u8ba1\u4f5c\u54c1",
      soonTitle: "\u7cbe\u9009\u8bbe\u8ba1\u4f5c\u54c1\u6b63\u5728\u51c6\u5907\u4e2d",
      soonBody: "\u5b8c\u6210\u7684\u65b0\u4f5c\u54c1\u5c06\u5728\u6b64\u5c55\u793a\u3002",
      open: "\u6253\u5f00\u9879\u76ee \u2197",
      evT: "Evacurate",
      evD: "\u4e24\u4e2a\u623f\u95f4\u7684\u7d27\u6025\u758f\u6563\u7cfb\u7edf\uff1aArduino \u8bfb\u53d6\u6bcf\u4e2a\u623f\u95f4\u7684\u706b\u7130\u4e0e\u71c3\u6c14\uff0c\u5e76\u81ea\u52a8\u6253\u5f00\u4e24\u6247\u5b89\u5168\u95e8\u3002",
      evC: ["Arduino", "C++", "\u4f20\u611f\u5668"],
      nxT: "Nexus",
      nxD: "\u672c\u5730\u4f18\u5148\u7684\u52a0\u5bc6 CRM\uff1aSQLite \u5b58\u50a8\u3001AES-256-GCM \u52a0\u5bc6\u5e93\u4e0e\u89d2\u8272\u6743\u9650\u3002",
      nxC: [".NET", "SQLite", "\u5b89\u5168"]
    }
  };

  var PROJECTS = [
    {
      img: "site/projects/evacurate.png",
      href: "https://github.com/omar-mostafa-eg/evacurate",
      title: "evT", desc: "evD", chips: "evC"
    },
    {
      img: "site/projects/nexus.png",
      href: "https://github.com/Omar-Mohamad/Nexus-CRM-Project",
      title: "nxT", desc: "nxD", chips: "nxC"
    }
  ];

  var state = { lang: null, wrap: null, soon: null, grid: null, filter: null, forced: false };

  function dict() {
    var l = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    if (l === "ar") l = "en";
    return T[l] || T.en;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* --- 1. release stuck reveal animations ------------------------------- */
  function reveal() {
    var nodes = document.querySelectorAll('[style]:not([data-aix-revealed])');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var s = el.getAttribute("style") || "";
      if (!/opacity:\s*0(?:\.0+)?\s*(?:;|$)/.test(s)) continue;
      if (el.closest('[role="dialog"]')) continue;
      el.style.setProperty("opacity", "1", "important");
      el.setAttribute("data-aix-revealed", "1");
    }
  }

  /* --- 2. portfolio ------------------------------------------------------ */
  function findGrid() {
    var grids = document.querySelectorAll(".grid");
    for (var i = 0; i < grids.length; i++) {
      var g = grids[i];
      if (g.querySelectorAll(":scope > [data-filter]").length >= 4) return g;
    }
    return null;
  }

  function card(t, p) {
    var chips = (t[p.chips] || []).map(function (c) {
      return "<li>" + esc(c) + "</li>";
    }).join("");
    return '<a class="aix-proj" href="' + esc(p.href) + '" target="_blank" rel="noopener noreferrer">' +
      '<div class="aix-thumb"><img src="' + esc(p.img) + '" alt="' + esc(t[p.title]) + '" loading="lazy"></div>' +
      '<div class="aix-meta"><h3>' + esc(t[p.title]) + "</h3>" +
      "<p>" + esc(t[p.desc]) + "</p>" +
      '<ul class="aix-chips">' + chips + "</ul>" +
      '<span class="aix-link">' + esc(t.open) + "</span></div></a>";
  }

  function build() {
    var grid = findGrid();
    if (!grid) return;
    var t = dict();
    var langNow = document.documentElement.lang || "en";

    // rebuild when the language changed or our nodes were removed by a re-render
    if (state.wrap && (!document.contains(state.wrap) || state.lang !== langNow)) {
      if (state.wrap.parentNode) state.wrap.parentNode.removeChild(state.wrap);
      if (state.soon && state.soon.parentNode) state.soon.parentNode.removeChild(state.soon);
      state.wrap = null;
      state.soon = null;
      grid.removeAttribute("data-aix");
    }
    if (grid.getAttribute("data-aix") === "1") return;

    grid.setAttribute("data-aix", "1");
    state.grid = grid;
    state.lang = langNow;

    // the old placeholder cards
    for (var i = 0; i < grid.children.length; i++) grid.children[i].style.display = "none";

    // the filter row that no longer filters anything
    var prev = grid.previousElementSibling;
    while (prev && prev.querySelectorAll("button").length < 4) prev = prev.previousElementSibling;
    if (prev) {
      prev.style.display = "none";
      state.filter = prev;
    }

    var wrap = document.createElement("div");
    wrap.className = "aix-projects";
    wrap.setAttribute("dir", document.documentElement.dir || "ltr");
    wrap.innerHTML = PROJECTS.map(function (p) { return card(t, p); }).join("");

    var soon = document.createElement("div");
    soon.className = "aix-soon";
    soon.innerHTML =
      '<span class="aix-soon-label">' + esc(t.soon) + "</span>" +
      "<h3>" + esc(t.soonTitle) + "</h3>" +
      "<p>" + esc(t.soonBody) + "</p>";

    grid.parentNode.insertBefore(wrap, grid.nextSibling);
    grid.parentNode.insertBefore(soon, wrap.nextSibling);

    state.wrap = wrap;
    state.soon = soon;
  }

  /* --- 3. English and Chinese only: hide the Arabic option --------------- */
  function hideArabic() {
    var btns = document.querySelectorAll("button, a");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var label = (b.textContent || "").trim();
      if (label === "AR" || label === "\u0627\u0644\u0639\u0631\u0628\u064a\u0629") {
        if (b.style.display !== "none") b.style.display = "none";
        b.setAttribute("data-aix-hidden", "1");
      }
    }
    if (!state.forced && (document.documentElement.lang || "").slice(0, 2).toLowerCase() === "ar") {
      state.forced = true;
      for (var j = 0; j < btns.length; j++) {
        if ((btns[j].textContent || "").trim() === "EN") {
          btns[j].click();
          break;
        }
      }
    }
  }

  function tick() {
    try {
      hideArabic();
      reveal();
      build();
      if (state.grid && state.grid.isConnected) {
        for (var i = 0; i < state.grid.children.length; i++) {
          if (state.grid.children[i].style.display !== "none") {
            state.grid.children[i].style.display = "none";
          }
        }
        if (state.filter && state.filter.style.display !== "none") {
          state.filter.style.display = "none";
        }
      }
    } catch (e) {
      /* never break the page over a fix */
    }
  }

  function start() {
    tick();
    var n = 0;
    var iv = setInterval(function () {
      tick();
      if (++n > 40) clearInterval(iv);
    }, 250);
    window.addEventListener("scroll", reveal, { passive: true });
    window.addEventListener("resize", tick, { passive: true });
    if (window.MutationObserver) {
      new MutationObserver(function () { tick(); })
        .observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
