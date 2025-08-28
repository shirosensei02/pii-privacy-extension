"use strict";
(() => {
  // redactEngine.ts
  var rules = [
    /\b\d{16}\b/g,
    // credit card (simplified)
    /\b\d{3}-\d{2}-\d{4}\b/g,
    // SSN (US)
    /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,
    // email
    /\b\d{8}\b/g
    // phone (simplified, SG style)
  ];
  function sanitizeText(input) {
    let sanitized = input;
    for (const r of rules) {
      sanitized = sanitized.replace(r, "[REDACTED]");
    }
    return sanitized;
  }

  // content.ts
  var s = document.createElement("script");
  s.src = chrome.runtime.getURL("inject.js");
  (document.head || document.documentElement).appendChild(s);
  function showChip(message) {
    const chip = document.createElement("div");
    chip.className = "pii-chip";
    chip.innerText = message;
    document.body.appendChild(chip);
    setTimeout(() => chip.remove(), 2e3);
  }
  function attachSanitizer(el) {
    el.addEventListener("input", () => {
      const original = el.value || el.textContent || "";
      const sanitized = sanitizeText(original);
      if (sanitized !== original) {
        if (el.value !== void 0) {
          el.value = sanitized;
        } else {
          el.textContent = sanitized;
        }
        showChip("PII redacted");
      }
    });
  }
  var observer = new MutationObserver(() => {
    document.querySelectorAll("textarea, [contenteditable='true']").forEach((el) => {
      if (!el._piiBound) {
        attachSanitizer(el);
        el._piiBound = true;
      }
    });
  });
  observer.observe(document.body, { childList: true, subtree: true });
})();
