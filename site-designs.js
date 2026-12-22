/* Omar_aix design section.
   Replaces the "design work being prepared" panel with the real pieces:
   the A1 teachers campaign, four YouTube thumbnails and a book spread. */
(function () {
  "use strict";

  var D = [
    { src: "site/designs/a1-salama.png",  cap: "A1 \u00b7 English" },
    { src: "site/designs/a1-hisham.png",  cap: "A1 \u00b7 Maths" },
    { src: "site/designs/a1-galgal.png",  cap: "A1 \u00b7 Chemistry" },
    { src: "site/designs/a1-science.png", cap: "A1 \u00b7 Science" },
    { src: "site/designs/a1-chem.png",    cap: "A1 \u00b7 Chemistry" },
    { src: "site/designs/a1-team.png",    cap: "A1 \u00b7 The team" },
    { src: "site/designs/thumb-pe.png",   cap: "Physics \u00b7 potential energy", wide: 1 },
    { src: "site/designs/thumb-ke.png",   cap: "Physics \u00b7 kinetic energy",   wide: 1 },
    { src: "site/designs/thumb-work.png", cap: "Physics \u00b7 work",             wide: 1 },
    { src: "site/designs/thumb-nano.png", cap: "Physics \u00b7 nanotechnology",   wide: 1 },
    { src: "site/designs/book.png",       cap: "Summer course \u00b7 book spread", wide: 1 }
  ];

  var TXT = {
    en: {
      label: "Design work",
      title: "Posters, thumbnails and print",
      lead: "A set made for A1, a teaching centre in Egypt: one poster per teacher, a team poster, four YouTube thumbnails and a book spread.",
      a1: "A1 \u00b7 teachers campaign",
      wide: "YouTube thumbnails",
      book: "Book spread"
    },
    zh: {
      label: "\u8bbe\u8ba1\u4f5c\u54c1",
      title: "\u6d77\u62a5\u3001\u7f29\u7565\u56fe\u4e0e\u5370\u5237\u54c1",
      lead: "\u4e3a\u57c3\u53ca\u6559\u5b66\u4e2d\u5fc3 A1 \u5236\u4f5c\u7684\u4e00\u7ec4\u4f5c\u54c1\u3002",
      a1: "A1 \u00b7 \u6559\u5e08\u7cfb\u5217",
      wide: "YouTube \u7f29\u7565\u56fe",
      book: "\u4e66\u7c4d\u8de8\u9875"
    }
  };

  var CSS = [
    ".aix-designs{display:block}",
    ".aix-dlead{max-width:62ch;margin:10px 0 0;font-size:15px;line-height:1.6;color:#93a1b1}",
    ".aix-dhead{margin:34px 0 14px;font-family:'Space Grotesk',system-ui,sans-serif;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#00d4c8}",
    ".aix-dgrid{display:grid;gap:14px}",
    ".aix-dgrid--a1{grid-template-columns:repeat(6,minmax(0,1fr))}",
    ".aix-dgrid--wide{grid-template-columns:repeat(2,minmax(0,1fr))}",
    ".aix-dgrid--book{grid-template-columns:minmax(0,1fr)}",
    ".aix-dfig{margin:0;overflow:hidden;border-radius:10px;border:1px solid rgba(0,212,200,.14);background:#0d0f12}",
    ".aix-dfig img{display:block;width:100%;height:auto}",
    ".aix-dfig figcaption{padding:8px 10px;font-size:12px;line-height:1.35;color:#93a1b1}",
    "@media(max-width:900px){.aix-dgrid--a1{grid-template-columns:repeat(3,minmax(0,1fr))}}",
    "@media(max-width:560px){.aix-dgrid--a1{grid-template-columns:repeat(2,minmax(0,1fr))}.aix-dgrid--wide{grid-template-columns:minmax(0,1fr)}}"
  ].join("");

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function fig(d) {
    return '<figure class="aix-dfig"><img src="' + d.src + '" alt="' + esc(d.cap) +
      '" loading="lazy" decoding="async"><figcaption>' + esc(d.cap) + "</figcaption></figure>";
  }

  function build() {
    var panel = document.querySelector(".aix-soon");
    if (!panel || panel.getAttribute("data-aix-designs") === "1") return;
    var t = TXT[document.documentElement.lang] || TXT.en;

    var a1 = D.filter(function (d) { return !d.wide; });
    var wide = D.filter(function (d) { return d.wide && d.src.indexOf("book") < 0; });
    var book = D.filter(function (d) { return d.src.indexOf("book") > -1; });

    panel.className = "aix-designs";
    panel.setAttribute("data-aix-designs", "1");
    panel.innerHTML =
      '<span class="aix-soon-label">' + esc(t.label) + "</span>" +
      "<h2>" + esc(t.title) + "</h2>" +
      '<p class="aix-dlead">' + esc(t.lead) + "</p>" +
      '<h3 class="aix-dhead">' + esc(t.a1) + "</h3>" +
      '<div class="aix-dgrid aix-dgrid--a1">' + a1.map(fig).join("") + "</div>" +
      '<h3 class="aix-dhead">' + esc(t.wide) + "</h3>" +
      '<div class="aix-dgrid aix-dgrid--wide">' + wide.map(fig).join("") + "</div>" +
      '<h3 class="aix-dhead">' + esc(t.book) + "</h3>" +
      '<div class="aix-dgrid aix-dgrid--book">' + book.map(fig).join("") + "</div>";
  }

  function start() {
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    build();
    var n = 0;
    var iv = setInterval(function () { build(); if (++n > 60) clearInterval(iv); }, 300);
    window.addEventListener("resize", build, { passive: true });
    if (window.MutationObserver) {
      new MutationObserver(build).observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
