let mounted = false;
let root: HTMLDivElement | null = null;

const render = () => {
  if (!root) return;
  root.innerHTML = `<div style="position:fixed;top:16px;right:16px;z-index:2147483647;background:#121227;color:#fff;padding:12px;border-radius:12px;max-width:320px">
  <strong>Interview Assistant</strong><p style="margin:8px 0 0">Best-effort screen-share safe mode only.</p></div>`;
};

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type !== "TOGGLE_OVERLAY") return;
  if (!mounted) {
    root = document.createElement("div");
    root.id = "ia-overlay-root";
    document.body.appendChild(root);
    render();
    mounted = true;
    return;
  }
  root?.remove();
  root = null;
  mounted = false;
});
