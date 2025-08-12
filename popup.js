/*
  Popup script: sends messages to the content script to perform replacements
*/

const findEl = document.getElementById("findInput");
const replaceEl = document.getElementById("replaceInput");
const regexEl = document.getElementById("regexInput");
const ignoreCaseEl = document.getElementById("ignoreCaseInput");
const wholeWordEl = document.getElementById("wholeWordInput");
const replaceBtn = document.getElementById("replaceBtn");
const recoverBtn = document.getElementById("recoverBtn");
const statusEl = document.getElementById("status");

function setStatus(message, kind = "info") {
  statusEl.textContent = message;
  statusEl.style.color = kind === "error" ? "#ef4444" : "#94a3b8";
}

async function sendToActiveTab(message) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id) throw new Error("No active tab");
  return chrome.tabs.sendMessage(tab.id, message);
}

replaceBtn.addEventListener("click", async () => {
  try {
    const find = findEl.value ?? "";
    const replace = replaceEl.value ?? "";
    const payload = {
      type: "FIND_REPLACE",
      find,
      replace,
      options: {
        regex: regexEl.checked,
        ignoreCase: ignoreCaseEl.checked,
        wholeWord: wholeWordEl.checked,
      },
    };
    const result = await sendToActiveTab(payload);
    setStatus(`Replaced in ${result.changedCount} field(s).`);
  } catch (err) {
    setStatus(String(err.message || err), "error");
  }
});

recoverBtn.addEventListener("click", async () => {
  try {
    const result = await sendToActiveTab({ type: "RECOVER" });
    setStatus(`Recovered ${result.recoveredCount} field(s).`);
  } catch (err) {
    setStatus(String(err.message || err), "error");
  }
});
