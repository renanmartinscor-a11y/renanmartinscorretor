/* Contador do site (Renan Martins Corretor): registra visitas, compartilhamentos de apresentação
   e aberturas de links compartilhados na coleção Wix "ContadorSite". Sem dados pessoais:
   só um código aleatório por navegador para contar pessoas diferentes. */
const ehRobo = () => { try { return navigator.webdriver || /bot|crawl|spider|slurp|preview|lighthouse/i.test(navigator.userAgent) || location.hostname === "localhost"; } catch (e) { return true; } };
const ehDono = () => { try { return localStorage.getItem("rm_dono") === "1"; } catch (e) { return false; } };
function visitante() {
  try {
    let v = localStorage.getItem("rm_vid");
    if (!v) { v = (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)); localStorage.setItem("rm_vid", v); }
    return v;
  } catch (e) { return "sem-id"; }
}
export async function registrar(tipo, extra = {}) {
  if (ehRobo() || ehDono()) return;
  try {
    const wx = await import("/js/wix/client.js");
    await wx.wixRequest("/wix-data/v2/items", { method: "POST", body: { dataCollectionId: "ContadorSite", dataItem: { data: {
      title: tipo, visitante: visitante(), pagina: location.pathname, ref: extra.ref || "", corretor: extra.corretor || "" } } } });
  } catch (e) {}
}
/* uma visita por pessoa a cada sessão do navegador */
export function visita() {
  try { if (sessionStorage.getItem("rm_vis")) return; sessionStorage.setItem("rm_vis", "1"); } catch (e) {}
  return registrar("visita");
}
