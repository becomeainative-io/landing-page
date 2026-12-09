// Become AI Native - the identity of the person on all pages (pid and linkedin-id).
// The rule is in README.md, "The pid rule". All pages (except /crm/) must load this file.
//
// 1. Where the identity comes from:
//    - the address of this page (?pid=..., the old links have ?linkedin-id=...),
//    - if the address has no identity: the cookie bain_ctx. consent.js writes it after Accept (90 days).
// 2. Where the identity goes: each link to becomeainative.io and to form.becomeainative.io (the Tally forms)
//    gets ?pid= (and ?linkedin-id=). The script does it when the page opens and again at the click,
//    so links that a script adds or changes later also get it.
// 3. Other scripts read the identity with window.bainIdentity.get(): { pid: "...", lid: "..." }.
(function () {
  // Any pid of letters, digits, "-" and "_", up to 64 characters (9 Dec 2026). Stripe accepts these characters in
  // client_reference_id. The CRM ignores an ID that it does not know.
  var PID_RE = /^[A-Za-z0-9_-]{1,64}$/;
  var LID_RE = /^[A-Za-z0-9_-]{1,60}$/;
  var HOSTS = ["becomeainative.io", "www.becomeainative.io", "form.becomeainative.io"];

  function readCookie() {
    try {
      var m = document.cookie.match(/(?:^|; )bain_ctx=([^;]*)/);
      var o = m ? JSON.parse(decodeURIComponent(m[1])) : null;
      return o && typeof o === "object" ? o : {};
    } catch (e) { return {}; }
  }

  // Read at each call: the person can click Accept after the page opened.
  function get() {
    var q = new URLSearchParams(location.search);
    var pid = q.get("pid") || "";
    var lid = q.get("linkedin-id") || "";
    var out = { pid: PID_RE.test(pid) ? pid : "", lid: LID_RE.test(lid) ? lid : "" };
    if (out.pid || out.lid) return out; // the address wins over the cookie
    var ctx = readCookie();
    if (PID_RE.test(String(ctx.pid || ""))) out.pid = String(ctx.pid);
    if (LID_RE.test(String(ctx.lid || ""))) out.lid = String(ctx.lid);
    return out;
  }

  // Add the identity to one address. Other addresses (LinkedIn, mailto, Stripe) stay as they are.
  function addTo(href) {
    var id = get();
    if (!id.pid && !id.lid) return href;
    var url;
    try { url = new URL(href, location.href); } catch (e) { return href; }
    if (HOSTS.indexOf(url.hostname) === -1 || url.pathname.indexOf("/crm") === 0) return href;
    if (id.pid) url.searchParams.set("pid", id.pid);
    if (id.lid) url.searchParams.set("linkedin-id", id.lid);
    return url.origin === location.origin ? url.pathname + url.search + url.hash : url.toString();
  }

  function fix(a) {
    if (!a || !a.getAttribute) return;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#") return; // an anchor on the same page keeps the address
    var next = addTo(href);
    if (next !== href) a.setAttribute("href", next);
  }

  function fixAll() {
    var links = document.querySelectorAll("a[href]");
    for (var i = 0; i < links.length; i++) fix(links[i]);
  }

  // At the click (also the middle click and "Open in new tab"), before the browser opens the link.
  function onClick(e) { fix(e.target && e.target.closest && e.target.closest("a[href]")); }
  document.addEventListener("click", onClick, true);
  document.addEventListener("auxclick", onClick, true);
  document.addEventListener("contextmenu", onClick, true);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fixAll);
  else fixAll();

  window.bainIdentity = { get: get, addTo: addTo, fixAll: fixAll };
})();
