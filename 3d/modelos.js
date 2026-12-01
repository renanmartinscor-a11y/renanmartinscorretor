/* Maquetes 3D ilustrativas, traçadas à mão sobre as plantas humanizadas das construtoras.
   Coordenadas em pixels da planta exibida a 1000 px de largura (imagem inteira), deslocada (20, 215).
   e = parede externa, i = parede interna, w = janela (peitoril + vidro + verga). Medidas aproximadas. */
export const MODELOS = {
  "ouro-preto-02": {
    titulo: "Residencial Ouro Preto · apto final 02 e 05 · 3 quartos (1 suíte)",
    img: "https://static.wixstatic.com/media/ad50e8_44ca59575e024e21b7c74fe0810d914d~mv2.png/v1/fit/w_2000,h_2000/planta.png",
    imgW: 1000, imgH: 562, off: [20, 215],
    caixa: [50, 310, 985, 685],           // limites externos da planta (px)
    m2: 82.55,                             // área total da tabela (usada para a escala)
    paredes: [
      [50, 315, 438, 315, "e"], [500, 315, 925, 315, "e"], [968, 315, 985, 315, "e"], [54, 310, 54, 685, "e"], [981, 310, 981, 685, "e"],
      [50, 681, 193, 681, "e"], [310, 681, 425, 681, "e"], [425, 681, 525, 681, "w"], [525, 681, 630, 681, "e"],
      [630, 681, 730, 681, "w"], [730, 681, 833, 681, "e"], [833, 681, 933, 681, "w"], [933, 681, 985, 681, "e"],
      [925, 315, 968, 315, "w"],
      [54, 578, 145, 578, "i"], [145, 578, 300, 578, "w"], [300, 578, 312, 578, "i"], [310, 578, 310, 685, "i"],
      [318, 585, 370, 585, "i"], [318, 585, 318, 675, "i"],
      [372, 490, 372, 685, "i"], [372, 495, 500, 495, "i"],
      [578, 495, 578, 685, "i"], [565, 495, 592, 495, "i"],
      [655, 495, 778, 495, "i"], [785, 490, 785, 685, "i"],
      [845, 413, 981, 413, "i"],
      [522, 315, 522, 415, "i"], [522, 410, 535, 410, "i"], [580, 410, 800, 410, "i"],
      [716, 315, 716, 425, "i"], [778, 315, 778, 410, "i"], [787, 315, 787, 413, "i"],
    ],
    inicio: [250, 450],                    // onde a pessoa "entra" no modo andar (sala)
  },
};
