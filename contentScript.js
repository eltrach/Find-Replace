/*
  Content script: performs find/replace across inputs and textareas, with
  proper event dispatch so frameworks detect the changes. Also supports
  recovering previous replacements during the session.
*/

const sessionHistory = new WeakMap(); // element -> original value

function getAllEditableFields() {
  const selector = [
    'input[type="text"]',
    'input[type="search"]',
    'input[type="email"]',
    'input[type="url"]',
    'input[type="tel"]',
    'input[type="number"]',
    "input:not([type])",
    "textarea",
    '[contenteditable="true"]',
  ].join(",");
  return Array.from(document.querySelectorAll(selector));
}

function buildSearchRegExp(find, { regex, ignoreCase, wholeWord }) {
  if (!regex) {
    const escaped = find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const word = wholeWord ? `\\b${escaped}\\b` : escaped;
    return new RegExp(word, ignoreCase ? "gi" : "g");
  }
  const flags = ignoreCase ? "gi" : "g";
  return new RegExp(wholeWord ? `\\b(?:${find})\\b` : find, flags);
}

function setNativeValue(element, value) {
  const tagName = element.tagName?.toLowerCase();
  const inputEvent = new Event("input", { bubbles: true, composed: true });
  const changeEvent = new Event("change", { bubbles: true, composed: true });

  if (tagName === "input") {
    const proto = HTMLInputElement.prototype;
    const descriptor = Object.getOwnPropertyDescriptor(proto, "value");
    if (descriptor?.set) descriptor.set.call(element, value);
    else element.value = value;
    element.dispatchEvent(inputEvent);
    element.dispatchEvent(changeEvent);
    return;
  }
  if (tagName === "textarea") {
    const proto = HTMLTextAreaElement.prototype;
    const descriptor = Object.getOwnPropertyDescriptor(proto, "value");
    if (descriptor?.set) descriptor.set.call(element, value);
    else element.value = value;
    element.dispatchEvent(inputEvent);
    element.dispatchEvent(changeEvent);
    return;
  }
  if (element.isContentEditable) {
    element.textContent = value;
    element.dispatchEvent(inputEvent);
    element.dispatchEvent(changeEvent);
  }
}

function replaceInElement(element, regex, replace) {
  const isContent = element.isContentEditable;
  const prev = isContent ? element.textContent ?? "" : element.value ?? "";
  if (!prev) return false;
  const next = prev.replace(regex, replace);
  if (next === prev) return false;
  if (!sessionHistory.has(element)) sessionHistory.set(element, prev);
  setNativeValue(element, next);
  return true;
}

function handleFindReplace(find, replace, options) {
  const regex = buildSearchRegExp(find, options);
  let changedCount = 0;
  for (const el of getAllEditableFields()) {
    try {
      if (replaceInElement(el, regex, replace)) changedCount += 1;
    } catch (_) {
      // Ignore errors on unsupported inputs
    }
  }
  return { changedCount };
}

function handleRecover() {
  let recoveredCount = 0;
  for (const el of getAllEditableFields()) {
    if (!sessionHistory.has(el)) continue;
    const original = sessionHistory.get(el);
    sessionHistory.delete(el);
    setNativeValue(el, original);
    recoveredCount += 1;
  }
  return { recoveredCount };
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  try {
    if (message?.type === "FIND_REPLACE") {
      const result = handleFindReplace(
        message.find ?? "",
        message.replace ?? "",
        message.options ?? {}
      );
      sendResponse(result);
      return; // keep listener synchronous
    }
    if (message?.type === "RECOVER") {
      const result = handleRecover();
      sendResponse(result);
      return;
    }
  } catch (err) {
    sendResponse({ error: String(err && err.message ? err.message : err) });
  }
});
