// Gera páginas estáticas por empreendimento, sitemap e links para o Google
// a partir dos dados que já estão no index.html (EMPS, UNITS, IMGS).
// Roda no GitHub Actions depois de baixar o site do Wix.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://renanmartinscorretor.com.br";
const WA = "5547992011013";

// Empreendimentos extras (tools/extra-emps.js) e imagens com caminho local: injetados no index.html
{
  let h0 = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const MARK = "EMPS.forEach(e=>{e.imgs=IMGS[e.id]||[];});";
  const MARK_EMP0 = "const EMP = Object.fromEntries(EMPS.map(e=>[e.id,e]));";
  /* já injetado antes: remove a versão antiga para reinjetar a atual */
  { const a1 = h0.indexOf("/* extra-emps-1 */"), b1 = a1 >= 0 ? h0.indexOf(MARK_EMP0, a1) : -1;
    if (a1 >= 0 && b1 > a1) h0 = h0.slice(0, a1) + h0.slice(b1);
    const a2 = h0.indexOf("/* extra-emps */"), b2 = a2 >= 0 ? h0.indexOf(MARK, a2) : -1;
    if (a2 >= 0 && b2 > a2) h0 = h0.slice(0, a2) + h0.slice(b2);
    h0 = h0.replace("Object.assign(MAPQ,MAPQ_EXTRA);", ""); }
  if (!h0.includes("/* extra-emps */") && h0.includes(MARK)) {
    const extra = fs.readFileSync(path.join(ROOT, "tools", "extra-emps.js"), "utf8");
    const [parte1, parte2] = extra.split("//--IMGS--");
    const MARK_EMP = "const EMP = Object.fromEntries(EMPS.map(e=>[e.id,e]));";
    if (h0.includes(MARK_EMP)) { h0 = h0.replace(MARK_EMP, "/* extra-emps-1 */\n" + parte1 + "\n" + MARK_EMP); h0 = h0.replace(MARK, "/* extra-emps */var MAPQ_EXTRA={};\n" + (parte2 || "") + "\n" + MARK); }
    else h0 = h0.replace(MARK, "/* extra-emps */var MAPQ_EXTRA={};\n" + extra + "\n" + MARK);
    h0 = h0.replace("Object.assign(MAPQ,{", "Object.assign(MAPQ,MAPQ_EXTRA);Object.assign(MAPQ,{");
  }
  h0 = h0.replace("const im=(id,w,h)=>W+id+", "const im=(id,w,h)=>/^(\\/|http)/.test(id)?id:W+id+");
  h0 = h0.replace("const imFull=id=>W+id+", "const imFull=id=>/^(\\/|http)/.test(id)?id:W+id+");
  /* POIS/POIS_ALL: o index.html baixado do Wix NÃO traz os pontos de interesse
     próximos (nem POIS nem POIS_ALL) — sem isto, a leitura abaixo acha nada e a
     proteção 1b interrompe a sincronização. Injeta a partir dos arquivos do
     repositório (tools/pois-all.json e tools/pois.json, mesmo padrão do
     extra-emps), logo depois do marcador dos EMPS, posição que as remoções
     acima não apagam. Só injeta se a constante ainda não estiver no arquivo. */
  {
    const MARKP = "EMPS.forEach(e=>{e.imgs=IMGS[e.id]||[];});";
    const inj = (nome, arq) => {
      if (new RegExp("const\\s+" + nome + "\\s*=").test(h0) || !h0.includes(MARKP)) return;
      try {
        const dados = fs.readFileSync(path.join(ROOT, "tools", arq), "utf8").trim();
        h0 = h0.replace(MARKP, MARKP + "\nconst " + nome + "=" + dados + ";");
        console.log("POIS: " + nome + " injetado no index.html a partir de tools/" + arq + ".");
      } catch (e) { console.log("POIS: tools/" + arq + " não encontrado; " + nome + " não injetado."); }
    };
    inj("POIS_ALL", "pois-all.json");
    inj("POIS", "pois.json");
  }
  fs.writeFileSync(path.join(ROOT, "index.html"), h0);
}
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

// ---------- 1. Ler os dados do site ----------
/* Extração robusta de uma constante-objeto ("const NOME={...}") do index.html:
   procura em QUALQUER posição do arquivo (não depende de marcador) e lê o
   objeto JSON completo por balanceamento de chaves, respeitando strings e
   escapes — imune a ";\n" dentro de textos e a formatação do arquivo. */
function extrairConstJSON(s, nome) {
  const m = new RegExp("const\\s+" + nome + "\\s*=").exec(s);
  if (!m) return null;
  const i = s.indexOf("{", m.index + m[0].length);
  if (i < 0) return null;
  let depth = 0, str = false, esc = false;
  for (let n = i; n < s.length; n++) {
    const c = s[n];
    if (str) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') str = false;
    } else if (c === '"') str = true;
    else if (c === "{") depth++;
    else if (c === "}") {
      depth--;
      if (!depth) {
        try { return JSON.parse(s.slice(i, n + 1)); }
        catch (e) { console.log(nome + ": JSON inválido no index.html:", e.message); return null; }
      }
    }
  }
  return null;
}
/* Fallback: dados de POIS_ALL guardados no repositório (tools/pois-all.json),
   para quando o index.html baixado do Wix vier sem os pontos próximos. */
function lerPoisArquivo() {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "pois-all.json"), "utf8")); }
  catch (e) { return null; }
}

function lerDados(s) {
  const a = s.indexOf(">", s.lastIndexOf("<script", s.indexOf("const EMPS"))) + 1;
  const mark = "EMPS.forEach(e=>{e.imgs=IMGS[e.id]||[];});";
  const b = s.indexOf(mark, a);
  if (a <= 0 || b < 0) throw new Error("Não achei os dados no index.html");
  const stub = new Proxy(function () {}, {
    get: (t, k) => (k === Symbol.toPrimitive ? () => "" : stub),
    apply: () => stub,
    construct: () => stub,
  });
  const ctx = {
    console, document: stub, window: stub, localStorage: stub, navigator: stub,
    location: { hash: "" }, setTimeout: () => 0, addEventListener: () => 0,
  };
  vm.createContext(ctx);
  vm.runInContext(s.slice(a, b + mark.length) + "\n;globalThis.__D={EMPS,UNITS};", ctx, { timeout: 5000 });
  /* POIS_ALL: extração robusta (qualquer posição, objeto JSON completo por
     balanceamento de chaves). Se o index.html não trouxer os dados — caso do
     arquivo baixado do Wix, que não tem POIS_ALL — usa o fallback do
     repositório, tools/pois-all.json. Sem nenhuma das fontes, fica {} e a
     proteção 1b interrompe a geração com o motivo, como foi desenhado. */
  let poisAll = extrairConstJSON(s, "POIS_ALL");
  if (!poisAll || !Object.keys(poisAll).length) {
    poisAll = lerPoisArquivo();
    if (poisAll) console.log("POIS_ALL: index.html sem os dados; usando tools/pois-all.json (" + Object.keys(poisAll).length + " itens).");
    else console.log("POIS_ALL: não achei no index.html nem em tools/pois-all.json.");
  }
  ctx.__D.POIS_ALL = poisAll || {};
  return ctx.__D;
}

const { EMPS, UNITS, POIS_ALL } = lerDados(html);

/* Correção Babitonga (29/12/2026): os materiais da Rôgga divergem na distância
   da praia (100 m × 270 m) e o Renan não confirmou nenhuma — remover o
   praia_m do Babitonga para o slide Localização NÃO afirmar distância da
   praia. Endereço, mapa e os demais pontos próximos ficam. Vale para
   qualquer fonte do POIS_ALL (index.html ou tools/pois-all.json). */
if (POIS_ALL.babitonga) delete POIS_ALL.babitonga.praia_m;

// ---------- 1b. Proteção: todo empreendimento precisa de pontos próximos ----------
// Mapa + pontos de interesse próximos em TODOS os empreendimentos e imóveis
// (pedido do Renan em 27/12/2026). Se a sincronização apagar os POIS de
// algum empreendimento, a geração falha em vez de publicar sem.
{
  const semPois = EMPS.filter((e) => { const P = POIS_ALL[e.id]; return !P || (!P.pois.length && !P.praia_m); }).map((e) => e.id);
  if (semPois.length) throw new Error("POIS: empreendimentos sem pontos de interesse próximos: " + semPois.join(", ") + " — sincronização interrompida.");
}

