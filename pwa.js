(() => {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
  }
  const btn = document.getElementById("installAppBtn");
  if (!btn) return;
  const style = document.createElement("style");
  style.textContent = ".install-app{white-space:nowrap;margin-left:8px}@media(max-width:1060px){.install-app{margin-left:auto;padding:8px 12px}.menu-toggle{margin-left:8px}}@media(max-width:560px){.brand span{display:none}.install-app{font-size:12.5px;padding:8px 11px}}";
  document.head.appendChild(style);
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
  if (standalone) { btn.remove(); return; }
  let deferred = null;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; });
  btn.addEventListener("click", async () => {
    if (deferred) {
      deferred.prompt();
      const choice = await deferred.userChoice;
      deferred = null;
      if (choice.outcome === "accepted") btn.remove();
    } else if (isIOS) {
      alert("Para instalar: toque em Compartilhar e depois em \u201cAdicionar à Tela de Início\u201d.");
    } else {
      alert("Para instalar: abra o menu do navegador e toque em \u201cInstalar aplicativo\u201d ou \u201cAdicionar à tela inicial\u201d.");
    }
  });
  window.addEventListener("appinstalled", () => btn.remove());
})();
