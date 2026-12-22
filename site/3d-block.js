/* Omar_aix: the Evacurate 3D model, embedded in the work section.
   The viewer lives in an iframe. On a phone the iframe does not take touches
   until the visitor taps the cover, so the page keeps scrolling normally. */
(function () {
  "use strict";

  var CSS = [
    ".aix-3d{display:block;margin-top:46px}",
    ".aix-3d h2{margin:6px 0 0}",
    ".aix-3d-lead{max-width:62ch;margin:10px 0 18px;font-size:15px;line-height:1.6;color:#93a1b1}",
    ".aix-3d-frame{position:relative;width:100%;height:440px;border-radius:14px;overflow:hidden;border:1px solid rgba(0,212,200,.16);background:#030507}",
    ".aix-3d-frame iframe{display:block;width:100%;height:100%;border:0;pointer-events:none}",
    ".aix-3d-frame[data-active='1'] iframe{pointer-events:auto}",
    ".aix-3d-cover{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:10px;border:0;background:rgba(3,5,7,.35);color:#e8eef5;font:600 13px/1 'Space Grotesk',system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:background .3s ease}",
    ".aix-3d-cover:hover{background:rgba(3,5,7,.18)}",
    ".aix-3d-frame[data-active='1'] .aix-3d-cover{display:none}",
    ".aix-3d-done{position:absolute;right:10px;bottom:10px;display:none;padding:8px 12px;border-radius:999px;border:1px solid rgba(0,212,200,.35);background:rgba(3,5,7,.86);color:#e8eef5;font:600 11px/1 'Space Grotesk',system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;cursor:pointer}",
    ".aix-3d-frame[data-active='1'] .aix-3d-done{display:block}",
    "@media(max-width:560px){.aix-3d-frame{height:320px}}"
  ].join("");

  var COPY = {
    en: { label: "The build, in 3D", title: "Evacurate, rotatable",
          lead: "The two-room exit system, modelled from the build. Drag to turn it, pinch or scroll to zoom; it drifts on its own when left alone.",
          tap: "Tap to explore in 3D", done: "Done" },
    zh: { label: "\u4f5c\u54c1\u4e09\u7ef4\u6a21\u578b", title: "Evacurate \u53ef\u65cb\u8f6c\u6a21\u578b",
          lead: "\u62d6\u52a8\u65cb\u8f6c\uff0c\u53cc\u6307\u7f29\u653e\u3002",
          tap: "\u70b9\u51fb\u8fdb\u5165 3D", done: "\u5b8c\u6210" }
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function build() {
    if (document.querySelector(".aix-3d")) return;
    var anchor = document.querySelector(".aix-designs") || document.querySelector(".aix-projects");
    if (!anchor) return;
    var t = COPY[document.documentElement.lang] || COPY.en;

    var sec = document.createElement("section");
    sec.className = "aix-3d";
    sec.innerHTML =
      '<span class="aix-soon-label">' + esc(t.label) + "</span>" +
      "<h2>" + esc(t.title) + "</h2>" +
      '<p class="aix-3d-lead">' + esc(t.lead) + "</p>" +
      '<div class="aix-3d-frame">' +
      '<iframe src="site/3d/evacurate-viewer-v2.html" title="Evacurate 3D model" loading="lazy" scrolling="no"></iframe>' +
      '<button class="aix-3d-cover" type="button">' + esc(t.tap) + "</button>" +
      '<button class="aix-3d-done" type="button">' + esc(t.done) + "</button>" +
      "</div>";

    anchor.parentNode.insertBefore(sec, anchor);

    var frame = sec.querySelector(".aix-3d-frame");
    sec.querySelector(".aix-3d-cover").addEventListener("click", function () {
      frame.setAttribute("data-active", "1");
    });
    sec.querySelector(".aix-3d-done").addEventListener("click", function () {
      frame.removeAttribute("data-active");
    });
  }

  function start() {
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    build();
    var n = 0;
    var iv = setInterval(function () { build(); if (++n > 60) clearInterval(iv); }, 300);
    if (window.MutationObserver) new MutationObserver(function () { build(); }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