// ---------- 2. Utilidades ----------
const esc = (t) => String(t == null ? "" : t)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const brl = (v) => "R$ " + Number(v).toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
const m2 = (v) => (v ? Number(v).toLocaleString("pt-BR", { maximumFractionDigits: 2 }) + " m²" : "");
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const entregaTxt = (e) => {
  if (!e.entrega) return e.pronto || e.status === "Pronto" ? "Pronto para morar" : "Data de entrega a confirmar com o Renan";
  const [y, m] = String(e.entrega).split("-");
  return MESES[Number(m) - 1] + "/" + y;
};
const img = (id, w, h) => /^(\/|http)/.test(id) ? (id.startsWith("/") ? SITE + id : id) : "https://static.wixstatic.com/media/ad50e8_" + id + "~mv2.jpg/v1/fill/w_" + w + ",h_" + h + ",al_c,q_80,enc_auto/foto.jpg";
const wa = (t) => "https://wa.me/" + WA + "?text=" + encodeURIComponent(t);
const slug = (e) => e.id;
const fmtDist = (m) => (m == null ? "" : m < 1000 ? "± " + Math.round(m / 10) * 10 + " m" : "± " + (m / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " km");
const poisHTML = (id, nome) => {
  const P = POIS_ALL[id]; if (!P || (!P.pois.length && !P.praia_m)) return "";
  const itens = [];
  if (P.praia_m) itens.push({ catLabel: "Praia", nome: "Praia e calçadão", m: P.praia_m });
  P.pois.forEach((p) => itens.push(p));
  itens.sort((a, b) => a.m - b.m);
  const lis = itens.slice(0, 12).map((p) => `<li><span class="pc">${esc(p.catLabel)}</span> ${esc(p.nome)} <b>${esc(fmtDist(p.m))}</b></li>`).join("");
  return `<h2>Pontos de interesse próximos</h2><p class="lead">Tudo pertinho do ${esc(nome)}:</p><ul class="pois">${lis}</ul><p class="aviso">Distâncias aproximadas em linha reta, levantadas em mapas públicos (OpenStreetMap).</p>`;
};
const local = (e) => [e.bairro && e.bairro !== e.cidade ? e.bairro : "", e.cidade + "/SC"].filter(Boolean).join(", ");
const tipos = (us) => {
  const set = [...new Set(us.map((u) => String(u.quartos || "").split("·")[0].trim()).filter(Boolean))];
  return set.join(", ");
};

const CSS = `
:root{--b:#13233F;--bd:#0B1628;--g:#C29A4E;--n:#254761;--bg:#FBF7F1;--soft:#F4ECE2;--line:#EADFD3;--ink:#1B1B1F;--mute:#6B6670}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:"Plus Jakarta Sans",Arial,sans-serif;line-height:1.6}
a{color:var(--b)}header{background:var(--b);color:#fff}header .w{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 20px}
.brand{display:flex;align-items:center;gap:12px;color:#fff;text-decoration:none}.brand img{width:44px;height:44px}
.brand b{display:block;font-family:Marcellus,Georgia,serif;font-weight:400;letter-spacing:.12em;font-size:17px}.brand small{display:block;color:#E8C98E;letter-spacing:.22em;font-size:9.5px;text-transform:uppercase}
.w{max-width:1080px;margin:0 auto;padding:0 20px}.top-cta{background:#fff;color:var(--b);padding:9px 16px;border-radius:999px;text-decoration:none;font-weight:600;font-size:14px;white-space:nowrap}
.hero{border-radius:22px;overflow:hidden;margin:22px 0;aspect-ratio:16/8;background:#ddd center/cover}
.crumb{font-size:13px;color:var(--mute);margin-top:18px}.crumb a{color:var(--mute)}
h1{font-family:Marcellus,Georgia,serif;font-weight:400;color:var(--b);font-size:clamp(30px,5vw,46px);line-height:1.1;margin:8px 0 6px}
h2{font-family:Marcellus,Georgia,serif;font-weight:400;color:var(--b);font-size:26px;margin:38px 0 12px}
.cap{color:var(--g);text-transform:uppercase;letter-spacing:.16em;font-size:12px;font-weight:600}
.lead{font-size:18px;color:#3B424B}.kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:22px 0}
.kv div{background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 14px}.kv dt{font-size:12px;color:var(--mute);text-transform:uppercase;letter-spacing:.1em}.kv dd{margin:2px 0 0;font-weight:600}
table{width:100%;border-collapse:collapse;background:#fff;border-radius:14px;overflow:hidden;border:1px solid var(--line);font-size:14.5px}
th,td{padding:10px 12px;text-align:left;border-bottom:1px solid var(--line)}th{background:var(--soft);font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--mute)}
td.v{font-weight:700;white-space:nowrap}.mar{display:inline-block;background:#E9F3F1;color:#0B4F5C;border-radius:999px;padding:1px 8px;font-size:12px;font-weight:600;margin-left:6px}
ul.cols{columns:2;padding-left:18px}@media(max-width:640px){ul.cols{columns:1}.tw{overflow-x:auto}}
.btn{display:inline-block;background:#1E8E5A;color:#fff;text-decoration:none;padding:13px 20px;border-radius:999px;font-weight:700;margin:6px 8px 6px 0}.btn.l{background:#fff;color:var(--b);border:1px solid var(--b)}
.aviso{font-size:13px;color:var(--mute);margin-top:10px}.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px;margin:22px 0}
.card{background:#fff;border:1px solid var(--line);border-radius:18px;overflow:hidden;text-decoration:none;color:inherit;display:block}.card .ph{aspect-ratio:16/10;background:#ddd center/cover}.card .tx{padding:14px 16px}.card h3{font-family:Marcellus,Georgia,serif;font-weight:400;color:var(--b);font-size:22px;margin:4px 0}
.avf{background:#E9EEF6;border-top:1px solid #D3DCE9;margin-top:56px;padding:22px 0}.avf .w{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}.avf p{margin:0;max-width:78ch;color:#0B1628;font-size:15px}.avf .btn{background:var(--b);margin:0}
.gal{display:grid;grid-template-columns:2fr 1fr 1fr;grid-template-rows:200px 200px;gap:8px;margin:22px 0;border-radius:22px;overflow:hidden;position:relative}.gal button{border:0;padding:0;cursor:zoom-in;background:#ddd center/cover}.gal .g0{grid-row:1/3}.gmore{position:absolute;right:14px;bottom:14px;background:rgba(0,0,0,.65);color:#fff;border-radius:999px;padding:7px 14px;font-weight:600;font-size:14px;cursor:pointer}
@media(max-width:700px){.gal{grid-template-columns:1fr 1fr;grid-template-rows:240px 120px}.gal .g0{grid-column:1/3;grid-row:auto}.gal button:nth-child(n+4){display:none}}
.gridf{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px}.gridf button{border:0;padding:0;cursor:zoom-in;border-radius:10px;overflow:hidden;aspect-ratio:4/3;background:#ddd}.gridf img{width:100%;height:100%;object-fit:cover;display:block}
.lb{position:fixed;inset:0;background:rgba(10,6,7,.94);z-index:50;display:flex;align-items:center;justify-content:center}.lb[hidden]{display:none}.lb img{max-width:92vw;max-height:86vh;border-radius:8px}.lb button{position:absolute;background:rgba(255,255,255,.12);color:#fff;border:0;width:48px;height:48px;border-radius:50%;font-size:28px;cursor:pointer}.lbx{top:16px;right:16px}.lbp{left:16px}.lbn{right:16px}.lbc{position:absolute;bottom:16px;color:#fff;font-size:14px}
footer{background:var(--bd);color:#C9D3E2;margin-top:0;padding:30px 0;font-size:14px}footer a{color:#E9EEF6}
`;

function pagina({ title, desc, canon, body, ld, image }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canon}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canon}">
${image ? `<meta property="og:image" content="${image}">` : ""}
<meta name="theme-color" content="#13233F">
<link rel="icon" href="/logo/icon-512.png?v=2" type="image/png">
<link rel="alternate icon" href="/favicon.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Marcellus&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<header><div class="w"><a class="brand" href="/"><img src="/logo/logo-rm.png" alt="" width="99" height="44" style="height:44px;width:auto"><span><b>RENAN MARTINS</b><small>Corretor de Imóveis</small></span></a>
<a class="top-cta" href="${wa("Olá Renan, vim pelo seu site.")}">WhatsApp</a></div></header>
<main class="w">
${body}
</main>
<div class="avf"><div class="w"><p><b>Atendimento pessoal.</b> Me chama no WhatsApp e eu te apresento as opções que combinam com você.</p><a class="btn" href="${wa("Olá Renan, quero confirmar valores e disponibilidade.")}">Falar com o Renan</a></div></div>
<footer><div class="w">
<p><b>Renan Martins · Corretor de Imóveis em Itapoá/SC</b> · CRECI 77906F<br>Cleverson Imóveis LTDA · CRECI-J 6734-J · Av. 780 André Rodrigues de Freitas, 287 · Itapema do Norte, Itapoá/SC</p>
<p>WhatsApp <a href="${wa("Olá Renan, vim pelo seu site.")}">(47) 99201-1013</a> · <a href="https://www.instagram.com/r.martinscorretor/">@r.martinscorretor</a> · <a href="/">Site completo</a> · <a href="/guia-itapoa.html">Guia de Itapoá</a></p>
<p class="aviso" style="color:#C9D3E2">Renan Fernandes de Bittencourt Martins — Corretor de Imóveis | CRECI-SC 77906F. Site pessoal de apresentação e atendimento comercial. Todos os imóveis divulgados pertencem à carteira da Cleverson Imóveis (CV Imóveis, CRECI-J 9468-J), responsável pela intermediação. Valores e disponibilidade sujeitos a alteração sem aviso prévio.</p>
</div></footer>
<script src="/js/lead.js" defer></script>
</body>
</html>
`;
}

const AGENTE = {
  "@type": "RealEstateAgent",
  "@id": SITE + "/#corretor",
  name: "Renan Martins · Corretor de Imóveis",
  url: SITE + "/",
  image: SITE + "/apple-touch-icon.png",
  logo: SITE + "/logo/icon-512.png",
  telephone: "+55 47 99201-1013",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. 780 André Rodrigues de Freitas, 287",
    addressLocality: "Itapoá",
    addressRegion: "SC",
    addressCountry: "BR",
  },
  areaServed: ["Itapoá", "Litoral Norte de Santa Catarina"],
  sameAs: [
    "https://www.instagram.com/r.martinscorretor/",
    "https://www.tiktok.com/@renanmartins.cor",
    "https://www.youtube.com/channel/UCJZcB5OzFQ_VAmShAqpu5UQ",
  ],
};

// ---------- 3. Página de cada empreendimento ----------
const gerados = [];
const dirImoveis = path.join(ROOT, "imoveis");
fs.mkdirSync(dirImoveis, { recursive: true });

for (const e of EMPS) {
  const us = UNITS.filter((u) => u.emp === e.id && u.valor).sort((a, b) => a.valor - b.valor);
  const min = us.length ? us[0].valor : null;
  const tp = tipos(us);
  const url = SITE + "/imoveis/" + slug(e) + "/";
  const capa = e.imgs && e.imgs.length ? img(e.imgs[0], 1600, 800) : null;
  const statusTxt = e.status || "";
  const tipoImovel = e.pronto || e.status === "Pronto" ? "Apartamentos prontos" : "Apartamentos na planta";

  const title = `${e.nome} · ${tipoImovel.toLowerCase().replace(/^a/, "A")} em ${local(e)}${min ? " a partir de " + brl(min) : ""} | Renan Martins`;
  const desc = `${e.nome} (${e.incorp}) em ${local(e)}: ${e.resumo || ""} ${min ? "Unidades a partir de " + brl(min) + "." : ""} Entrega: ${entregaTxt(e)}. Tabela e fluxo de pagamento com o corretor Renan Martins.`.replace(/\s+/g, " ").trim().slice(0, 300);

  let b = `<p class="crumb"><a href="/">Início</a> › <a href="/imoveis/">Imóveis em Itapoá</a> › ${esc(e.nome)}</p>`;
  if (capa) b += `<div class="hero" role="img" aria-label="${esc(e.nome)} · imagem ilustrativa" style="background-image:url('${capa}')"></div>`;
  b += `<p class="cap">${esc(e.incorp)} · ${esc(statusTxt)}</p><h1>${esc(e.nome)} · ${esc(local(e))}</h1>`;
  if (e.resumo) b += `<p class="lead">${esc(e.resumo)}</p>`;
  b += `<dl class="kv">
<div><dt>Localização</dt><dd>${esc(e.endereco || local(e))}</dd></div>
<div><dt>Entrega</dt><dd>${esc(entregaTxt(e))}</dd></div>
${tp ? `<div><dt>Tipologias</dt><dd>${esc(tp)}</dd></div>` : ""}
${min ? `<div><dt>A partir de</dt><dd>${brl(min)}</dd></div>` : `<div><dt>Valores</dt><dd>Sob consulta</dd></div>`}
${us.length ? `<div><dt>Unidades disponíveis</dt><dd>${us.length}</dd></div>` : ""}
</dl>`;
  b += `<a class="btn" href="${wa("Olá Renan, vi no seu site o " + e.nome + " e quero saber mais.")}">Quero saber mais pelo WhatsApp</a>`;
  b += `<a class="btn l" href="/#emp-${e.id}">Ver fluxo de pagamento e simulador</a>`;
  b += poisHTML(e.id, e.nome);

  if (us.length) {
    b += `<h2>Unidades disponíveis</h2><div class="tw"><table><thead><tr><th>Unidade</th><th>Tipologia</th><th>Área privativa</th><th>Posição</th><th>Valor</th></tr></thead><tbody>`;
    for (const u of us) {
      b += `<tr><td>${esc(u.un)}${u.mar === "fm" ? '<span class="mar">face mar</span>' : ""}</td><td>${esc(u.quartos || "")}</td><td>${m2(u.area)}</td><td>${esc(u.pos || "")}</td><td class="v">${brl(u.valor)}</td></tr>`;
    }
    b += `</tbody></table></div>`;
    b += `<p class="aviso">${esc(e.tabela || "")}${e.tabela ? ". " : ""}${esc(e.aviso || "Valores podem mudar sem aviso prévio.")}</p>`;
  }
  if (e.ficha && e.ficha.length) {
    b += `<h2>Ficha técnica</h2><dl class="kv">` + e.ficha.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("") + `</dl>`;
  }
  if (e.lazer && e.lazer.length) b += `<h2>Lazer</h2><ul class="cols">` + e.lazer.map((x) => `<li>${esc(x)}</li>`).join("") + `</ul>`;
  if (e.dif && e.dif.length) b += `<h2>Diferenciais</h2><ul class="cols">` + e.dif.map((x) => `<li>${esc(x)}</li>`).join("") + `</ul>`;
  if (e.condicoes && e.condicoes.length) b += `<h2>Condições de pagamento</h2><ul>` + e.condicoes.map((x) => `<li>${esc(x)}</li>`).join("") + `</ul><p class="aviso">${esc(e.correcao || "")}</p>`;
  b += `<h2>Fale com o corretor</h2><p>Sou o Renan Martins, corretor de imóveis em Itapoá. Te mando a tabela atualizada, o fluxo de pagamento da unidade que você escolher e marco uma visita ao decorado ou ao terreno.</p>
