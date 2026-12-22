/* Omar_aix site fixes.
   1. Release entrance animations that never finish (content stays at opacity 0).
   2. Rebuild the portfolio grid: two real projects, then a deliberate placeholder.
   Runs after the app mounts, and re-runs when the language or the DOM changes. */
(function () {
  "use strict";

  var T = {
    en: {
      projects: "Projects",
      designs: {
        label: "Design work",
        title: "Posters, thumbnails and print",
        lead: "A set made for A1, a teaching centre in Egypt: one poster per teacher, a team poster, four YouTube thumbnails and a book spread.",
        a1: "A1 \u00b7 teachers campaign",
        thumbs: "YouTube thumbnails",
        book: "Book spread"
      },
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
      designs: {
        label: "\u8bbe\u8ba1\u4f5c\u54c1",
        title: "\u6d77\u62a5\u3001\u7f29\u7565\u56fe\u4e0e\u5370\u5237\u54c1",
        lead: "\u4e3a\u57c3\u53ca\u6559\u5b66\u4e2d\u5fc3 A1 \u5236\u4f5c\u7684\u4e00\u7ec4\u4f5c\u54c1\uff1a\u6bcf\u4f4d\u8001\u5e08\u4e00\u5f20\u6d77\u62a5\u3001\u56e2\u961f\u6d77\u62a5\u3001\u56db\u5f20 YouTube \u7f29\u7565\u56fe\u4e0e\u4e00\u4e2a\u4e66\u7c4d\u8de8\u9875\u3002",
        a1: "A1 \u00b7 \u6559\u5e08\u7cfb\u5217",
        thumbs: "YouTube \u7f29\u7565\u56fe",
        book: "\u4e66\u7c4d\u8de8\u9875"
      },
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

  /* --- 2b. The design section: the real pieces ------------------------- */
  var DESIGNS = [
    { src: "site/designs/a1-salama.png",  cap: "A1 \u00b7 English",    kind: "a1" },
    { src: "site/designs/a1-hisham.png",  cap: "A1 \u00b7 Maths",      kind: "a1" },
    { src: "site/designs/a1-galgal.png",  cap: "A1 \u00b7 Chemistry",  kind: "a1" },
    { src: "site/designs/a1-science.png", cap: "A1 \u00b7 Science",    kind: "a1" },
    { src: "site/designs/a1-chem.png",    cap: "A1 \u00b7 Chemistry",  kind: "a1" },
    { src: "site/designs/a1-team.png",    cap: "A1 \u00b7 The team",   kind: "a1" },
    { src: "site/designs/thumb-pe.png",   cap: "Physics \u00b7 potential energy", kind: "wide" },
    { src: "site/designs/thumb-ke.png",   cap: "Physics \u00b7 kinetic energy",   kind: "wide" },
    { src: "site/designs/thumb-work.png", cap: "Physics \u00b7 work",             kind: "wide" },
    { src: "site/designs/thumb-nano.png", cap: "Physics \u00b7 nanotechnology",   kind: "wide" },
    { src: "site/designs/book.png",       cap: "Summer course \u00b7 book spread", kind: "book" }
  ];

  function designs(t) {
    var T = t.designs;
    function group(title, kind, cls) {
      var items = DESIGNS.filter(function (d) { return d.kind === kind; });
      return '<h3 class="aix-dhead">' + esc(title) + "</h3>" +
        '<div class="aix-dgrid ' + cls + '">' +
        items.map(function (d) {
          return '<figure class="aix-dfig"><img src="' + d.src + '" alt="' + esc(d.cap) +
            '" loading="lazy" decoding="async"><figcaption>' + esc(d.cap) + "</figcaption></figure>";
        }).join("") + "</div>";
    }
    return '<span class="aix-soon-label">' + esc(T.label) + "</span>" +
      "<h2>" + esc(T.title) + "</h2>" +
      '<p class="aix-dlead">' + esc(T.lead) + "</p>" +
      group(T.a1, "a1", "aix-dgrid--a1") +
      group(T.thumbs, "wide", "aix-dgrid--wide") +
      group(T.book, "book", "aix-dgrid--book");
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

    var soon = document.createElement("section");
    soon.className = "aix-designs";
    soon.innerHTML = designs(t);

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

  /* --- 7. Point every LinkedIn link at the real profile ------------------ */
  var LINKEDIN = "https://www.linkedin.com/in/omar-mostafa-78886742b";
  function fixLinkedIn() {
    try {
      var as = document.querySelectorAll('a[href*="linkedin.com"]');
      for (var i = 0; i < as.length; i++) {
        if (as[i].getAttribute("href") !== LINKEDIN) as[i].setAttribute("href", LINKEDIN);
      }
    } catch (e) {}
  }

  function start() {
    tick();
    fixLinkedIn();
    var n = 0;
    var iv = setInterval(function () {
      tick();
      if (++n > 40) clearInterval(iv);
    }, 250);
    window.addEventListener("scroll", reveal, { passive: true });
    window.addEventListener("resize", tick, { passive: true });
    if (window.MutationObserver) {
      new MutationObserver(function () { tick(); fixLinkedIn(); })
        .observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
