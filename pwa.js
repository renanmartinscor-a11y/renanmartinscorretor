(() => {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
  }
  const btn = document.getElementById("installAppBtn");
  if (!btn) return;
  const style = document.createElement("style");
  style.textContent = ".install-app{white-space:nowrap;margin-left:8px}@media(max-width:1060px){.install-app{margin-left:auto;padding:8px 12px}.menu-toggle{margin-left:8px}}@media(max-width:560px){.brand span{display:none}.install-app{font-size:12.5px;padding:8px 11px}}#rmInstall{position:fixed;inset:0;z-index:10000;background:rgba(8,16,30,.72);display:flex;align-items:center;justify-content:center;padding:16px}#rmInstall[hidden]{display:none}#rmInstall .bx{background:#fff;border-radius:20px;max-width:430px;width:100%;padding:26px;box-shadow:0 24px 60px rgba(0,0,0,.35);font-family:'Plus Jakarta Sans',Arial,sans-serif;color:#14181D}#rmInstall h2{margin:0 0 10px;font-size:22px}#rmInstall p{margin:0;color:#3B424B;line-height:1.55}#rmInstall button{margin-top:18px;border:0;border-radius:999px;background:#13233F;color:#fff;font-weight:700;padding:13px 22px;cursor:pointer;font-family:inherit}";
  document.head.appendChild(style);
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
  if (standalone) { btn.remove(); return; }
  let deferred = null;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; btn.textContent = "Instalar app"; });
  function showHelp() {
    let box = document.getElementById("rmInstall");
    if (!box) {
      box = document.createElement("div");
      box.id = "rmInstall";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.innerHTML = '<div class="bx"><h2>Instalar o app</h2><p></p><button type="button">Entendi</button></div>';
      document.body.appendChild(box);
      box.querySelector("button").addEventListener("click", () => { box.hidden = true; });
      box.addEventListener("click", (e) => { if (e.target === box) box.hidden = true; });
    }
    box.querySelector("p").textContent = isIOS
      ? "No iPhone: toque em Compartilhar, depois em “Adicionar à Tela de Início” e confirme em “Adicionar”."
      : "No Chrome do computador: clique no ícone de instalar na barra de endereço, ou abra o menu ⋮ e escolha “Instalar Renan Martins”. No Android: menu ⋮ → “Instalar aplicativo”.";
    box.hidden = false;
  }
  btn.addEventListener("click", async () => {
    if (deferred) {
      const promptEvent = deferred;
      deferred = null;
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice.outcome === "accepted") btn.remove();
      else showHelp();
    } else {
      const a = document.createElement("a");
      a.href = isIOS ? "/app/Renan-Martins.mobileconfig" : "/app/Renan-Martins.url";
      a.download = isIOS ? "Renan-Martins.mobileconfig" : "Renan Martins.url";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  });
  window.addEventListener("appinstalled", () => btn.remove());
})();