<a class="btn" href="${wa("Olá Renan, vi no seu site o " + e.nome + " e quero saber mais.")}">Chamar no WhatsApp</a>`;

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      AGENTE,
      {
        "@type": "Residence",
        name: e.nome,
        description: e.resumo || desc,
        url,
        ...(capa ? { image: capa } : {}),
        address: { "@type": "PostalAddress", streetAddress: e.endereco || "", addressLocality: e.cidade, addressRegion: "SC", addressCountry: "BR" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Imóveis em Itapoá", item: SITE + "/imoveis/" },
          { "@type": "ListItem", position: 3, name: e.nome, item: url },
        ],
      },
    ],
  };

  const out = pagina({ title, desc, canon: url, body: b, ld, image: capa });
  const dir = path.join(dirImoveis, slug(e));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), out);
  gerados.push({ e, url, min, capa, tp, n: us.length, tipoImovel });
}

// ---------- 3b. Imóveis à venda (catálogo copiado da Cleverson Imóveis) ----------
const VENDA = [];
{
  let cat = null;
  try { cat = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "cleverson.json"), "utf8")); } catch (e) {}
  // Valor claramente inválido para venda (ex.: R$ 1.200) vira "valor a consultar"
  if (cat && cat.imoveis) for (const it of cat.imoveis) if (!(Number(it.preco) >= 10000)) it.preco = 0;
  /* Correção Cais do Porto (29/12/2026): o item apartamento-terreo (Residencial
     Cais do Porto, ref. 186 da Cleverson) vem da fonte só com o número ("619")
     e com o bairro preenchido com o nome do residencial ("Cais do Porto").
     Com isso, o mapa da apresentação buscava "619, Cais do Porto, Itapoá" e
     caía no restaurante homônimo (Av. André Rodrigues de Freitas, Itapema do
     Norte), e os pontos próximos estavam calculados de âncora errada.
     Endereço real confirmado nos anúncios do mesmo imóvel (Imovelweb ids
     3025019729 e 3022740199; VivaReal/ZAP id 2823284622): Rua Leônidas
     Antônio Costa, nº 619, Centro (Balneário Itapoá), Itapoá/SC — o número
     619 é o da própria fonte. Corrige aqui, ponto que a sincronização do
     Wix não apaga (mesmo padrão da correção do Babitonga); os pontos
     próximos recalculados dessa âncora estão em tools/pois-all.json. */
  if (cat && cat.imoveis) for (const it of cat.imoveis) if (it.id === "apartamento-terreo") { it.endereco = "Rua Leônidas Antônio Costa, 619"; it.bairro = "Centro"; }
  /* Imóveis novos ainda não vindos na sincronização (tools/novos-venda.json,
     mesmo padrão do extra-emps/POIS): injeta no catálogo os que faltarem.
     Dedup por id E por Referência (campos) — quando a fonte passar a trazer
     o imóvel, a versão da fonte fica e nada duplica. Idempotente. */
  if (cat && cat.imoveis) {
    try {
      const nv = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "novos-venda.json"), "utf8"));
      const lista = Array.isArray(nv) ? nv : nv.imoveis || [];
      const idsTem = new Set(cat.imoveis.map((x) => x.id));
      const refsTem = new Set(cat.imoveis.map((x) => (x.campos || {})["Referência"]).filter(Boolean));
      let add = 0;
      for (const it of lista) {
        if (!it || !it.id || idsTem.has(it.id)) continue;
        const ref = (it.campos || {})["Referência"];
        if (ref && refsTem.has(ref)) continue;
        cat.imoveis.push(it); idsTem.add(it.id); if (ref) refsTem.add(ref); add++;
      }
      console.log("NOVOS-VENDA: " + add + " imóvel(is) novo(s) injetado(s) de tools/novos-venda.json (catálogo com " + cat.imoveis.length + ").");
    } catch (e) { console.log("NOVOS-VENDA: tools/novos-venda.json não lido (" + e.message + "); seguindo só com o catálogo da fonte."); }
  }
  const dirVenda = path.join(dirImoveis, "venda");
  if (cat && cat.imoveis && cat.imoveis.length) {
    fs.mkdirSync(dirVenda, { recursive: true });
    const titulo = (t) => (t === t.toUpperCase() ? t.toLowerCase().replace(/(^|[\s\-\/(])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()).replace(/\b(De|Da|Do|Das|Dos|E|Com|A|Ao|No|Na|Em)\b/g, (w) => w.toLowerCase()).replace(/^./, (c) => c.toUpperCase()) : t);
    const tipoDe = (it) => {
      const t = (it.campos["Tipo de Imóvel"] || "") + " " + it.nome;
      if (/terreno|lote/i.test(t)) return "terreno";
      if (/apartamento|cobertura|studio|kitnet|flat|giardino|garden/i.test(t)) return "apartamento";
      if (/casa|sobrado|geminad|chal[eé]|triplex|duplex/i.test(t)) return "casa";
      return "apartamento";
    };
    const num = (v) => { const m = String(v || "").match(/\d+/); return m ? Number(m[0]) : 0; };
    const areaDe = (c) => {
      for (const [k, suf] of [["Área Privada", "priv."], ["Área Útil", "útil"], ["Área Total", "total"], ["Terreno", "terreno"]]) if (c[k]) return c[k] + " " + suf;
      return "";
    };
    for (const it of cat.imoveis) {
      const c = it.campos || {};
      const tipo = tipoDe(it);
      const est = c["Estágio do Imóvel"] || "";
      const fase = tipo === "apartamento" && est && !/pronto/i.test(est) ? "planta" : "";
      const qm = String(c["Quartos"] || c["Quarto"] || "").match(/(\d+)(?:.*?(\d+)\s*su[ií]te)?/i);
      const q = qm ? Number(qm[1]) : it.quartos || 0;
      const s2 = qm && qm[2] ? Number(qm[2]) : 0;
      const v = num(c["Vagas"] || c["Vaga"]);
      const nome = titulo(it.nome);
      const local2 = [it.bairro, it.cidade].filter(Boolean).join(", ");
      const url = SITE + "/imoveis/venda/" + it.id + "/";
      VENDA.push({ it, nome, tipo, fase, est, q, s: s2, v, area: areaDe(c), url, local: local2 });
    }
    for (const g of VENDA) {
      const { it } = g;
      const c = it.campos || {};
      const desc = (it.descricao || "").split(/\n+/).map((l) => l.trim()).filter((l) => l && !/saiba mais|clique (aqui|em)/i.test(l));
      const fotos = it.fotos || [];
      const tipoTxt = g.tipo === "terreno" ? "Terreno" : g.tipo === "casa" ? "Casa" : g.fase ? "Apartamento na planta" : "Apartamento";
      const title = `${g.nome} · ${tipoTxt.toLowerCase()} à venda em ${g.local}${it.preco ? " · " + brl(it.preco) : ""} | Renan Martins`;
      const descMeta = (`${tipoTxt} à venda em ${g.local}` + (it.preco ? ` por ${brl(it.preco)}` : "") + ". " + desc.join(" ")).replace(/\s+/g, " ").slice(0, 290);
      const ficha = [
        ["Tipo", c["Tipo de Imóvel"] ? c["Tipo de Imóvel"].replace(/^Residencial\s*»\s*/, "") : tipoTxt],
        ["Estágio", g.est],
        ["Quartos", c["Quartos"] || c["Quarto"]],
        ["Banheiros", c["Banheiros"] || c["Banheiro"]],
        ["Vagas", c["Vagas"] || c["Vaga"]],
        ["Área privativa", c["Área Privada"]],
        ["Área útil", c["Área Útil"]],
        ["Área total", c["Área Total"]],
        ["Terreno", c["Terreno"]],
        ["Frente × fundos", c["Largura da Frente"] && c["Largura dos Fundos"] ? c["Largura da Frente"] + " × " + c["Largura dos Fundos"] : ""],
        ["Distância do mar", c["Distância do Mar (m)"] ? c["Distância do Mar (m)"] + " m" : ""],
        ["Mobília", c["Mobílias"]],
        ["Construtora", c["Construtora"]],
        ["Entrega", c["Data de Entrega"]],
        ["Ano de construção", c["Ano de Construção"]],
        ["Andar", c["Número do Andar"]],
        ["Bairro", it.bairro],
        ["Cidade", it.cidade ? it.cidade + "/SC" : ""],
      ].filter(([, v]) => v);
      const msg = `Olá Renan, vi no seu site o imóvel "${g.nome}" (${g.local}${it.preco ? ", " + brl(it.preco) : ""}) e quero saber mais.`;
      let b = `<p class="crumb"><a href="/">Início</a> › <a href="/imoveis/">Imóveis em Itapoá</a> › <a href="/imoveis/#venda">À venda</a> › ${esc(g.nome)}</p>`;
      if (fotos.length) {
        b += `<div class="gal"><button class="g0" data-i="0" style="background-image:url('${fotos[0]}')" aria-label="Ampliar foto 1"></button>` +
          fotos.slice(1, 5).map((f, n) => `<button data-i="${n + 1}" style="background-image:url('${f}')" aria-label="Ampliar foto ${n + 2}"></button>`).join("") +
          (fotos.length > 5 ? `<span class="gmore">+${fotos.length - 5} fotos</span>` : "") + `</div>`;
      }
      b += `<p class="cap">${esc(tipoTxt)}${g.est && !/pronto/i.test(g.est) ? " · " + esc(g.est) : g.est ? " · Pronto" : ""}</p><h1>${esc(g.nome)}</h1><p class="lead">${esc(g.local)}</p>`;
      b += `<dl class="kv">${it.preco ? `<div><dt>Valor</dt><dd>${brl(it.preco)}</dd></div>` : `<div><dt>Valor</dt><dd>A consultar</dd></div>`}` +
        (g.q ? `<div><dt>Quartos</dt><dd>${g.q}${g.s ? ` (${g.s} suíte${g.s > 1 ? "s" : ""})` : ""}</dd></div>` : "") +
        (g.v ? `<div><dt>Vagas</dt><dd>${g.v}</dd></div>` : "") + (g.area ? `<div><dt>Área</dt><dd>${esc(g.area)}</dd></div>` : "") + `</dl>`;
      b += `<a class="btn" href="${wa(msg)}">Tenho interesse · WhatsApp</a>`;
      if (desc.length) b += `<h2>Sobre o imóvel</h2>` + desc.map((l) => `<p>${esc(l)}</p>`).join("");
      b += `<h2>Ficha do imóvel</h2><dl class="kv">` + ficha.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("") + `</dl>`;
      if (it.comodidades && it.comodidades.length) b += `<h2>Comodidades</h2><ul class="cols">` + it.comodidades.map((x) => `<li>${esc(x)}</li>`).join("") + `</ul>`;
      if (it.geo) b += `<p><a href="https://www.google.com/maps?q=${it.geo.lat},${it.geo.lng}" target="_blank" rel="noopener">Ver localização aproximada no mapa ↗</a></p>`;
      b += poisHTML(it.id, g.nome);
      if (fotos.length > 1) b += `<h2>Todas as fotos (${fotos.length})</h2><div class="gridf">` + fotos.map((f, n) => `<button data-i="${n}" aria-label="Ampliar foto ${n + 1}"><img src="${f}" alt="${esc(g.nome)} · foto ${n + 1}" loading="lazy"></button>`).join("") + `</div>`;
      b += `<p class="aviso">Imóvel do portfólio da Cleverson Imóveis LTDA (CRECI-J 6734-J), atendimento do corretor Renan Martins (CRECI 77906F). Valor e disponibilidade podem mudar sem aviso prévio.</p>`;
      if (fotos.length) b += `<div class="lb" id="lb" hidden><button class="lbx" aria-label="Fechar">×</button><button class="lbp" aria-label="Foto anterior">‹</button><img alt=""><button class="lbn" aria-label="Próxima foto">›</button><span class="lbc"></span></div>
