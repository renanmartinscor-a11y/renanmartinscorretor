import { subscribeMember, getMemberState } from "/js/wix/member-store.js";

const DONO = "renanmartinscor@gmail.com";
const emailDo = (m) => (m?.loginEmail || m?.contact?.emails?.[0] || m?.email || "").toLowerCase();

function ensureButton() {
  let btn = document.getElementById("crmOwnerBtn");
  if (btn) return btn;
  const header = document.querySelector("header.top .wrap");
  if (!header) return null;
  btn = document.createElement("a");
  btn.id = "crmOwnerBtn";
  btn.className = "btn sm";
  btn.href = "https://muse.ai/artifacts";
  btn.target = "_blank";
  btn.rel = "noopener";
  btn.textContent = "CRM";
  btn.setAttribute("aria-label", "Abrir meu CRM");
  btn.style.cssText = "display:none;white-space:nowrap;margin-left:8px;background:#A47A35;border-color:#A47A35";
  const install = document.getElementById("installAppBtn");
  if (install) header.insertBefore(btn, install);
  else header.appendChild(btn);
  return btn;
}

function render(state) {
  const btn = ensureButton();
  if (!btn) return;
  const email = emailDo(state?.member);
  if (email === DONO) {
    try { localStorage.setItem("rm_dono", "1"); } catch (e) {}
    btn.style.display = "inline-flex";
    return;
  }
  if (state?.loggedIn && email && email !== DONO) {
    try { localStorage.removeItem("rm_dono"); } catch (e) {}
    btn.style.display = "none";
    return;
  }
  // No aparelho do dono, a Área do Corretor já marca rm_dono=1 após o login dele.
  let donoLocal = false;
  try { donoLocal = localStorage.getItem("rm_dono") === "1"; } catch (e) {}
  btn.style.display = donoLocal ? "inline-flex" : "none";
}

render(getMemberState());
subscribeMember(render);
