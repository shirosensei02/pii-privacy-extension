import { sanitizeText } from "./redactEngine";
import { applyPolicy } from "./policy";

// Inject fetch/XHR wrapper
const s = document.createElement("script");
s.src = chrome.runtime.getURL("inject.js");
(document.head || document.documentElement).appendChild(s);

// HUD chips
function showChip(message: string) {
  const chip = document.createElement("div");
  chip.className = "pii-chip";
  chip.innerText = message;
  document.body.appendChild(chip);
  setTimeout(() => chip.remove(), 2000);
}

// Watch textareas & contenteditable
function attachSanitizer(el: HTMLElement) {
  el.addEventListener("input", () => {
    const original = (el as HTMLInputElement).value || el.textContent || "";
    const sanitized = sanitizeText(original);
    if (sanitized !== original) {
      if ((el as HTMLInputElement).value !== undefined) {
        (el as HTMLInputElement).value = sanitized;
      } else {
        el.textContent = sanitized;
      }
      showChip("PII redacted");
    }
  });
}

const observer = new MutationObserver(() => {
  document.querySelectorAll("textarea, [contenteditable='true']").forEach((el) => {
    if (!(el as any)._piiBound) {
      attachSanitizer(el as HTMLElement);
      (el as any)._piiBound = true;
    }
  });
});
observer.observe(document.body, { childList: true, subtree: true });