<script>(()=>{const F=${JSON.stringify(fotos)};const lb=document.getElementById('lb'),im=lb.querySelector('img'),c=lb.querySelector('.lbc');let i=0;const show=n=>{i=(n+F.length)%F.length;im.src=F[i];c.textContent=(i+1)+' / '+F.length;lb.hidden=false;};document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>show(+b.dataset.i));const g=document.querySelector('.gmore');if(g)g.onclick=()=>show(5);lb.querySelector('.lbx').onclick=()=>lb.hidden=true;lb.querySelector('.lbp').onclick=()=>show(i-1);lb.querySelector('.lbn').onclick=()=>show(i+1);lb.onclick=e=>{if(e.target===lb)lb.hidden=true};document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1);});})();</script>`;
      const ld = {
        "@context": "https://schema.org",
        "@graph": [AGENTE, {
          "@type": "RealEstateListing", name: g.nome, url: g.url, description: desc.join(" ").slice(0, 500),
          ...(fotos.length ? { image: fotos.slice(0, 6).map((f) => SITE + f) } : {}),
          ...(it.preco ? { offers: { "@type": "Offer", price: it.preco, priceCurrency: "BRL" } } : {}),
          address: { "@type": "PostalAddress", addressLocality: it.cidade, addressRegion: "SC", addressCountry: "BR" },
        }, { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Imóveis em Itapoá", item: SITE + "/imoveis/" },
          { "@type": "ListItem", position: 3, name: g.nome, item: g.url }] }],
      };
      const d = path.join(dirVenda, it.id);
      fs.mkdirSync(d, { recursive: true });
      fs.writeFileSync(path.join(d, "index.html"), pagina({ title, desc: descMeta, canon: g.url, body: b, ld, image: it.capa ? SITE + it.capa : null }));
    }
    const ids = new Set(VENDA.map((g) => g.it.id));
    for (const d of fs.readdirSync(dirVenda)) {
      const p = path.join(dirVenda, d);
      if (fs.statSync(p).isDirectory() && !ids.has(d)) fs.rmSync(p, { recursive: true, force: true });
    }
  }
}

// ---------- 4. Página com todos os empreendimentos ----------
{
  const url = SITE + "/imoveis/";
  let b = `<p class="crumb"><a href="/">Início</a> › Imóveis em Itapoá</p>
<p class="cap">Itapoá · Litoral Norte de Santa Catarina</p>
<h1>Imóveis à venda em Itapoá/SC</h1>
<p class="lead">Apartamentos na planta, lançamentos e imóveis prontos em Itapoá, com tabela vigente e fluxo de pagamento por unidade. Atendimento do corretor Renan Martins, da primeira conversa às chaves.</p>
<div class="cards">`;
  for (const g of gerados) {
    const e = g.e;
    b += `<a class="card" href="/imoveis/${slug(e)}/">${g.capa ? `<div class="ph" style="background-image:url('${img(e.imgs[0], 800, 500)}')"></div>` : ""}<div class="tx"><span class="cap">${esc(e.incorp)} · ${esc(e.status)}</span><h3>${esc(e.nome)}</h3><p>${esc(local(e))} · Entrega ${esc(entregaTxt(e))}${g.min ? `<br><b>A partir de ${brl(g.min)}</b>` : ""}</p></div></a>`;
  }
  b += `</div>`;
  if (VENDA.length) {
    b += `<h2 id="venda">Casas, terrenos e apartamentos à venda</h2><p>Imóveis prontos e oportunidades em Itapoá e região, com fotos e ficha completa.</p><div class="cards">`;
    for (const g of VENDA) {
      b += `<a class="card" href="/imoveis/venda/${g.it.id}/">${g.it.capa ? `<div class="ph" style="background-image:url('${g.it.capa}')"></div>` : ""}<div class="tx"><span class="cap">${esc(g.tipo === "terreno" ? "Terreno" : g.tipo === "casa" ? "Casa" : g.fase ? "Apartamento na planta" : "Apartamento")}</span><h3>${esc(g.nome)}</h3><p>${esc(g.local)}${[g.q ? g.q + " quarto" + (g.q > 1 ? "s" : "") : "", g.area].filter(Boolean).length ? "<br>" + esc([g.q ? g.q + " quarto" + (g.q > 1 ? "s" : "") : "", g.area].filter(Boolean).join(" · ")) : ""}${g.it.preco ? `<br><b>${brl(g.it.preco)}</b>` : "<br><b>Valor a consultar</b>"}</p></div></a>`;
    }
    b += `</div>`;
  }
  b += `<p class="aviso">Valores podem mudar sem aviso prévio.</p>`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      AGENTE,
      {
        "@type": "ItemList",
        name: "Imóveis à venda em Itapoá/SC",
        itemListElement: gerados.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: g.url, name: g.e.nome })),
      },
    ],
  };
  fs.writeFileSync(path.join(dirImoveis, "index.html"), pagina({
    title: "Imóveis à venda em Itapoá/SC · apartamentos na planta e prontos | Renan Martins",
    desc: "Apartamentos na planta, lançamentos e imóveis prontos em Itapoá/SC: " + gerados.map((g) => g.e.nome).join(", ") + ". Tabela, fluxo de pagamento e atendimento do corretor Renan Martins.",
    canon: url, body: b, ld,
  }));
}

// ---------- 5. Remover páginas de empreendimentos que saíram do site ----------
const ids = new Set(EMPS.map(slug));
for (const d of fs.readdirSync(dirImoveis)) {
  const p = path.join(dirImoveis, d);
  if (fs.statSync(p).isDirectory() && !ids.has(d) && d !== "venda") fs.rmSync(p, { recursive: true, force: true });
}

// ---------- 6. Links no rodapé do site principal (para o Google achar as páginas) ----------
{
  const A = "<!--seo-links-->", B = "<!--/seo-links-->";
  const bloco = `${A}<nav aria-label="Imóveis por empreendimento" style="max-width:1200px;margin:0 auto;padding:18px 20px 0;font-size:13px;line-height:1.9;opacity:.85">Imóveis em Itapoá: ` +
    gerados.map((g) => `<a href="/imoveis/${slug(g.e)}/">${esc(g.e.nome)}</a>`).join(" · ") +
    ` · <a href="/imoveis/">todos os empreendimentos</a> · <a href="/renan-martins/">Sobre Renan Martins, corretor de imóveis em Itapoá</a></nav>${B}`;
  let s = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const i = s.indexOf(A), j = s.indexOf(B);
  if (i >= 0 && j > i) s = s.slice(0, i) + bloco + s.slice(j + B.length);
  else s = s.replace("</footer>", bloco + "\n</footer>");
  fs.writeFileSync(path.join(ROOT, "index.html"), s);
}

// ---------- 6b. Catálogo de imóveis à venda dentro do site principal ----------
if (VENDA.length) {
  let s2 = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const i = s2.indexOf("const CLV=");
  const j = s2.indexOf("]];", i);
  if (i > 0 && j > i) {
    const rows = VENDA.map((g) => [g.it.id + "/", g.nome, g.tipo, g.it.bairro || "", g.it.cidade || "", g.it.preco || 0, 0, g.q, g.s, g.v, g.area, g.it.capa || "", g.fase, g.est && !/pronto/i.test(g.est) ? g.est : ""]);
    s2 = s2.slice(0, i) + "const CLV=" + JSON.stringify(rows) + ";" + s2.slice(j + 3);
    s2 = s2.replace("const CLV_URL='https://cleversonimoveis.com.br/';", "const CLV_URL='/imoveis/venda/';");
    s2 = s2.split('href="${CLV_URL+o.slug}" target="_blank" rel="noopener"').join('href="${CLV_URL+o.slug}"');
    s2 = s2.split("'+brl0(o.valor)+'").join("'+(o.valor?brl0(o.valor):'valor a consultar')+'");
    s2 = s2.split("<b>${brl0(o.valor)}</b>").join("<b>${o.valor?brl0(o.valor):'A consultar'}</b>");
    s2 = s2.replace("Ver fotos ↗</span>", "Ver fotos</span>").replace("Fotos e detalhes ↗</a>", "Fotos e detalhes</a>");
    fs.writeFileSync(path.join(ROOT, "index.html"), s2);
  }
}

// ---------- 6c. Página "Renan Martins" (para quem pesquisa o nome no Google) ----------
const PESSOA = {
  "@type": "Person",
  "@id": SITE + "/#renan",
  name: "Renan Martins",
  alternateName: ["Renan Martins Corretor", "Renan Martins Corretor de Imóveis", "r.martinscorretor"],
  jobTitle: "Corretor de Imóveis · CRECI 77906F",
  description: "Renan Martins é corretor de imóveis em Itapoá/SC (CRECI 77906F), na Cleverson Imóveis. Trabalha com lançamentos na planta, imóveis prontos e oportunidades no litoral norte de Santa Catarina.",
  url: SITE + "/renan-martins/",
  image: SITE + "/logo/icon-512.png",
  telephone: "+55 47 99201-1013",
  worksFor: { "@type": "RealEstateAgent", name: "Cleverson Imóveis LTDA", address: AGENTE.address },
  workLocation: { "@type": "Place", name: "Itapoá, SC" },
  knowsAbout: ["Imóveis em Itapoá", "Apartamentos na planta", "Lançamentos imobiliários", "Imóveis frente mar"],
  sameAs: AGENTE.sameAs,
  mainEntityOfPage: SITE + "/renan-martins/",
};
{
  const url = SITE + "/renan-martins/";
  const redes = [["Instagram", "https://www.instagram.com/r.martinscorretor/", "@r.martinscorretor"], ["TikTok", "https://www.tiktok.com/@renanmartins.cor", "@renanmartins.cor"], ["YouTube", "https://www.youtube.com/channel/UCJZcB5OzFQ_VAmShAqpu5UQ", "Canal Renan Martins"]];
  const b = `<p class="bc"><a href="/">Início</a> › Renan Martins</p>
