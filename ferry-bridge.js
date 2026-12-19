// Only the embedded page talks to the host. Standalone play uses its own storage.
export function connectFerry(data) {
  const resize = (size) => document.documentElement.style.setProperty("--code-size", size || "");
  resize(data.size);
  window.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      parent.postMessage({ find11: true }, "*");
    }
  });
  window.addEventListener("message", (event) => {
    if (event.source !== parent) return;
    if (typeof event.data?.editorSize === "string") resize(event.data.editorSize);
    const index = event.data?.jump11;
    if (![0, 1, 2].includes(index)) return;
    const section = document.querySelector([".story", ".studio", ".output"][index]);
    parent.postMessage({ spot11: Math.round(section.getBoundingClientRect().top + scrollY) }, "*");
  });
  window.addEventListener("load", () => {
    const main = document.querySelector("main");
    new ResizeObserver(() => {
      parent.postMessage({ height11: Math.ceil(main.getBoundingClientRect().bottom + scrollY) + 8 }, "*");
    }).observe(main);
  });
}
