/* Apresentação de imóveis (Renan Martins Corretor)
   Usada na Área do Corretor e na página pública /apresentacao/ (link compartilhado).
   Só usa dados que já estão no site: /data/corretores.json e /data/apresentacao.json. */

const brl = (v) => (v == null || isNaN(v) ? "—" : Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }));
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const mesAno = (e) => (e && /^\d{4}-\d{2}/.test(e) ? e.slice(5, 7) + "/" + e.slice(0, 4) : e || "");
const m2 = (a) => Number(a).toLocaleString("pt-BR");
export const util = { brl, esc, mesAno };
/* Dados do dono da plataforma: aparecem nas apresentações feitas na Área do Corretor (antes de compartilhar). */
export const DONO = { nome: "Renan Martins", creci: "77906F", wpp: "(47) 99201-1013" };

/* ---------------- dados ---------------- */
let CACHE = null;
export async function carregar() {
  if (CACHE) return CACHE;
  const [d, ap] = await Promise.all([
    fetch("/data/corretores.json", { cache: "no-store" }).then((r) => r.json()),
    fetch("/data/apresentacao.json", { cache: "no-store" }).then((r) => r.json()),
  ]);
  const extra = Object.fromEntries(ap.emps.map((e) => [e.id, e]));
  d.emps.forEach((e) => {
    e._units = d.units.filter((u) => u.emp === e.id);
    e._min = e._units.length ? Math.min(...e._units.map((u) => u.valor).filter((v) => v > 0)) : e.aPartir || 0;
  });
  const itens = d.emps.map((e) => ({ k: "e", id: e.id, nome: e.nome, sub: `${e.incorp} · ${e.bairro}, ${e.cidade}`, capa: extra[e.id]?.fotos?.[0] || "",
      preco: e._min ? "a partir de " + brl(e._min) : "valores sob consulta", e, x: extra[e.id] || {} }))
    .concat(ap.venda.map((v) => ({ k: "v", id: v.id, nome: v.nome, sub: [v.tipo, v.local].filter(Boolean).join(" · "), capa: v.fotos[0] || "",
      preco: v.valor >= 10000 ? brl(v.valor) : "valor a consultar", v })));
  CACHE = { dados: d, itens };
  return CACHE;
}

/* ---------------- slides ---------------- */
const bg = (u) => `style="background-image:url('${esc(u)}')"`;
const lista = (a) => `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
/* link da maquete 3D automática para qualquer planta do site */
export function link3D(url, area, titulo) {
  const m = String(url || "").match(/ad50e8_[0-9a-f]{32}~mv2\.\w+/);
  return m ? `/3d/?p=${encodeURIComponent(m[0])}${area ? "&a=" + area : ""}&t=${encodeURIComponent(titulo || "")}` : "#";
}
const faceMar = (u) => !!(u.mar || /leste/i.test(u.pos || ""));
function entregaTxt(e) {
  if (e.entrega && /^\d{4}-\d{2}/.test(e.entrega)) {
    const d = new Date(), [ay, am] = e.entrega.split("-").map(Number);
    const n = (ay - d.getFullYear()) * 12 + (am - (d.getMonth() + 1));
    const nt = e.id === "ouro-preto" ? " (Bloco 1; Bloco 2 em 12/2028)" : "";
    return n > 0 ? `Entrega ${mesAno(e.entrega)}${nt} · faltam ${n} meses` : `Entrega ${mesAno(e.entrega)}${nt}`;
  }
  return e.pronto ? "Pronto para morar" : "";
}
function slideContato(perfil) {
  const p = perfil || {};
  const num = String(p.wpp || "").replace(/\D/g, "");
  const wa = num ? "https://wa.me/" + (num.length <= 11 ? "55" + num : num) : "";
  return `<section class="sl" data-sec="Contato"><div class="k">Fale comigo</div><h1>${esc(p.nome || "")}</h1>
    ${p.wpp ? `<p class="big">WhatsApp ${esc(p.wpp)}</p>` : ""}${p.creci ? `<p>CRECI ${esc(p.creci)}</p>` : ""}
    ${wa ? `<p><a class="rmA-wa" href="${wa}" target="_blank" rel="noopener">Chamar no WhatsApp</a></p>` : ""}
    <p class="aviso">Valores e condições podem mudar sem aviso prévio. Imagens ilustrativas. Simulações sem valor de contrato.</p>
    <div class="cred"><img src="/logo/logo-rm.png" alt=""><span>Apresentação feita na plataforma <b>Renan Martins · Corretor de Imóveis</b><br><a href="https://renanmartinscorretor.com.br" target="_blank" rel="noopener">renanmartinscorretor.com.br</a></span></div></section>`;
}
function slidesFluxos(u, titulo) {
  return (u.fluxos || []).map((f, k) => {
    const tot = f.linhas.reduce((s, l) => s + l[1] * l[2], 0);
    return `<section class="sl" ${k ? "" : 'data-sec="Pagamento"'}><div class="k">${esc(titulo)}</div><h2>${esc(f.nome)}</h2>
      <table class="fx">${f.linhas.map(([r, q, v, d]) => `<tr><td>${esc(r)}${d && !/^#/.test(d) ? " · " + esc(d) : ""}</td><td class="v">${q > 1 ? q + "x de " + brl(v) : brl(v)}</td><td class="v">${brl(q * v)}</td></tr>`).join("")}
      <tr><td><b>Total</b></td><td></td><td class="v"><b>${brl(tot)}</b></td></tr></table>
      <p class="aviso">Valores e condições podem mudar sem aviso prévio.</p></section>`;
  });
}
/* Galeria de fotos: todas as fotos num slide só; tocar abre a foto grande */
function slidesFotos(fotos, S, titulo) {
  const L = fotos;
  if (L.length < 2) return;
  S.push(`<section class="sl grade" data-sec="Fotos"><div class="k">${esc(titulo)} · ${L.length} foto${L.length > 1 ? "s" : ""} <span class="dica">toque na foto para ampliar</span></div>
    <div class="gr${L.length < 3 ? " n" + L.length : ""}">${L.map((f, k) => `<button type="button" class="gi" data-foto="${k}" style="background-image:url('${esc(f)}')" aria-label="Ampliar foto ${k + 1}"></button>`).join("")}</div></section>`);
}
/* ---------------- localização: mapa + pontos de interesse próximos ----------------
   Dados: campo "pois" de /data/apresentacao.json ({praia_m, pois:[{catLabel, nome, m}]},
   levantados do OpenStreetMap) e o endereço do cadastro (corretores.json p/ empreendimentos,
   campo endereco/local p/ imóveis avulsos). Não há lat/lon nos dados: o mapa é o embed do
   Google Maps pela query do endereço (funciona sem chave de API). */
const fmtDist = (m) => (m == null ? "" : m < 1000 ? "± " + Math.round(m / 10) * 10 + " m" : "± " + (m / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " km");
/* endereços de mapa conferidos para os empreendimentos cujo cadastro está "a confirmar" ou genérico demais
   (mesmas queries usadas no detalhe do site) */
const MAPQ_APRES = {
  bossa: "Rua 960 Mariana Michels Borges, 233, Itapema do Norte, Itapoá - SC",
  infinity: "Rua 771 Otávio Cipriano, 183, Itapema do Norte, Itapoá - SC",
  viamare: "Rua 450 Avelino Antônio Vieira, 1629, Barra do Saí, Itapoá - SC",
  lithos: "Rua Lindóia, 280, Itapema do Norte, Itapoá - SC",
  miramont: "Rua 971 Garoupas, Itapoá - SC",
  "terra-e-mar": "Av. Beira Mar 03, 1604, Itapoá - SC",
  "di-trevi": "Rua 620 João Luiz Armacollo, 254, Itapema do Norte, Itapoá - SC",
  "dona-alzira": "Rua 1050 Abrahão Bittencourt Neto, 404, Paese, Itapoá - SC",
  "ouro-preto": "Rua Raquel de Queiroz, 196, Itapoá - SC",
  bali: "Rua 1800, 1010, Continental, Itapoá - SC",
};
const endValido = (end) => !!end && !/a confirmar/i.test(end);
function queryMapaEmp(e) {
  if (MAPQ_APRES[e.id]) return MAPQ_APRES[e.id];
  if (endValido(e.endereco)) return e.endereco.split("·")[0].trim() + ", " + e.bairro + ", " + e.cidade + " - SC";
  return e.nome + ", " + e.bairro + ", " + e.cidade + " - SC";
}
function queryMapaVenda(v) {
  if (v.endereco) return v.endereco.trim() + (v.local ? ", " + v.local : "") + " - SC";
  /* sem endereço, mas com pontos levantados: unidade dentro de empreendimento conhecido —
     busca pelo nome + local. Sem endereço E sem pontos: sem mapa (não cria o slide). */
  const temPois = v.pois && ((v.pois.pois || []).length || v.pois.praia_m);
  if (!temPois) return "";
  const nome = String(v.nome || "").split("|")[0].trim();
  return nome && v.local ? nome + ", " + v.local + " - SC" : "";
}
function poisDe(i) {
  const P = i.k === "v" ? i.v.pois : i.x && i.x.pois;
  return P && ((P.pois || []).length || P.praia_m) ? P : null;
}
function poisHTMLApres(P, nome) {
  const itens = [];
  if (P.praia_m) itens.push({ catLabel: "Praia", nome: "Praia e calçadão", m: P.praia_m });
  (P.pois || []).forEach((p) => itens.push(p));
  itens.sort((a, b) => a.m - b.m);
  return `<div class="poisbox"><p class="lead" style="margin-top:6px">Pontos de interesse próximos · tudo pertinho de ${esc(nome)}:</p>
    <ul class="poislist">${itens.slice(0, 12).map((p) => `<li><span class="poicat">${esc(p.catLabel)}</span><span class="poinome">${esc(p.nome)}</span><b class="poidist">${fmtDist(p.m)}</b></li>`).join("")}</ul>
    <p class="aviso" style="margin-top:10px">Distâncias aproximadas em linha reta, a partir do endereço do imóvel. Fonte: OpenStreetMap.</p></div>`;
}
/* Empilha o slide "Localização" quando há pontos de interesse OU endereço/mapa utilizável. */
function pushLocalizacao(S, i, nome, query, endTxt) {
  const P = poisDe(i);
  if (!P && !query) return;
  const mapa = query ? `<div class="mapa"><iframe title="Mapa da localização de ${esc(nome)}" src="https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
    <p style="margin-top:10px"><a class="b3d" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}" target="_blank" rel="noopener">Abrir no Google Maps</a></p>` : "";
  S.push(`<section class="sl loc" data-sec="Localização"><div class="k">Localização</div><h2>Onde fica</h2>
    ${endTxt ? `<p>${esc(endTxt)}</p>` : ""}${mapa}${P ? poisHTMLApres(P, nome) : ""}</section>`);
}
/* Slide "Vistas por andar" (só Infinity) — NATIVO da apresentação (29/12/2026,
   pedido do Renan): as imagens de drone de cada pavimento/direção são servidas
   do próprio domínio (/vistas-infinity/, geradas pelo tools/gerar-paginas.js a
   partir de tools/vistas-infinity.json) e a navegação roda dentro do slide:
   botões de andar (▲▼) e de direção, deslize no palco e, com o slide ativo,
   ↑↓ troca o pavimento e ←→ muda a direção. Grade idêntica à fonte original:
   pavimentos 3–14; Leste em todos; Oeste falta no 5º e no 6º; Nordeste falta
   no 3º e no 4º. */
