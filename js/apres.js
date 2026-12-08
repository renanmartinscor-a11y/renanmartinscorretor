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
function slidesEmpBase(i, S) {
  const e = i.e, x = i.x, fotos = x.fotos || [];
  if (x.resumo || (x.ficha || []).length)
    S.push(`<section class="sl" data-sec="Empreendimento"><div class="k">O empreendimento</div><h2>${esc(e.nome)}</h2>${x.resumo ? `<p>${esc(x.resumo)}</p>` : ""}
      ${(x.ficha || []).length ? `<table>${x.ficha.map(([a, b]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td></tr>`).join("")}</table>` : ""}</section>`);
  slidesFotos(fotos, S, "Fotos · " + e.nome);
  if ((x.plantas || []).length) S.push(`<section class="sl grade" data-sec="Plantas"><div class="k">Plantas · ${esc(e.nome)} <span class="dica">toque na planta para ampliar</span></div>
    <div class="gr pls">${x.plantas.map(([u, l], k) => `<div class="gpw"><button type="button" class="gp" data-pl="${k}" aria-label="Ampliar ${esc(l)}"><img src="${esc(u)}" alt="${esc(l)}" loading="lazy"><span>${esc(l)}</span></button>${/Pavimento|Implanta/i.test(l) ? "" : `<a class="b3d" href="${esc(link3D(u, 0, e.nome + " · " + l))}" target="_blank" rel="noopener">🧊 Ver em 3D</a>`}</div>`).join("")}</div>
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
      ${u.planta ? `<div class="uplanta"><button type="button" class="pimg" data-planta="${esc(u.planta.full || u.planta.img)}" aria-label="Ampliar planta"><img src="${esc(u.planta.img)}" alt="Planta da unidade ${esc(u.un)}" loading="lazy"></button><p class="aviso">Planta${u.planta.legenda ? " · " + esc(u.planta.legenda) : ""} · imagem ilustrativa · toque para ampliar</p><a class="b3d" href="${esc(link3D(u.planta.full || u.planta.img, u.area, e.nome + " · unidade " + u.un))}" target="_blank" rel="noopener">🧊 Ver maquete 3D e andar por dentro</a></div>` : ""}</div></section>`);
    S.push(...slidesFluxos(u, `Pagamento · unidade ${u.un} (${brl(u.valor)})`));
    slidesEmpBase(i, S);
    S.push(slideContato(perfil));
    return S;
  }
  /* apresentação geral */
  S.push(`<section class="sl capa" data-sec="Início" ${bg(fotos[0] || "")}><span class="marca">Renan Martins · Corretor de Imóveis</span><div class="cx"><div class="k">${esc(e.incorp)} · ${esc(e.status)}</div><h1>${esc(e.nome)}</h1>
    <p>${esc(e.endereco || e.bairro + ", " + e.cidade)}</p><p class="big">${esc(i.preco)}${ent ? ` <span style="font-size:.55em;color:#fff">· ${esc(ent)}</span>` : ""}</p></div></section>`);
  slidesEmpBase(i, S);
  if (e._units.length) {
    const g = {}; e._units.forEach((z) => { (g[z.quartos] ||= []).push(z); });
    const linhas = Object.keys(g).sort().map((k) => { const v = g[k].map((z) => z.valor), a = g[k].map((z) => z.area).filter(Boolean);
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

/* ---------------- baixar apresentação em PDF (gerado no navegador) ---------------- */
function pdfLinhas(i, unitId, perfil) {
  const L = []; // [texto, tamanho, negrito]
  const t = (s, sz = 12, b = 0) => { if (s) L.push([String(s), sz, b]); };
  const p = perfil || {};
  if (i.k === "v") {
    const v = i.v;
    t(v.nome, 24, 1); t([v.tipo, v.local].filter(Boolean).join(" · "), 13); t(i.preco, 16, 1); t("");
    (v.info || []).forEach(([a, b]) => t(`${a}: ${b}`));
    if ((v.comodidades || []).length) { t(""); t("Comodidades", 15, 1); t(v.comodidades.join(" · ")); }
    if (v.descricao) { t(""); t("Descrição", 15, 1); v.descricao.split("\n").forEach((s) => t(s)); }
  } else {
    const e = i.e, x = i.x || {};
    const u = unitId ? e._units.find((z) => z.id === unitId) : null;
    t(e.nome, 24, 1); t(`${e.incorp} · ${e.endereco || e.bairro + ", " + e.cidade}`, 13);
    const ent = entregaTxt(e); if (ent) t(ent, 13);
    if (u) {
      t(`Unidade ${u.un} — ${brl(u.valor)}`, 16, 1); t("");
      t(`Tipologia: ${u.quartos}`);
      if (u.area) t(`Área privativa: ${m2(u.area)} m²`);
      if (u.vaga) t(`Vaga: ${u.vaga}`);
      if (u.pos) t(`Posição: ${u.pos}${faceMar(u) ? " · face mar" : ""}`);
      (u.fluxos || []).forEach((f) => {
        t(""); t(f.nome, 15, 1);
        let tot = 0;
        f.linhas.forEach(([r, q, v, d]) => { tot += q * v; t(`${r}${d && !/^#/.test(d) ? " · " + d : ""}: ${q > 1 ? q + "x de " + brl(v) : brl(v)} (${brl(q * v)})`); });
        t(`Total: ${brl(tot)}`, 12, 1);
      });
    } else {
      t(i.preco, 16, 1);
      if (e._units.length) {
        const g = {}; e._units.forEach((z) => { (g[z.quartos] ||= []).push(z); });
        t(""); t("Opções disponíveis", 15, 1);
        Object.keys(g).sort().forEach((k) => {
          const vs = g[k].map((z) => z.valor), a = g[k].map((z) => z.area).filter(Boolean);
          t(`${k}${a.length ? " · " + m2(Math.min(...a)) + (Math.max(...a) > Math.min(...a) ? " a " + m2(Math.max(...a)) : "") + " m²" : ""} · ${g[k].length} disp. · a partir de ${brl(Math.min(...vs))}`);
        });
      }
    }
    if (x.resumo) { t(""); t("O empreendimento", 15, 1); t(x.resumo); }
    (x.ficha || []).forEach(([a, b]) => t(`${a}: ${b}`));
    if ((x.lazer || []).length) { t(""); t("Lazer", 15, 1); x.lazer.forEach((s) => t("• " + s)); }
    if ((x.dif || []).length) { t(""); t("Diferenciais", 15, 1); x.dif.forEach((s) => t("• " + s)); }
    if (!u && (x.condicoes || []).length) { t(""); t("Condições de pagamento", 15, 1); x.condicoes.forEach((s) => t("• " + s)); }
    if (e.tabela) { t(""); t(e.tabela + (e.correcao ? " · " + e.correcao : ""), 10); }
  }
  t(""); t("Valores e condições sujeitos a alteração sem aviso prévio. Imagens ilustrativas.", 10);
  t(""); t(p.nome || "Renan Martins", 15, 1);
  if (p.wpp) t("WhatsApp " + p.wpp, 13);
  if (p.creci) t("CRECI " + p.creci, 12);
  t("renanmartinscorretor.com.br", 11);
  return L;
}
const pdfEsc = (s) => String(s).replace(/[^\x20-\x7E\xA0-\xFF]/g, (c) => ({ "•": "-", "—": "-", "–": "-", "“": '"', "”": '"', "‘": "'", "’": "'" }[c] || ""))
  .replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)")
  .replace(/[\x80-\xFF]/g, (c) => "\\" + c.charCodeAt(0).toString(8).padStart(3, "0"));
