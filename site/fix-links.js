/* Omar_aix: point every LinkedIn link at the confirmed profile. */
(function () {
  "use strict";
  var URL_ = "https://www.linkedin.com/in/omar-mostafa-78886742b";
  function fix() {
    try {
      var as = document.querySelectorAll('a[href*="linkedin.com"]');
      for (var i = 0; i < as.length; i++) {
        if (as[i].getAttribute("href") !== URL_) as[i].setAttribute("href", URL_);
      }
    } catch (e) {}
  }
  function start() {
    fix();
    var n = 0;
    var iv = setInterval(function () { fix(); if (++n > 60) clearInterval(iv); }, 300);
    if (window.MutationObserver) new MutationObserver(fix).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