<div style="display:flex;gap:28px;align-items:center;flex-wrap:wrap;margin:18px 0 8px"><img src="/logo/logo-completo.png" alt="Renan Martins, Corretor de Imóveis" style="width:260px;max-width:100%;background:#13233F;border-radius:18px;padding:22px">
<div style="flex:1;min-width:260px"><h1 style="margin:0">Renan Martins · Corretor de Imóveis em Itapoá/SC</h1>
<p class="lead">Sou o Renan Martins, corretor de imóveis em Itapoá, Santa Catarina (CRECI 77906F), na Cleverson Imóveis. Trabalho com lançamentos na planta, imóveis prontos e oportunidades para morar, veranear ou investir, sempre com a tabela atualizada e o fluxo de pagamento explicado parcela por parcela.</p>
<a class="btn" href="${wa("Olá Renan, vim pelo seu site.")}">Falar comigo no WhatsApp</a></div></div>
<h2>Contato</h2>
<dl class="kv"><div><dt>WhatsApp</dt><dd><a href="${wa("Olá Renan, vim pelo seu site.")}">(47) 99201-1013</a></dd></div><div><dt>CRECI</dt><dd>77906F</dd></div><div><dt>Imobiliária</dt><dd>Cleverson Imóveis LTDA · CRECI-J 6734-J</dd></div><div><dt>Escritório</dt><dd>Av. 780 André Rodrigues de Freitas, 287 · Itapema do Norte, Itapoá/SC</dd></div></dl>
<h2>Redes sociais</h2>
<ul>${redes.map(([n, u, h]) => `<li><b>${n}:</b> <a href="${u}" rel="me">${h}</a></li>`).join("")}</ul>
<h2>Imóveis que eu trabalho</h2>
<ul>${gerados.map((g) => `<li><a href="/imoveis/${slug(g.e)}/">${esc(g.e.nome)}</a> · ${esc(g.e.incorp)} · ${esc(g.e.cidade)}</li>`).join("")}</ul>
<p><a href="/imoveis/">Ver todos os empreendimentos</a> · <a href="/imoveis/#venda">Imóveis prontos à venda</a> · <a href="/guia-itapoa.html">Guia de Itapoá</a></p>`;
  fs.mkdirSync(path.join(ROOT, "renan-martins"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "renan-martins", "index.html"), pagina({
    title: "Renan Martins · Corretor de Imóveis em Itapoá/SC · CRECI 77906F",
    desc: "Renan Martins, corretor de imóveis em Itapoá/SC (CRECI 77906F). WhatsApp (47) 99201-1013, Instagram @r.martinscorretor. Lançamentos, apartamentos na planta e imóveis prontos.",
    canon: url, body: b, image: SITE + "/logo/icon-512.png",
    ld: { "@context": "https://schema.org", "@graph": [{ "@type": "ProfilePage", "@id": url, url, name: "Renan Martins · Corretor de Imóveis", mainEntity: { "@id": SITE + "/#renan" } }, PESSOA, AGENTE] },
  }));
  // Pessoa também no JSON-LD da página inicial
  let s = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const k = '{"@context":"https://schema.org","@graph":[';
  if (s.includes(k) && !s.includes('"@id":"' + SITE + '/#renan"')) {
    s = s.replace(k, k + JSON.stringify(PESSOA) + ",");
    fs.writeFileSync(path.join(ROOT, "index.html"), s);
  }
}

// ---------- 6f. Área do Corretor: versão no app.js para não ficar preso no cache ----------
{
  const md5 = (f) => require("crypto").createHash("md5").update(fs.readFileSync(f)).digest("hex").slice(0, 8);
  const va = md5(path.join(ROOT, "js", "apres.js"));
  for (const f of [path.join(ROOT, "corretores", "app.js"), path.join(ROOT, "apresentacao", "index.html")]) {
    if (!fs.existsSync(f)) continue;
    const t0 = fs.readFileSync(f, "utf8"), t1 = t0.replace(/"\/js\/apres\.js(\?v=[0-9a-z]+)?"/g, '"/js/apres.js?v=' + va + '"');
    if (t1 !== t0) fs.writeFileSync(f, t1);
  }
  const pc = path.join(ROOT, "corretores", "index.html");
  if (fs.existsSync(pc)) {
    const v = require("crypto").createHash("md5").update(fs.readFileSync(path.join(ROOT, "corretores", "app.js"))).digest("hex").slice(0, 8);
    const h0 = fs.readFileSync(pc, "utf8");
    const h1 = h0.replace(/\/corretores\/app\.js(\?v=[0-9a-f]+)?"/, "/corretores/app.js?v=" + v + '"');
    if (h1 !== h0) fs.writeFileSync(pc, h1);
  }
}

// ---------- 6e. Dados para a Área do Corretor (/corretores/) e busca por nome ----------
{
  const emps = EMPS.map((e) => ({ id: e.id, nome: e.nome, incorp: e.incorp, cidade: e.cidade, bairro: e.bairro, endereco: e.endereco,
    status: e.status, entrega: e.entrega || "", pronto: !!e.pronto, tabela: e.tabela || "", correcao: e.correcao || "", aviso: e.aviso || "",
    consulta: !!e.consulta, aPartir: e.aPartir || 0, url: "/imoveis/" + slug(e) + "/" }));
  // Plantas por unidade (mesma regra do site: PLANTAS + plantaDe no index.html)
  let plantaDe = () => null;
  try {
    const i0 = html.indexOf("const PL=(id,ext)"), i1 = html.indexOf("function plantaHTML", i0);
    if (i0 > 0 && i1 > i0) {
      const ctxP = {}; vm.createContext(ctxP);
      vm.runInContext(html.slice(i0, i1) + "\n;globalThis.__P=plantaDe;", ctxP, { timeout: 2000 });
      plantaDe = ctxP.__P;
    }
  } catch (e) { console.log("Plantas não lidas:", e.message); }
  const units = UNITS.map((u) => { let pl = null; try { pl = plantaDe(u); } catch (e) {}
    return { id: u.emp + "-" + u.key, emp: u.emp, un: u.un, quartos: u.quartos, area: u.area, vaga: u.vaga || "",
    pos: u.pos || "", valor: u.valor, mar: u.mar || null, fluxos: u.fluxos, planta: pl ? { img: pl[0].t, full: pl[0].f, legenda: pl[1] } : (u.planta ? { img: u.planta.img, full: u.planta.full, legenda: u.planta.legenda } : null) }; });
  /* Tabelas só para a Área do Corretor/apresentação (não aparecem no site público) */
  try { const op = require("./ouro-preto-tabela.js"); const e = emps.find((x) => x.id === "ouro-preto");
    if (e) { Object.assign(e, op.emp); units.push(...op.units); } } catch (err) { console.log("Tabela Ouro Preto não lida:", err.message); }
  fs.mkdirSync(path.join(ROOT, "data"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "data", "corretores.json"), JSON.stringify({ gerado: new Date().toISOString(), emps, units }));
  // Apresentação rápida (só o que já está no site)
  const apEmps = EMPS.map((e) => ({ id: e.id, resumo: e.resumo || "", ficha: e.ficha || [], lazer: e.lazer || [], dif: e.dif || [],
    condicoes: e.condicoes || [], plantas: e.plantas || [], pois: POIS_ALL[e.id] || null,
    fotos: (e.imgs || []).filter((i) => !(e.plantas || []).some((p) => p[0] === i)).map((i) => img(i, 1600, 1000)) }));
  const apVenda = VENDA.map((g) => {
    const c = g.it.campos || {};
    const info = ["Tipo de Imóvel", "Estágio do Imóvel", "Quartos", "Banheiros", "Vagas", "Área Privada", "Área Útil", "Área Total", "Terreno"]
      .filter((k) => c[k]).map((k) => [k, String(c[k]).replace(/^.*»\s*/, "")]);
    return { id: "v-" + g.it.id, nome: g.nome, tipo: g.tipo, local: g.local, endereco: g.it.endereco || "", valor: Number(g.it.preco) || 0,
      descricao: g.it.descricao || "", info, comodidades: g.it.comodidades || [], fotos: g.it.fotos || [], pois: POIS_ALL[g.it.id] || null, url: g.url.replace(SITE, "") };
  });
  fs.writeFileSync(path.join(ROOT, "data", "apresentacao.json"), JSON.stringify({ gerado: new Date().toISOString(), emps: apEmps, venda: apVenda }));

  /* Link compartilhado (/apresentacao/<id>/): uma página por imóvel, com a foto principal dele na prévia do WhatsApp */
  const tplF = path.join(ROOT, "apresentacao", "index.html");
  if (fs.existsSync(tplF)) {
    const tpl = fs.readFileSync(tplF, "utf8");
    const meta = (pg, prop) => { const m = pg.match(new RegExp('<meta property="' + prop + '" content="([^"]*)"')); return m ? m[1] : ""; };
    const ogImg = (u) => u.replace(/\/v1\/(fill|fit)\/w_\d+,h_\d+[^/]*\//, "/v1/fill/w_1200,h_630,al_c,q_80,enc_auto/");
    const alvos = EMPS.map((e) => ({ id: e.id, nome: e.nome, pg: "/imoveis/" + slug(e) + "/" }))
      .concat(VENDA.map((g) => ({ id: "v-" + g.it.id, nome: g.nome, pg: g.url.replace(SITE, "") })));
    const feitos = new Set();
    for (const a of alvos) {
      const f = path.join(ROOT, a.pg, "index.html");
      if (!fs.existsSync(f) || !/^[a-z0-9-]+$/i.test(a.id)) continue;
      const pg = fs.readFileSync(f, "utf8");
      const im = meta(pg, "og:image");
      let ds = meta(pg, "og:description"); if (ds.length > 190) ds = ds.slice(0, 187).replace(/\s\S*$/, "") + "…";
      if (/R\$/.test(ds)) ds += " Valores podem mudar sem aviso prévio.";
      const url = SITE + "/apresentacao/" + a.id + "/";
      const out = tpl
        .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(a.nome)} · Renan Martins Corretor">`)
        .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${ds || "Fotos, ficha e valores do imóvel. Valores podem mudar sem aviso prévio."}">`)
        .replace(/<meta property="og:image" content="[^"]*">/, im ? `<meta property="og:image" content="${ogImg(im)}">\n<meta property="og:url" content="${url}">\n<meta property="og:type" content="website">\n<meta name="twitter:card" content="summary_large_image">` : "$&")
        .replace(/<title>[^<]*<\/title>/, `<title>${esc(a.nome)} · Apresentação · Renan Martins Corretor</title>`);
      const d = path.join(ROOT, "apresentacao", a.id);
      fs.mkdirSync(d, { recursive: true });
      fs.writeFileSync(path.join(d, "index.html"), out);
      feitos.add(a.id);
    }
    for (const n of fs.readdirSync(path.join(ROOT, "apresentacao"))) {
      const d = path.join(ROOT, "apresentacao", n);
      if (fs.statSync(d).isDirectory() && !feitos.has(n)) fs.rmSync(d, { recursive: true, force: true });
    }
  }
}

