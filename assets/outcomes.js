/* PGA outcome counting — adopted analytics plan (Batch 1, 2026-12-24).
   Privacy protections by design:
   - No cookies. No third-party requests. No external service of any kind.
   - No personal data is read, stored, or transmitted: form field values are
     never accessed by this script.
   - Counts live only in this browser's localStorage (key pga_outcomes_v1)
     and are readable on the device via window.PGA_OUTCOMES.getCounts().
   - The one network outcome of record stays the visit form's own delivery:
     every delivered lead is itself a countable outcome in the inbox.
   Search Console verification is NOT done here: the verification token/file
   is issued inside the owner's Google account and cannot be created
   site-side. This file is the site-side hook the plan specifies; the
   property step remains the owner's Google account act. */
(function () {
  var KEY = "pga_outcomes_v1";
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch (e) { return {}; }
  }
  function bump(name) {
    var counts = load();
    counts[name] = (counts[name] || 0) + 1;
    counts.last_event_at = new Date().toISOString();
    try { localStorage.setItem(KEY, JSON.stringify(counts)); } catch (e) {}
  }
  window.PGA_OUTCOMES = { getCounts: load };

  bump("page_view");

  // CTA clicks: any in-page link that routes to the visit form.
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href="#visit"]') : null;
    if (a) bump("cta_click_visit");
  });

  var form = document.getElementById("visitForm");
  if (form) {
    var started = false;
    form.addEventListener("focusin", function () {
      if (!started) { started = true; bump("form_start"); }
    });
    form.addEventListener("submit", function () { bump("form_submit"); });
    // A success is counted only when the form's own result panel is shown.
    var result = document.getElementById("formResult");
    if (result && "MutationObserver" in window) {
      var wasHidden = result.hidden;
      new MutationObserver(function () {
        if (wasHidden && !result.hidden) bump("form_success");
        wasHidden = result.hidden;
      }).observe(result, { attributes: true, attributeFilter: ["hidden"] });
    }
  }
})();
