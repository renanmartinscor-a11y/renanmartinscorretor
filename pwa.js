(() => {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
  }
  const btn = document.getElementById("installAppBtn");
  if (!btn) return;
  const style = document.createElement("style");
  style.textContent = ".install-app{white-space:nowrap;margin-left:8px}@media(max-width:1060px){.install-app{margin-left:auto;padding:8px 12px}.menu-toggle{margin-left:8px}}@media(max-width:560px){.brand span{display:none}.install-app{font-size:12.5px;padding:8px 11px}}#rmInstall{position:fixed;inset:0;z-index:10000;background:rgba(8,16,30,.72);display:flex;align-items:center;justify-content:center;padding:16px}#rmInstall[hidden]{display:none}#rmInstall .bx{background:#fff;border-radius:20px;max-width:430px;width:100%;padding:26px;box-shadow:0 24px 60px rgba(0,0,0,.35);font-family:'Plus Jakarta Sans',Arial,sans-serif;color:#14181D}#rmInstall h2{margin:0 0 10px;font-size:22px}#rmInstall p{margin:0;color:#3B424B;line-height:1.55}#rmInstall .opt{display:block;text-align:center;border-radius:999px;font-weight:700;padding:14px 22px;text-decoration:none;border:0;width:100%;cursor:pointer;font-family:inherit;font-size:15px}#rmInstall .hint{font-size:13px;color:#6B727C;margin-top:6px;text-align:center}#rmInstall button.fechar{margin-top:18px;border:0;border-radius:999px;background:#13233F;color:#fff;font-weight:700;padding:13px 22px;cursor:pointer;font-family:inherit}";
  document.head.appendChild(style);
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
  if (standalone) { btn.remove(); return; }
  let deferred = null;
  const ua = navigator.userAgent || "";
  const isIOS = /iphone|ipad|ipod/i.test(ua);
  const isAndroid = /android/i.test(ua);
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; });
  function opcoes() {
    const pc = '<div><a class="opt" href="#" id="rmSetupPc" style="background:#13233F;color:#fff">Baixar para computador</a><p class="hint">Baixa o instalador do app. Depois é só abrir o arquivo baixado e instalar.</p></div>';
    const android = '<div><a class="opt" href="/app/Renan-Martins.apk" download style="background:#1F7A3D;color:#fff">Baixar para Android</a><p class="hint">Baixa o aplicativo. Toque no arquivo baixado para instalar.</p></div>';
    const iphone = '<div><a class="opt" href="/app/Renan-Martins.mobileconfig" download style="background:#A47A35;color:#fff">Baixar para iPhone</a><p class="hint">Depois do download: Ajustes &gt; Perfil Baixado &gt; Instalar.</p></div>';
    if (isAndroid) return [android, iphone, pc];
    if (isIOS) return [iphone, android, pc];
    return [pc, android, iphone];
  }
  function showHelp() {
    let box = document.getElementById("rmInstall");
    if (!box) {
      box = document.createElement("div");
      box.id = "rmInstall";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      document.body.appendChild(box);
      box.addEventListener("click", (e) => { if (e.target === box) box.hidden = true; });
    }
    box.innerHTML = '<div class="bx"><h2>Baixar o app</h2><p>Escolha onde você está:</p><div style="display:grid;gap:12px;margin-top:16px">' + opcoes().join("") + '</div><button type="button" class="fechar">Fechar</button></div>';
    box.querySelector(".fechar").addEventListener("click", () => { box.hidden = true; });
    box.hidden = false;
    const pcBtn = box.querySelector("#rmSetupPc");
    if (pcBtn) pcBtn.addEventListener("click", async (ev) => {
      ev.preventDefault();
      pcBtn.textContent = "Preparando instalador...";
      try {
        const txt = await (await fetch("/app/Renan-Martins-Setup.b64")).text();
        const bin = atob(txt.trim());
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([bytes], { type: "application/octet-stream" }));
        a.download = "Renan-Martins-Setup.exe";
        document.body.appendChild(a); a.click(); a.remove();
        pcBtn.textContent = "Baixar para computador";
      } catch (e) { pcBtn.textContent = "Tentar de novo"; }
    });
  }
  btn.addEventListener("click", async () => {
    if (deferred && !isIOS) {
      const promptEvent = deferred;
      deferred = null;
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice.outcome === "accepted") { btn.remove(); return; }
      } catch (e) {}
    }
    showHelp();
  });
  window.addEventListener("appinstalled", () => btn.remove());
})();