// ---------- 6d. Formulário de primeiro contato em todas as páginas ----------
for (const f of ["index.html", "guia-itapoa.html"]) {
  const p = path.join(ROOT, f);
  if (!fs.existsSync(p)) continue;
  let h = fs.readFileSync(p, "utf8");
  h = h.split('href="/logo/icon-512.png"').join('href="/logo/icon-512.png?v=2"').split('href="favicon.png"').join('href="/favicon.png?v=2"');
  if (f === "index.html" && !h.includes('href="/corretores/"')) h = h.replace(/<\/footer>(?![\s\S]*<\/footer>)/, '<p style="text-align:center;font-size:12px;opacity:.7;margin:8px 0 0"><a href="/corretores/" rel="nofollow" style="color:inherit">Área do Corretor</a></p></footer>');
  // Maquete 3D: botão em cada planta de unidade e, nos empreendimentos com plantas próprias, uma caixa "Plantas em 3D"
  if (f === "index.html" && !h.includes("/* plantas-3d */")) {
    const B1 = '<a href="${p[0].f}" target="_blank" rel="noopener">Ampliar ↗</a></figcaption></figure>`;}';
    if (h.includes(B1)) h = h.replace(B1, '<a href="${p[0].f}" target="_blank" rel="noopener">Ampliar ↗</a><a class="b3d" href="${link3D(p[0].f,u.area,(EMP[u.emp]?EMP[u.emp].nome+\' · \':\'\')+\'unidade \'+u.un)}" target="_blank" rel="noopener">🧊 Ver em 3D</a></figcaption></figure>`;}\n/* plantas-3d */function link3D(url,a,t){const m=String(url).match(/ad50e8_[0-9a-f]{32}~mv2\\.\\w+/);return m?\'/3d/?p=\'+encodeURIComponent(m[0])+(a?\'&a=\'+a:\'\')+\'&t=\'+encodeURIComponent(t||\'\'):\'#\';}');
    const B2 = "$('#empDetail').innerHTML=h;";
    if (h.includes(B2)) h = h.replace(B2, "if((e.plantas||[]).length)h+=`<div class=\"box\" style=\"margin-top:28px\"><h3>Plantas em 3D</h3><p class=\"lead\" style=\"margin-top:6px\">Maquete ilustrativa: gire, veja de cima e ande por dentro com o joystick.</p><div class=\"pl3d\">${e.plantas.filter(p=>!/Pavimento|Implanta/i.test(p[1])&&link3D(p[0],0,'')!=='#').map(p=>`<a class=\"b3d\" href=\"${link3D(p[0],0,e.nome+' · '+p[1])}\" target=\"_blank\" rel=\"noopener\">🧊 ${p[1]}</a>`).join('')}</div></div>`;\n " + B2);
    h = h.replace(/<\/head>/, '<style>/* plantas-3d */.b3d{display:inline-block;margin:6px 6px 0 0;background:#C29A4E;color:#13233F!important;font-weight:700;font-size:13px;padding:7px 13px;border-radius:999px;text-decoration:none}.planta figcaption .b3d{margin-left:10px}.pl3d{display:flex;flex-wrap:wrap;gap:4px;margin-top:12px}</style></head>');
  }
  // Carrossel de fotos do topo: Barra Soul no meio da rotação
  if (f === "index.html" && !h.includes("/* hero-barrasoul */")) {
    const A1 = "function renderHome(){";
    if (h.includes(A1)) h = h.replace(A1, `function renderHome(){/* hero-barrasoul */
 if(EMP.barrasoul&&EMP.barrasoul.imgs&&EMP.barrasoul.imgs[0]&&!HERO.some(x=>/Barra Soul/.test(x[1])))HERO.splice(Math.floor(HERO.length/2),0,[EMP.barrasoul.imgs[0],'Barra Soul Home Resort & Spa · Rottas']);`);
  }
  // Menu do cabeçalho sempre recolhido num botão "☰ Menu" (cabeçalho limpo também no computador)
  if (f === "index.html" && !h.includes("/* menu-recolhido */")) {
    h = h.replace(/<\/head>/, `<style>/* menu-recolhido */
.menu-toggle{display:block!important;margin-left:auto;font-size:14px!important;padding:10px 18px!important;cursor:pointer}
header.top nav.menu{display:none;position:absolute;top:76px;right:16px;left:auto;width:min(300px,calc(100vw - 32px));margin:0;background:#13233F;flex-direction:column;gap:2px;padding:10px;border-radius:16px;border:1px solid rgba(255,255,255,.12);box-shadow:0 18px 40px rgba(0,0,0,.28);z-index:60}
header.top nav.menu.open{display:flex}
header.top nav.menu a{color:#fff;padding:12px 14px;font-size:15.5px;border-radius:10px}
header.top nav.menu a:hover,header.top nav.menu a.on{background:rgba(255,255,255,.12);color:#fff}
header.top nav.menu a.menu-corretor{margin-top:6px;border-top:1px solid rgba(255,255,255,.14);border-radius:0 0 10px 10px;color:#E8C98E}
@media (min-width:1061px){.top .cta{display:inline-flex!important}}
@media (max-width:640px){header.top nav.menu{top:68px;right:8px;width:calc(100vw - 16px)}}
</style>
</head>`);
    h = h.replace('aria-controls="menu">Menu</button>', 'aria-controls="menu">☰ Menu</button>');
    h = h.replace(/<\/body>(?![\s\S]*<\/body>)/, `<script>/* menu-recolhido */(function(){var m=document.getElementById("menu"),t=document.getElementById("menuToggle");if(!m||!t)return;
m.addEventListener("click",function(e){if(e.target.closest("a")){m.classList.remove("open");t.setAttribute("aria-expanded","false");}});
document.addEventListener("click",function(e){if(!e.target.closest("#menu")&&!e.target.closest("#menuToggle")&&m.classList.contains("open")){m.classList.remove("open");t.setAttribute("aria-expanded","false");}});})();</script>
</body>`);
  }
  if (f === "index.html" && !h.includes('class="menu-corretor"')) h = h.replace(/(<nav class="menu" id="menu">[\s\S]*?)(\s*<\/nav>)/, '$1\n      <a href="/corretores/" class="menu-corretor" rel="nofollow">Área do Corretor</a>$2');
  if (f === "index.html" && !h.includes("/js/busca-nome.js")) h = h.replace(/<\/body>(?![\s\S]*<\/body>)/, '<script src="/js/busca-nome.js" defer></script>\n</body>');
  if (!h.includes("/js/lead.js")) h = h.replace(/<\/body>(?![\s\S]*<\/body>)/, '<script src="/js/lead.js" defer></script>\n</body>');
  fs.writeFileSync(p, h);
}


// ---------- 6g. Série Coberturas: Episódio 2 (embed YouTube po24-72gqYA, mesmo padrão do Ep1) ----------
{
  const p = path.join(ROOT, "index.html");
  let h = fs.readFileSync(p, "utf8");
  if (h.includes('id="serieModal"') && !h.includes("/* serie-ep2 */")) {
    const CAPA2 = "data:image/jpeg;base64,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";
    const WA2 = "https://wa.me/5547992011013?text=" + encodeURIComponent("Olá Renan, vi o episódio 2 da série da melhor cobertura de Itapoá e quero conhecer a cobertura de R$ 1.600.000.");
    // CSS dos dois episódios lado a lado
    h = h.replace(/<\/head>/, `<style>/* serie-ep2 */
.serie-grid{grid-template-columns:minmax(0,1fr) 396px}
.serie-thumbs{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.serie-video{width:auto}
.serie-player video{width:100%;height:100%;display:block;background:#000;object-fit:contain}
@media (max-width:900px){.serie-grid{grid-template-columns:minmax(0,1fr) 270px}}
@media (max-width:700px){.serie-grid{grid-template-columns:1fr}.serie-thumbs{max-width:300px;margin:0 auto}}
</style>
</head>`);
    // Cartão principal passa a destacar o episódio 2 (episódio 1 continua ao lado)
    h = h.replace("Série em vídeo · Episódio 1 no ar", "Série em vídeo · Episódio 2 no ar");
    h = h.replace('<p class="serie-ep">Ocean Beach Residence · Cobertura Duplex 501</p>',
      '<p class="serie-ep">Episódio 2 · Cobertura com terraço privativo e jacuzzi</p>');
    h = h.replace('<p class="serie-text">Jacuzzi para 9 pessoas, terraço privativo e vista mar. Dê o play e veja a primeira candidata por dentro.</p>',
      '<p class="serie-text">94 m² de apartamento + 90 m² de terraço privativo com área de festas, jacuzzi e churrasqueira, vista mar. Dê o play e veja a segunda candidata por dentro — o episódio 1, do Ocean Beach 501 (R$ 1.690.000), continua ao lado.</p>');
    h = h.replace(/<div class="serie-stats" aria-label="Características da cobertura">[\s\S]*?<\/div>/,
      `<div class="serie-stats" aria-label="Características da cobertura do episódio 2">
            <span>94 m² + 90 m² de terraço</span>
            <span>2 quartos + suíte vista mar</span>
            <span>2 vagas + hobby box</span>
          </div>`);
    h = h.replace('<div class="serie-price"><small>Valor</small><strong>R$ 1.690.000</strong></div>',
      '<div class="serie-price"><small>Valor · Episódio 2</small><strong>R$ 1.600.000</strong></div>');
    h = h.replace(/<div class="serie-actions">[\s\S]*?<\/div>/,
      `<div class="serie-actions">
            <button class="btn" type="button" data-serie-open-ep2>▶ Ver episódio 2</button>
            <button class="btn line" type="button" data-serie-open>▶ Episódio 1</button>
            <a class="btn line" href="${WA2}" target="_blank" rel="noopener">Quero conhecer</a>
          </div>`);
    // Miniaturas dos dois episódios lado a lado
    h = h.replace(/<div class="serie-video">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/,
      `<div class="serie-thumbs">
          <div class="serie-video">
            <button class="serie-thumb" type="button" data-serie-open-ep2 aria-label="Assistir ao episódio 2 em tela cheia">
              <img src="${CAPA2}" alt="Episódio 2: cobertura com terraço privativo e jacuzzi" loading="lazy">
              <span class="serie-play" aria-hidden="true">▶</span>
            </button>
            <p class="serie-caption"><b>Episódio 2</b> · Novo · R$ 1.600.000</p>
          </div>
          <div class="serie-video">
            <button class="serie-thumb" type="button" data-serie-open aria-label="Assistir ao episódio 1 em tela cheia">
              <img src="https://i.ytimg.com/vi/6A9VMvX-IRk/hqdefault.jpg" alt="Episódio 1: Cobertura Duplex 501 do Ocean Beach" loading="lazy">
              <span class="serie-play" aria-hidden="true">▶</span>
            </button>
            <p class="serie-caption"><b>Episódio 1</b> · Ocean Beach 501 · R$ 1.690.000</p>
          </div>
        </div>
      </div>
    </div>`);
    // Lista lateral do modal: episódio 2 primeiro e selecionado
    h = h.replace('<strong id="serieModalTitle">Episódio 1 · Ocean Beach 501</strong>',
      '<strong id="serieModalTitle">Episódio 2 · Cobertura com terraço privativo</strong>');
    h = h.replace('<button class="serie-ep-btn on" type="button" data-serie-episode data-video-id="6A9VMvX-IRk"',
      `<button class="serie-ep-btn on" type="button" data-serie-episode data-video-id="po24-72gqYA" data-title="Episódio 2 · Cobertura com terraço privativo">
            <img src="${CAPA2}" alt="" loading="lazy">
            <span><small>Episódio 2</small><b>Cobertura · 94 m² + 90 m² de terraço · R$ 1.600.000</b></span>
          </button>
          <button class="serie-ep-btn" type="button" data-serie-episode data-video-id="6A9VMvX-IRk"`);
    // Player: YouTube para os dois episódios (Ep2 em qualidade máxima via embed)
    h = h.replace(/function play\(btn\)\{[\s\S]*?\n    \}/,
      `function play(btn){
      episodes.forEach(function(b){b.classList.toggle('on',b===btn);});
      title.textContent=btn.getAttribute('data-title');
      var stage=player.parentNode;
      stage.innerHTML='<iframe id="seriePlayer" title="Vídeo da série" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
      player=stage.querySelector('iframe');
      player.src='https://www.youtube-nocookie.com/embed/'+btn.getAttribute('data-video-id')+'?autoplay=1&rel=0&vq=hd1080';
    }`);
    h = h.replace("function open(){", "function open(btn){")
      .replace("play(modal.querySelector('[data-serie-episode].on')||episodes[0]);", "play(btn||modal.querySelector('[data-serie-episode].on')||episodes[0]);");
    h = h.replace("document.querySelectorAll('[data-serie-open]').forEach(function(b){b.addEventListener('click',open);});",
      `document.querySelectorAll('[data-serie-open]').forEach(function(b){b.addEventListener('click',function(){open(modal.querySelector('[data-video-id="6A9VMvX-IRk"]'));});});
    document.querySelectorAll('[data-serie-open-ep2]').forEach(function(b){b.addEventListener('click',function(){open(modal.querySelector('[data-video-id="po24-72gqYA"]'));});});`);
    fs.writeFileSync(p, h);
    console.log("Série Coberturas: episódio 2 injetado no index.html");
  }
}


// ---------- 6e. Foto do Renan na seção "Quem vai te atender" ----------
// Foto enviada pelo Renan (16/12/2026). Se a sincronização do Wix regenerar o
// index com o logo no painel, troca de volta pela foto dele.
{
  const p = path.join(ROOT, "index.html");
  const b64p = path.join(ROOT, "tools", "foto-renan-sobre.b64");
  if (fs.existsSync(p) && fs.existsSync(b64p)) {
    let h = fs.readFileSync(p, "utf8");
    if (h.includes("<!-- foto-renan-sobre -->") && h.includes('style="padding:14px"><!-- foto-renan-sobre -->')) {
      h = h.replace('style="padding:14px"><!-- foto-renan-sobre -->', 'style="padding:12px;max-width:360px;width:100%;margin:0 auto;justify-self:center"><!-- foto-renan-sobre -->');
      fs.writeFileSync(p, h); console.log("Foto do Renan redimensionada na seção Quem vai te atender.");
    }
    if (!h.includes("<!-- foto-renan-sobre -->")) {
      const b64 = fs.readFileSync(b64p, "utf8").trim();
      const foto = '<div class="logo-panel" style="padding:12px;max-width:360px;width:100%;margin:0 auto;justify-self:center"><!-- foto-renan-sobre --><img src="data:image/jpeg;base64,' + b64 + '" alt="Renan Martins, corretor de imóveis em Itapoá/SC" width="800" height="1000" loading="lazy" style="width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;object-position:center 30%;display:block;border-radius:16px"></div>';
      const antes = h;
      h = h.replace(/<div class="logo-panel"><img src="\/logo\/logo-completo\.png"[^>]*><\/div>/, foto);
      if (h !== antes) { fs.writeFileSync(p, h); console.log("Foto do Renan recolocada na seção Quem vai te atender."); }
    }
  }
}


