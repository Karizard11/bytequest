(() => {
  "use strict";
  // The game opens as a single page. Back closes overlays before changing areas.
  window.questBack = () => {
    const dialog = document.querySelector('.celebration[open]') || document.querySelector('dialog[open]');
    if (dialog) {
      const close = dialog.querySelector('#close');
      if (close) close.click(); else dialog.close();
      return true;
    }
    if (window.phoneBack?.()) return true;
    const active = document.querySelector('#bay10:not([data-view="mission"]) .pSwitch button:first-child');
    if (active) { active.click(); return true; }
    const back = document.getElementById('navBack');
    if (!back || back.disabled) return false;
    back.click();
    return true;
  };

  let port, sending = false;
  window.questHaptic=kind=>port?.postMessage("haptic:"+kind);
  window.addEventListener("message", event => {
    if (event.data === "bytequest-export" && event.ports.length === 1 && !port && !event.source) {
      port = event.ports[0];
      syncKeyboard();
    }
  });
  // Save backups, CSV logs and ZIP downloads originate in the top-level game.
  document.addEventListener("click", async event => {
    const link = event.target.closest?.("a[download]");
    if (!link || !link.href.startsWith("blob:")) return;
    event.preventDefault();
    if (sending) return;
    sending = true;
    try {
      if (!port) throw new Error("No document picker");
      const response = await fetch(link.href);
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (!bytes.length || bytes.length > 24 * 1024 * 1024) throw new Error("Export size");
      port.postMessage("file:" + link.download);
      for (let i = 0; i < bytes.length; i += 12288) {
        port.postMessage(btoa(String.fromCharCode(...bytes.subarray(i, i + 12288))));
      }
      port.postMessage("end");
    } catch {
      alert("Could not prepare the file. Reopen this page and try exporting again.");
    } finally { sending = false; }
  }, true);

  function syncKeyboard() {
    port?.postMessage(document.activeElement?.matches('[data-code-keyboard="on"]') ? "keyboard:on" : "keyboard:off");
  }
  document.addEventListener("focusin", syncKeyboard);
  document.addEventListener("focusout", () => queueMicrotask(syncKeyboard));
})();
