/* Residencial Ouro Preto (Vamaj) · Tabela de Vendas válida a partir de 31/08/2026 (Bloco 1 e Bloco 2).
   Só para a Área do Corretor e a apresentação: o descritivo da construtora pede para não divulgar valor no site público.
   Unidades VENDIDAS ficam fora. Numeração: 1º dígito = bloco, 2º = pavimento (1 = térreo), 3º = final. Face L (leste) = face mar. */
const W = "https://static.wixstatic.com/media/ad50e8_";
const PL = (id, leg, modelo) => ({ modelo: modelo || "", img: W + id + "~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg", full: W + id + "~mv2.png", legenda: leg });
const PLANTA = {
  1: PL("91ffbcb0c225471f9bfa59762baf44fc", "Planta humanizada · apto final 01 (2 quartos)"),
  2: PL("44ca59575e024e21b7c74fe0810d914d", "Planta humanizada · apto final 02 (3 quartos, 1 suíte)", "ouro-preto-02"),
  3: PL("fa4468fd7a394d07aef729291c2daed9", "Planta humanizada · aptos finais 03 e 04 (2 quartos)"),
  4: PL("fa4468fd7a394d07aef729291c2daed9", "Planta humanizada · aptos finais 03 e 04 (2 quartos)"),
  5: PL("0282df5717bd46639b1e3d4b5a58e674", "Planta humanizada · apto final 05 (3 quartos, 1 suíte)", "ouro-preto-02"),
  6: PL("f31f94e7d1de4f9da9ecd3b1ff96dbc0", "Planta humanizada · apto final 06 (2 quartos)"),
};
const FACE = { N: "face norte", S: "face sul", L: "face leste", O: "face oeste" };
// [unidade, face, vaga, descritivo, privativa, garden, total, valor, entrada, parcela, balão, saldo]
const B1 = [
  [122, "O", 18, "3 quartos (1 suíte)", 68.84, 0, 82.55, 460000, 41400, 3220, 23000, 301300],
  [126, "N", 12, "2 quartos", 50.14, 0, 60.12, 370000, 33300, 2590, 18500, 242350],
  [132, "O", 17, "3 quartos (1 suíte)", 68.84, 0, 82.55, 470000, 42300, 3290, 23500, 307850],
  [136, "N", 13, "2 quartos", 50.14, 0, 60.12, 380000, 34200, 2660, 19000, 248900],
  [141, "N", 19, "2 quartos", 50.14, 0, 60.12, 390000, 35100, 2730, 19500, 255450],
  [143, "S", 10, "2 quartos", 50.87, 0, 61.00, 390000, 35100, 2730, 19500, 255450],
  [144, "S", 7, "2 quartos", 50.87, 0, 61.00, 390000, 35100, 2730, 19500, 255450],
  [146, "N", 14, "2 quartos", 50.14, 0, 60.12, 390000, 35100, 2730, 19500, 255450],
];
const B2 = [
  [211, "S", 48, "2 quartos", 50.14, 0, 60.12, 335000, 30150, 1914.29, 10050, 201000],
  [212, "L", 44, "3 quartos (1 suíte)", 68.84, 0, 82.55, 430000, 38700, 2457.14, 12900, 258000],
  [213, "N", 40, "2 quartos com garden", 50.87, 10.39, 61.26, 355000, 31950, 2028.57, 10650, 213000],
  [214, "N", 36, "2 quartos com garden", 50.87, 13.09, 61.26, 355000, 31950, 2028.57, 10650, 213000],
  [215, "O", 26, "3 quartos (1 suíte) com garden", 68.84, 13.2, 82.81, 455000, 40950, 2600, 13650, 273000],
  [222, "L", 45, "3 quartos (1 suíte)", 68.84, 0, 82.55, 455000, 40950, 2600, 13650, 273000],
  [223, "N", 39, "2 quartos", 50.87, 0, 61.00, 365000, 32850, 2085.71, 10950, 219000],
  [224, "N", 35, "2 quartos", 50.87, 0, 61.00, 365000, 32850, 2085.71, 10950, 219000],
  [225, "O", 27, "3 quartos (1 suíte)", 68.84, 0, 82.55, 455000, 40950, 2600, 13650, 273000],
  [226, "S", 25, "2 quartos", 50.14, 0, 60.12, 365000, 32850, 2085.71, 10950, 219000],
  [231, "S", 47, "2 quartos", 50.14, 0, 60.12, 380000, 34200, 2171.43, 11400, 228000],
  [233, "N", 38, "2 quartos", 50.87, 0, 61.00, 380000, 34200, 2171.43, 11400, 228000],
  [234, "N", 34, "2 quartos", 50.87, 0, 61.00, 380000, 34200, 2171.43, 11400, 228000],
  [235, "O", 28, "3 quartos (1 suíte)", 68.84, 0, 82.55, 475000, 42750, 2714.29, 14250, 285000],
  [236, "S", 32, "2 quartos", 50.14, 0, 60.12, 380000, 34200, 2171.43, 11400, 228000],
  [241, "S", 42, "2 quartos", 50.14, 0, 60.12, 390000, 35100, 2228.57, 11700, 234000],
  [243, "N", 37, "2 quartos", 50.87, 0, 61.00, 390000, 35100, 2228.57, 11700, 234000],
  [244, "N", 31, "2 quartos", 50.87, 0, 61.00, 390000, 35100, 2228.57, 11700, 234000],
  [246, "S", 30, "2 quartos", 50.14, 0, 60.12, 390000, 35100, 2228.57, 11700, 234000],
];
const mk = (bloco, nParc, balTxt, nBal, entrega) => ([k, f, vg, d, pr, gd, tot, valor, ent, parc, bal, saldo]) => {
  const pav = Math.floor(k / 10) % 10, fin = k % 10;
  return {
    id: "ouro-preto-" + k, emp: "ouro-preto", un: String(k), quartos: d, area: pr, vaga: "Vaga " + vg + " (descoberta)",
    pos: `Bloco ${bloco} · ${pav === 1 ? "térreo" : pav + "º pavimento"} · final 0${fin}${gd ? ` · garden de ${gd.toFixed(2).replace(".", ",")} m²` : ""} · área total ${tot.toFixed(2).replace(".", ",")} m² · ${FACE[f]}`,
    valor, mar: null, entrega, planta: PLANTA[fin] || null,
    fluxos: [{ nome: `Tabela Vamaj · Bloco ${bloco}`, linhas: [
      ["Entrada (9%)", 1, ent, "#1D4A55"],
      [`Parcelas mensais durante a obra`, nParc, parc, "#2E6F7A"],
      [`Balões (15% em ${nBal}) · ${balTxt}`, nBal, bal, "#C29A4E"],
      ["Saldo final da obra · reajustado pelo CUB-SC", 1, saldo, "#13233F"]] }],
  };
};
module.exports = {
  emp: { tabela: "Tabela Vamaj · válida a partir de 31/08/2026", correcao: "Saldo devedor reajustado mensalmente pelo CUB positivo SC · à vista, estuda-se desconto",
    consulta: false },
  units: B1.map(mk(1, 15, "dez/26, mai/27 e out/27", 3, "2027-12")).concat(B2.map(mk(2, 28, "dez/26, mai/27, out/27, mai/28 e out/28", 5, "2028-12"))),
};