// ---------- 6f. Item "Me conheça" no menu da home ----------
// Correção do Renan (16/12/2026): tirar a miniatura/card dele do carrossel
// e deixar o carrossel como estava antes (só empreendimentos), sem card
// dele no hero. No menu principal fica o item "Me conheça", que rola
// suavemente até a seção "Quem vai te
// atender" (id sobre-mim), onde a foto redimensionada dele continua.
// Se a sincronização do Wix regenerar o index sem o botão/âncora/rota ou
// com miniatura/slide dele de volta, corrige; sem âncoras, falha.
{
  const p = path.join(ROOT, "index.html");
  if (fs.existsSync(p)) {
    let h = fs.readFileSync(p, "utf8");
    const HERO_BTN = "<a class=\"btn ghost\" id=\"btnMeConheca\" href=\"#sobre-mim\" style=\"background:#F1E3C4;color:#13233F;border-color:#F1E3C4\">Me conhe\u00e7a \u2193</a>";
    const MENU_ITEM = "<a href=\"#sobre-mim\" id=\"menuMeConheca\">Me conhe\u00e7a</a>";
    const CONTATO = "<a href=\"#contato\" data-v=\"contato\">Contato</a>";
    const ABOUT_OLD = "<div class=\"wrap sec\">\n    <div class=\"about\">";
    const ABOUT_NEW = "<div class=\"wrap sec\" id=\"sobre-mim\" style=\"scroll-margin-top:80px\">\n    <div class=\"about\">";
    const ROUTE_OLD = "else if(h==='serie-coberturas')";
    const ROUTE_NEW = "else if(h==='sobre-mim'){v='inicio';setTimeout(()=>{const el=document.getElementById('sobre-mim');if(el)el.scrollIntoView({behavior:'smooth',block:'start'});},60);}\n else if(h==='serie-coberturas')";
    const FOTO_MINI = "const _fotoSobre=document.querySelector('.logo-panel img'),_fotoMini=$('#heroRenanFoto');if(_fotoSobre&&_fotoMini)_fotoMini.src=_fotoSobre.src;\n";
    const OLD_SET = "let i=0;const A=$('#heroA'),B=$('#heroB');const set=(el,k)=>{el.style.backgroundImage=`url('${im(HERO[k][0],1920,1200)}')`;$('#heroCredit').textContent=HERO[k][1]+' \u00b7 imagem ilustrativa';};\n set(A,0);\n if(!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(()=>{i=(i+1)%HERO.length;const show=A.classList.contains('off')?A:B,hide=show===A?B:A;set(show,i);show.classList.remove('off');hide.classList.add('off');},6500);";
    const PREV_JS = new RegExp("let i=0;const A=\\$\\('#heroA'\\),B=\\$\\('#heroB'\\);\\n const fotoRenan=[\\s\\S]*?if\\(dots\\)dots\\.querySelectorAll\\('button'\\)\\.forEach\\(\\(d,j\\)=>d\\.addEventListener\\('click',\\(\\)=>\\{go\\(j\\);restart\\(\\);\\}\\)\\);");
    const antes = h;
    h = h.replace("const HERO=[['__renan__','Renan Martins · Cleverson Imóveis · CRECI 77906F'],", "const HERO=[");
    h = h.replace(/<!-- carrossel-renan(?:-mini)? -->[\s\S]*?(?=<span class="credit" id="heroCredit"><\/span>)/, "");
    h = h.replace(FOTO_MINI, "");
    if (PREV_JS.test(h)) h = h.replace(PREV_JS, () => OLD_SET);
    h = h.replace("\n        " + HERO_BTN, "").replace(HERO_BTN, "");
    if (!h.includes("menuMeConheca")) {
      if (!h.includes(CONTATO)) throw new Error("Âncora do menu sumiu, sincronização interrompida: item Me conheça");
      h = h.replace(CONTATO, MENU_ITEM + "\n      " + CONTATO);
    }
    if (!h.includes('id="sobre-mim"')) {
      if (!h.includes(ABOUT_OLD)) throw new Error("Âncora da seção sobre sumiu, sincronização interrompida: botão Me conheça");
      h = h.replace(ABOUT_OLD, ABOUT_NEW);
    }
    if (!h.includes("h==='sobre-mim'")) {
      if (!h.includes(ROUTE_OLD)) throw new Error("Âncora da rota sumiu, sincronização interrompida: botão Me conheça");
      h = h.replace(ROUTE_OLD, ROUTE_NEW);
    }
    if (h.includes("btnMeConheca") || h.includes("heroRenan") || h.includes("__renan__") || h.includes("heroDots")) {
      throw new Error("Miniatura/slide do Renan voltou ao carrossel, sincronização interrompida");
    }
    if (h !== antes) {
      fs.writeFileSync(p, h);
      console.log("Carrossel só de empreendimentos + Me conheça no menu garantidos na home.");
    }
  }
}

// ---------- 7. Sitemap e robots ----------
const urls = [SITE + "/", SITE + "/renan-martins/", SITE + "/imoveis/", ...gerados.map((g) => g.url), ...VENDA.map((g) => g.url), SITE + "/guia-itapoa.html"];
fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n") + `\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /corretores/\nDisallow: /crm/\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log("Páginas geradas:", gerados.length, "| URLs no sitemap:", urls.length);

// ---------- 8. Páginas protegidas: nunca apagar ----------
// Apresentação Open Sea para o Gustavo: link aberto para quem tem o link,
// pedido do Renan para manter online. Se sumir, a sincronização falha aqui
// e nada é publicado (a etapa de publicar só roda se este script passar).
for (const rel of [
  "corretores/open-sea-gustavo-b9c3fce20313/index.html",
  "corretores/apresentacao-open-sea-gustavo/index.html",
  "corretores/contabilidade/index.html",
]) {
  const p = path.join(ROOT, rel);
  if (!fs.existsSync(p) || fs.statSync(p).size < 10000) {
    throw new Error("Página protegida sumiu, sincronização interrompida: " + rel);
  }
}
console.log("Páginas protegidas conferidas: apresentação Open Sea do Gustavo online.");

// Área do Corretor restrita: dono + já cadastrados + aprovados pelo dono.
// Se a trava sumir do app.js/index, a sincronização falha e nada é publicado.
{
  const appJs = fs.readFileSync(path.join(ROOT, "corretores", "app.js"), "utf8");
  const idx = fs.readFileSync(path.join(ROOT, "corretores", "index.html"), "utf8");
  for (const marca of ["CORTE_CADASTRO", "verificarAcesso", "aguardando aprovação"]) {
    if (!appJs.includes(marca) && !idx.includes(marca)) {
      throw new Error("Trava da Área do Corretor sumiu, sincronização interrompida: " + marca);
    }
  }
  if (idx.includes("entra direto")) throw new Error("Texto antigo de cadastro direto voltou, sincronização interrompida.");
  console.log("Área do Corretor restrita conferida: dono, já cadastrados e aprovados.");
}

