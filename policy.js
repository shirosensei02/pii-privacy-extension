"use strict";
(() => {
  // policy.ts
  async function applyPolicy(host) {
    return new Promise((resolve) => {
      chrome.storage.local.get(["enabledSites", "globalEnabled"], (data) => {
        if (data.globalEnabled === false) return resolve(false);
        const sites = data.enabledSites || {};
        resolve(sites[host] ?? true);
      });
    });
  }
})();