const V_PISOS = [{ n: 3, h: "8,00" }, { n: 4, h: "9,60" }, { n: 5, h: "14,50" }, { n: 6, h: "17,75" }, { n: 7, h: "21,00" }, { n: 8, h: "24,25" }, { n: 9, h: "27,50" }, { n: 10, h: "30,75" }, { n: 11, h: "34,00" }, { n: 12, h: "37,25" }, { n: 13, h: "40,50" }, { n: 14, h: "43,75" }];
const V_DIRS = [{ k: "oeste", label: "Oeste", sub: "Serra do Mar e cidade" }, { k: "norte", label: "Norte", sub: "Orla norte" }, { k: "nordeste", label: "Nordeste", sub: "Mar aberto e costão" }, { k: "leste", label: "Leste", sub: "Mar aberto" }];
const V_PH = { 3: { oeste: 283, norte: 12, leste: 100 }, 4: { oeste: 284, norte: 13, leste: 98 }, 5: { norte: 345, nordeste: 31, leste: 101 }, 6: { norte: 345, nordeste: 34, leste: 100 }, 7: { oeste: 281, norte: 349, nordeste: 36, leste: 99 }, 8: { oeste: 280, norte: 347, nordeste: 31, leste: 97 }, 9: { oeste: 280, norte: 350, nordeste: 40, leste: 100 }, 10: { oeste: 280, norte: 347, nordeste: 40, leste: 100 }, 11: { oeste: 280, norte: 349, nordeste: 40, leste: 98 }, 12: { oeste: 279, norte: 343, nordeste: 38, leste: 98 }, 13: { oeste: 279, norte: 349, nordeste: 41, leste: 99 }, 14: { oeste: 282, norte: 350, nordeste: 35, leste: 99 } };
const V_OBS = { 3: "garden e lazer", 13: "duplex · piso inferior", 14: "duplex · piso superior e terraço" };
const V_NOME = { 13: "Cobertura", 14: "Mirante da cobertura" };
const vFile = (f, d) => "/vistas-infinity/p" + String(f).padStart(2, "0") + "-" + d + ".jpg";
const vDirOf = (k) => V_DIRS.find((d) => d.k === k);
const vHOf = (n) => (V_PISOS.find((p) => p.n === n) || {}).h || "";
function vAptos(f) {
  if (f === 3) return "Apto 101";
  const b = (f >= 13 ? 11 : f - 2) * 100;
  const fmt = (v) => { const s = String(v); return s.length > 3 ? s.slice(0, -3) + "." + s.slice(-3) : s; };
  return "Aptos " + fmt(b + 1) + " e " + fmt(b + 2);
}
function pushVistas(S, e) {
  if (!e || e.id !== "infinity") return;
  S.push(`<section class="sl loc vistas" data-sec="Vistas" data-vistas="1"><div class="k">Vistas por andar · ${esc(e.nome)}</div><h2>A vista de cada pavimento</h2>
    <p>Imagens feitas com drone na altura exata de cada andar. Use os botões de <b>andar</b> e <b>direção</b>, deslize sobre a foto ou, no teclado, <b>↑ ↓</b> troca o pavimento e <b>← →</b> muda a direção — Vista Leste em todos os pavimentos.</p>
    <div class="vistabox">
      <div class="vstage"><img class="vimg on" alt=""><img class="vimg" alt=""><button type="button" class="vzoom" aria-label="Ampliar a vista">⛶</button></div>
      <div class="vcap"><div class="vcapbig"></div><div class="vcapmeta"></div></div>
      <div class="vctrl">
        <div class="vandar"><button type="button" class="vb vdown" aria-label="Descer um pavimento">▼</button><span class="vfloor"></span><button type="button" class="vb vup" aria-label="Subir um pavimento">▲</button></div>
        <div class="vdirs">${V_DIRS.map((d) => `<button type="button" class="vb vdir" data-dir="${d.k}">${d.label}<span></span></button>`).join("")}</div>
      </div>
      <p class="vnote" hidden></p>
    </div>
    <p class="aviso">Fotos de drone na altura de cada pavimento, fornecidas pela incorporadora. Toque na foto para ampliar.</p></section>`);
}
/* Controlador do slide de vistas: um por seção renderizada. */
function initVistas(sec) {
  if (!sec || sec._vInit) return; sec._vInit = true;
  const st = { floor: 14, dir: "leste", wanted: "leste" };
  const imgs = [...sec.querySelectorAll(".vimg")];
  let front = imgs[0], back = imgs[1];
  const capBig = sec.querySelector(".vcapbig"), capMeta = sec.querySelector(".vcapmeta"),
    floorEl = sec.querySelector(".vfloor"), noteEl = sec.querySelector(".vnote"),
    upB = sec.querySelector(".vup"), downB = sec.querySelector(".vdown");
  let noteTimer = null;
  function preload() {
    const f = st.floor, d = st.dir, list = [];
    [f - 1, f + 1].forEach((n) => { if (V_PH[n] && V_PH[n][d] != null) list.push(vFile(n, d)); });
    V_DIRS.forEach((x) => { if (V_PH[f][x.k] != null) list.push(vFile(f, x.k)); });
    list.forEach((s) => { const i = new Image(); i.src = s; });
  }
  function render(note) {
    const f = st.floor, d = st.dir, deg = V_PH[f][d], dd = vDirOf(d);
    const src = vFile(f, d);
    if (front.getAttribute("src") !== src) {
      const el = back;
      const swap = () => { el.onload = null; if (el !== back || el.getAttribute("src") !== src) return; back.classList.add("on"); front.classList.remove("on"); const t = front; front = back; back = t; };
      el.onload = swap; el.alt = "Vista " + dd.label + " do " + f + "º pavimento do Infinity"; el.src = src;
      if (el.complete && el.naturalWidth) swap();
    }
    capBig.innerHTML = esc(V_NOME[f] || f + "º pavimento") + " · <b>" + esc(dd.label) + "</b>";
    capMeta.textContent = (V_NOME[f] ? f + "º pavimento  ·  " : "") + vAptos(f) + (V_OBS[f] ? " (" + V_OBS[f] + ")" : "") + "  ·  " + vHOf(f) + " m de altura  ·  rumo " + deg + "°";
    floorEl.textContent = f + "º pavimento";
    upB.disabled = f >= 14; downB.disabled = f <= 3;
    sec.querySelectorAll(".vdir").forEach((b) => {
      const k = b.dataset.dir, has = V_PH[f][k] != null;
      b.disabled = !has; b.setAttribute("aria-pressed", String(k === d));
      b.querySelector("span").textContent = has ? " " + V_PH[f][k] + "°" : " · sem foto";
    });
    clearTimeout(noteTimer);
    if (note) { noteEl.textContent = note; noteEl.hidden = false; noteTimer = setTimeout(() => { noteEl.hidden = true; }, 3200); }
    else noteEl.hidden = true;
    preload();
  }
  function setFloor(n) {
    if (!V_PH[n]) return;
    st.floor = n;
    const avail = V_PH[n];
    let note = "";
    if (avail[st.wanted] != null) st.dir = st.wanted;
    else if (avail[st.dir] == null) {
      const order = { oeste: ["norte", "nordeste", "leste"], norte: ["nordeste", "oeste", "leste"], nordeste: ["norte", "leste", "oeste"], leste: ["nordeste", "norte", "oeste"] }[st.wanted];
      for (const k of order) if (avail[k] != null) { st.dir = k; break; }
    }
    if (st.dir !== st.wanted) note = "Sem foto " + vDirOf(st.wanted).label + " no " + n + "º pavimento";
    render(note);
  }
  function setDir(k) { if (V_PH[st.floor][k] == null) return; st.wanted = k; st.dir = k; render(""); }
  function dirStep(delta) {
    const ks = V_DIRS.map((x) => x.k).filter((k) => V_PH[st.floor][k] != null);
    const j = ks.indexOf(st.dir) + delta;
    if (j >= 0 && j < ks.length) setDir(ks[j]);
  }
  upB.onclick = () => setFloor(st.floor + 1);
  downB.onclick = () => setFloor(st.floor - 1);
  sec.querySelectorAll(".vdir").forEach((b) => (b.onclick = () => setDir(b.dataset.dir)));
  sec.querySelector(".vzoom").onclick = () => zmAbrir([vFile(st.floor, st.dir)], 0);
  sec._vKey = (key) => {
    if (key === "ArrowUp") { setFloor(st.floor + 1); return true; }
    if (key === "ArrowDown") { setFloor(st.floor - 1); return true; }
    if (key === "ArrowRight") { dirStep(1); return true; }
    if (key === "ArrowLeft") { dirStep(-1); return true; }
    return false;
  };
  sec._vSwipe = (dx, dy) => {
    if (Math.abs(dx) > Math.abs(dy)) dirStep(dx < 0 ? 1 : -1);
    else setFloor(st.floor + (dy < 0 ? 1 : -1));
  };
  render("");
}
function slidesEmpBase(i, S) {
  const e = i.e, x = i.x, fotos = x.fotos || [];
  if (x.resumo || (x.ficha || []).length)
    S.push(`<section class="sl" data-sec="Empreendimento"><div class="k">O empreendimento</div><h2>${esc(e.nome)}</h2>${x.resumo ? `<p>${esc(x.resumo)}</p>` : ""}
      ${(x.ficha || []).length ? `<table>${x.ficha.map(([a, b]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td></tr>`).join("")}</table>` : ""}</section>`);
  slidesFotos(fotos, S, "Fotos · " + e.nome);
  if ((x.plantas || []).length) S.push(`<section class="sl grade" data-sec="Plantas"><div class="k">Plantas · ${esc(e.nome)} <span class="dica">toque na planta para ampliar</span></div>
    <div class="gr pls">${x.plantas.map(([u, l], k) => `<div class="gpw"><button type="button" class="gp" data-pl="${k}" aria-label="Ampliar ${esc(l)}"><img src="${esc(u)}" alt="${esc(l)}" loading="lazy"><span>${esc(l)}</span></button>${(/Pavimento|Implanta/i.test(l) || link3D(u, 0, "") === "#") ? "" : `<a class="b3d" href="${esc(link3D(u, 0, e.nome + " · " + l))}" target="_blank" rel="noopener">🧊 Ver em 3D</a>`}</div>`).join("")}</div>
    <p class="aviso">Plantas humanizadas ilustrativas fornecidas pela construtora; móveis e acabamentos são sugestões de decoração.</p></section>`);
  if ((x.lazer || []).length) S.push(`<section class="sl" data-sec="Lazer"><div class="k">Lazer</div><h2>Lazer completo</h2>${lista(x.lazer)}</section>`);
  if ((x.dif || []).length) S.push(`<section class="sl"><div class="k">Diferenciais</div><h2>Diferenciais</h2>${lista(x.dif)}</section>`);
}
export function slides(i, unitId, perfil) {
  const S = [];
  if (i.k === "v") {
    const v = i.v;
    S.push(`<section class="sl capa" data-sec="Início" ${bg(v.fotos[0] || "")}><span class="marca">Renan Martins · Corretor de Imóveis</span><div class="cx"><div class="k">${esc(v.tipo)}</div><h1>${esc(v.nome)}</h1>
      <p>${esc(v.local)}</p><p class="big">${esc(i.preco)}</p></div></section>`);
    if (v.info.length) S.push(`<section class="sl" data-sec="Ficha"><div class="k">O imóvel</div><h2>${esc(v.nome)}</h2><table>${v.info.map(([a, b]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td></tr>`).join("")}</table>
      ${v.comodidades.length ? `<p style="margin-top:14px">${v.comodidades.map(esc).join(" · ")}</p>` : ""}</section>`);
    slidesFotos(v.fotos, S, "Fotos · " + v.nome);
    if (v.descricao) S.push(`<section class="sl" data-sec="Descrição"><div class="k">Descrição</div><h2>${esc(v.nome)}</h2><p style="white-space:pre-line;font-size:clamp(15px,1.5vw,18px)">${esc(v.descricao)}</p></section>`);
    pushLocalizacao(S, i, v.nome, queryMapaVenda(v), v.endereco ? v.endereco + (v.local ? " · " + v.local : "") : v.local || "");
    S.push(slideContato(perfil));
    return S;
  }
  const e = i.e, x = i.x, fotos = x.fotos || [], ent = entregaTxt(e);
  const u = unitId ? e._units.find((z) => z.id === unitId) : null;
  if (u) {
    const ent = u.entrega ? entregaTxt({ entrega: u.entrega }) : entregaTxt(e);
    /* apresentação da unidade */
    S.push(`<section class="sl capa" data-sec="Início" ${bg(fotos[0] || "")}><span class="marca">Renan Martins · Corretor de Imóveis</span><div class="cx"><div class="k">${esc(e.nome)} · ${esc(e.incorp)}</div>
      <h1>Unidade ${esc(u.un)}</h1><p>${esc(u.quartos)}${u.area ? " · " + m2(u.area) + " m²" : ""}${faceMar(u) ? " · face mar" : ""}</p>
      <p class="big">${brl(u.valor)}${ent ? ` <span style="font-size:.5em;color:#fff">· ${esc(ent)}</span>` : ""}</p></div></section>`);
    S.push(`<section class="sl uni" data-sec="Unidade"><div class="k">Unidade ${esc(u.un)} · dados${u.planta ? " e planta" : ""}</div><div class="ucols${u.planta ? "" : " so"}"><div class="udados"><h2>Unidade ${esc(u.un)}</h2><table>
      <tr><td><b>Empreendimento</b></td><td>${esc(e.nome)} · ${esc(e.incorp)}</td></tr>
      <tr><td><b>Tipologia</b></td><td>${esc(u.quartos)}</td></tr>
      ${u.area ? `<tr><td><b>Área privativa</b></td><td>${m2(u.area)} m²</td></tr>` : ""}
      ${u.vaga ? `<tr><td><b>Vaga</b></td><td>${esc(u.vaga)}</td></tr>` : ""}
      ${u.pos ? `<tr><td><b>Posição</b></td><td>${esc(u.pos)}${faceMar(u) ? " · face mar" : ""}</td></tr>` : ""}
      <tr><td><b>Localização</b></td><td>${esc(e.endereco || e.bairro + ", " + e.cidade)}</td></tr>
      ${ent ? `<tr><td><b>Entrega</b></td><td>${esc(ent)}</td></tr>` : ""}
      <tr><td><b>Valor</b></td><td><b>${brl(u.valor)}</b></td></tr></table>
      <p class="aviso">${esc(e.tabela)}${e.correcao ? " · " + esc(e.correcao) : ""} · Valores podem mudar sem aviso prévio.</p></div>
      ${u.planta ? `<div class="uplanta"><button type="button" class="pimg" data-planta="${esc(u.planta.full || u.planta.img)}" aria-label="Ampliar planta"><img src="${esc(u.planta.img)}" alt="Planta da unidade ${esc(u.un)}" loading="lazy"></button><p class="aviso">Planta${u.planta.legenda ? " · " + esc(u.planta.legenda) : ""} · imagem ilustrativa · toque para ampliar</p>${link3D(u.planta.full || u.planta.img, u.area, "") === "#" ? "" : `<a class="b3d" href="${esc(link3D(u.planta.full || u.planta.img, u.area, e.nome + " · unidade " + u.un))}" target="_blank" rel="noopener">🧊 Ver maquete 3D e andar por dentro</a>`}</div>` : ""}</div></section>`);
    S.push(...slidesFluxos(u, `Pagamento · unidade ${u.un} (${brl(u.valor)})`));
    slidesEmpBase(i, S);
    pushLocalizacao(S, i, e.nome, queryMapaEmp(e), endValido(e.endereco) ? e.endereco : e.bairro + ", " + e.cidade);
    pushVistas(S, e);
    S.push(slideContato(perfil));
    return S;
  }
  /* apresentação geral */
  S.push(`<section class="sl capa" data-sec="Início" ${bg(fotos[0] || "")}><span class="marca">Renan Martins · Corretor de Imóveis</span><div class="cx"><div class="k">${esc(e.incorp)} · ${esc(e.status)}</div><h1>${esc(e.nome)}</h1>
    <p>${esc(e.endereco || e.bairro + ", " + e.cidade)}</p><p class="big">${esc(i.preco)}${ent ? ` <span style="font-size:.55em;color:#fff">· ${esc(ent)}</span>` : ""}</p></div></section>`);
  slidesEmpBase(i, S);
  pushLocalizacao(S, i, e.nome, queryMapaEmp(e), endValido(e.endereco) ? e.endereco : e.bairro + ", " + e.cidade);
  pushVistas(S, e);
  if (e._units.length) {
    const g = {}; e._units.forEach((z) => { (g[z.quartos] ||= []).push(z); });
    /* Infinity: unidades listadas uma a uma, com o valor de cada uma (tabela dez/2026). */
    const linhas = (e.id === "infinity" || e.id === "bali")
      ? e._units.slice().sort((a, b) => parseInt(a.un, 10) - parseInt(b.un, 10)).map((z) => `<tr><td><b>Apto ${esc(z.un)}</b></td><td>${esc(z.pos || "")}</td><td>${z.area ? m2(z.area) + " m²" : ""}</td><td class="v">${brl(z.valor)}</td></tr>`).join("")
      : Object.keys(g).sort().map((k) => { const v = g[k].map((z) => z.valor), a = g[k].map((z) => z.area).filter(Boolean);
      return `<tr><td>${esc(k)}</td><td>${a.length ? m2(Math.min(...a)) + (Math.max(...a) > Math.min(...a) ? " a " + m2(Math.max(...a)) : "") + " m²" : ""}</td><td class="v">${g[k].length} disp.</td><td class="v">a partir de ${brl(Math.min(...v))}</td></tr>`; }).join("");
    S.push(`<section class="sl" data-sec="Valores"><div class="k">Unidades e valores</div><h2>Opções disponíveis</h2><table class="vl">${linhas}</table><p class="aviso">${esc(e.tabela)} · Valores podem mudar sem aviso prévio.</p></section>`);
    const m = e._units.slice().sort((a, b) => a.valor - b.valor)[0];
    S.push(...slidesFluxos(m, `Exemplo de pagamento · unidade ${m.un} (${brl(m.valor)}) · menor valor disponível`));
  } else if ((x.condicoes || []).length) S.push(`<section class="sl" data-sec="Pagamento"><div class="k">Condições</div><h2>Condições de pagamento</h2>${lista(x.condicoes)}</section>`);
  S.push(slideContato(perfil));
  return S;
}

/* ---------------- link para compartilhar ---------------- */
export function linkCompartilhar(i, unitId, perfil) {
  const q = new URLSearchParams({ i: i.id });
  if (unitId) q.set("u", unitId);
  const p = perfil || {};
  if (p.nome) q.set("n", p.nome); if (p.creci) q.set("c", p.creci); if (p.wpp) q.set("w", p.wpp);
  q.delete("i");
  const r = q.toString();
  return location.origin + "/apresentacao/" + encodeURIComponent(i.id) + "/" + (r ? "?" + r : "");
}
export async function compartilhar(url, titulo) {
  const r = await compartilharLink(url, titulo);
  if (r !== "cancelado") try {
    const q = new URL(url).searchParams;
    import("/js/contador.js").then((m) => m.registrar("compartilhamento", { ref: (q.get("i") || (new URL(url).pathname.match(/\/apresentacao\/([^/]+)/) || [])[1]) + (q.get("u") ? " · " + q.get("u") : ""), corretor: q.get("n") || "" })).catch(() => {});
  } catch (e) {}
  return r;
}
async function compartilharLink(url, titulo) {
  if (navigator.share) { try { await navigator.share({ title: titulo, text: titulo, url }); return "ok"; } catch (e) { if (e && e.name === "AbortError") return "cancelado"; } }
  try { await navigator.clipboard.writeText(url); return "copiado"; } catch (e) {}
  window.prompt("Copie o link da apresentação:", url); return "manual";
}

/* ---------------- baixar apresentação em PDF: cada slide vira uma página, igual à tela ---------------- */
/* Biblioteca html-to-image 1.11.11 (MIT, https://github.com/bubkoo/html-to-image) embutida
   para a captura dos slides não depender de CDN. */
function carregarHtmlToImage() {
  if (!window.htmlToImage) {
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).htmlToImage={})}(this,(function(t){"use strict";function e(t,e,n,r){return new(n||(n=Promise))((function(i,o){function u(t){try{a(r.next(t))}catch(t){o(t)}}function c(t){try{a(r.throw(t))}catch(t){o(t)}}function a(t){var e;t.done?i(t.value):(e=t.value,e instanceof n?e:new n((function(t){t(e)}))).then(u,c)}a((r=r.apply(t,e||[])).next())}))}function n(t,e){var n,r,i,o,u={label:0,sent:function(){if(1&i[0])throw i[1];return i[1]},trys:[],ops:[]};return o={next:c(0),throw:c(1),return:c(2)},"function"==typeof Symbol&&(o[Symbol.iterator]=function(){return this}),o;function c(c){return function(a){return function(c){if(n)throw new TypeError("Generator is already executing.");for(;o&&(o=0,c[0]&&(u=0)),u;)try{if(n=1,r&&(i=2&c[0]?r.return:c[0]?r.throw||((i=r.return)&&i.call(r),0):r.next)&&!(i=i.call(r,c[1])).done)return i;switch(r=0,i&&(c=[2&c[0],i.value]),c[0]){case 0:case 1:i=c;break;case 4:return u.label++,{value:c[1],done:!1};case 5:u.label++,r=c[1],c=[0];continue;case 7:c=u.ops.pop(),u.trys.pop();continue;default:if(!(i=u.trys,(i=i.length>0&&i[i.length-1])||6!==c[0]&&2!==c[0])){u=0;continue}if(3===c[0]&&(!i||c[1]>i[0]&&c[1]<i[3])){u.label=c[1];break}if(6===c[0]&&u.label<i[1]){u.label=i[1],i=c;break}if(i&&u.label<i[2]){u.label=i[2],u.ops.push(c);break}i[2]&&u.ops.pop(),u.trys.pop();continue}c=e.call(t,u)}catch(t){c=[6,t],r=0}finally{n=i=0}if(5&c[0])throw c[1];return{value:c[0]?c[1]:void 0,done:!0}}([c,a])}}}var r,i=(r=0,function(){return r+=1,"u".concat("0000".concat((Math.random()*Math.pow(36,4)<<0).toString(36)).slice(-4)).concat(r)});function o(t){for(var e=[],n=0,r=t.length;n<r;n++)e.push(t[n]);return e}function u(t,e){var n=(t.ownerDocument.defaultView||window).getComputedStyle(t).getPropertyValue(e);return n?parseFloat(n.replace("px","")):0}function c(t,e){void 0===e&&(e={});var n,r,i,o=e.width||(r=u(n=t,"border-left-width"),i=u(n,"border-right-width"),n.clientWidth+r+i),c=e.height||function(t){var e=u(t,"border-top-width"),n=u(t,"border-bottom-width");return t.clientHeight+e+n}(t);return{width:o,height:c}}var a=16384;function s(t,e){return void 0===e&&(e={}),t.toBlob?new Promise((function(n){t.toBlob(n,e.type?e.type:"image/png",e.quality?e.quality:1)})):new Promise((function(n){for(var r=window.atob(t.toDataURL(e.type?e.type:void 0,e.quality?e.quality:void 0).split(",")[1]),i=r.length,o=new Uint8Array(i),u=0;u<i;u+=1)o[u]=r.charCodeAt(u);n(new Blob([o],{type:e.type?e.type:"image/png"}))}))}function l(t){return new Promise((function(e,n){var r=new Image;r.decode=function(){return e(r)},r.onload=function(){return e(r)},r.onerror=n,r.crossOrigin="anonymous",r.decoding="async",r.src=t}))}function f(t){return e(this,void 0,void 0,(function(){return n(this,(function(e){return[2,Promise.resolve().then((function(){return(new XMLSerializer).serializeToString(t)})).then(encodeURIComponent).then((function(t){return"data:image/svg+xml;charset=utf-8,".concat(t)}))]}))}))}function h(t,r,i){return e(this,void 0,void 0,(function(){var e,o,u;return n(this,(function(n){return e="http://www.w3.org/2000/svg",o=document.createElementNS(e,"svg"),u=document.createElementNS(e,"foreignObject"),o.setAttribute("width","".concat(r)),o.setAttribute("height","".concat(i)),o.setAttribute("viewBox","0 0 ".concat(r," ").concat(i)),u.setAttribute("width","100%"),u.setAttribute("height","100%"),u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("externalResourcesRequired","true"),o.appendChild(u),u.appendChild(t),[2,f(o)]}))}))}var d=function(t,e){if(t instanceof e)return!0;var n=Object.getPrototypeOf(t);return null!==n&&(n.constructor.name===e.name||d(n,e))};function v(t,e,n){var r=".".concat(t,":").concat(e),i=n.cssText?function(t){var e=t.getPropertyValue("content");return"".concat(t.cssText," content: '").concat(e.replace(/'|"/g,""),"';")}(n):function(t){return o(t).map((function(e){var n=t.getPropertyValue(e),r=t.getPropertyPriority(e);return"".concat(e,": ").concat(n).concat(r?" !important":"",";")})).join(" ")}(n);return document.createTextNode("".concat(r,"{").concat(i,"}"))}function p(t,e,n){var r=window.getComputedStyle(t,n),o=r.getPropertyValue("content");if(""!==o&&"none"!==o){var u=i();try{e.className="".concat(e.className," ").concat(u)}catch(t){return}var c=document.createElement("style");c.appendChild(v(u,n,r)),e.appendChild(c)}}var g="application/font-woff",m="image/jpeg",w={woff:g,woff2:g,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:m,jpeg:m,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function b(t){var e=function(t){var e=/\.([^./]*?)$/g.exec(t);return e?e[1]:""}(t).toLowerCase();return w[e]||""}function y(t){return-1!==t.search(/^(data:)/)}function x(t,e){return"data:".concat(e,";base64,").concat(t)}function S(t,r,i){return e(this,void 0,void 0,(function(){var e,o;return n(this,(function(n){switch(n.label){case 0:return[4,fetch(t,r)];case 1:if(404===(e=n.sent()).status)throw new Error('Resource "'.concat(e.url,'" not found'));return[4,e.blob()];case 2:return o=n.sent(),[2,new Promise((function(t,n){var r=new FileReader;r.onerror=n,r.onloadend=function(){try{t(i({res:e,result:r.result}))}catch(t){n(t)}},r.readAsDataURL(o)}))]}}))}))}var E={};function C(t,r,i){return e(this,void 0,void 0,(function(){var e,o,u,c,a;return n(this,(function(n){switch(n.label){case 0:if(e=function(t,e,n){var r=t.replace(/\?.*/,"");return n&&(r=t),/ttf|otf|eot|woff2?/i.test(r)&&(r=r.replace(/.*\//,"")),e?"[".concat(e,"]").concat(r):r}(t,r,i.includeQueryParams),null!=E[e])return[2,E[e]];i.cacheBust&&(t+=(/\?/.test(t)?"&":"?")+(new Date).getTime()),n.label=1;case 1:return n.trys.push([1,3,,4]),[4,S(t,i.fetchRequestInit,(function(t){var e=t.res,n=t.result;return r||(r=e.headers.get("Content-Type")||""),function(t){return t.split(/,/)[1]}(n)}))];case 2:return u=n.sent(),o=x(u,r),[3,4];case 3:return c=n.sent(),o=i.imagePlaceholder||"",a="Failed to fetch resource: ".concat(t),c&&(a="string"==typeof c?c:c.message),a&&console.warn(a),[3,4];case 4:return E[e]=o,[2,o]}}))}))}function P(t){return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){return"data:,"===(e=t.toDataURL())?[2,t.cloneNode(!1)]:[2,l(e)]}))}))}function R(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return t.currentSrc?(e=document.createElement("canvas"),i=e.getContext("2d"),e.width=t.clientWidth,e.height=t.clientHeight,null==i||i.drawImage(t,0,0,e.width,e.height),[2,l(e.toDataURL())]):(o=t.poster,u=b(o),[4,C(o,u,r)]);case 1:return[2,l(n.sent())]}}))}))}function T(t){var r;return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return e.trys.push([0,3,,4]),(null===(r=null==t?void 0:t.contentDocument)||void 0===r?void 0:r.body)?[4,L(t.contentDocument.body,{},!0)]:[3,2];case 1:return[2,e.sent()];case 2:return[3,4];case 3:return e.sent(),[3,4];case 4:return[2,t.cloneNode(!1)]}}))}))}function A(t,e){return d(e,Element)&&(function(t,e){var n=e.style;if(n){var r=window.getComputedStyle(t);r.cssText?(n.cssText=r.cssText,n.transformOrigin=r.transformOrigin):o(r).forEach((function(i){var o=r.getPropertyValue(i);if("font-size"===i&&o.endsWith("px")){var u=Math.floor(parseFloat(o.substring(0,o.length-2)))-.1;o="".concat(u,"px")}d(t,HTMLIFrameElement)&&"display"===i&&"inline"===o&&(o="block"),"d"===i&&e.getAttribute("d")&&(o="path(".concat(e.getAttribute("d"),")")),n.setProperty(i,o,r.getPropertyPriority(i))}))}}(t,e),function(t,e){p(t,e,":before"),p(t,e,":after")}(t,e),function(t,e){d(t,HTMLTextAreaElement)&&(e.innerHTML=t.value),d(t,HTMLInputElement)&&e.setAttribute("value",t.value)}(t,e),function(t,e){if(d(t,HTMLSelectElement)){var n=e,r=Array.from(n.children).find((function(e){return t.value===e.getAttribute("value")}));r&&r.setAttribute("selected","")}}(t,e)),e}function L(t,r,i){return e(this,void 0,void 0,(function(){return n(this,(function(u){return i||!r.filter||r.filter(t)?[2,Promise.resolve(t).then((function(t){return function(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){return d(t,HTMLCanvasElement)?[2,P(t)]:d(t,HTMLVideoElement)?[2,R(t,r)]:d(t,HTMLIFrameElement)?[2,T(t)]:[2,t.cloneNode(!1)]}))}))}(t,r)})).then((function(i){return function(t,r,i){var u,c;return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){switch(n.label){case 0:return e=[],0===(e=null!=(a=t).tagName&&"SLOT"===a.tagName.toUpperCase()&&t.assignedNodes?o(t.assignedNodes()):d(t,HTMLIFrameElement)&&(null===(u=t.contentDocument)||void 0===u?void 0:u.body)?o(t.contentDocument.body.childNodes):o((null!==(c=t.shadowRoot)&&void 0!==c?c:t).childNodes)).length||d(t,HTMLVideoElement)?[2,r]:[4,e.reduce((function(t,e){return t.then((function(){return L(e,i)})).then((function(t){t&&r.appendChild(t)}))}),Promise.resolve())];case 1:return n.sent(),[2,r]}var a}))}))}(t,i,r)})).then((function(e){return A(t,e)})).then((function(t){return function(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u,c,a,s,l,f,h,d,v,p;return n(this,(function(n){switch(n.label){case 0:if(0===(e=t.querySelectorAll?t.querySelectorAll("use"):[]).length)return[2,t];i={},p=0,n.label=1;case 1:return p<e.length?(o=e[p],(u=o.getAttribute("xlink:href"))?(c=t.querySelector(u),a=document.querySelector(u),c||!a||i[u]?[3,3]:(s=i,l=u,[4,L(a,r,!0)])):[3,3]):[3,4];case 2:s[l]=n.sent(),n.label=3;case 3:return p++,[3,1];case 4:if((f=Object.values(i)).length){for(h="http://www.w3.org/1999/xhtml",(d=document.createElementNS(h,"svg")).setAttribute("xmlns",h),d.style.position="absolute",d.style.width="0",d.style.height="0",d.style.overflow="hidden",d.style.display="none",v=document.createElementNS(h,"defs"),d.appendChild(v),p=0;p<f.length;p++)v.appendChild(f[p]);t.appendChild(d)}return[2,t]}}))}))}(t,r)}))]:[2,null]}))}))}var N=/url\((['"]?)([^'"]+?)\1\)/g,k=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,I=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function D(t,r,i,o,u){return e(this,void 0,void 0,(function(){var e,c,a,s;return n(this,(function(n){switch(n.label){case 0:return n.trys.push([0,5,,6]),e=i?function(t,e){if(t.match(/^[a-z]+:\/\//i))return t;if(t.match(/^\/\//))return window.location.protocol+t;if(t.match(/^[a-z]+:/i))return t;var n=document.implementation.createHTMLDocument(),r=n.createElement("base"),i=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(i),e&&(r.href=e),i.href=t,i.href}(r,i):r,c=b(r),a=void 0,u?[4,u(e)]:[3,2];case 1:return s=n.sent(),a=x(s,c),[3,4];case 2:return[4,C(e,c,o)];case 3:a=n.sent(),n.label=4;case 4:return[2,t.replace((l=r,f=l.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1"),new RegExp("(url\\(['\"]?)(".concat(f,")(['\"]?\\))"),"g")),"$1".concat(a,"$3"))];case 5:return n.sent(),[3,6];case 6:return[2,t]}var l,f}))}))}function M(t){return-1!==t.search(N)}function H(t,r,i){return e(this,void 0,void 0,(function(){var e,o;return n(this,(function(n){return M(t)?(e=function(t,e){var n=e.preferredFontFormat;return n?t.replace(I,(function(t){for(;;){var e=k.exec(t)||[],r=e[0],i=e[2];if(!i)return"";if(i===n)return"src: ".concat(r,";")}})):t}(t,i),o=function(t){var e=[];return t.replace(N,(function(t,n,r){return e.push(r),t})),e.filter((function(t){return!y(t)}))}(e),[2,o.reduce((function(t,e){return t.then((function(t){return D(t,e,r,i)}))}),Promise.resolve(e))]):[2,t]}))}))}function V(t,r,i){var o;return e(this,void 0,void 0,(function(){var e,u;return n(this,(function(n){switch(n.label){case 0:return(e=null===(o=r.style)||void 0===o?void 0:o.getPropertyValue(t))?[4,H(e,null,i)]:[3,2];case 1:return u=n.sent(),r.style.setProperty(t,u,r.style.getPropertyPriority(t)),[2,!0];case 2:return[2,!1]}}))}))}function F(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,V("background",t,r)];case 1:return e.sent()?[3,3]:[4,V("background-image",t,r)];case 2:e.sent(),e.label=3;case 3:return[4,V("mask",t,r)];case 4:return e.sent()?[3,6]:[4,V("mask-image",t,r)];case 5:e.sent(),e.label=6;case 6:return[2]}}))}))}function j(t,r){return e(this,void 0,void 0,(function(){var e,i,o;return n(this,(function(n){switch(n.label){case 0:return(e=d(t,HTMLImageElement))&&!y(t.src)||d(t,SVGImageElement)&&!y(t.href.baseVal)?[4,C(i=e?t.src:t.href.baseVal,b(i),r)]:[2];case 1:return o=n.sent(),[4,new Promise((function(n,r){t.onload=n,t.onerror=r;var i=t;i.decode&&(i.decode=n),"lazy"===i.loading&&(i.loading="eager"),e?(t.srcset="",t.src=o):t.href.baseVal=o}))];case 2:return n.sent(),[2]}}))}))}function q(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){switch(n.label){case 0:return e=o(t.childNodes),i=e.map((function(t){return U(t,r)})),[4,Promise.all(i).then((function(){return t}))];case 1:return n.sent(),[2]}}))}))}function U(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return d(t,Element)?[4,F(t,r)]:[3,4];case 1:return e.sent(),[4,j(t,r)];case 2:return e.sent(),[4,q(t,r)];case 3:e.sent(),e.label=4;case 4:return[2]}}))}))}var O={};function B(t){return e(this,void 0,void 0,(function(){var e,r;return n(this,(function(n){switch(n.label){case 0:return null!=(e=O[t])?[2,e]:[4,fetch(t)];case 1:return[4,n.sent().text()];case 2:return r=n.sent(),e={url:t,cssText:r},O[t]=e,[2,e]}}))}))}function z(t,r){return e(this,void 0,void 0,(function(){var i,o,u,c,a=this;return n(this,(function(s){return i=t.cssText,o=/url\(["']?([^"')]+)["']?\)/g,u=i.match(/url\([^)]+\)/g)||[],c=u.map((function(u){return e(a,void 0,void 0,(function(){var e;return n(this,(function(n){return(e=u.replace(o,"$1")).startsWith("https://")||(e=new URL(e,t.url).href),[2,S(e,r.fetchRequestInit,(function(t){var e=t.result;return i=i.replace(u,"url(".concat(e,")")),[u,e]}))]}))}))})),[2,Promise.all(c).then((function(){return i}))]}))}))}function W(t){if(null==t)return[];for(var e=[],n=t.replace(/(\/\*[\s\S]*?\*\/)/gi,""),r=new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})","gi");;){if(null===(u=r.exec(n)))break;e.push(u[0])}n=n.replace(r,"");for(var i=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");;){var u;if(null===(u=i.exec(n))){if(null===(u=o.exec(n)))break;i.lastIndex=o.lastIndex}else o.lastIndex=i.lastIndex;e.push(u[0])}return e}function $(t,r){return e(this,void 0,void 0,(function(){var e,i;return n(this,(function(n){return e=[],i=[],t.forEach((function(e){if("cssRules"in e)try{o(e.cssRules||[]).forEach((function(t,n){if(t.type===CSSRule.IMPORT_RULE){var o=n+1,u=B(t.href).then((function(t){return z(t,r)})).then((function(t){return W(t).forEach((function(t){try{e.insertRule(t,t.startsWith("@import")?o+=1:e.cssRules.length)}catch(e){console.error("Error inserting rule from remote css",{rule:t,error:e})}}))})).catch((function(t){console.error("Error loading remote css",t.toString())}));i.push(u)}}))}catch(o){var n=t.find((function(t){return null==t.href}))||document.styleSheets[0];null!=e.href&&i.push(B(e.href).then((function(t){return z(t,r)})).then((function(t){return W(t).forEach((function(t){n.insertRule(t,e.cssRules.length)}))})).catch((function(t){console.error("Error loading remote stylesheet",t)}))),console.error("Error inlining remote css file",o)}})),[2,Promise.all(i).then((function(){return t.forEach((function(t){if("cssRules"in t)try{o(t.cssRules||[]).forEach((function(t){e.push(t)}))}catch(e){console.error("Error while reading CSS rules from ".concat(t.href),e)}})),e}))]}))}))}function _(t){return t.filter((function(t){return t.type===CSSRule.FONT_FACE_RULE})).filter((function(t){return M(t.style.getPropertyValue("src"))}))}function G(t,r){return e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:if(null==t.ownerDocument)throw new Error("Provided element is not within a Document");return[4,$(o(t.ownerDocument.styleSheets),r)];case 1:return[2,_(e.sent())]}}))}))}function J(t,r){return e(this,void 0,void 0,(function(){var e;return n(this,(function(n){switch(n.label){case 0:return[4,G(t,r)];case 1:return e=n.sent(),[4,Promise.all(e.map((function(t){var e=t.parentStyleSheet?t.parentStyleSheet.href:null;return H(t.cssText,e,r)})))];case 2:return[2,n.sent().join("\n")]}}))}))}function Q(t,r){return e(this,void 0,void 0,(function(){var e,i,o,u,c;return n(this,(function(n){switch(n.label){case 0:return null==r.fontEmbedCSS?[3,1]:(i=r.fontEmbedCSS,[3,5]);case 1:return r.skipFonts?(o=null,[3,4]):[3,2];case 2:return[4,J(t,r)];case 3:o=n.sent(),n.label=4;case 4:i=o,n.label=5;case 5:return(e=i)&&(u=document.createElement("style"),c=document.createTextNode(e),u.appendChild(c),t.firstChild?t.insertBefore(u,t.firstChild):t.appendChild(u)),[2]}}))}))}function X(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return e=c(t,r),i=e.width,o=e.height,[4,L(t,r,!0)];case 1:return[4,Q(u=n.sent(),r)];case 2:return n.sent(),[4,U(u,r)];case 3:return n.sent(),function(t,e){var n=t.style;e.backgroundColor&&(n.backgroundColor=e.backgroundColor),e.width&&(n.width="".concat(e.width,"px")),e.height&&(n.height="".concat(e.height,"px"));var r=e.style;null!=r&&Object.keys(r).forEach((function(t){n[t]=r[t]}))}(u,r),[4,h(u,i,o)];case 4:return[2,n.sent()]}}))}))}function K(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u,s,f,h,d,v;return n(this,(function(n){switch(n.label){case 0:return e=c(t,r),i=e.width,o=e.height,[4,X(t,r)];case 1:return[4,l(n.sent())];case 2:return u=n.sent(),s=document.createElement("canvas"),f=s.getContext("2d"),h=r.pixelRatio||function(){var t,e;try{e=process}catch(t){}var n=e&&e.env?e.env.devicePixelRatio:null;return n&&(t=parseInt(n,10),Number.isNaN(t)&&(t=1)),t||window.devicePixelRatio||1}(),d=r.canvasWidth||i,v=r.canvasHeight||o,s.width=d*h,s.height=v*h,r.skipAutoScale||function(t){(t.width>a||t.height>a)&&(t.width>a&&t.height>a?t.width>t.height?(t.height*=a/t.width,t.width=a):(t.width*=a/t.height,t.height=a):t.width>a?(t.height*=a/t.width,t.width=a):(t.width*=a/t.height,t.height=a))}(s),s.style.width="".concat(d),s.style.height="".concat(v),r.backgroundColor&&(f.fillStyle=r.backgroundColor,f.fillRect(0,0,s.width,s.height)),f.drawImage(u,0,0,s.width,s.height),[2,s]}}))}))}t.getFontEmbedCSS=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){return[2,J(t,r)]}))}))},t.toBlob=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,K(t,r)];case 1:return[4,s(e.sent())];case 2:return[2,e.sent()]}}))}))},t.toCanvas=K,t.toJpeg=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,K(t,r)];case 1:return[2,e.sent().toDataURL("image/jpeg",r.quality||1)]}}))}))},t.toPixelData=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){var e,i,o,u;return n(this,(function(n){switch(n.label){case 0:return e=c(t,r),i=e.width,o=e.height,[4,K(t,r)];case 1:return u=n.sent(),[2,u.getContext("2d").getImageData(0,0,i,o).data]}}))}))},t.toPng=function(t,r){return void 0===r&&(r={}),e(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,K(t,r)];case 1:return[2,e.sent().toDataURL()]}}))}))},t.toSvg=X}));
//# sourceMappingURL=html-to-image.js.map

  }
  return window.htmlToImage;
}
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
async function preloadImagens(raiz) {
  const urls = new Set();
  raiz.querySelectorAll("img").forEach((im) => { if (im.src) urls.add(im.src); });
  raiz.querySelectorAll("[style]").forEach((el) => {
    const m = (el.getAttribute("style") || "").match(/url\(['"]?([^'")]+)['"]?\)/g) || [];
    m.forEach((u) => urls.add(u.replace(/^url\(['"]?/, "").replace(/['"]?\)$/, "")));
  });
  await Promise.all([...urls].map((u) => new Promise((res) => {
    const im = new Image(); im.crossOrigin = "anonymous";
    im.onload = im.onerror = () => res(); im.src = u;
    setTimeout(res, 8000);
  })));
}
/* Regras de desktop para a captura sair igual à apresentação no computador, mesmo baixando pelo celular */
const PDF_CSS = `#rmShow.pdfcap{position:fixed;left:-10000px;top:0;width:1280px;height:720px;z-index:-1;display:flex;flex-direction:column}
#rmShow.pdfcap .sl{width:1280px;height:720px;box-sizing:border-box}
#rmShow.pdfcap .stage{flex:1;min-height:0;position:relative;overflow:hidden}
#rmShow.pdfcap .sl{padding:28px 6vw}
#rmShow.pdfcap .sl.capa .cx{margin:0 -6vw -28px;padding:60px 6vw 34px}
#rmShow.pdfcap .sl.capa .marca{left:6vw;top:18px;font-size:12px}
#rmShow.pdfcap .sl h1{font-size:58px}#rmShow.pdfcap .sl h2{font-size:40px}
#rmShow.pdfcap .sl p,#rmShow.pdfcap .sl li{font-size:21px}
#rmShow.pdfcap .sl ul{columns:2}
#rmShow.pdfcap .sl td,#rmShow.pdfcap .sl th{font-size:19px;padding:8px}
#rmShow.pdfcap table.fx,#rmShow.pdfcap table.fx tbody,#rmShow.pdfcap table.vl,#rmShow.pdfcap table.vl tbody{display:table;width:100%}
#rmShow.pdfcap table.fx tr,#rmShow.pdfcap table.vl tr{display:table-row;padding:0;border:0}
#rmShow.pdfcap table.fx td,#rmShow.pdfcap table.vl td{display:table-cell;border-bottom:1px solid rgba(255,255,255,.15);padding:8px;font-size:19px}
#rmShow.pdfcap table.fx td:first-child{font-size:19px;color:#fff}
#rmShow.pdfcap table.vl td:first-child{font-weight:400;color:#fff}
#rmShow.pdfcap .cred{flex-direction:row;align-items:center;gap:12px}
#rmShow.pdfcap .rmA-wa{white-space:nowrap}
#rmShow.pdfcap .gr{grid-template-columns:repeat(auto-fill,minmax(220px,1fr));grid-auto-rows:170px;gap:10px;overflow:hidden}
#rmShow.pdfcap .ucols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:28px;overflow:hidden}
#rmShow.pdfcap .ucols.so{grid-template-columns:1fr}
#rmShow .pdfov{position:absolute;inset:0;z-index:20;background:rgba(10,20,40,.88);display:flex;align-items:center;justify-content:center;font:600 18px Inter,sans-serif;color:#fff;text-align:center;padding:20px}`;
export async function baixarPdf(i) {
  if (!EL || EL.hidden) throw new Error("Não consegui gerar o PDF agora. Tente de novo.");
  const slidesEls = [...EL.querySelectorAll(".sl")];
  if (!slidesEls.length) throw new Error("Não consegui gerar o PDF agora. Tente de novo.");
  const hti = carregarHtmlToImage();
  try { await document.fonts.ready; } catch (e) {}
  const ov = document.createElement("div");
  ov.className = "pdfov"; ov.textContent = "Gerando PDF…";
  EL.appendChild(ov);
  const cap = document.createElement("div");
  cap.id = "rmShow"; cap.className = "pdfcap";
  const st = document.createElement("style"); st.textContent = PDF_CSS;
  cap.innerHTML = `<div class="stage"></div>`;
  document.body.appendChild(st); document.body.appendChild(cap);
  const stage = cap.querySelector(".stage");
  const paginas = [];
  let fontCss;
  try { fontCss = await hti.getFontEmbedCSS(slidesEls[0]); } catch (e) {}
  try {
    for (let k = 0; k < slidesEls.length; k++) {
      ov.textContent = `Gerando PDF… slide ${k + 1} de ${slidesEls.length}`;
      stage.innerHTML = "";
      const clone = slidesEls[k].cloneNode(true);
      clone.classList.add("on");
      clone.querySelectorAll("img").forEach((im) => im.removeAttribute("loading"));
      /* dicas de toque e botões 3D não fazem sentido no PDF */
      clone.querySelectorAll(".dica,.b3d").forEach((el) => el.remove());
      stage.appendChild(clone);
      await preloadImagens(clone);
      await esperar(60);
      let dataUrl;
      try {
        dataUrl = await hti.toJpeg(clone, { width: 1280, height: 720, pixelRatio: 1.25, quality: 0.88, backgroundColor: "#13233F", cacheBust: false, fontEmbedCSS: fontCss });
      } catch (e) {
        throw new Error(`Não consegui gerar o PDF (falhou no slide ${k + 1}). Tente de novo.`);
      }
      const bytes = new Uint8Array(await (await fetch(dataUrl)).arrayBuffer());
      if (bytes.length < 2000) throw new Error(`Não consegui gerar o PDF (slide ${k + 1} saiu vazio). Tente de novo.`);
      paginas.push(bytes);
    }
  } finally {
    cap.remove(); st.remove(); ov.remove();
  }
  /* monta o PDF: uma página 16:9 por slide, imagem em tela cheia */
  const W = 960, H = 540;
  const objs = []; const add = (c) => { objs.push(c); return objs.length; };
  const pageObjs = [];
  paginas.forEach((bytes) => {
    const img = add({ stream: bytes, dict: `<< /Type /XObject /Subtype /Image /Width 1600 /Height 900 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bytes.length} >>` });
    const cs = new TextEncoder().encode(`q ${W} 0 0 ${H} 0 0 cm /Im1 Do Q\n`);
    const cont = add({ stream: cs, dict: `<< /Length ${cs.length} >>` });
    pageObjs.push(add(`<< /Type /Page /Parent PAGES /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im1 ${img} 0 R >> >> /Contents ${cont} 0 R >>`));
  });
  const pagesObj = add(`<< /Type /Pages /Kids [${pageObjs.map((n) => n + " 0 R").join(" ")}] /Count ${pageObjs.length} >>`);
  const catObj = add(`<< /Type /Catalog /Pages ${pagesObj} 0 R >>`);
  const enc = new TextEncoder(); const partes = []; let pos = 0;
  const push = (d) => { const b = typeof d === "string" ? enc.encode(d) : d; partes.push(b); pos += b.length; };
  push("%PDF-1.4\n");
  const offsets = [0];
  objs.forEach((o, idx) => {
    offsets[idx + 1] = pos;
    if (typeof o === "string") push(`${idx + 1} 0 obj\n${o.replace("PAGES", pagesObj + " 0 R")}\nendobj\n`);
    else { push(`${idx + 1} 0 obj\n${o.dict}\nstream\n`); push(o.stream); push("\nendstream\nendobj\n"); }
  });
  const xref = pos;
  push(`xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`);
  for (let k = 1; k <= objs.length; k++) push(String(offsets[k]).padStart(10, "0") + " 00000 n \n");
  push(`trailer\n<< /Size ${objs.length + 1} /Root ${catObj} 0 R >>\nstartxref\n${xref}\n%%EOF`);
  const blob = new Blob(partes, { type: "application/pdf" });
  const nome = (i.nome || "apresentacao").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w-]+/g, "-").replace(/^-+|-+$/g, "");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = `Apresentacao-${nome}.pdf`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* ---------------- visualizador (tela cheia) ---------------- */
const CSS = `#rmShow{position:fixed;inset:0;background:#13233F;color:#fff;z-index:9000;display:flex;flex-direction:column;font-family:Inter,system-ui,sans-serif;text-align:left}
#rmShow[hidden]{display:none}
#rmShow .top{display:flex;align-items:center;gap:8px;padding:10px 14px;font-size:14px;flex-wrap:nowrap}
#rmShow .top .sp{flex:1}#rmShow .sec{display:flex;gap:6px;overflow-x:auto;margin-left:8px}
#rmShow .b{border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;border-radius:8px;padding:6px 10px;font:600 13px Inter,sans-serif;cursor:pointer;white-space:nowrap}
#rmShow .b.g{background:#C29A4E;border-color:#C29A4E;color:#13233F}
#rmShow .stage{flex:1;position:relative;overflow:hidden}
#rmShow .sl{position:absolute;inset:0;display:none;padding:28px 6vw;overflow:auto}
#rmShow .sl.on{display:flex;flex-direction:column;justify-content:center}
#rmShow .sl.foto{padding:0;background:#0B1528 center/contain no-repeat}
#rmShow .sl.capa{background:#0B1528 center/cover no-repeat;justify-content:flex-end}
#rmShow .sl.capa .cx{background:linear-gradient(transparent,rgba(10,20,40,.92));margin:0 -6vw -28px;padding:60px 6vw 34px}
#rmShow h1,#rmShow h2{font-family:Marcellus,Georgia,serif;font-weight:400}
#rmShow .sl h1{font-size:clamp(30px,5vw,58px);color:#fff;margin:.1em 0}
#rmShow .sl h2{font-size:clamp(24px,3.4vw,40px);color:#E3C98F;margin:0 0 .4em}
#rmShow .sl .k{color:#E3C98F;text-transform:uppercase;letter-spacing:.14em;font-size:13px}
#rmShow .sl p,#rmShow .sl li{font-size:clamp(16px,1.8vw,21px);line-height:1.5}
#rmShow .sl ul{columns:2;column-gap:40px;padding-left:20px}
#rmShow .sl .big{font-size:clamp(28px,4vw,46px);font-family:Marcellus,serif;color:#E3C98F}
#rmShow table{width:100%;border-collapse:collapse}
#rmShow .sl td,#rmShow .sl th{padding:8px;border-bottom:1px solid rgba(255,255,255,.15);color:#fff;text-align:left;font-size:clamp(15px,1.6vw,19px)}
#rmShow .sl td.v{text-align:right;white-space:nowrap}
#rmShow .sl .aviso{font-size:13px;opacity:.75;margin-top:18px}
#rmShow .rmA-wa{display:inline-block;background:#1FA855;color:#fff;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:700}
#rmShow .nv{position:absolute;top:50%;transform:translateY(-50%);background:rgba(0,0,0,.35);border:0;color:#fff;font-size:34px;width:52px;height:72px;cursor:pointer;border-radius:8px;z-index:2}
#rmShow .nv.p{left:8px}#rmShow .nv.n{right:8px}
#rmShow .brand img{height:30px;display:block}
#rmShow,#rmShow *{touch-action:manipulation}#rmShow button{user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
#rmShow .sl.grade.on,#rmShow .sl.uni.on{justify-content:flex-start}
#rmShow .dica{text-transform:none;letter-spacing:0;color:#C9D3E3;font-size:12px;margin-left:8px;font-weight:400}
#rmShow .gr{flex:1;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));grid-auto-rows:170px;gap:10px;margin-top:12px;padding-right:4px;align-content:start}
#rmShow .gr.n1,#rmShow .gr.n2{grid-auto-rows:minmax(240px,1fr)}
#rmShow .gi{border:0;padding:0;border-radius:12px;background:#0B1528 center/cover no-repeat;cursor:zoom-in;min-height:80px;transition:transform .15s,box-shadow .15s}
#rmShow .gi:hover{transform:scale(1.02);box-shadow:0 8px 24px rgba(0,0,0,.4)}
#rmShow .ucols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:28px;flex:1;min-height:0;margin-top:6px}
#rmShow .ucols.so{grid-template-columns:1fr}
#rmShow .udados{overflow:auto;min-height:0}
#rmShow .uplanta{display:flex;flex-direction:column;min-height:0}
#rmShow .uplanta .pimg{flex:1;min-height:0;background:#fff;border:0;border-radius:14px;display:flex;align-items:center;justify-content:center;padding:12px;cursor:zoom-in}
#rmShow .uplanta .pimg img{max-width:100%;max-height:100%;object-fit:contain}
#rmShow .zm{position:absolute;inset:0;background:rgba(5,10,20,.96);z-index:10;display:flex;align-items:center;justify-content:center}
#rmShow .zm[hidden]{display:none}
#rmShow .gpw{position:relative;display:flex}#rmShow .gpw .gp{flex:1}
#rmShow .b3d{display:inline-block;align-self:flex-start;margin-top:8px;background:#C29A4E;color:#13233F;font-weight:700;font-size:13px;padding:8px 14px;border-radius:999px;text-decoration:none}
#rmShow .gpw .b3d{position:absolute;top:10px;right:10px;margin:0;box-shadow:0 4px 12px rgba(0,0,0,.25)}
#rmShow .gr.pls{grid-auto-rows:auto;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}
#rmShow .gp{border:0;padding:8px;border-radius:12px;background:#fff;cursor:zoom-in;display:flex;flex-direction:column;gap:6px;text-align:left}
#rmShow .gp img{width:100%;height:170px;object-fit:contain}#rmShow .gp span{font-size:12.5px;color:#13233F;font-weight:600}
#rmShow .zm img{max-width:92%;max-height:86%;object-fit:contain;border-radius:8px}
#rmShow .zm .zx{position:absolute;top:12px;right:14px;z-index:2}
#rmShow .zm .zn{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);font-size:13px;color:#C9D3E3}
#rmShow .zm .zb{position:absolute;top:50%;transform:translateY(-50%);background:rgba(255,255,255,.12);border:0;color:#fff;font-size:34px;width:52px;height:72px;cursor:pointer;border-radius:8px}
#rmShow .zm .zp{left:8px}#rmShow .zm .zf{right:8px}
@media(max-width:800px){#rmShow .gr{grid-template-columns:repeat(2,1fr);grid-auto-rows:120px;gap:8px}#rmShow .ucols{display:flex;flex-direction:column;gap:16px;overflow-y:auto}#rmShow .udados,#rmShow .uplanta{flex:none;overflow:visible}#rmShow .uplanta .pimg{height:52vh;flex:none}#rmShow .zm .zb{width:40px;height:56px;font-size:28px}}
#rmShow .sl.planta .pimg{flex:1;min-height:0;background:#fff;border-radius:14px;display:flex;align-items:center;justify-content:center;padding:12px;margin-top:10px}
#rmShow .sl.planta .pimg img{max-width:100%;max-height:100%;object-fit:contain}
#rmShow .sl.loc.on{justify-content:flex-start}
#rmShow .mapa{margin-top:14px;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.18);background:#0B1528}
#rmShow .mapa iframe{display:block;width:100%;height:min(44vh,400px);border:0}
#rmShow .mapa.vframe iframe{height:min(66vh,600px)}
#rmShow .vistabox{margin-top:14px}
#rmShow .vstage{position:relative;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.18);background:#0B1528;aspect-ratio:16/9;max-height:52vh;margin:0 auto;width:100%}
#rmShow .vimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s}
#rmShow .vimg.on{opacity:1}
#rmShow .vzoom{position:absolute;right:10px;bottom:10px;z-index:2;background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.35);color:#fff;border-radius:10px;width:44px;height:44px;font-size:19px;cursor:pointer}
#rmShow .vcap{margin-top:10px}
#rmShow .vcapbig{font-family:Marcellus,Georgia,serif;font-size:clamp(19px,2.4vw,26px);color:#fff}
#rmShow .vcapbig b{color:#E3C98F;font-weight:400}
#rmShow .vcapmeta{font-size:13.5px;color:#C9D3E3;margin-top:2px}
#rmShow .vctrl{display:flex;flex-wrap:wrap;gap:10px;align-items:stretch;margin-top:12px}
#rmShow .vandar{display:flex;align-items:center;gap:8px}
#rmShow .vfloor{font-weight:700;color:#E3C98F;min-width:118px;text-align:center;font-size:15px}
#rmShow .vdirs{display:flex;flex-wrap:wrap;gap:8px;flex:1}
#rmShow .vb{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:10px;padding:10px 14px;font:600 14px Inter,sans-serif;cursor:pointer;min-height:44px}
#rmShow .vb:disabled{opacity:.32;cursor:default}
#rmShow .vb[aria-pressed="true"]{background:#C29A4E;border-color:#C29A4E;color:#13233F}
#rmShow .vdir span{font-weight:400;opacity:.75;font-size:12px}
#rmShow .vnote{margin-top:10px;background:rgba(227,201,143,.16);border:1px solid rgba(227,201,143,.4);color:#E3C98F;border-radius:10px;padding:8px 12px;font-size:14px}
@media(max-width:700px){#rmShow .vfloor{min-width:96px;font-size:14px}#rmShow .vdirs{flex-basis:100%}#rmShow .vdir{flex:1;padding:10px 6px}}
#rmShow .poisbox{margin-top:18px}
#rmShow .poisbox .lead{font-size:clamp(16px,1.8vw,21px)}
#rmShow .poislist{list-style:none;columns:1;margin:12px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px 28px}
#rmShow .poislist li{display:flex;align-items:baseline;gap:10px;border-bottom:1px dashed rgba(255,255,255,.18);padding-bottom:7px}
#rmShow .poicat{flex:0 0 auto;font-size:10.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#E3C98F;background:rgba(227,201,143,.14);border-radius:999px;padding:2px 8px}
#rmShow .poinome{flex:1;font-size:15.5px}
#rmShow .poidist{color:#E3C98F;font-size:14.5px;white-space:nowrap}
@media(max-width:800px){#rmShow .poislist{grid-template-columns:1fr}}
#rmShow .sl.planta.on{justify-content:flex-start}
#rmShow .cred{display:flex;align-items:center;gap:12px;margin-top:22px;padding-top:16px;border-top:1px solid rgba(255,255,255,.15);font-size:13px;color:#C9D3E3}
#rmShow .cred img{height:34px}#rmShow .cred a{color:#E3C98F}
#rmShow .sl.capa .marca{position:absolute;top:18px;left:6vw;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#E3C98F;text-shadow:0 1px 6px rgba(0,0,0,.6)}
#rmShow .ok{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);background:#fff;color:#13233F;padding:10px 16px;border-radius:999px;font-weight:600;font-size:14px;z-index:3}
#rmShow .mb,#rmShow .bar,#rmShow .mnu,#rmShow .mbk,#rmShow .ish{display:none}
#rmShow .ic{width:18px;height:18px;flex:none}
#rmShow .mnu{position:absolute;left:10px;right:10px;z-index:6;background:#0F1D36;border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:14px;max-height:calc(100% - 150px);overflow:auto;box-shadow:0 18px 40px rgba(0,0,0,.55)}
#rmShow .mnu .mh{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#E3C98F;margin:0 0 10px}
#rmShow .mg{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#rmShow .mg button{padding:14px 12px;font:600 15px Inter,sans-serif;text-align:left;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.18);color:#fff;cursor:pointer}
#rmShow .mg button.cur{background:#C29A4E;border-color:#C29A4E;color:#13233F}
#rmShow .mbk{position:absolute;inset:0;z-index:5;background:rgba(0,0,0,.55)}
@media(max-width:700px){
#rmShow{height:100vh;height:100dvh;bottom:auto}
#rmShow .top{padding:8px 10px;gap:8px}
#rmShow .brand img{height:26px}
#rmShow .tt,#rmShow .sec,#rmShow .fs,#rmShow .nv,#rmShow .sh .lb{display:none}
#rmShow .nn{font-size:12px;opacity:.8;white-space:nowrap}
#rmShow .mb,#rmShow .sh .ish{display:inline-flex}
#rmShow .mb{align-items:center;gap:6px}
#rmShow .sh{display:inline-flex;align-items:center;padding:7px 10px}
#rmShow .b{padding:8px 11px;font-size:14px}
#rmShow .mnu.open,#rmShow .mbk.open{display:block}
#rmShow .bar{display:flex;align-items:center;gap:14px;padding:8px 14px calc(8px + env(safe-area-inset-bottom));background:#0B1528;border-top:1px solid rgba(255,255,255,.1)}
#rmShow .bar button{width:52px;height:44px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:transparent;color:#fff;font-size:24px;line-height:1;cursor:pointer}
#rmShow .bar button:disabled{opacity:.28}
#rmShow .pg{flex:1;height:4px;background:rgba(255,255,255,.18);border-radius:4px;overflow:hidden}
#rmShow .pg i{display:block;height:100%;width:0;background:#C29A4E;transition:width .25s}
#rmShow .sl{padding:18px 20px}
#rmShow .sl.capa .cx{margin:0 -20px -18px;padding:48px 20px 26px}
#rmShow .sl.capa .marca{left:20px;top:14px;font-size:11px}
#rmShow .sl h1{font-size:clamp(28px,8vw,38px)}
#rmShow .sl h2{font-size:clamp(22px,6.4vw,30px)}
#rmShow .sl ul{columns:1}
#rmShow .sl td,#rmShow .sl th{font-size:15px;padding:9px 6px}
#rmShow table.fx,#rmShow table.fx tbody,#rmShow table.vl,#rmShow table.vl tbody{display:block}
#rmShow table.fx tr{display:grid;grid-template-columns:1fr auto;column-gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.15)}
#rmShow table.fx td{border:0;padding:1px 0;font-size:16px}
#rmShow table.fx td:first-child{grid-column:1/-1;font-size:13px;color:#C9D3E3}
#rmShow table.fx td:nth-child(2){text-align:left;font-weight:600}
#rmShow table.vl tr{display:grid;grid-template-columns:1fr auto auto;column-gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.15)}
#rmShow table.vl td{border:0;padding:1px 0;font-size:15px}
#rmShow table.vl td:first-child{grid-column:1/-1;font-weight:700;color:#E3C98F}
#rmShow .cred{flex-direction:column;align-items:flex-start;gap:8px}
}
@media print{#rmShow{display:none!important}}`;

let EL = null, cur = 0, atual = null;
function montar(opts) {
  if (EL) return EL;
  const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  EL = document.createElement("div"); EL.id = "rmShow"; EL.hidden = true;
  EL.innerHTML = `<div class="top"><a class="brand" href="/" target="_blank" rel="noopener" title="Renan Martins · Corretor de Imóveis"><img src="/logo/logo-rm.png" alt="Renan Martins"></a><b class="tt"></b><span class="sec"></span><span class="sp"></span><span class="nn"></span>
    <button class="b mb" type="button" aria-haspopup="true" aria-expanded="false"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>Menu</button>
    <button class="b g sh" type="button" aria-label="Compartilhar"><svg class="ic ish" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg><span class="lb">Compartilhar</span></button><button class="b pdf" type="button" aria-label="Baixar apresentação em PDF" title="Baixar apresentação em PDF">Baixar PDF</button><button class="b fs" type="button">Tela cheia</button>${opts.semFechar ? "" : '<button class="b x" type="button" aria-label="Fechar">Fechar ✕</button>'}</div>
    <div class="mbk"></div><div class="mnu" role="menu"><p class="mh">Ir para</p><div class="mg"></div></div>
    <div class="stage"><button class="nv p" type="button" aria-label="Anterior">‹</button><button class="nv n" type="button" aria-label="Próximo">›</button>
    <div class="zm" hidden><button class="b zx" type="button">Fechar ✕</button><button class="zb zp" type="button" aria-label="Foto anterior">‹</button><img alt=""><button class="zb zf" type="button" aria-label="Próxima foto">›</button><span class="zn"></span></div></div>
    <div class="bar"><button class="bp" type="button" aria-label="Anterior">‹</button><div class="pg"><i></i></div><button class="bn" type="button" aria-label="Próximo">›</button></div>`;
  document.body.appendChild(EL);
  const q = (s) => EL.querySelector(s);
  q(".p").onclick = () => ir(cur - 1); q(".n").onclick = () => ir(cur + 1);
  q(".zx").onclick = zmFechar; q(".zp").onclick = () => zmIr(zmI - 1); q(".zf").onclick = () => zmIr(zmI + 1);
  q(".zm").addEventListener("click", (ev) => { if (ev.target === q(".zm")) zmFechar(); });
  q(".stage").addEventListener("click", (ev) => {
    const f = ev.target.closest("[data-foto]"); if (f) { zmAbrir(ZF, +f.dataset.foto); return; }
    const pq = ev.target.closest("[data-pl]"); if (pq) { zmAbrir(ZP, +pq.dataset.pl); return; }
    const pl = ev.target.closest("[data-planta]"); if (pl) zmAbrir([pl.dataset.planta], 0);
  });
  q(".bp").onclick = () => ir(cur - 1); q(".bn").onclick = () => ir(cur + 1);
  q(".mb").onclick = () => menu(!q(".mnu").classList.contains("open"));
  q(".mbk").onclick = () => menu(false);
  q(".fs").onclick = () => { if (!document.fullscreenElement) EL.requestFullscreen?.().catch(() => {}); else document.exitFullscreen?.(); };
  if (q(".x")) q(".x").onclick = fechar;
  q(".pdf").onclick = async () => {
    if (!atual) return;
    const b = q(".pdf"); const rot = b.textContent; b.disabled = true; b.textContent = "Gerando PDF…";
    try { await baixarPdf(atual.i, atual.unitId, atual.perfil); aviso("PDF baixado!"); }
    catch (e) { aviso(e && e.message ? e.message : "Não consegui gerar o PDF agora. Tente de novo."); }
    b.disabled = false; b.textContent = rot;
  };
  q(".sh").onclick = async () => {
    if (!atual) return;
    if (atual.validar && !atual.validar()) return;
    const url = linkCompartilhar(atual.i, atual.unitId, atual.perfilLink);
    const r = await compartilhar(url, atual.titulo);
    if (r === "copiado") aviso(`Link copiado com os dados de ${(atual.perfilLink && atual.perfilLink.nome) || "quem compartilhou"}! É só colar no WhatsApp do cliente.`);
  };
  document.addEventListener("keydown", (ev) => {
    if (EL.hidden) return;
    if (!q(".zm").hidden) { if (ev.key === "ArrowRight") zmIr(zmI + 1); else if (ev.key === "ArrowLeft") zmIr(zmI - 1); else if (ev.key === "Escape") zmFechar(); ev.preventDefault(); return; }
    /* slide de vistas do Infinity ativo: ↑↓ = pavimento, ←→ = direção (não troca de slide) */
    const slOn = EL.querySelector(".sl.on");
    if (slOn && slOn.dataset.vistas && slOn._vKey && ev.key.indexOf("Arrow") === 0) { slOn._vKey(ev.key); ev.preventDefault(); return; }
    if (ev.key === "ArrowRight" || ev.key === " ") { ev.preventDefault(); ir(cur + 1); }
    if (ev.key === "ArrowLeft") ir(cur - 1);
    if (ev.key === "Escape" && q(".mnu").classList.contains("open")) { menu(false); return; }
    if (ev.key === "Escape" && !document.fullscreenElement && !opts.semFechar) fechar();
  });
  let x0 = null;
  let y0 = null, multi = false, vT = false;
  q(".stage").addEventListener("touchstart", (ev) => { multi = ev.touches.length > 1; x0 = ev.touches[0].clientX; y0 = ev.touches[0].clientY; vT = !!(ev.target.closest && ev.target.closest(".vistabox")); }, { passive: true });
  q(".stage").addEventListener("touchmove", (ev) => { if (ev.touches.length > 1) multi = true; }, { passive: true });
  q(".stage").addEventListener("touchend", (ev) => { if (x0 == null) return; const dx = ev.changedTouches[0].clientX - x0, dy = ev.changedTouches[0].clientY - y0;
    /* dentro do quadro de vistas do Infinity: deslize muda a vista (↔ direção, ↕ pavimento), nunca o slide */
    if (vT) { vT = false; x0 = null; const slV = EL.querySelector(".sl.on"); if (!multi && slV && slV.dataset.vistas && slV._vSwipe && Math.max(Math.abs(dx), Math.abs(dy)) >= 50) slV._vSwipe(dx, dy); return; }
    /* só troca de slide com arrasto claramente horizontal; rolar para cima/baixo nunca troca */
    if (multi || Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 2) { x0 = null; return; }
    if (Math.abs(dx) > 50) { if (!q(".zm").hidden) zmIr(zmI + (dx < 0 ? 1 : -1)); else ir(cur + (dx < 0 ? 1 : -1)); } x0 = null; });
  return EL;
}
function menu(on) {
  const m = EL.querySelector(".mnu"), b = EL.querySelector(".mbk"), t = EL.querySelector(".top");
  m.style.top = t.offsetHeight + 8 + "px";
  m.classList.toggle("open", on); b.classList.toggle("open", on);
  EL.querySelector(".mb").setAttribute("aria-expanded", on ? "true" : "false");
}
let ZF = [], ZP = [], ZL = [], zmI = 0;
function zmAbrir(lista, i) { ZL = lista; EL.querySelector(".zm").hidden = false; zmIr(i); }
function zmIr(i) {
  if (!ZL.length) return; zmI = (i + ZL.length) % ZL.length;
  const z = EL.querySelector(".zm"); z.querySelector("img").src = ZL[zmI];
  z.querySelector(".zn").textContent = ZL.length > 1 ? `${zmI + 1} / ${ZL.length}` : "";
  z.querySelectorAll(".zb").forEach((b) => (b.style.display = ZL.length > 1 ? "" : "none"));
}
function zmFechar() { if (EL) EL.querySelector(".zm").hidden = true; }
function aviso(t) { const d = document.createElement("div"); d.className = "ok"; d.textContent = t; EL.querySelector(".stage").appendChild(d); setTimeout(() => d.remove(), 2600); }
function ir(n) { zmFechar();
  const S = [...EL.querySelectorAll(".sl")]; if (!S.length) return;
  cur = Math.max(0, Math.min(S.length - 1, n));
  S.forEach((s, k) => s.classList.toggle("on", k === cur));
  EL.querySelector(".nn").textContent = `${cur + 1} / ${S.length}`;
  EL.querySelector(".pg i").style.width = ((cur + 1) / S.length) * 100 + "%";
  EL.querySelector(".bp").disabled = cur === 0; EL.querySelector(".bn").disabled = cur >= S.length - 1;
  const ks = [...EL.querySelectorAll(".mg [data-go]")].map((b) => +b.dataset.go); let on = ks[0];
  ks.forEach((k) => { if (k <= cur) on = k; });
  EL.querySelectorAll("[data-go]").forEach((b) => b.classList.toggle("cur", +b.dataset.go === on));
  EL.querySelector(".p").style.visibility = cur ? "" : "hidden"; EL.querySelector(".n").style.visibility = cur < S.length - 1 ? "" : "hidden";
}
export function fechar() { if (!EL) return; EL.hidden = true; document.body.style.overflow = ""; if (document.fullscreenElement) document.exitFullscreen?.(); }
export function abrir(i, unitId, perfil, opts = {}) {
  montar(opts);
  const u = unitId && i.e ? i.e._units.find((z) => z.id === unitId) : null;
  atual = { i, unitId: u ? unitId : null, perfil, perfilLink: opts.perfilLink || perfil, validar: opts.validar, titulo: u ? `${i.nome} · unidade ${u.un}` : i.nome };
  zmFechar();
  ZP = (i.k === "e" && i.x && i.x.plantas || []).map((p) => p[0]);
  ZF = i.k === "v" ? i.v.fotos || [] : (i.x && i.x.fotos) || [];
  EL.querySelectorAll(".sl").forEach((s) => s.remove());
  EL.querySelector(".stage").insertAdjacentHTML("beforeend", slides(i, atual.unitId, perfil).join(""));
  EL.querySelectorAll("[data-vistas]").forEach(initVistas);
  EL.querySelector(".tt").textContent = atual.titulo;
  const sec = EL.querySelector(".sec");
  sec.innerHTML = [...EL.querySelectorAll(".sl")].map((s, k) => s.dataset.sec ? `<button class="b" type="button" data-go="${k}">${esc(s.dataset.sec)}</button>` : "").join("");
  const mg = EL.querySelector(".mg"); mg.innerHTML = sec.innerHTML;
  EL.querySelectorAll(".sec [data-go],.mg [data-go]").forEach((b) => (b.onclick = () => { ir(+b.dataset.go); menu(false); }));
  EL.hidden = false; document.body.style.overflow = "hidden";
  ir(0);
}