// ---------- 9. Perfil pessoal: imóveis só na Área do Corretor restrita ----------
// Pedido do Renan (17/12/2026): o site público é o perfil de apresentação
// dele (apresentação, vídeos, sobre Itapoá, contato). Imóveis, tabelas e
// preços NÃO aparecem ao público; continuam completos na Área do Corretor
// restrita (apresentações, materiais, CRM, Contabilidade), que esta seção
// não toca. Roda por último, depois de gerar os dados da área restrita,
// para a sincronização do Wix nunca republicar imóveis no público.
{
  const p = path.join(ROOT, "index.html");
  let h = fs.readFileSync(p, "utf8");
  const CSS = `<style id="perfil-pessoal">/* Perfil pessoal: imóveis só na Área do Corretor restrita */\n#buscar,#homeVenda,#v-empreendimentos,#v-emp,#v-unidades,#v-simulador,.serie-price{display:none!important}\n.sec:has(>#featuredCards){display:none!important}\n</style>`;
  if (!h.includes('id="perfil-pessoal"')) h = h.replace("</head>", CSS + "\n</head>");
  h = h.replace(/<title>.*?<\/title>/s, "<title>Renan Martins · Corretor de Imóveis em Itapoá/SC · Cleverson Imóveis</title>");
  const meta = (re, val) => { h = h.replace(re, (m, a, b) => a + val + b); };
  meta(/(<meta name="description" content=")[^"]*(")/, "Renan Martins, corretor de imóveis em Itapoá/SC (CRECI 77906F), na Cleverson Imóveis. Conheça o Renan, veja os vídeos e saiba mais sobre Itapoá.");
  meta(/(<meta property="og:title" content=")[^"]*(")/, "Renan Martins · Corretor de Imóveis em Itapoá/SC");
  meta(/(<meta property="og:description" content=")[^"]*(")/, "Perfil do Renan Martins, corretor da Cleverson Imóveis em Itapoá/SC: apresentação, vídeos e sobre Itapoá.");
  meta(/(<meta name="twitter:title" content=")[^"]*(")/, "Renan Martins · Corretor de Imóveis em Itapoá/SC");
  meta(/(<meta name="twitter:description" content=")[^"]*(")/, "Perfil do Renan Martins, corretor da Cleverson Imóveis em Itapoá/SC: apresentação, vídeos e sobre Itapoá.");
  for (const v of ["empreendimentos", "unidades", "simulador"])
    h = h.replace(new RegExp(`\\s*<a href="#${v}" data-v="${v}">[^<]*</a>`), "");
  h = h.replace("Seu imóvel em Itapoá, com tabela e fluxo na mão.", "Prazer, eu sou o Renan Martins.");
  h = h.replace(/Sou o Renan, corretor de imóveis em Itapoá\. Te apresento[^<]*/,
    "Corretor de imóveis em Itapoá pela Cleverson Imóveis. Aqui você me conhece, vê meus vídeos e descobre a cidade. Para falar de imóveis, me chama no WhatsApp — te atendo pessoalmente, da primeira conversa às chaves.");
  h = h.replace('<a class="btn ghost" href="#empreendimentos">Ver empreendimentos</a>',
    '<a class="btn ghost" href="#sobre-mim">Me conheça</a>');
  h = h.replace('<a class="hero-down" href="#buscar" aria-label="Rolar para a busca">',
    '<a class="hero-down" href="#serie-coberturas" aria-label="Rolar para os vídeos">');
  h = h.replace(/<div class="serie-price">.*?<\/div>/s, "");
  h = h.replace("do Ocean Beach 501 (R$ 1.690.000), continua", "do Ocean Beach 501, continua")
       .replace("<b>Episódio 2</b> · Novo · R$ 1.600.000", "<b>Episódio 2</b> · Novo")
       .replace("<b>Episódio 1</b> · Ocean Beach 501 · R$ 1.690.000", "<b>Episódio 1</b> · Ocean Beach 501")
       .replace("Cobertura · 94 m² + 90 m² de terraço · R$ 1.600.000", "Cobertura · 94 m² + 90 m² de terraço");
  h = h.replace("Chegue e more: imóveis prontos", "Itapoá por dentro, em vídeo")
       .replace("Dê o play e veja por dentro. Gostou? Me chama que eu te mostro pessoalmente.", "Dê o play e conheça Itapoá comigo.")
       .replace("Conte o que você procura. A mensagem sai pronta para o meu WhatsApp, com os imóveis que você marcou como favoritos.",
         "Conte o que você procura. A mensagem sai pronta para o meu WhatsApp e eu te atendo pessoalmente.")
       .replace("Trabalho com lançamentos na planta, imóveis prontos e oportunidades para morar, veranear ou investir, sempre com tabela atualizada e o fluxo de pagamento explicado parcela por parcela.",
         "Atendo quem quer comprar em Itapoá com acompanhamento pessoal, da primeira conversa às chaves.")
       .replace("Renan Fernandes de Bittencourt Martins — Corretor de Imóveis | CRECI-SC 77906F. Site pessoal de apresentação e atendimento comercial. Todos os imóveis divulgados pertencem à carteira da Cleverson Imóveis (CV Imóveis, CRECI-J 9468-J), responsável pela intermediação. Valores e disponibilidade sujeitos a alteração sem aviso prévio.",
         "Renan Fernandes de Bittencourt Martins — Corretor de Imóveis | CRECI-SC 77906F. Site pessoal de apresentação e atendimento comercial. Todos os imóveis divulgados pertencem à carteira da Cleverson Imóveis (CV Imóveis, CRECI-J 9468-J), responsável pela intermediação. Valores e disponibilidade sujeitos a alteração sem aviso prévio.");
  h = h.replace(/<nav aria-label="Imóveis por empreendimento".*?<\/nav>/s, "");
  h = h.replace(/<div class="aviso-final" role="note">[\s\S]*?<\/div>\s*<footer>/,
    '<div class="aviso-final" role="note"><div class="wrap"><p><b>Atendimento pessoal.</b> Me chama no WhatsApp e eu te apresento as opções que combinam com você.</p><a class="btn" href="https://wa.me/5547992011013?text=Ol%C3%A1%20Renan%2C%20vim%20pelo%20seu%20site." target="_blank" rel="noopener">Falar com o Renan</a></div></div>\n<footer>');

  const RODAPE_CSS = ".rodape-credito{max-width:1200px;margin:14px auto 0;padding:0 20px;text-align:center;font-size:11px;opacity:.65}\n";
  const HERO_ITAPOA = "const HERO=[['https://commons.wikimedia.org/wiki/Special:FilePath/Itapoa-3_-Pedra.jpg?width=1920','Itapema do Norte \u00b7 Tr\u00eas Pedras'],['https://commons.wikimedia.org/wiki/Special:FilePath/Itapo%C3%A1%20(SC)%20-%20Barra%20do%20Sa%C3%AD%20-%20panoramio.jpg?width=1920','Barra do Sa\u00ed'],['https://commons.wikimedia.org/wiki/Special:FilePath/Itapo%C3%A1%20(SC)%20-%20Praia%20Central%20-%20panoramio.jpg?width=1920','Praia Central'],['https://commons.wikimedia.org/wiki/Special:FilePath/Itapo%C3%A1%20SC%20-%20panoramio.jpg?width=1920','Orla de Itapo\u00e1']];";
  const RODAPE_CREDIT = "<p class=\"rodape-credito\">Fotos de Itapo\u00e1: <a href=\"https://commons.wikimedia.org/wiki/Category:Itapo%C3%A1\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a>, licen\u00e7as livres.</p>\n";
  // Carrossel do topo só com fotos de Itapoá; rodapé sem faixa de fotos
  h = h.replace(/const HERO=\[.*?\];/s, HERO_ITAPOA);
  h = h.replace("$('#heroCredit').textContent=HERO[k][1]+' · imagem ilustrativa';",
    "$('#heroCredit').textContent=HERO[k][1]+' · Itapoá/SC';");
  h = h.replace(/<div class="wrap rodape-itapoa"[\s\S]*?<\/div>\n/, "");
  h = h.replace(/\.rodape-itapoa\{[^}]*\}\n?/g, "")
       .replace(/\.rodape-itapoa figure\{[^}]*\}\n?/g, "")
       .replace(/\.rodape-itapoa img\{[^}]*\}\n?/g, "")
       .replace(/\.rodape-itapoa figcaption\{[^}]*\}\n?/g, "")
       .replace(/@media\(max-width:800px\)\{\.rodape-itapoa\{[^}]*\}\.rodape-itapoa img\{[^}]*\}\}\n?/, "");
  if (!h.includes(".rodape-credito{")) {
    const iCss = h.indexOf('id="perfil-pessoal"');
    const jCss = h.indexOf("</style>", iCss);
    if (iCss >= 0 && jCss > iCss) h = h.slice(0, jCss) + RODAPE_CSS + h.slice(jCss);
  }
  if (!h.includes("rodape-credito"))
    h = h.replace("Área do Corretor</a></p></footer>", "Área do Corretor</a></p>" + RODAPE_CREDIT + "</footer>");
  h = h.replace("Valores, disponibilidade e condições conforme as tabelas das incorporadoras na data indicada. Podem mudar sem aviso prévio. Imagens dos empreendimentos são ilustrativas.",
    "Renan Fernandes de Bittencourt Martins — Corretor de Imóveis | CRECI-SC 77906F. Site pessoal de apresentação e atendimento comercial. Todos os imóveis divulgados pertencem à carteira da Cleverson Imóveis (CV Imóveis, CRECI-J 9468-J), responsável pela intermediação. Valores e disponibilidade sujeitos a alteração sem aviso prévio.");
  if (h.includes('class="wrap rodape-itapoa"') || h.includes("Infinity · Inovace") ||
      !h.includes("Itapema do Norte · Três Pedras") || h.includes("Imóveis por empreendimento"))
    throw new Error("Carrossel: fotos de Itapoá sumiram, empreendimento voltou ou faixa no rodapé, sincronização interrompida.");

  const GUARD = `<script>/* perfil-pessoal: rotas de imóveis fora do público */\n(function(){function g(){var x=(location.hash||'').slice(1);if(['empreendimentos','unidades','simulador'].indexOf(x)>=0||x.indexOf('emp-')===0||x.indexOf('unidade-')===0){location.hash='inicio';}}window.addEventListener('hashchange',g);g();})();\n</script>`;
  if (!h.includes("perfil-pessoal: rotas")) h = h.replace("</body>", GUARD + "\n</body>");
  if (h.includes('data-v="empreendimentos"') || h.includes("Ver empreendimentos"))
    throw new Error("Perfil pessoal: link de imóveis voltou ao público, sincronização interrompida.");
  fs.writeFileSync(p, h);

  // Página do nome: fora a lista de imóveis
  const pr = path.join(ROOT, "renan-martins", "index.html");
  if (fs.existsSync(pr)) {
    let r = fs.readFileSync(pr, "utf8");
    r = r.replace(/<h2>Imóveis que eu trabalho<\/h2>.*?<p><a href="\/imoveis\/">.*?<\/p>/s,
      '<p><a href="/#serie-coberturas">Meus vídeos</a> · <a href="/guia-itapoa.html">Guia de Itapoá</a></p>')
      .replace("Trabalho com lançamentos na planta, imóveis prontos e oportunidades para morar, veranear ou investir, sempre com a tabela atualizada e o fluxo de pagamento explicado parcela por parcela.",
        "Atendo quem quer comprar em Itapoá com acompanhamento pessoal, da primeira conversa às chaves.")
      .replace("Lançamentos, apartamentos na planta e imóveis prontos.", "Apresentação, vídeos e sobre Itapoá.");
    fs.writeFileSync(pr, r);
  }

  // URLs públicas antigas de imóveis: redirecionam para o perfil, sem
  // apagar os dados (eles seguem na Área do Corretor/apresentações).
  const STUB = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8">\n<title>Renan Martins · Corretor de Imóveis em Itapoá/SC</title>\n<meta name="robots" content="noindex,nofollow">\n<meta http-equiv="refresh" content="0;url=/">\n<link rel="canonical" href="https://renanmartinscorretor.com.br/">\n</head><body><p>Os imóveis não ficam mais expostos no site. <a href="/">Conheça o Renan Martins</a> ou fale com ele no <a href="https://wa.me/5547992011013">WhatsApp</a>.</p>\n<script>location.replace('/');</script></body></html>\n`;
  const imDir = path.join(ROOT, "imoveis");
  let stubs = 0;
  const walk = (d) => { for (const n of fs.readdirSync(d)) { const f = path.join(d, n);
    if (fs.statSync(f).isDirectory()) walk(f);
    else if (n === "index.html") { fs.writeFileSync(f, STUB); stubs++; } } };
  if (fs.existsSync(imDir)) walk(imDir);

  // Sitemap e robots só do perfil pessoal
  const urlsP = [SITE + "/", SITE + "/renan-martins/", SITE + "/guia-itapoa.html"];
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urlsP.map((u) => `  <url><loc>${u}</loc></url>`).join("\n") + `\n</urlset>\n`);
  fs.writeFileSync(path.join(ROOT, "robots.txt"),
    `User-agent: *\nAllow: /\nDisallow: /corretores/\nDisallow: /crm/\nDisallow: /imoveis/\nDisallow: /apresentacao/\n\nSitemap: ${SITE}/sitemap.xml\n`);
  console.log("Perfil pessoal garantido: imóveis fora do público (" + stubs + " URLs redirecionadas), área restrita intacta.");
}

// ---------- 11. Vistas do Infinity NATIVAS do site (29/12/2026) ----------
// Pedido do Renan: as vistas por pavimento do Infinity rodam DENTRO da
// apresentação, servidas do próprio domínio — nada de site externo.
// As imagens viajam no repositório como base64 divididas em partes
// tools/vistas-infinity-1.json … -4.json (o push do GitHub só aceita arquivos
// de texto e recusou o arquivo único de 13,3 MB); aqui as partes são lidas em
// ordem e juntadas, e viram arquivos reais em /vistas-infinity/ +
// manifest.json com a grade andar × direção.
// Proteção: se alguma parte sumir, vier duplicada ou o total for diferente de
// 44 imagens, a geração FALHA em vez de publicar a apresentação do Infinity
// sem as vistas.
{
  const dirToolsV = path.join(ROOT, "tools");
  const partesV = fs.readdirSync(dirToolsV)
    .filter((n) => /^vistas-infinity-\d+\.json$/.test(n)).sort();
  if (!partesV.length)
    throw new Error("Vistas do Infinity: nenhuma parte tools/vistas-infinity-*.json encontrada — sincronização interrompida.");
  let dv = null;
  const imagensV = {};
  for (const p of partesV) {
    const dp = JSON.parse(fs.readFileSync(path.join(dirToolsV, p), "utf8"));
    if (!dv) dv = dp;
    for (const [n, b64] of Object.entries(dp.imagens || {})) {
      if (imagensV[n])
        throw new Error("Vistas do Infinity: imagem duplicada nas partes: " + n);
      imagensV[n] = b64;
    }
  }
  const nomes = Object.keys(imagensV);
  if (nomes.length !== 44)
    throw new Error("Vistas do Infinity: pacote com " + nomes.length + " imagens (esperado 44) — sincronização interrompida.");
  const dirV = path.join(ROOT, "vistas-infinity");
  fs.mkdirSync(dirV, { recursive: true });
  let bytes = 0;
  for (const n of nomes) {
    if (!/^p\d{2}-(oeste|norte|nordeste|leste)\.jpg$/.test(n))
      throw new Error("Vistas do Infinity: nome inesperado no pacote: " + n);
    const buf = Buffer.from(imagensV[n], "base64");
    if (buf.length < 10000 || buf[0] !== 0xff || buf[1] !== 0xd8)
      throw new Error("Vistas do Infinity: imagem inválida no pacote: " + n);
    fs.writeFileSync(path.join(dirV, n), buf);
    bytes += buf.length;
  }
  const grade = {};
  for (const p of dv.pisos) {
    grade[p.n] = {};
    for (const d of dv.direcoes) {
      const r = (dv.rumos[String(p.n)] || {})[d.k];
      grade[p.n][d.k] = r == null ? null : { rumo: r, arquivo: "p" + String(p.n).padStart(2, "0") + "-" + d.k + ".jpg" };
    }
  }
  fs.writeFileSync(path.join(dirV, "manifest.json"), JSON.stringify({
    gerado: new Date().toISOString(), empreendimento: "infinity",
    pisos: dv.pisos, direcoes: dv.direcoes, obs: dv.obs, nomes: dv.nomes, grade
  }, null, 1));
  console.log("Vistas do Infinity: " + nomes.length + " imagens gravadas em /vistas-infinity/ (" + (bytes / 1e6).toFixed(1) + " MB) + manifest.json.");
}
