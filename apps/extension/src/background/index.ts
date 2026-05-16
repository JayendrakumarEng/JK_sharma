chrome.runtime.onInstalled.addListener(() => {
  console.log("Interview Assistant extension installed");
});

chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "toggle-overlay") return;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab?.id) chrome.tabs.sendMessage(tab.id, { type: "TOGGLE_OVERLAY" });
});
