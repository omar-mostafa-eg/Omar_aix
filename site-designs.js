/* Omar_aix: the design section and the certificates grid.
   Design: replaces the "design work being prepared" panel with the real pieces,
   grouped by kind of work; clicking a cover opens it full size.
   Certificates: replaces the "coming soon" placeholders with the credentials
   listed on Omar's own LinkedIn profile, title / issuer / date as published. */
(function () {
  "use strict";

  var GROUPS = [
    {
      key: "a1",
      kind: "portrait",
      en: "A1 \u00b7 teachers campaign", zh: "A1 \u00b7 \u6559\u5e08\u7cfb\u5217",
      items: [
        { src: "site/designs/a1-salama.jpg",  cap: "A1 \u00b7 English" },
        { src: "site/designs/a1-hisham.jpg",  cap: "A1 \u00b7 Maths" },
        { src: "site/designs/a1-galgal.jpg",  cap: "A1 \u00b7 Chemistry" },
        { src: "site/designs/a1-science.jpg", cap: "A1 \u00b7 Science" },
        { src: "site/designs/a1-chem.jpg",    cap: "A1 \u00b7 Chemistry" },
        { src: "site/designs/a1-team.jpg",    cap: "A1 \u00b7 The team" }
      ]
    },
    {
      key: "thumb",
      kind: "wide",
      en: "YouTube thumbnails", zh: "YouTube \u7f29\u7565\u56fe",
      items: [
        { src: "site/designs/thumb-pe.jpg",   cap: "Physics \u00b7 potential energy" },
        { src: "site/designs/thumb-ke.jpg",   cap: "Physics \u00b7 kinetic energy" },
        { src: "site/designs/thumb-work.jpg", cap: "Physics \u00b7 work" },
        { src: "site/designs/thumb-nano.jpg", cap: "Physics \u00b7 nanotechnology" }
      ]
    },
    {
      key: "book",
      kind: "book",
      en: "Book spread", zh: "\u4e66\u7c4d\u8de8\u9875",
      items: [
        { src: "site/designs/book.jpg", cap: "Summer course \u00b7 book spread" }
      ]
    },
    {
      key: "revision",
      kind: "wide",
      en: "Revision poster", zh: "\u590d\u4e60\u6d77\u62a5",
      items: [
        { src: "site/designs/revision-poster.jpg", cap: "Third year of secondary school \u00b7 revision poster" }
      ]
    }
  ];

  var TXT = {
    en: {
      label: "Design work",
      title: "Posters, thumbnails and print",
      lead: "A set made for A1, a teaching centre in Egypt: one poster per teacher, a team poster, four YouTube thumbnails and a book spread. Plus a revision poster for third-year secondary students. Tap a cover to see it full size.",
      close: "Close", prev: "Previous", next: "Next", open: "Open"
    },
    zh: {
      label: "\u8bbe\u8ba1\u4f5c\u54c1",
      title: "\u6d77\u62a5\u3001\u7f29\u7565\u56fe\u4e0e\u5370\u5237\u54c1",
      lead: "\u4e3a\u57c3\u53ca\u6559\u5b66\u4e2d\u5fc3 A1 \u5236\u4f5c\u7684\u4e00\u7ec4\u4f5c\u54c1\u3002\u70b9\u51fb\u5c01\u9762\u67e5\u770b\u5b8c\u6574\u56fe\u7247\u3002",
      close: "\u5173\u95ed", prev: "\u4e0a\u4e00\u5f20", next: "\u4e0b\u4e00\u5f20", open: "\u6253\u5f00"
    }
  };

  var CSS = [
    ".aix-designs{display:block}",
    ".aix-dlead{max-width:62ch;margin:10px 0 0;font-size:15px;line-height:1.6;color:#93a1b1}",
    ".aix-dhead{margin:34px 0 14px;font-family:'Space Grotesk',system-ui,sans-serif;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#00d4c8}",
    ".aix-dhead em{font-style:normal;color:#445566;margin-left:8px}",
    ".aix-dgrid{display:grid;gap:14px}",
    ".aix-dgrid--portrait{grid-template-columns:repeat(3,minmax(0,1fr))}",
    ".aix-dgrid--wide{grid-template-columns:repeat(2,minmax(0,1fr))}",
    ".aix-dgrid--book{grid-template-columns:minmax(0,1fr)}",
    ".aix-dcard{display:block;width:100%;padding:0;margin:0;border:0;background:none;cursor:zoom-in;text-align:left;color:inherit;font:inherit}",
    ".aix-dcover{display:block;position:relative;overflow:hidden;border-radius:10px;border:1px solid rgba(0,212,200,.14);background:#0d0f12}",
    ".aix-dcover img{display:block;width:100%;height:100%;object-fit:contain;background:#0d0f12;transition:transform .45s ease}",
    ".aix-dcard:hover .aix-dcover img{transform:scale(1.02)}",
    ".aix-dcard:focus-visible .aix-dcover{outline:2px solid #00d4c8;outline-offset:3px}",
    ".aix-dgrid--portrait .aix-dcover{aspect-ratio:3/4}",
    ".aix-dgrid--wide .aix-dcover{aspect-ratio:16/9}",
    ".aix-dgrid--book .aix-dcover{aspect-ratio:3/2}",
    ".aix-dcap{display:block;padding:8px 2px 0;font-size:12px;line-height:1.35;color:#93a1b1}",
    ".aix-lb{position:fixed;inset:0;z-index:200;display:none;align-items:center;justify-content:center;flex-direction:column;gap:14px;padding:24px;background:rgba(3,5,7,.95)}",
    ".aix-lb[data-open='1']{display:flex}",
    ".aix-lb img{max-width:94vw;max-height:80vh;width:auto;height:auto;border-radius:8px;box-shadow:0 24px 80px rgba(0,0,0,.6)}",
    ".aix-lb-cap{font-size:13px;color:#93a1b1;letter-spacing:.04em}",
    ".aix-lb-x{position:absolute;top:16px;right:16px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(0,212,200,.3);background:rgba(13,15,18,.9);color:#e8eef5;font-size:18px;line-height:1;cursor:pointer}",
    ".aix-lb-nav{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:1px solid rgba(0,212,200,.3);background:rgba(13,15,18,.9);color:#e8eef5;font-size:18px;cursor:pointer}",
    ".aix-lb-prev{left:14px}.aix-lb-next{right:14px}",
    "@media(max-width:900px){.aix-dgrid--portrait{grid-template-columns:repeat(3,minmax(0,1fr))}}",
    "@media(max-width:560px){.aix-dgrid--portrait{grid-template-columns:repeat(2,minmax(0,1fr))}.aix-dgrid--wide{grid-template-columns:minmax(0,1fr)}}"
  ].join("");

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function card(g, gi, it, ii, t) {
    return '<button class="aix-dcard" type="button" data-g="' + gi + '" data-i="' + ii +
      '" aria-label="' + esc(t.open + " " + it.cap) + '">' +
      '<span class="aix-dcover"><img src="' + it.src + '" alt="' + esc(it.cap) +
      '"></span>' +
      '<span class="aix-dcap">' + esc(it.cap) + "</span></button>";
  }

  function markup(t) {
    return '<span class="aix-soon-label">' + esc(t.label) + "</span>" +
      "<h2>" + esc(t.title) + "</h2>" +
      '<p class="aix-dlead">' + esc(t.lead) + "</p>" +
      GROUPS.map(function (g, gi) {
        return '<h3 class="aix-dhead">' + esc(g.en) + "<em>" + g.items.length + "</em></h3>" +
          '<div class="aix-dgrid aix-dgrid--' + g.kind + '">' +
          g.items.map(function (it, ii) { return card(g, gi, it, ii, t); }).join("") +
          "</div>";
      }).join("");
  }

  var lb, lbImg, lbCap, cur = { g: 0, i: 0 };

  function show(g, i) {
    var grp = GROUPS[g];
    if (!grp) return;
    var n = grp.items.length;
    i = (i + n) % n;
    cur = { g: g, i: i };
    var it = grp.items[i];
    lbImg.src = it.src;
    lbImg.alt = it.cap;
    lbCap.textContent = it.cap;
    lb.setAttribute("data-open", "1");
    document.body.style.overflow = "hidden";
  }

  function hide() {
    lb.setAttribute("data-open", "0");
    document.body.style.overflow = "";
  }

  function wire(root, t) {
    if (root.getAttribute("data-aix-wired") === "1") return;
    root.setAttribute("data-aix-wired", "1");

    lb = document.createElement("div");
    lb.className = "aix-lb";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.innerHTML =
      '<button class="aix-lb-x" type="button" aria-label="' + esc(t.close) + '">\u2715</button>' +
      '<button class="aix-lb-nav aix-lb-prev" type="button" aria-label="' + esc(t.prev) + '">\u2039</button>' +
      '<img alt="">' +
      '<button class="aix-lb-nav aix-lb-next" type="button" aria-label="' + esc(t.next) + '">\u203a</button>' +
      '<span class="aix-lb-cap"></span>';
    document.body.appendChild(lb);
    lbImg = lb.querySelector("img");
    lbCap = lb.querySelector(".aix-lb-cap");

    lb.querySelector(".aix-lb-x").addEventListener("click", hide);
    lb.querySelector(".aix-lb-prev").addEventListener("click", function (e) { e.stopPropagation(); show(cur.g, cur.i - 1); });
    lb.querySelector(".aix-lb-next").addEventListener("click", function (e) { e.stopPropagation(); show(cur.g, cur.i + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) hide(); });
    document.addEventListener("keydown", function (e) {
      if (lb.getAttribute("data-open") !== "1") return;
      if (e.key === "Escape") hide();
      if (e.key === "ArrowLeft") show(cur.g, cur.i - 1);
      if (e.key === "ArrowRight") show(cur.g, cur.i + 1);
    });

    root.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".aix-dcard") : null;
      if (!b) return;
      e.preventDefault();
      show(parseInt(b.getAttribute("data-g"), 10), parseInt(b.getAttribute("data-i"), 10));
    });
  }

  function build() {
    var panel = document.querySelector(".aix-designs") || document.querySelector(".aix-soon");
    if (!panel) return;
    var t = TXT[document.documentElement.lang] || TXT.en;
    if (panel.getAttribute("data-aix-designs") !== "1" || panel.getAttribute("data-lang") !== document.documentElement.lang) {
      panel.className = "aix-designs";
      panel.setAttribute("data-aix-designs", "1");
      panel.setAttribute("data-lang", document.documentElement.lang);
      panel.innerHTML = markup(t);
    }
    wire(panel, t);
  }

  function start() {
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    build();
    var n = 0;
    var iv = setInterval(function () { build(); if (++n > 60) clearInterval(iv); }, 300);
    if (window.MutationObserver) {
      new MutationObserver(function () { build(); }).observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

/* ---- certificates -------------------------------------------------------
   Titles, issuers and dates are taken from the Licenses & certifications
   section of https://www.linkedin.com/in/omar-mostafa-78886742b .
   His casing and spelling are kept exactly as published. One entry, the PMI
   completion, lists two possible issuer lines on the profile, so it carries
   the date only.

   Each card carries the certificate image LinkedIn holds behind that entry
   (assets/certs/*.jpg, the largest size LinkedIn serves). The top of that image
   is shown inside the card as a framed preview, cropped by the frame, so the
   card reads as something you can open; the same file is reused by the
   lightbox, so opening one costs no extra request. Previews are lazy-loaded:
   only the cards near the viewport fetch their image. */
(function () {
  "use strict";

  var CERTS = [
    { t: "E-learning", i: "Ministry of Communications and Information Technology (MCIT), Egypt", d: "Oct 2025", f: "assets/certs/e-learning.jpg" },
    { t: "introduction To programming using C++", i: "Udemy", d: "", f: "assets/certs/cpp.jpg" },
    { t: "Communication Foundations", i: "LinkedIn", d: "Aug 2026", f: "assets/certs/communication-foundations.jpg" },
    { t: "Certificate of Completion (PMI)\u00ae", i: "", d: "Aug 2026", f: "assets/certs/pmi.jpg" },
    { t: "1 million prompter", i: "", d: "Apr 2026", f: "assets/certs/prompter.jpg" },
    { t: "Introduction to Cybersecurity", i: "Cisco", d: "Aug 2026", f: "assets/certs/cybersecurity.jpg" },
    { t: "Computer Hardware Basics", i: "Cisco Networking Academy", d: "Dec 2026", f: "assets/certs/computer-hardware-basics.jpg" },
    { t: "Art Director, Graphic Designer", i: "MindLuster", d: "Jan 2025", f: "assets/certs/art-director.jpg" },
    { t: "computer essential", i: "Edraak", d: "Jul 2024", f: "assets/certs/computer-essential.jpg" },
    { t: "Introduction to Programming Using Python", i: "Edraak", d: "Jul 2024", f: "assets/certs/python.jpg" },
    { t: "Getting Started with Generative AI", i: "IBM", d: "Jul 2026", f: "assets/certs/generative-ai.jpg" }
  ];

  var T = {
    en: { issued: "Issued", view: "View", close: "Close" },
    zh: { issued: "\u9881\u53d1", view: "\u67e5\u770b", close: "\u5173\u95ed" }
  };

  var CSS = [
    ".aix-certs{display:grid;gap:14px;grid-template-columns:repeat(3,minmax(0,1fr));overflow:visible;padding:0;margin:0 0 8px}",
    ".aix-cert{position:relative;display:flex;flex-direction:column;padding:12px 12px 0;border-radius:12px;border:1px solid rgba(0,212,200,.16);background:linear-gradient(180deg,rgba(0,212,200,.055),rgba(13,15,18,.92));text-align:left;font:inherit;color:inherit;-webkit-appearance:none;appearance:none;cursor:zoom-in;-webkit-tap-highlight-color:transparent;overflow:hidden;transition:border-color .3s ease,transform .3s ease,box-shadow .3s ease}",
    ".aix-cert:hover{border-color:rgba(0,212,200,.5);transform:translateY(-3px);box-shadow:0 16px 36px rgba(0,0,0,.45)}",
    ".aix-cert:active{border-color:rgba(0,212,200,.6)}",
    ".aix-cert:focus-visible{outline:2px solid #00d4c8;outline-offset:2px}",
    ".aix-cert-shot{position:relative;display:block;aspect-ratio:16/10;overflow:hidden;border-radius:8px;border:1px solid rgba(232,237,242,.16);background:#e8edf2;box-shadow:0 8px 22px rgba(0,0,0,.45)}",
    ".aix-cert-shot img{display:block;width:100%;height:100%;object-fit:cover;object-position:top center;transition:transform .5s ease}",
    ".aix-cert:hover .aix-cert-shot img{transform:scale(1.04)}",
    ".aix-cert-shot:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(8,10,13,0) 62%,rgba(8,10,13,.34) 100%)}",
    ".aix-cert-view{position:absolute;right:8px;bottom:8px;z-index:1;padding:4px 10px;border-radius:999px;border:1px solid rgba(0,212,200,.5);background:rgba(3,5,7,.82);font-family:Orbitron,monospace;font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:#00d4c8;pointer-events:none}",
    ".aix-cert-body{display:flex;flex:1;flex-direction:column;gap:7px;padding:13px 0 14px}",
    ".aix-cert--plain{min-height:140px;padding:0}",
    ".aix-cert--plain .aix-cert-body{padding:20px 18px 18px}",
    ".aix-cert-t{font-family:'Space Grotesk',system-ui,sans-serif;font-size:15px;font-weight:600;line-height:1.35;color:#f0f4f8;word-break:break-word}",
    ".aix-cert-i{font-size:12.5px;line-height:1.45;color:#93a1b1}",
    ".aix-cert-d{margin-top:auto;padding-top:8px;font-family:'Space Grotesk',system-ui,sans-serif;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#00d4c8}",
    ".aix-clb{position:fixed;inset:0;z-index:200;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;background:rgba(3,5,7,.96);overflow:auto;overscroll-behavior:contain}",
    ".aix-clb[data-open='1']{display:flex}",
    ".aix-clb figure{margin:0;min-width:0;max-width:100%;display:flex;flex-direction:column;align-items:center;gap:12px}",
    ".aix-clb img{display:block;max-width:min(1000px,92vw);max-height:76vh;width:auto;height:auto;border-radius:10px;background:#fff;box-shadow:0 24px 80px rgba(0,0,0,.6)}",
    ".aix-clb-cap{font-family:'Space Grotesk',system-ui,sans-serif;font-size:12.5px;line-height:1.5;color:#93a1b1;text-align:center;max-width:640px}",
    ".aix-clb-x{position:fixed;top:16px;right:16px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(0,212,200,.3);background:rgba(13,15,18,.9);color:#e8eef5;font-size:18px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;-webkit-appearance:none;appearance:none;padding:0}",
    "body.aix-clb-open{overflow:hidden}",
    "@media(max-width:900px){.aix-certs{grid-template-columns:repeat(2,minmax(0,1fr))}}",
    "@media(max-width:560px){.aix-certs{grid-template-columns:minmax(0,1fr);gap:12px}.aix-cert{flex-direction:row;align-items:center;padding:10px}.aix-cert-shot{flex:0 0 116px;width:116px;aspect-ratio:4/3}.aix-cert-body{flex:1;min-width:0;padding:2px 0 2px 12px;gap:5px}.aix-cert-t{font-size:14px}.aix-cert-i{font-size:12px}.aix-cert-d{font-size:10px;letter-spacing:.12em;padding-top:6px}.aix-cert-view{right:5px;bottom:5px;padding:2px 6px;font-size:7.5px;letter-spacing:.08em}.aix-clb{padding:10px}.aix-clb img{max-height:72vh}}",
    "@media(max-width:360px){.aix-cert-shot{flex:0 0 92px;width:92px}.aix-cert-body{padding-left:10px}.aix-cert-t{font-size:13px}.aix-cert-i{font-size:11.5px}.aix-cert-d{font-size:9.5px}}"
  ].join("");

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function caption(c) {
    return c.t + (c.i ? " \u00b7 " + c.i : "") + (c.d ? " \u00b7 " + c.d : "");
  }

  function markup(t) {
    return CERTS.map(function (c) {
      var body =
        '<span class="aix-cert-body">' +
        '<span class="aix-cert-t">' + esc(c.t) + "</span>" +
        (c.i ? '<span class="aix-cert-i">' + esc(c.i) + "</span>" : "") +
        (c.d ? '<span class="aix-cert-d">' + esc(t.issued) + " " + esc(c.d) + "</span>" : "") +
        "</span>";
      if (!c.f) return '<article class="aix-cert aix-cert--plain">' + body + "</article>";
      // The preview shows the top of the real certificate, cropped by the frame,
      // so the card reads as something that opens. No preview where no image exists.
      var shot =
        '<span class="aix-cert-shot">' +
        '<img src="' + esc(c.f) + '" alt="" loading="lazy" decoding="async">' +
        '<span class="aix-cert-view" aria-hidden="true">' + esc(t.view) + "</span>" +
        "</span>";
      return '<button type="button" class="aix-cert" data-img="' + esc(c.f) + '"' +
        ' data-title="' + esc(caption(c)) + '"' +
        ' aria-label="' + esc(t.view) + ": " + esc(caption(c)) + '">' +
        shot + body +
        "</button>";
    }).join("");
  }

  var LB = null;
  var lastFocus = null;

  function closeLb() {
    if (!LB || LB.getAttribute("data-open") !== "1") return;
    LB.setAttribute("data-open", "0");
    document.body.classList.remove("aix-clb-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function openLb(card) {
    if (!LB) {
      LB = document.createElement("div");
      LB.className = "aix-clb";
      LB.setAttribute("role", "dialog");
      LB.setAttribute("aria-modal", "true");
      LB.innerHTML = '<button class="aix-clb-x" type="button" aria-label="Close">\u2715</button>' +
        '<figure><img alt=""><figcaption class="aix-clb-cap"></figcaption></figure>';
      document.body.appendChild(LB);
      LB.querySelector(".aix-clb-x").addEventListener("click", closeLb);
      LB.addEventListener("click", function (e) { if (e.target === LB) closeLb(); });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" || e.keyCode === 27) closeLb();
      });
    }
    var img = LB.querySelector("img");
    var cap = LB.querySelector("figcaption");
    var src = card.getAttribute("data-img");
    var title = card.getAttribute("data-title") || "";
    img.alt = "Certificate: " + title;
    cap.textContent = title;
    if (img.getAttribute("src") !== src) img.setAttribute("src", src);
    lastFocus = card;
    LB.setAttribute("data-open", "1");
    document.body.classList.add("aix-clb-open");
    LB.querySelector(".aix-clb-x").focus();
  }

  function bind(box) {
    if (box.getAttribute("data-aix-bound") === "1") return;
    box.setAttribute("data-aix-bound", "1");
    box.addEventListener("click", function (e) {
      var el = e.target;
      while (el && el !== box && !(el.classList && el.classList.contains("aix-cert") && el.getAttribute("data-img"))) {
        el = el.parentNode;
      }
      if (!el || el === box) return;
      e.preventDefault();
      openLb(el);
    });
  }

  function dropStrip(sec, box) {
    // The build shipped a three-card strip under the certificates ("Top Seller",
    // "Trusted by Clients", "AI Design Pioneer"). None of it is a credential, so
    // the grid ends the section instead.
    var grids = sec.querySelectorAll("div.grid");
    for (var i = 0; i < grids.length; i++) {
      var el = grids[i];
      if (el === box || el.classList.contains("aix-certs")) continue;
      if (el.querySelector(".aix-cert")) continue;
      if (el.querySelector(".rounded-card") && el.parentNode) el.parentNode.removeChild(el);
    }
  }

  function build() {
    var box = document.querySelector("#certificates .certs-carousel") || document.querySelector("#certificates .aix-certs");
    if (!box) return;
    var sec = document.querySelector("#certificates");
    if (sec) dropStrip(sec, box);
    var lang = document.documentElement.lang;
    var t = T[lang] || T.en;
    if (box.getAttribute("data-aix-certs") !== "1" || box.getAttribute("data-lang") !== lang) {
      box.className = "aix-certs";
      box.style.cssText = "";
      box.setAttribute("data-aix-certs", "1");
      box.setAttribute("data-lang", lang);
      box.innerHTML = markup(t);
    }
    bind(box);
  }

  function start() {
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    build();
    var n = 0;
    var iv = setInterval(function () { build(); if (++n > 60) clearInterval(iv); }, 300);
    if (window.MutationObserver) {
      new MutationObserver(function () { build(); }).observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

/* ---- floating widgets ----------------------------------------------------
   The built site floats a WhatsApp bubble bottom-left and a back-to-top
   button bottom-right, both position:fixed, so they sit on top of whatever
   text is under them. On a phone the bubble also keeps its hover label, which
   the build clips to a stub reading "Cl" beside the circle.

   This hides that clipped label at every width, so the bubble is a clean
   circle, and parks either widget out of sight whenever it would cover text
   at rest. They come back as soon as the page scrolls or they sit over
   empty space. */
(function () {
  "use strict";

  var CSS = [
    "a[href*='wa.me'][class*='fixed']>*:not(:first-child){display:none!important}"
  ].join("");

  var busy = false;

  function widgets() {
    var out = [];
    var all = document.querySelectorAll("a,button");
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      var r = el.getBoundingClientRect();
      if (r.width < 36 || r.height < 36 || r.width > 220 || r.height > 120) continue;
      if (getComputedStyle(el).position !== "fixed") continue;
      if (r.top <= 0) continue;
      // The certificate viewer's own close button is fixed too. Parking it hides
      // the only way out of the dialog on a phone.
      if (el.closest && el.closest(".aix-clb,.aix-lb")) continue;
      out.push(el);
    }
    return out;
  }

  function ownText(el) {
    var t = "";
    for (var i = 0; i < el.childNodes.length; i++) {
      if (el.childNodes[i].nodeType === 3) t += el.childNodes[i].nodeValue;
    }
    return t.trim();
  }

  function covers(el) {
    var r = el.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    var nodes = document.querySelectorAll("p,span,a,li,h1,h2,h3,h4,h5,h6,small,strong,em,time,label,img,svg,td,th");
    for (var i = 0; i < nodes.length; i++) {
      var e = nodes[i];
      if (e === el || el.contains(e) || e.contains(el)) continue;
      if (getComputedStyle(e).position === "fixed") continue;
      var er = e.getBoundingClientRect();
      if (er.width < 2 || er.height < 2) continue;
      if (er.right <= r.left || er.left >= r.right || er.bottom <= r.top || er.top >= r.bottom) continue;
      if (e.tagName === "IMG" || e.tagName === "svg" || e.tagName === "SVG") return true;
      if (ownText(e).length > 1) return true;
    }
    return false;
  }

  function park(el) {
    if (el.getAttribute("data-aix-parked") === "1") return;
    el.setAttribute("data-aix-parked", "1");
    el.setAttribute("data-aix-op", el.style.getPropertyValue("opacity"));
    el.setAttribute("data-aix-op-prio", el.style.getPropertyPriority("opacity"));
    el.setAttribute("data-aix-pe", el.style.getPropertyValue("pointer-events"));
    el.setAttribute("data-aix-pe-prio", el.style.getPropertyPriority("pointer-events"));
    el.style.setProperty("opacity", "0", "important");
    el.style.setProperty("pointer-events", "none", "important");
  }

  function unpark(el) {
    if (el.getAttribute("data-aix-parked") !== "1") return;
    el.setAttribute("data-aix-parked", "0");
    var op = el.getAttribute("data-aix-op") || "";
    var opp = el.getAttribute("data-aix-op-prio") || "";
    var pe = el.getAttribute("data-aix-pe") || "";
    var pep = el.getAttribute("data-aix-pe-prio") || "";
    if (op) el.style.setProperty("opacity", op, opp); else el.style.removeProperty("opacity");
    if (pe) el.style.setProperty("pointer-events", pe, pep); else el.style.removeProperty("pointer-events");
  }

  function sweep() {
    if (busy) return;
    busy = true;
    try {
      var list = widgets();
      for (var i = 0; i < list.length; i++) {
        if (covers(list[i])) park(list[i]); else unpark(list[i]);
      }
    } finally { busy = false; }
  }

  function start() {
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);

    var t = null;
    function later() {
      if (t) clearTimeout(t);
      t = setTimeout(sweep, 180);
    }
    window.addEventListener("scroll", later, { passive: true });
    window.addEventListener("resize", later);
    window.addEventListener("orientationchange", later);
    document.addEventListener("click", function () { setTimeout(sweep, 60); });
    setInterval(sweep, 2000);
    setTimeout(sweep, 600);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
