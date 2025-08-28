import { sanitizeText } from "./redactEngine";

(function () {
  // Wrap fetch
  const origFetch = window.fetch;
  window.fetch = async function (...args) {
    if (args[1]?.body) {
      args[1].body = sanitizeText(args[1].body.toString());
    }
    return origFetch.apply(this, args);
  };

  // Wrap XHR
  const origOpen = XMLHttpRequest.prototype.open;
  const origSend = XMLHttpRequest.prototype.send;

  XMLHttpRequest.prototype.open = function (method: string, url: string | URL, async?: boolean, username?: string | null, password?: string | null) {
    (this as any)._piiFirewall = true;
    return origOpen.call(this, method, url, async ?? true, username, password);
  };

  XMLHttpRequest.prototype.send = function (body?: Document | BodyInit | null) {
    if (body) {
      body = sanitizeText(body.toString());
    }
    return origSend.call(this, body);
  };
})();
