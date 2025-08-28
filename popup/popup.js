"use strict";
(() => {
  // popup/popup.ts
  document.getElementById("toggleBtn").addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const url = new URL(tab.url);
    chrome.runtime.sendMessage({ type: "TOGGLE_SITE", host: url.hostname }, (res) => {
      alert(`PII Firewall is now ${res.enabled ? "enabled" : "disabled"} on ${url.hostname}`);
    });
  });
})();
