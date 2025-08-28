chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.local.set({
      enabledSites: {},
      globalEnabled: true
    });
  });
  
  // Listen to popup toggles
  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === "TOGGLE_SITE") {
      chrome.storage.local.get("enabledSites", (data) => {
        const sites = data.enabledSites || {};
        sites[msg.host] = !sites[msg.host];
        chrome.storage.local.set({ enabledSites: sites }, () => sendResponse({ enabled: sites[msg.host] }));
      });
      return true; // async
    }
  });
  