function pdfQuebrar(s, sz) {
  const max = Math.floor(500 / (sz * 0.52));
  const out = []; let linha = "";
  for (const w of String(s).split(/\s+/)) {
    if (linha && (linha + " " + w).length > max) { out.push(linha); linha = w; } else linha = linha ? linha + " " + w : w;
  }
  out.push(linha); return out;
}
async function pdfFoto(url) {
  if (!url) return null;
  try {
    const r = await fetch(url, { mode: "cors" }); if (!r.ok) return null;
    const bmp = await createImageBitmap(await r.blob());
    const esc2 = Math.min(1, 900 / bmp.width);
    const cv = document.createElement("canvas");
    cv.width = Math.round(bmp.width * esc2); cv.height = Math.round(bmp.height * esc2);
    cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
    const blob = await new Promise((res) => cv.toBlob(res, "image/jpeg", 0.82));
    if (!blob) return null;
    return { bytes: new Uint8Array(await blob.arrayBuffer()), w: cv.width, h: cv.height };
  } catch (e) { return null; }
}
export async function baixarPdf(i, unitId, perfil) {
  const foto = await pdfFoto(i.capa || (i.k === "v" ? (i.v.fotos || [])[0] : ((i.x || {}).fotos || [])[0]));
  const linhas = [];
  pdfLinhas(i, unitId, perfil).forEach(([s, sz, b]) => {
    if (!s) { linhas.push(["", 8, 0]); return; }
    pdfQuebrar(s, sz).forEach((q) => linhas.push([q, sz, b]));
  });
  // paginação A4 (595x842), margem 48
  const paginas = []; let pag = [], y = 842 - 48;
  if (foto) { const ih = Math.min(300, 499 * foto.h / foto.w); pag.push({ img: ih }); y -= ih + 22; }
  for (const [s, sz, b] of linhas) {
    const alt = sz * 1.45;
    if (y - alt < 48) { paginas.push(pag); pag = []; y = 842 - 48; }
    pag.push({ s, sz, b, y }); y -= alt;
  }
  paginas.push(pag);
  const objs = []; const add = (c) => { objs.push(c); return objs.length; };
  const fReg = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  const fNeg = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  let imgObj = 0;
  if (foto) imgObj = add({ stream: foto.bytes, dict: `<< /Type /XObject /Subtype /Image /Width ${foto.w} /Height ${foto.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${foto.bytes.length} >>` });
  const pageObjs = [];
  paginas.forEach((pg) => {
    let cs = "";
    pg.forEach((it) => {
      if (it.img) cs += `q 499 0 0 ${it.img.toFixed(1)} 48 ${(842 - 48 - it.img).toFixed(1)} cm /Im1 Do Q\n`;
      else if (it.s) cs += `BT /${it.b ? "F2" : "F1"} ${it.sz} Tf 0.07 0.14 0.25 rg 48 ${it.y.toFixed(1)} Td (${pdfEsc(it.s)}) Tj ET\n`;
    });
    const bytes = new TextEncoder().encode(cs);
    const cont = add({ stream: bytes, dict: `<< /Length ${bytes.length} >>` });
    pageObjs.push(add(`<< /Type /Page /Parent PAGES /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fReg} 0 R /F2 ${fNeg} 0 R >>${imgObj ? ` /XObject << /Im1 ${imgObj} 0 R >>` : ""} >> /Contents ${cont} 0 R >>`));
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
    catch (e) { aviso("Não consegui gerar o PDF agora. Tente de novo."); }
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
    if (ev.key === "ArrowRight" || ev.key === " ") { ev.preventDefault(); ir(cur + 1); }
    if (ev.key === "ArrowLeft") ir(cur - 1);
    if (ev.key === "Escape" && q(".mnu").classList.contains("open")) { menu(false); return; }
    if (ev.key === "Escape" && !document.fullscreenElement && !opts.semFechar) fechar();
  });
  let x0 = null;
  let y0 = null, multi = false;
  q(".stage").addEventListener("touchstart", (ev) => { multi = ev.touches.length > 1; x0 = ev.touches[0].clientX; y0 = ev.touches[0].clientY; }, { passive: true });
  q(".stage").addEventListener("touchmove", (ev) => { if (ev.touches.length > 1) multi = true; }, { passive: true });
  q(".stage").addEventListener("touchend", (ev) => { if (x0 == null) return; const dx = ev.changedTouches[0].clientX - x0, dy = ev.changedTouches[0].clientY - y0;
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
  EL.querySelector(".tt").textContent = atual.titulo;
  const sec = EL.querySelector(".sec");
  sec.innerHTML = [...EL.querySelectorAll(".sl")].map((s, k) => s.dataset.sec ? `<button class="b" type="button" data-go="${k}">${esc(s.dataset.sec)}</button>` : "").join("");
  const mg = EL.querySelector(".mg"); mg.innerHTML = sec.innerHTML;
  EL.querySelectorAll(".sec [data-go],.mg [data-go]").forEach((b) => (b.onclick = () => { ir(+b.dataset.go); menu(false); }));
  EL.hidden = false; document.body.style.overflow = "hidden";
  ir(0);
}
