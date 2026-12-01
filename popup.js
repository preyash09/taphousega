/*
  Announcement pop-up. The words and the last day it shows are in bottles.js (SITE.popup).
  Shows once per browser session, only after the 21+ check has been passed.
*/
(function () {
  var p = (window.SITE || {}).popup;
  var KEY = "th_popup_seen";
  var root = document.documentElement;
  if (!p || !p.heading || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;

  // Today's date in store time (Eastern), as YYYY-MM-DD
  function today() {
    var out = {};
    new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" })
      .formatToParts(new Date()).forEach(function (x) { out[x.type] = x.value; });
    return out.year + "-" + out.month + "-" + out.day;
  }
  // A missing or mistyped last day means the pop-up stays off
  function live() {
    return /^\d{4}-\d{2}-\d{2}$/.test(p.lastDay || "") && today() <= p.lastDay;
  }
  function seen() {
    try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; }
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function open() {
    if (!live() || seen()) return;
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}

    var box = el("dialog", "popup");
    box.setAttribute("aria-labelledby", "popup-title");
    box.setAttribute("aria-describedby", "popup-text");
    var card = el("div", "popup-card");
    var x = el("button", "popup-close", "×");
    x.type = "button";
    x.setAttribute("aria-label", "Close");
    var h = el("h2", "", p.heading);
    h.id = "popup-title";
    var t = el("p", "", p.body);
    t.id = "popup-text";
    var ok = el("button", "btn btn-gold", p.button || "Got it");
    ok.type = "button";
    ok.autofocus = true;
    [x, h, t, ok].forEach(function (n) { card.appendChild(n); });
    box.appendChild(card);
    document.body.appendChild(box);

    var before = document.activeElement;
    function close() { box.close(); }
    x.addEventListener("click", close);
    ok.addEventListener("click", close);
    // Tap outside: only when the press also started outside the card
    var downOutside = false;
    box.addEventListener("pointerdown", function (e) { downOutside = e.target === box; });
    box.addEventListener("click", function (e) { if (e.target === box && downOutside) close(); });
    // Escape closes a modal dialog by itself; every way out ends here
    box.addEventListener("close", function () {
      box.parentNode.removeChild(box);
      if (before && before !== document.body && before.isConnected) before.focus({ preventScroll: true });
    });
    box.showModal();
  }

  if (root.classList.contains("age-ok")) { open(); return; }
  var watch = new MutationObserver(function () {
    if (!root.classList.contains("age-ok")) return;
    watch.disconnect();
    open();
  });
  watch.observe(root, { attributes: true, attributeFilter: ["class"] });
})();
