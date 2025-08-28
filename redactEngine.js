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
})();
