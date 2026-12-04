/*
  Announcement pop-up. The words and the dates it shows are in bottles.js (SITE.popup).
  Shows once per browser session, only after the 21+ check has been passed.
*/
(function () {
  var list = [].concat((window.SITE || {}).popup || []);
  var root = document.documentElement;
  if (!list.length || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;

  // Now in store time (Eastern), as "YYYY-MM-DD HH:MM"
  function now() {
    var o = {};
    new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).forEach(function (x) { o[x.type] = x.value; });
    return o.year + "-" + o.month + "-" + o.day + " " + o.hour + ":" + o.minute;
  }
  // A missing or mistyped last day (or a mistyped start) means that pop-up stays off
  function live(p) {
    var t = now();
    if (!p || !p.heading || !/^\d{4}-\d{2}-\d{2}$/.test(p.lastDay || "") || t.slice(0, 10) > p.lastDay) return false;
    if (p.showFrom && !(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(p.showFrom) && t >= p.showFrom)) return false;
    return true;
  }
  // Each pop-up is shown once per browser session (a new one still shows after an older one was seen)
  function key(p) { return "th_popup_seen:" + p.heading; }
  function seen(p) {
    try { return sessionStorage.getItem(key(p)) === "1"; } catch (e) { return false; }
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function open() {
    var p = list.filter(live)[0];
    if (!p || seen(p)) return;
    try { sessionStorage.setItem(key(p), "1"); } catch (e) {}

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
    var parts = [x];
    if (p.photo) {
      var img = el("img", "popup-photo");
      img.src = "img/bottles/" + p.photo;
      img.alt = "";
      parts.push(img);
    }
    parts.push(h, t);
    if (p.note) parts.push(el("p", "popup-note", p.note));
    parts.push(ok);
    parts.forEach(function (n) { card.appendChild(n); });
    box.appendChild(card);
    document.body.appendChild(box);

    var before = document.activeElement;
    function close() { box.close(); }
    x.addEventListener("click", close);
    ok.addEventListener("click", function () {
      close();
      var to = p.href && p.href.charAt(0) === "#" && document.querySelector(p.href);
      if (to) to.scrollIntoView({ behavior: "smooth" });
      else if (p.href) window.location.href = p.href;
    });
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
