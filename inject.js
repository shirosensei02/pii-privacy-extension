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

  // inject.ts
  (function() {
    const origFetch = window.fetch;
    window.fetch = async function(...args) {
      if (args[1]?.body) {
        args[1].body = sanitizeText(args[1].body.toString());
      }
      return origFetch.apply(this, args);
    };
    const origOpen = XMLHttpRequest.prototype.open;
    const origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function(method, url, async, username, password) {
      this._piiFirewall = true;
      return origOpen.call(this, method, url, async ?? true, username, password);
    };
    XMLHttpRequest.prototype.send = function(body) {
      if (body) {
        body = sanitizeText(body.toString());
      }
      return origSend.call(this, body);
    };
  })();
})();
