// Become AI Native - Google Analytics 4 behind a cookie consent banner.
// Privacy-strict: gtag.js is only fetched after the visitor clicks Accept. With no choice or Decline,
// nothing is requested from Google. Calls to gtag() before that just queue up locally in dataLayer.
// The same consent turns on the page tracker (end of this file): after Accept, each page that a known person
// opens sends one "page.opened" event to the CRM. With no choice or Decline, no cookie is set and nothing is sent.
(function () {
  var GA_ID = "G-DL6QVVYFXH";
  var KEY = "bain_consent"; // "granted" | "denied"

  // Never send a LinkedIn ID or a person ID (pid) to Google: replace its value in every address with "hidden".
  function hideId(text) { return String(text).replace(/([?&](?:linkedin-id|pid)=)[^&#]*/gi, "$1hidden"); }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    for (var i = 0; i < arguments.length; i++) {
      var arg = arguments[i];
      if (!arg || typeof arg !== "object" || arg instanceof Date) continue;
      for (var k in arg) if (typeof arg[k] === "string") arg[k] = hideId(arg[k]);
    }
    window.dataLayer.push(arguments); // gtag.js needs the arguments object, not an array
  };

  // No GA4 property yet: skip the banner entirely until a real Measurement ID is set above.
  if (GA_ID === "G-XXXXXXXXXX") { window.bainCookieSettings = function () {}; return; }

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function saveChoice(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
  }

  // Consent Mode v2 defaults, so GA stays denied even if it were loaded some other way.
  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  gtag("js", new Date());
  gtag("config", GA_ID, { page_location: location.href, page_referrer: document.referrer });

  var gaLoaded = false;
  function loadGA() {
    if (gaLoaded) return;
    gaLoaded = true;
    gtag("consent", "update", { analytics_storage: "granted" });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }

  // Remove GA cookies (_ga, _ga_<id>) when consent is withdrawn.
  function clearGACookies() {
    var host = location.hostname.replace(/^www\./, "");
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (name.indexOf("_ga") !== 0) return;
      ["", "; domain=" + host, "; domain=." + host].forEach(function (d) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
      });
    });
  }

  // ---------- Page tracker (CRM page.opened events) ----------
  // A link that we send has ?pid=<public_id of the person> (the old links have ?linkedin-id=<LinkedIn ID>), and can have
  // any other parameters, for example source and utm_*. After Accept, the tracker keeps the identity and all parameters
  // of that link in the cookie bain_ctx (90 days). Each page then sends one event: the identity, all parameters of the
  // address of this page (params) and the parameters of the first link (ctx). The CRM saves them all.
  // A visitor without pid or linkedin-id, in the address or in the cookie, is anonymous: the tracker sends nothing.
  var TRACK_URL = "https://n8n.winwin.travel/webhook/bain-page-event";
  var CTX_COOKIE = "bain_ctx";
  var CTX_DAYS = 90;
  // Any pid of letters, digits, "-" and "_", up to 64 characters (9 Dec 2026). Stripe accepts these characters in
  // client_reference_id. The CRM ignores an ID that it does not know.
  var PID_RE = /^[A-Za-z0-9_-]{1,64}$/;
  var LID_RE = /^[A-Za-z0-9_-]{1,60}$/;
  var IDENTITY = ["pid", "linkedin-id"];

  function readCtx() {
    var m = document.cookie.match(new RegExp("(?:^|; )" + CTX_COOKIE + "=([^;]*)"));
    if (!m) return {};
    try {
      var o = JSON.parse(decodeURIComponent(m[1]));
      return o && typeof o === "object" ? o : {};
    } catch (e) { return {}; }
  }
  function writeCtx(ctx) {
    var value = encodeURIComponent(JSON.stringify(ctx));
    if (value.length > 3500) return; // a cookie has a limit of about 4 KB
    document.cookie = CTX_COOKIE + "=" + value + "; max-age=" + CTX_DAYS * 86400 +
      "; path=/; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : "");
  }
  function clearTracking() {
    document.cookie = CTX_COOKIE + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    try { sessionStorage.removeItem("bain_visit"); } catch (e) {}
  }

  // All parameters of an address, without the identity. At most 40 parameters, each value up to 300 characters.
  function otherParams(q) {
    var out = {}, n = 0;
    q.forEach(function (val, key) {
      if (IDENTITY.indexOf(key) !== -1 || n >= 40) return;
      if (!(key in out)) n++;
      out[key] = String(val).slice(0, 300);
    });
    return out;
  }

  // One visit id for each browser tab, and a counter of the pages of the visit.
  function nextVisit() {
    var v;
    try { v = JSON.parse(sessionStorage.getItem("bain_visit")); } catch (e) {}
    if (!v || !v.id || !(v.seq >= 0)) {
      var id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()) + "-" + Math.random().toString(36).slice(2);
      v = { id: id, seq: 0 };
    }
    v.seq += 1;
    try { sessionStorage.setItem("bain_visit", JSON.stringify(v)); } catch (e) {}
    return v;
  }

  var tracked = false;
  function trackPage() {
    if (tracked) return;
    tracked = true;
    try {
      var q = new URLSearchParams(location.search);
      var ctx = readCtx();
      var pid = q.get("pid") || "";
      var lid = q.get("linkedin-id") || "";
      var hasPid = PID_RE.test(pid), hasLid = LID_RE.test(lid);
      if (hasPid || hasLid) {
        // A link of the same person adds its parameters to the saved ones (so utm_* from the first page stay). A link of
        // another person replaces the identity and the parameters.
        var same = hasPid ? ctx.pid === pid : ctx.lid === lid;
        ctx = { p: Object.assign({}, same && ctx.p && typeof ctx.p === "object" ? ctx.p : {}, otherParams(q)) };
        if (hasPid) ctx.pid = pid;
        if (hasLid) ctx.lid = lid;
        writeCtx(ctx);
      }
      var okPid = ctx.pid && PID_RE.test(ctx.pid), okLid = ctx.lid && LID_RE.test(ctx.lid);
      if (!okPid && !okLid) return; // anonymous visitor: no cookie, no event
      var visit = nextVisit();
      var body = new URLSearchParams();
      if (okPid) body.set("pid", ctx.pid);
      if (okLid) body.set("lid", ctx.lid);
      body.set("visit", visit.id);
      body.set("seq", String(visit.seq));
      body.set("path", location.pathname);
      body.set("params", JSON.stringify(otherParams(q)));
      body.set("ctx", JSON.stringify(ctx.p && typeof ctx.p === "object" ? ctx.p : {}));
      if (document.referrer) {
        try { var r = new URL(document.referrer); body.set("referrer", r.hostname + r.pathname); } catch (e) {}
      }
      // A form-encoded body is a simple CORS request: no preflight, and the browser sends it also while the page closes.
      if (navigator.sendBeacon) navigator.sendBeacon(TRACK_URL, body);
      else fetch(TRACK_URL, { method: "POST", body: body, keepalive: true });
    } catch (e) {}
  }

  if (getChoice() === "granted") { loadGA(); trackPage(); }

  // ---------- Banner ----------
  var banner;

  function hideBanner() {
    if (banner) { banner.remove(); banner = null; }
  }

  function showBanner() {
    if (banner) {
      // Already open (no choice made yet): flash it so the click visibly does something.
      banner.classList.remove("cc-banner--flash");
      void banner.offsetWidth;
      banner.classList.add("cc-banner--flash");
      banner.querySelector(".cc-btn--primary").focus();
      return;
    }
    banner = document.createElement("div");
    banner.className = "cc-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", "Cookie consent");
    banner.innerHTML =
      '<p class="cc-banner__text">We use Google Analytics cookies to understand how visitors use this site. If you opened a link that we sent you, ' +
      'we also use a cookie for 90 days to link the pages that you open to that link. ' +
      'They are only set if you accept. <a href="/privacy/" target="_blank" rel="noopener">Privacy policy</a></p>' +
      '<div class="cc-banner__actions">' +
        '<button type="button" class="cc-btn cc-btn--outline" data-cc="denied">Decline</button>' +
        '<button type="button" class="cc-btn cc-btn--primary" data-cc="granted">Accept</button>' +
      "</div>";
    banner.addEventListener("click", function (e) {
      var choice = e.target.getAttribute && e.target.getAttribute("data-cc");
      if (!choice) return;
      saveChoice(choice);
      if (choice === "granted") {
        loadGA();
        trackPage();
      } else {
        gtag("consent", "update", { analytics_storage: "denied" });
        clearGACookies();
        clearTracking();
      }
      hideBanner();
    });
    document.body.appendChild(banner);
  }

  // Lets the privacy page reopen the banner so visitors can change their choice.
  window.bainCookieSettings = showBanner;

  if (!getChoice()) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", showBanner);
    else showBanner();
  }
})();
