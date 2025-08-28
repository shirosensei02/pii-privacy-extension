"use strict";
(() => {
  // options/options.ts
  var globalEnabled = document.getElementById("globalEnabled");
  var targetHosts = document.getElementById("targetHosts");
  chrome.storage.local.get(["globalEnabled", "enabledSites"], (data) => {
    globalEnabled.checked = data.globalEnabled ?? true;
    targetHosts.value = Object.keys(data.enabledSites || {}).join("\n");
  });
  document.getElementById("saveBtn").addEventListener("click", () => {
    const hosts = targetHosts.value.split("\n").map((h) => h.trim()).filter(Boolean);
    const enabledSites = {};
    for (const h of hosts) enabledSites[h] = true;
    chrome.storage.local.set({
      globalEnabled: globalEnabled.checked,
      enabledSites
    });
    alert("Saved!");
  });
})();
