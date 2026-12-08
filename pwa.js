(() => {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
  }
  const btn = document.getElementById("installAppBtn");
  if (!btn) return;
  const style = document.createElement("style");
  style.textContent = ".install-app{white-space:nowrap;margin-left:8px}@media(max-width:1060px){.install-app{margin-left:auto;padding:8px 12px}.menu-toggle{margin-left:8px}}@media(max-width:560px){.brand span{display:none}.install-app{font-size:12.5px;padding:8px 11px}}#rmInstall{position:fixed;inset:0;z-index:10000;background:rgba(8,16,30,.72);display:flex;align-items:center;justify-content:center;padding:16px}#rmInstall[hidden]{display:none}#rmInstall .bx{background:#fff;border-radius:20px;max-width:430px;width:100%;padding:26px;box-shadow:0 24px 60px rgba(0,0,0,.35);font-family:'Plus Jakarta Sans',Arial,sans-serif;color:#14181D}#rmInstall h2{margin:0 0 10px;font-size:22px}#rmInstall p{margin:0;color:#3B424B;line-height:1.55}#rmInstall .opt{display:block;text-align:center;border-radius:999px;font-weight:700;padding:14px 22px;text-decoration:none;border:0;width:100%;cursor:pointer;font-family:inherit;font-size:15px}#rmInstall .hint{font-size:13px;color:#6B727C;margin-top:6px;text-align:center}#rmInstall .passos{text-align:left;font-size:14px;line-height:1.6;color:#3B424B;background:#FAF8F4;border:1px solid #ECE6DC;border-radius:14px;padding:14px 16px 14px 34px;margin-top:10px}#rmInstall .alt{display:block;text-align:center;margin-top:10px;font-size:13px;color:#6B727C;text-decoration:underline;cursor:pointer;background:none;border:0;width:100%;font-family:inherit}#rmInstall button.fechar{margin-top:18px;border:0;border-radius:999px;background:#13233F;color:#fff;font-weight:700;padding:13px 22px;cursor:pointer;font-family:inherit}";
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
    const android = '<div><a class="opt" href="#" id="rmApkAndroid" style="background:#1F7A3D;color:#fff">Baixar para Android</a><p class="hint">Baixa o aplicativo. Depois toque no arquivo baixado para instalar. Se o Android pedir, permita instalar.</p></div>';
    const iphone = '<div><a class="opt" href="#" id="rmIosBtn" style="background:#A47A35;color:#fff">Instalar no iPhone</a><p class="hint">No iPhone a instalação é pelo Safari, em 3 toques.</p><div id="rmIosPassos" hidden></div></div>';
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
    async function baixarArquivo(url, nome, tipo, btnEl, rotulo) {
      btnEl.textContent = "Preparando download...";
      try {
        const resp = await fetch(url, { cache: "no-store" });
        if (!resp.ok) throw new Error(resp.status);
        let blob;
        if (url.endsWith(".b64")) {
          const bin = atob((await resp.text()).trim());
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          blob = new Blob([bytes], { type: tipo });
        } else {
          blob = new Blob([await resp.arrayBuffer()], { type: tipo });
        }
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = nome;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        btnEl.textContent = rotulo;
      } catch (e) { btnEl.textContent = "Tentar de novo"; }
    }
    const pcBtn = box.querySelector("#rmSetupPc");
    if (pcBtn) pcBtn.addEventListener("click", (ev) => { ev.preventDefault(); baixarArquivo("/app/Renan-Martins-Setup.b64", "Renan-Martins-Setup.exe", "application/octet-stream", pcBtn, "Baixar para computador"); });
    const apkBtn = box.querySelector("#rmApkAndroid");
    if (apkBtn) apkBtn.addEventListener("click", (ev) => { ev.preventDefault(); baixarArquivo("/app/Renan-Martins.apk.b64", "Renan-Martins.apk", "application/vnd.android.package-archive", apkBtn, "Baixar para Android"); });
    const iosBtn = box.querySelector("#rmIosBtn");
    if (iosBtn) iosBtn.addEventListener("click", (ev) => {
      ev.preventDefault();
      const passos = box.querySelector("#rmIosPassos");
      const foraDoSafari = isIOS && !/safari/i.test(ua) || /crios|fxios|instagram|fban|fbav/i.test(ua);
      passos.innerHTML =
        (foraDoSafari ? '<p class="hint" style="color:#B3261E;font-weight:700">Você não está no Safari. Abra este site no Safari para instalar.</p>' : '') +
        '<ol class="passos"><li>Toque no botão <b>Compartilhar</b> do Safari (quadrado com seta para cima).</li>' +
        '<li>Toque em <b>Adicionar à Tela de Início</b>.</li>' +
        '<li>Toque em <b>Adicionar</b>. O app aparece na sua tela inicial.</li></ol>' +
        '<button type="button" class="alt" id="rmIosPerfil">Ou baixar o arquivo de instalação (perfil)</button>';
      passos.hidden = false;
      const perfil = passos.querySelector("#rmIosPerfil");
      perfil.addEventListener("click", () => baixarArquivo("/app/Renan-Martins.mobileconfig", "Renan-Martins.mobileconfig", "application/x-apple-aspen-config", perfil, "Ou baixar o arquivo de instalação (perfil)"));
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
