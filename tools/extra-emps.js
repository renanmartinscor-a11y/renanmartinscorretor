/* Empreendimentos acrescentados direto pelo repositório (o gerador injeta no index.html).
   Só dados confirmados nos materiais do Renan. Imagens com caminho local (/midia/...). */
EMPS.push({
  id: 'dona-alzira', nome: 'Residencial Dona Alzira', incorp: 'Domingues Construções', cidade: 'Itapoá', bairro: 'Paese',
  endereco: 'Rua 1050 Abrahão Bittencourt Neto, 404 · Paese · 350 m do mar', status: 'Em obra', entrega: '2028-11', pronto: false,
  tabela: 'Tabela Construtora DC · vigência 05/11/2026', correcao: 'Condições de pagamento sob consulta com o corretor.', aviso: 'Valores podem mudar sem aviso prévio.',
  cor: ['#13233F', '#C29A4E'],
  resumo: 'Prédio exclusivo de 6 pavimentos e apenas 9 apartamentos, todos com 3 quartos (1 suíte), 88,55 m² privativos e 2 vagas, a 350 m do mar no Paese.',
  ficha: [['Apartamentos', '3 quartos (1 suíte) · 88,55 m² privativos · 2 vagas (as do 102 são descobertas)'], ['Prédio', '6 pavimentos · 9 apartamentos (2 por andar do 1º ao 4º) · elevador'],
    ['Disponíveis', '102, 201, 301, 401, 402 e 501 (tabela de 05/11/2026)'], ['Posição', 'Finais 01 de frente para a Rua 1050 · finais 02 para a Rua 1040'],
    ['Obra', 'Início em 15/12/2025 · entrega prevista nov/2028 (tabela)'], ['Registro', 'Incorporação registrada (R-15) com patrimônio de afetação']],
  lazer: ['Salão de festas na cobertura', 'Terraço com pergolado', 'Cozinha gourmet'],
  dif: ['350 m do mar', 'Sacada com churrasqueira', 'Porcelanato em todo o apartamento', 'Infraestrutura para ar-condicionado split', 'Elevador', 'Patrimônio de afetação'],
  condicoes: []
});
/* Unidades disponíveis · tabela Construtora DC de 05/11/2026 (planilha Captações João, aba DC). 101, 202 e 302 vendidos. */
[['102', 689900, '1º', 'Rua 1040', 'Vagas 01 e 02 (descobertas)'], ['201', 758800, '2º', 'Rua 1050', 'Vagas 15 e 16'],
 ['301', 819500, '3º', 'Rua 1050', 'Vagas 13 e 14'], ['401', 857300, '4º', 'Rua 1050', 'Vagas 11 e 12'],
 ['402', 857300, '4º', 'Rua 1040', 'Vagas 07 e 08'], ['501', 909700, '5º · cobertura', 'Rua 1050', 'Vagas 09 e 10']].forEach(([k, v, and, frente, vg]) =>
  UNITS.push({ emp: 'dona-alzira', un: k, key: k, q: 3, quartos: '3 quartos (1 suíte)', area: 88.55, vaga: vg,
    pos: and + ' pavimento · de frente para a ' + frente, destaque: k === '501', valor: v,
    fluxos: [{ nome: 'Valor de tabela', linhas: [['Valor da unidade · condições de pagamento sob consulta', 1, v, '#1D4A55']] }] }));

/* Residencial Ouro Preto · Construtora Vamaj · material da pasta do Drive (descritivo, plantas e imagens). Sem valores: o descritivo pede para não divulgar preço. */
EMPS.push({
  id: 'ouro-preto', nome: 'Residencial Ouro Preto', incorp: 'Construtora Vamaj', cidade: 'Itapoá', bairro: 'Balneário Itapoá',
  endereco: 'Rua Raquel de Queiroz, 196 · Balneário Itapoá · 800 m do mar', status: 'Em obra', entrega: '2027-12', pronto: false,
  tabela: 'Valores sob consulta', consulta: true, aviso: 'Valores e condições podem mudar sem aviso prévio.',
  cor: ['#4A3F38', '#C29A4E'],
  resumo: 'Condomínio com 2 blocos de 4 pavimentos, a 800 m do mar no Balneário Itapoá. Apartamentos de 2 quartos (50 m² privativos) e de 3 quartos com suíte (68,84 m²), todos com sacada com churrasqueira, e gardens no térreo. Lazer com piscina, quiosques com churrasqueira, playground e espaço pet.',
  ficha: [['Blocos', '2 blocos · 4 pavimentos (térreo + 3) · 6 apartamentos por andar (finais 01 a 06)'],
    ['2 quartos', '50,14 a 50,87 m² privativos (60,12 a 61,26 m² de área total) · finais 01, 03, 04 e 06'],
    ['3 quartos (1 suíte)', '68,84 m² privativos (82,55 a 82,81 m² de área total) · finais 02 e 05 · 2 banheiros'],
    ['Gardens', 'Unidades no térreo com garden de 10 a 13 m²'],
    ['Apartamentos', 'Sala, cozinha, sacada com churrasqueira e lavanderia, piso laminado em quartos e salas'],
    ['Vaga', '1 vaga descoberta por apartamento'],
    ['Obra', 'Início em jan/2026 · entrega do Bloco 1 em dez/2027 e do Bloco 2 em dez/2028'],
    ['Valores', 'Sob consulta com o corretor']],
  lazer: ['Piscina de fibra 4 x 8 m', '2 quiosques com churrasqueira', 'Pergolado de madeira com redário', 'Playground', 'Espaço pet', 'Bicicletário'],
  dif: ['800 m do mar', 'Guarita e acesso de pedestres por tag e interfone', 'Portão de veículos eletrônico', 'Sacada com churrasqueira', 'Medidores de água individualizados', 'Entrada de 9% e parcelas durante a obra'],
  plantas: [["https://static.wixstatic.com/media/ad50e8_91ffbcb0c225471f9bfa59762baf44fc~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg", "Apto final 01 · 2 quartos"], ["https://static.wixstatic.com/media/ad50e8_fa4468fd7a394d07aef729291c2daed9~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg", "Apto finais 03 e 04 · 2 quartos"], ["https://static.wixstatic.com/media/ad50e8_f31f94e7d1de4f9da9ecd3b1ff96dbc0~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg", "Apto final 06 · 2 quartos"], ["https://static.wixstatic.com/media/ad50e8_44ca59575e024e21b7c74fe0810d914d~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg", "Apto final 02 · 3 quartos (1 suíte)", "ouro-preto-02"], ["https://static.wixstatic.com/media/ad50e8_0282df5717bd46639b1e3d4b5a58e674~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg", "Apto final 05 · 3 quartos (1 suíte)", "ouro-preto-02"], ["https://static.wixstatic.com/media/ad50e8_b945ee6941eb4b70843019d08aabc69c~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg", "Pavimento tipo · posição dos finais 01 a 06"], ["https://static.wixstatic.com/media/ad50e8_06fddbb8ec294bfdb61651b6c2a47852~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg", "Implantação · 2 torres, piscina e estacionamento"]],
  condicoes: []
});

/* Edifício Di Trevi · Trevisani Empreendimentos · dados e tabela do site da construtora
   (trevisaniempreendimentos.com.br/pronto-para-morar, conferido em 11/12/2026).
   Tabela válida até 31/12/2026: 30% de entrada + saldo negociável, reajuste IGPM + 0,8%. */
EMPS.push({
  id: 'di-trevi', nome: 'Edifício Di Trevi', incorp: 'Trevisani Empreendimentos', cidade: 'Itapoá', bairro: 'Itapema do Norte',
  endereco: 'Rua 620 João Luiz Armacollo, 254 · Itapema do Norte', status: 'Pronto para morar', entrega: null, pronto: true,
  tabela: 'Tabela Trevisani · válida até 31/12/2026', correcao: 'Saldo com reajuste IGPM + 0,8%.', aviso: 'Valores e disponibilidade podem mudar sem aviso prévio.',
  cor: ['#3A3F44', '#C29A4E'],
  resumo: 'Prédio pronto para morar no Itapema do Norte, com apenas 9 unidades, todas de 3 quartos com suíte, sacada com churrasqueira e vista para o mar. Apartamentos de 93,62 a 102,63 m² privativos e cobertura duplex de 175,74 m² privativos. Restam 3 unidades: 102, 202 e a cobertura duplex.',
  ficha: [['Apartamentos', '3 quartos com suíte · 91,41 a 102,63 m² privativos · sacada com churrasqueira · vista para o mar'],
    ['Cobertura duplex', '3 quartos com suíte · 175,74 m² privativos (193,44 m² de área total) · 2 vagas livres cobertas'],
    ['Unidades', '9 no total (101 a 501, 102, 202, 302 e cobertura)'],
    ['Disponíveis', '102 (102,63 m² · 1 vaga livre semicoberta), 202 (102,63 m² · 2 vagas livres cobertas) e cobertura duplex'],
    ['Vendidas', '101, 201, 301, 401, 501 e 302'],
    ['Vagas', 'Livres cobertas e semicobertas (102 e 202/cobertura) · rotativas cobertas nas unidades vendidas do final 01'],
    ['Posição', 'Final 01 voltado para a Rua São J. M. Vianney · final 02 e cobertura na esquina da São J. M. Vianney com a Rua 620'],
    ['Condição comercial', '30% de entrada + saldo negociável · reajuste IGPM + 0,8% · tabela válida até 31/12/2026']],
  lazer: [],
  dif: ['Pronto para morar', 'Vista para o mar', 'Sacada com churrasqueira', '3 quartos com suíte', 'Apenas 9 unidades', 'Cobertura duplex de 175,74 m² privativos'],
  plantas: [["https://static.wixstatic.com/media/6bc481_5375e3f82afd407c9689bac0ae4eeb9c~mv2.png/v1/fit/w_1600,h_1300,q_90,enc_auto/planta.jpg", "Planta do pavimento tipo · 3 quartos (1 suíte)"]],
  condicoes: ['30% de entrada', 'Saldo negociável direto com a construtora', 'Reajuste IGPM + 0,8%', 'Tabela válida até 31/12/2026']
});
/* Unidades disponíveis · tabela Trevisani válida até 31/12/2026. 101, 201, 301, 401, 501 e 302 vendidos. */
[['102', 800514, '1º', 102.63, '1 vaga livre semicoberta', 'Esquina da Rua São J. M. Vianney com a Rua 620'],
 ['202', 841566, '2º', 102.63, '2 vagas livres cobertas', 'Esquina da Rua São J. M. Vianney com a Rua 620'],
 ['cobertura', 1616808, 'Cobertura duplex', 175.74, '2 vagas livres cobertas', 'Esquina da Rua São J. M. Vianney com a Rua 620']].forEach(([k, v, and, area, vg, frente]) =>
  UNITS.push({ emp: 'di-trevi', un: k === 'cobertura' ? 'Cobertura duplex' : k, key: k, q: 3, quartos: '3 quartos (1 suíte)', area: area, vaga: vg,
    pos: and + ' pavimento · ' + frente, destaque: k === 'cobertura', valor: v, pronto: true,
    fluxos: [{ nome: 'Condição comercial', linhas: [['Entrada (30%)', 1, Math.round(v * 0.3 * 100) / 100, '#1D4A55'], ['Saldo negociável · reajuste IGPM + 0,8%', 1, Math.round(v * 0.7 * 100) / 100, '#C29A4E']] }] }));


/* Lithos Residence · Supercon · folder e tabela de pré-lançamento Supercon (novembro/2026, conferidos em 14/12/2026).
   39 unidades da tabela; valores do conjunto apto + box. Mensais em construção e pós-chaves são os totais das colunas da tabela. */
EMPS.push({
  id: 'lithos', nome: 'Lithos Residence', incorp: 'Supercon', cidade: 'Itapoá', bairro: 'Itapema do Norte',
  endereco: 'Rua Lindóia, 280 · Itapema do Norte', status: 'Pré-lançamento', entrega: '2031-04', pronto: false,
  tabela: 'Tabela Supercon de pré-lançamento · novembro/2026', correcao: 'Parcelas e reforços corrigidos mensalmente pela variação positiva do CUB/SC até a entrega das chaves e, após a posse, pela variação positiva do INPC/IBGE + 0,6% de juros mensais.', aviso: "Valores sujeitos à confirmação da incorporadora, podem ser revisados sem prévio aviso.",
  cor: ['#2B2620', '#C29A4E'],
  resumo: 'Pré-lançamento da Supercon entre a 1ª e a 2ª Pedra de Itapoá, no Itapema do Norte, a poucos passos do mar. Torre única de 20 pavimentos, 3 apartamentos por andar, todos de 3 quartos com suíte (98,29 a 108,69 m² privativos), sacada com churrasqueira a carvão e lazer completo de 1.055 m² com 19 ambientes equipados e decorados. Entrega prevista para 30 de abril de 2031.',
  ficha: [['Apartamentos', '3 quartos com suíte · 98,29 m² (tipo 02), 100,77 m² (tipo 01) e 108,69 m² (tipo 03) privativos · sacada com churrasqueira a carvão'],
    ['Torre', 'Única, 20 pavimentos · térreo/G1 e G2 de garagem · 3º pavimento de lazer · 4º ao 20º de apartamentos, 3 por andar · 51 apartamentos + 1 sala comercial'],
    ['Localização', 'Rua Lindóia, 280 · Itapema do Norte · entre a 1ª e a 2ª Pedra de Itapoá, no centro comercial da cidade'],
    ['Lazer', '1.055 m² · 19 ambientes equipados e decorados no 3º pavimento'],
    ['Vagas', 'Conforme a vaga numerada de cada unidade na tabela (valores do conjunto apto + box de garagem)'],
    ['Entrega', 'Previsão de entrega em 30 de abril de 2031 · obra iniciada'],
    ['Registro', 'Registro de incorporação em protocolo nº 109.702 no Registro de Imóveis de Itapoá/SC'],
    ['Condição comercial', 'Entrada de 12% · reforços semestrais · parcelas mensais em construção (36% no total) · 24 parcelas pós-chaves (21% no total)']],
  lazer: ['Piscina adulto', 'Prainha', 'Piscina infantil', 'Deck das piscinas', '2 salões de festas', '2 quiosques com churrasqueira a carvão', 'Academia', 'Fit garden', 'Espaço yoga', 'Sala de jogos', 'Espaço kids', 'Playground', 'Quadra poliesportiva', 'Pergolado', '2 lounges de convivência'],
  dif: ['Entre a 1ª e a 2ª Pedra de Itapoá', 'A poucos passos do mar', '3 quartos com suíte em todas as tipologias', 'Sacada ampla com churrasqueira a carvão', 'Lazer de 1.055 m² equipado e decorado', 'Porcelanato 90×90 cm e forro de gesso', 'Fechadura eletrônica', 'Infraestrutura para ar-condicionado na sala e nos dormitórios', 'Controle de acesso por tag ou biometria facial'],
  plantas: [["https://static.wixstatic.com/media/ad50e8_9c2a27bb4cdd49b187c40122d7ad6f03~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/planta.jpg", "Planta tipo 01 · 100,77 m² · 3 quartos (suíte + 2 demi-suítes)"], ["https://static.wixstatic.com/media/ad50e8_19e47dcd254b4487964bbe63c0604f0a~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/planta.jpg", "Planta tipo 02 · 98,29 m² · 3 quartos (1 suíte)"], ["https://static.wixstatic.com/media/ad50e8_ebd3f5c3817643acbe707de673a7627c~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/planta.jpg", "Planta tipo 03 · 108,69 m² · 3 quartos (suíte + 2 demi-suítes)"], ["https://static.wixstatic.com/media/ad50e8_c2fa21d7619d434c82801666e01a616c~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/planta.jpg", "Planta do lazer · 19 ambientes · 1.055 m²"]],
  condicoes: ['Entrada de 12%', 'Reforços em jun/2027 e nov/2027 (4% cada) e de jun/2028 a nov/2030 (3% cada, em junho e novembro)', 'Reforço final em 30/03/2031 (5%)', 'Parcelas mensais em construção: 36% do valor no total', '24 parcelas pós-chaves: 21% do valor no total', 'Correção pelo CUB/SC até as chaves e INPC/IBGE + 0,6% ao mês após a posse']
});
/* Unidades do Lithos · tabela de pré-lançamento Supercon (novembro/2026). */
[['401', 1350000, 100.77, "Vaga 23", "3 quartos (suíte + 2 demi-suítes) · tipo 01", '4º pavimento · tipo 01', 162000, 54000, 40500, 67500, 486000, 283500],
 ['501', 1375000, 100.77, "Vaga 24", "3 quartos (suíte + 2 demi-suítes) · tipo 01", '5º pavimento · tipo 01', 165000, 55000, 41250, 68750, 495000, 288750],
 ['601', 1400000, 100.77, "Vagas 15 e 16", "3 quartos (suíte + 2 demi-suítes) · tipo 01", '6º pavimento · tipo 01', 168000, 56000, 42000, 70000, 504000, 294000],
 ['701', 1425000, 100.77, "Vaga 45", "3 quartos (suíte + 2 demi-suítes) · tipo 01", '7º pavimento · tipo 01', 171000, 57000, 42750, 71250, 513000, 299250],
 ['801', 1450000, 100.77, "Vaga 32", "3 quartos (suíte + 2 demi-suítes) · tipo 01", '8º pavimento · tipo 01', 174000, 58000, 43500, 72500, 522000, 304500],
 ['901', 1475000, 100.77, "Vaga 50", "3 quartos (suíte + 2 demi-suítes) · tipo 01", '9º pavimento · tipo 01', 177000, 59000, 44250, 73750, 531000, 309750],
 ['1001', 1500000, 100.77, "Vaga 34", "3 quartos (suíte + 2 demi-suítes) · tipo 01", '10º pavimento · tipo 01', 180000, 60000, 45000, 75000, 540000, 315000],
 ['1201', 1570000, 100.77, "Vaga 46", "3 quartos (suíte + 2 demi-suítes) · tipo 01", '12º pavimento · tipo 01', 188400, 62800, 47100, 78500, 565200, 329700],
 ['1301', 1595000, 100.77, "Vaga 70", "3 quartos (suíte + 2 demi-suítes) · tipo 01", '13º pavimento · tipo 01', 191400, 63800, 47850, 79750, 574200, 334950],
 ['1401', 1630000, 100.77, "Vagas 12 e 11", "3 quartos (suíte + 2 demi-suítes) · tipo 01", '14º pavimento · tipo 01', 195600, 65200, 48900, 81500, 586800, 342300],
 ['1501', 1655000, 100.77, "Vagas 68 e 67", "3 quartos (suíte + 2 demi-suítes) · tipo 01", '15º pavimento · tipo 01', 198600, 66200, 49650, 82750, 595800, 347550],
 ['1601', 1680000, 100.77, "Vagas 63 e 64", "3 quartos (suíte + 2 demi-suítes) · tipo 01", '16º pavimento · tipo 01', 201600, 67200, 50400, 84000, 604800, 352800],
 ['1801', 1740000, 100.77, "Vagas 55 e 56", "3 quartos (suíte + 2 demi-suítes) · tipo 01", '18º pavimento · tipo 01', 208800, 69600, 52200, 87000, 626400, 365400],
 ['1901', 1765000, 100.77, "Vagas 8 e 9", "3 quartos (suíte + 2 demi-suítes) · tipo 01", '19º pavimento · tipo 01', 211800, 70600, 52950, 88250, 635400, 370650],
 ['402', 1360000, 98.29, "Vagas 60 e 59", "3 quartos (1 suíte) · tipo 02 PCD (adaptado, sem lavabo)", '4º pavimento · tipo 02 PCD', 163200, 54400, 40800, 68000, 489600, 285600],
 ['502', 1385000, 98.29, "Vagas 17 e 18", "3 quartos (1 suíte) · tipo 02", '5º pavimento · tipo 02', 166200, 55400, 41550, 69250, 498600, 290850],
 ['602', 1410000, 98.29, "Vaga 33", "3 quartos (1 suíte) · tipo 02", '6º pavimento · tipo 02', 169200, 56400, 42300, 70500, 507600, 296100],
 ['702', 1435000, 98.29, "Vaga 28", "3 quartos (1 suíte) · tipo 02", '7º pavimento · tipo 02', 172200, 57400, 43050, 71750, 516600, 301350],
 ['802', 1460000, 98.29, "Vaga 38", "3 quartos (1 suíte) · tipo 02", '8º pavimento · tipo 02', 175200, 58400, 43800, 73000, 525600, 306600],
 ['902', 1485000, 98.29, "Vaga 69", "3 quartos (1 suíte) · tipo 02", '9º pavimento · tipo 02', 178200, 59400, 44550, 74250, 534600, 311850],
 ['1002', 1510000, 98.29, "Vaga 31", "3 quartos (1 suíte) · tipo 02", '10º pavimento · tipo 02', 181200, 60400, 45300, 75500, 543600, 317100],
 ['1402', 1640000, 98.29, "Vagas 43 e 44", "3 quartos (1 suíte) · tipo 02", '14º pavimento · tipo 02', 196800, 65600, 49200, 82000, 590400, 344400],
 ['1502', 1665000, 98.29, "Vagas 41 e 42", "3 quartos (1 suíte) · tipo 02", '15º pavimento · tipo 02', 199800, 66600, 49950, 83250, 599400, 349650],
 ['1602', 1690000, 98.29, "Vagas 61 e 62", "3 quartos (1 suíte) · tipo 02", '16º pavimento · tipo 02', 202800, 67600, 50700, 84500, 608400, 354900],
 ['1702', 1715000, 98.29, "Vagas 39 e 40", "3 quartos (1 suíte) · tipo 02", '17º pavimento · tipo 02', 205800, 68600, 51450, 85750, 617400, 360150],
 ['1802', 1750000, 98.29, "Vagas 72 e 73", "3 quartos (1 suíte) · tipo 02", '18º pavimento · tipo 02', 210000, 70000, 52500, 87500, 630000, 367500],
 ['403', 1200000, 108.69, "Vaga 21", "3 quartos (suíte + 2 demi-suítes) · tipo 03", '4º pavimento · tipo 03', 144000, 48000, 36000, 60000, 432000, 252000],
 ['503', 1225000, 108.69, "Vaga 20", "3 quartos (suíte + 2 demi-suítes) · tipo 03", '5º pavimento · tipo 03', 147000, 49000, 36750, 61250, 441000, 257250],
 ['603', 1250000, 108.69, "Vaga 13", "3 quartos (suíte + 2 demi-suítes) · tipo 03", '6º pavimento · tipo 03', 150000, 50000, 37500, 62500, 450000, 262500],
 ['703', 1275000, 108.69, "Vaga 27", "3 quartos (suíte + 2 demi-suítes) · tipo 03", '7º pavimento · tipo 03', 153000, 51000, 38250, 63750, 459000, 267750],
 ['803', 1300000, 108.69, "Vaga 26", "3 quartos (suíte + 2 demi-suítes) · tipo 03", '8º pavimento · tipo 03', 156000, 52000, 39000, 65000, 468000, 273000],
 ['903', 1325000, 108.69, "Vaga 22", "3 quartos (suíte + 2 demi-suítes) · tipo 03", '9º pavimento · tipo 03', 159000, 53000, 39750, 66250, 477000, 278250],
 ['1003', 1380000, 108.69, "Vaga 25", "3 quartos (suíte + 2 demi-suítes) · tipo 03", '10º pavimento · tipo 03', 165600, 55200, 41400, 69000, 496800, 289800],
 ['1103', 1405000, 108.69, "Vagas 10 e 14", "3 quartos (suíte + 2 demi-suítes) · tipo 03", '11º pavimento · tipo 03', 168600, 56200, 42150, 70250, 505800, 295050],
 ['1303', 1475000, 108.69, "Vaga 49", "3 quartos (suíte + 2 demi-suítes) · tipo 03", '13º pavimento · tipo 03', 177000, 59000, 44250, 73750, 531000, 309750],
 ['1503', 1565000, 108.69, "Vaga 36", "3 quartos (suíte + 2 demi-suítes) · tipo 03", '15º pavimento · tipo 03', 187800, 62600, 46950, 78250, 563400, 328650],
 ['1603', 1590000, 108.69, "Vaga 48", "3 quartos (suíte + 2 demi-suítes) · tipo 03", '16º pavimento · tipo 03', 190800, 63600, 47700, 79500, 572400, 333900],
 ['1703', 1625000, 108.69, "Vaga 52", "3 quartos (suíte + 2 demi-suítes) · tipo 03", '17º pavimento · tipo 03', 195000, 65000, 48750, 81250, 585000, 341250],
 ['1903', 1675000, 108.69, "Vagas 53 e 54", "3 quartos (suíte + 2 demi-suítes) · tipo 03", '19º pavimento · tipo 03', 201000, 67000, 50250, 83750, 603000, 351750]].forEach(([k, v, area, vg, quartos, pos, entrada, r4, r3, rfinal, mensal, posChaves]) =>
  UNITS.push({ emp: 'lithos', un: k, key: k, q: 3, quartos: quartos, area: area, vaga: vg, pos: pos, destaque: false, valor: v,
    fluxos: [{ nome: 'Fluxo da tabela de pré-lançamento', linhas: [['Entrada (12%)', 1, entrada, '#1D4A55'], ['Reforços jun/2027 e nov/2027 (4% cada)', 2, r4, '#8A6D3B'], ['Reforços jun/2028 a nov/2030 (3% cada · junho e novembro)', 6, r3, '#C29A4E'], ['Reforço final 30/03/2031 (5%)', 1, rfinal, '#8A6D3B'], ['Parcelas mensais em construção (total · 36%)', 1, mensal, '#3A3F44'], ['24 parcelas pós-chaves (total · 21%)', 1, posChaves, '#13233F']] }] }));

/* Miramont · Supercon · tabela Supercon de novembro/2026 (conferida em 14/12/2026).
   Pronto para morar (entregue em 30/09/2026). Saldo da tabela é o montante dividido em 65 parcelas mensais.
   A tabela não informa o número de quartos das unidades. */
EMPS.push({
  id: 'miramont', nome: 'Miramont', incorp: 'Supercon', cidade: 'Itapoá', bairro: 'Itapoá',
  endereco: 'Entre a Rua 971 Garoupas/Hercilio Souza e a Rua 961 Badejo/Isabel Silva Cipriano · Itapoá', status: 'Pronto para morar', entrega: null, pronto: true,
  tabela: 'Tabela Supercon · novembro/2026', correcao: 'Saldo corrigido pelo INPC/IBGE + 0,6% ao mês.', aviso: "Valores sujeitos à confirmação da incorporadora, podem ser revisados sem prévio aviso.",
  cor: ['#13233F', '#C29A4E'],
  resumo: 'Empreendimento da Supercon pronto para morar em Itapoá, entregue em 30 de setembro de 2026, entre a Rua 971 Garoupas/Hercilio Souza e a Rua 961 Badejo/Isabel Silva Cipriano. Apartamentos de 89,60 a 126,84 m² privativos (tipos final 01 a 04 e diferenciado 303), com vaga numerada na tabela. Condição da tabela: entrada + saldo dividido em 65 parcelas mensais.',
  ficha: [['Apartamentos', '89,60 a 126,84 m² privativos · tipos final 01, 02, 03 e 04 e diferenciado 303 (126,84 m²)'],
    ['Disponíveis na tabela', '201, 202, 301, 302, 303 diferenciado, 403, 404, 603, 703 e 1104 (novembro/2026)'],
    ['Vagas', 'Conforme a vaga numerada de cada unidade na tabela (vagas duplas indicadas como dupla)'],
    ['Entrega', 'Entregue em 30/09/2026 · pronto para morar'],
    ['Registro', 'R-1-36.812'],
    ['Condição comercial', 'Entrada + saldo dividido em 65 parcelas mensais · correção INPC/IBGE + 0,6% ao mês']],
  lazer: [],
  dif: ['Pronto para morar', 'Entregue em setembro/2026', 'Apartamentos de 89,60 a 126,84 m² privativos', 'Unidade diferenciada 303 com 126,84 m²'],
  condicoes: ['Entrada conforme a unidade na tabela', 'Saldo dividido em 65 parcelas mensais (montante da tabela)', 'Correção INPC/IBGE + 0,6% ao mês']
});
/* Unidades do Miramont · tabela Supercon de novembro/2026. Quartos não constam na tabela. */
[['303', 1490296.2, 126.84, "Vaga 39A dupla", "Diferenciado", 894177.72, 596118.48],
 ['1104', 1483816.95, 96.82, "Vaga 36A dupla", "Tipo final 04", 890290.17, 593526.78],
 ['703', 1269991.8, 98.48, "Vaga 18A dupla", "Tipo final 03", 761995.08, 507996.72],
 ['603', 1180882.56, 98.48, "Vaga 10", "Tipo final 03", 708529.53, 472353.02],
 ['302', 1234200, 91.6, "Vaga 19A dupla", "Tipo final 02", 740520, 493680],
 ['301', 1144720.5, 89.6, "Vaga 12", "Tipo final 01", 686832.3, 457888.2],
 ['202', 1114482.6, 91.6, "Vaga 11", "Tipo final 02", 668689.56, 445793.04],
 ['201', 1108003.05, 89.6, "Vaga 15", "Tipo final 01", 664801.83, 443201.22],
 ['403', 1097800, 98.48, "Vaga 17", "Tipo final 03", 658680, 439120],
 ['404', 1089770, 96.82, "Vaga 6", "Tipo final 04", 653862, 435908]].forEach(([k, v, area, vg, tipo, entrada, saldo]) =>
  UNITS.push({ emp: 'miramont', un: k === '303' ? '303 diferenciado' : k, key: k, q: 0, quartos: 'Consultar tipologia · ' + tipo.toLowerCase(), area: area, vaga: vg,
    pos: k.slice(0, -2) + 'º pavimento · ' + tipo, destaque: k === '303', valor: v, pronto: true,
    fluxos: [{ nome: 'Condição da tabela', linhas: [['Entrada', 1, entrada, '#1D4A55'], ['Saldo dividido em 65 parcelas mensais (total)', 1, saldo, '#C29A4E']] }] }));

/* Terra & Mar · Supercon · tabela Supercon de novembro/2026 (conferida em 14/12/2026).
   Pronto (entregue em 30/07/2023), financiamento bancário aceito. Saldo da tabela é o montante dividido em 50 parcelas.
   A tabela não informa o número de quartos das unidades. */
EMPS.push({
  id: 'terra-e-mar', nome: 'Terra & Mar', incorp: 'Supercon', cidade: 'Itapoá', bairro: 'Itapoá',
  endereco: 'Av. Beira Mar 03, n. 1604 · Itapoá', status: 'Pronto para morar', entrega: null, pronto: true,
  tabela: 'Tabela Supercon · novembro/2026', correcao: 'Saldo corrigido pelo INPC/IBGE + 0,6% ao mês. Financiamento bancário aceito.', aviso: "Valores sujeitos à confirmação da incorporadora, podem ser revisados sem prévio aviso.",
  cor: ['#1D4A55', '#C29A4E'],
  resumo: 'Empreendimento da Supercon pronto para morar na Av. Beira Mar 03, n. 1604, em Itapoá, entregue em 30 de julho de 2023 e com financiamento bancário aceito. Apartamentos tipo e diferenciados de 102,32 a 142,12 m² privativos, com box de garagem conforme a tabela. Condição da tabela: entrada + saldo dividido em 50 parcelas.',
  ficha: [['Apartamentos', '102,32 a 142,12 m² privativos · unidades tipo e diferenciadas (blocos B e C)'],
    ['Disponíveis na tabela', '301B, 302B, 403B, 503B, 301C, 403C e 601C (novembro/2026)'],
    ['Vagas', 'Boxes conforme a tabela; vagas diferenciadas para carro médio + carro pequeno com manobra'],
    ['Entrega', 'Entregue em 30/07/2023 · pronto para morar'],
    ['Registro', 'R.3-31.878 e Av.4-31.878'],
    ['Condição comercial', 'Entrada + saldo dividido em 50 parcelas · correção INPC/IBGE + 0,6% ao mês · financiamento bancário aceito']],
  lazer: [],
  dif: ['Pronto para morar', 'Na Av. Beira Mar 03', 'Aceita financiamento bancário', 'Apartamentos de 102,32 a 142,12 m² privativos'],
  condicoes: ['Entrada conforme a unidade na tabela', 'Saldo dividido em 50 parcelas (montante da tabela)', 'Correção INPC/IBGE + 0,6% ao mês', 'Financiamento bancário aceito']
});
/* Unidades do Terra & Mar · tabela Supercon de novembro/2026. Quartos não constam na tabela. */
[['403C', 1530100, 103.1, "Box 14 diferenciado (25 m²)", "Tipo", 958100, 572000],
 ['601C', 1979500, 102.32, "Boxes 23 e 24", "Tipo", 1179500, 800000],
 ['301C', 2071520, 139.94, "Boxes 48 e 49", "Diferenciado", 1297120, 774400],
 ['403B', 1391000, 103.1, "Box 25 diferenciado (42,38 m²)", "Tipo", 871000, 520000],
 ['503B', 1465900, 103.1, "Box 32 diferenciado", "Tipo", 917900, 548000],
 ['302B', 2000900, 132.56, "Boxes 50 e 51", "Diferenciado", 1252900, 748000],
 ['301B', 2118600, 142.12, "Boxes 60 e 61", "Diferenciado", 1326600, 792000]].forEach(([k, v, area, vg, tipo, entrada, saldo]) =>
  UNITS.push({ emp: 'terra-e-mar', un: k, key: k.toLowerCase(), q: 0, quartos: 'Consultar tipologia · ' + tipo.toLowerCase(), area: area, vaga: vg,
    pos: k[0] + 'º pavimento · bloco ' + k.slice(-1) + ' · ' + tipo, destaque: tipo === 'Diferenciado', valor: v, pronto: true,
    fluxos: [{ nome: 'Condição da tabela', linhas: [['Entrada', 1, entrada, '#1D4A55'], ['Saldo dividido em 50 parcelas (total)', 1, saldo, '#C29A4E']] }] }));
//--IMGS--
IMGS['lithos'] = ["https://static.wixstatic.com/media/ad50e8_224084c973a64e42b77f3d83f346361c~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_956137e042d34135a5d46128b07ccf6a~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_a89bab1c171e48db92304bfb87c280a5~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_b4fd2f7fd9fe46df81d589de4690ea9c~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_9416b7a2f94b4b4e9bd52921eeec4a81~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_6f78e55938df4daf9b4fa135eb052bb2~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_43ef05603fd04768a751ce1bd16774e0~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_2c7773fba29c4413886dffe04a4aa629~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_b7d6f943b7c1410fa6842b9598e8f2f4~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_c5e416adb5804aeda0d3deefcab4b075~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_5989a81580dd45d3a37c13c1acd00900~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_9c2a27bb4cdd49b187c40122d7ad6f03~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/planta.jpg", "https://static.wixstatic.com/media/ad50e8_19e47dcd254b4487964bbe63c0604f0a~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/planta.jpg", "https://static.wixstatic.com/media/ad50e8_ebd3f5c3817643acbe707de673a7627c~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/planta.jpg", "https://static.wixstatic.com/media/ad50e8_c2fa21d7619d434c82801666e01a616c~mv2.jpg/v1/fit/w_1200,h_1600,q_85,enc_auto/planta.jpg"];
MAPQ_EXTRA['lithos'] = 'Rua Lindóia, 280, Itapema do Norte, Itapoá - SC';
IMGS['miramont'] = ['/fotos/miramont/capa.jpg', '/fotos/miramont/01.jpg', '/fotos/miramont/05.jpg', '/fotos/miramont/08.jpg', '/fotos/miramont/09.jpg', '/fotos/miramont/10.jpg', '/fotos/miramont/11.jpg', '/fotos/miramont/12.jpg'];
MAPQ_EXTRA['miramont'] = 'Rua 971 Garoupas, Itapoá - SC';
IMGS['terra-e-mar'] = ['/fotos/terra-mar/capa.jpg', '/fotos/terra-mar/01.jpg', '/fotos/terra-mar/05.jpg', '/fotos/terra-mar/08.jpg', '/fotos/terra-mar/09.jpg', '/fotos/terra-mar/10.jpg', '/fotos/terra-mar/11.jpg', '/fotos/terra-mar/12.jpg', '/fotos/terra-mar/13.jpg'];
MAPQ_EXTRA['terra-e-mar'] = 'Av. Beira Mar 03, 1604, Itapoá - SC';
IMGS['di-trevi'] = ["https://static.wixstatic.com/media/6bc481_7e1a55865ad041d1b36ca9be102ee845~mv2.jpg/v1/fit/w_1600,h_1200,q_85,enc_auto/foto.jpg", "https://static.wixstatic.com/media/6bc481_ba22d16e18a841c0afb3ca09ff47840f~mv2.jpeg/v1/fit/w_1600,h_1200,q_85,enc_auto/foto.jpg", "https://static.wixstatic.com/media/6bc481_7b9ce8c1daed43daa913f4069c5dc127~mv2.jpg/v1/fit/w_1600,h_1200,q_85,enc_auto/foto.jpg", "https://static.wixstatic.com/media/6bc481_5375e3f82afd407c9689bac0ae4eeb9c~mv2.png/v1/fit/w_1600,h_1300,q_85,enc_auto/planta.jpg"];
MAPQ_EXTRA['di-trevi'] = 'Rua 620 João Luiz Armacollo, 254, Itapema do Norte, Itapoá - SC';

IMGS['dona-alzira'] = ['/midia/dona-alzira/fachada.jpg', '/midia/dona-alzira/interno1.jpg', '/midia/dona-alzira/interno2.jpg', '/midia/dona-alzira/interno3.jpg', '/midia/dona-alzira/interno4.jpg'];
MAPQ_EXTRA['dona-alzira'] = 'Rua 1050 Abrahão Bittencourt Neto, 404, Paese, Itapoá - SC';
IMGS['ouro-preto'] = ["https://static.wixstatic.com/media/ad50e8_b0368d08df6848eea5edfea9c09e9816~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_91c0bbf896b445fabb24e0146edf6c1b~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_419fda711259483d817ea5de7edc20a1~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_f3170a58856b457fab817a5f5470230a~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_be98771b96224214ad4784756f07db91~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_892d04ab8de74f1ab22b3ed550d83055~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_67fde54835ae47d2aaf51dedc63cfb7b~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_3e19e37b06ae45078e5c73c9ff9d70bc~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_03387bb92d3143ea97be14415ac267d7~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_7689e26ae933427c94f77bbc1cf1a560~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_eb9cd3bae9a84c689d87accebc135edd~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_79676ff5c4e448829239d38918f175d2~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_a5ccdedb829545519c1f9f1846b67833~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_59da5fcc58ef498a918ed025f0e76f6c~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_4b83084d7dc24edfa65ca5217f2683f0~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_0cd9d062987444af9a402a7d31af3d42~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_326aa06b9da3472d9625eed17ec441f8~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_138eff902d8148a6992839fe58e0e6ee~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_a6dda210a7a042788949556937f96307~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_68725b04a8114cf0ac2dfbf007e3b5a9~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_a1ac6b71d1ff48daacf520bfdf76fcb2~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_6d0de80e4eaa4b69a50059facd8e6ab8~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_794bf0760e6a44ed9813344747aeba19~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_583f61196ba94ff3b9fdcc652db5afa3~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_1e62be9b6aae447db38ef39eb355430c~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_6c55f09b3bef4be489a380d3098ede70~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_f6f063707d3d4f5ea28cd2109256b7cd~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_d3380fceebc54bfa9bc3f3c98e6cc215~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_ed9f5e9dde1444ae9b62c70a6ae449c7~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_1f430c25e2064ee0b490cf8201ada3fb~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_851e33a85a194297a88d6a87986e61b5~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_bfc3be5ef17a45b7bc89c81b7a02eaa4~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_4d6b791675fc42bf8b9787ba88bb6fae~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_080bcfa0d342454b84105d58fd4d32b1~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_7fe2506b089a44599b4256a0358d1864~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_e708212b820240a88af4881eae1b9bfa~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_c7e34b6db2bb4c93bf7fa1d015ce657d~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_2dd80ca3b60e4b3aa905280e3bc3d786~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_7afcc1e7b6904e6887f669974cb040fb~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_27188750416e40a3989bace70eb8967f~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_b94f96c901d64061af58c1025d881e7e~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_62ec473ab90648c8b9f19eb470b018ea~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_4aff7beac061419383c1835fe06549c3~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_3cec0f95b6684593a199f2516d41695b~mv2.png/v1/fit/w_1600,h_1000,q_80,enc_auto/foto.jpg", "https://static.wixstatic.com/media/ad50e8_91ffbcb0c225471f9bfa59762baf44fc~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg", "https://static.wixstatic.com/media/ad50e8_fa4468fd7a394d07aef729291c2daed9~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg", "https://static.wixstatic.com/media/ad50e8_f31f94e7d1de4f9da9ecd3b1ff96dbc0~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg", "https://static.wixstatic.com/media/ad50e8_44ca59575e024e21b7c74fe0810d914d~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg", "https://static.wixstatic.com/media/ad50e8_0282df5717bd46639b1e3d4b5a58e674~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg", "https://static.wixstatic.com/media/ad50e8_b945ee6941eb4b70843019d08aabc69c~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg", "https://static.wixstatic.com/media/ad50e8_06fddbb8ec294bfdb61651b6c2a47852~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg"];
MAPQ_EXTRA['ouro-preto'] = 'Rua Raquel de Queiroz, 196, Itapoá - SC';

/* Plantas humanizadas dos produtos Rôgga (Drive de marketing da Rôgga), com maquete 3D automática */
const PL_EXTRA = {
"amanay": [
[
"https://static.wixstatic.com/media/ad50e8_f0ccfed78b8140cdbc55b173dd9e8eec~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Apto tipo final 02"
],
[
"https://static.wixstatic.com/media/ad50e8_6f899f68b59f4b479f93b8ebe9dd1514~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Apto tipo final 06"
],
[
"https://static.wixstatic.com/media/ad50e8_8e30ca5a0e3f4dfb99749dd79d82f097~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Giardino 103"
],
[
"https://static.wixstatic.com/media/ad50e8_49bd5816abdd4bda81797278ffa526ca~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Giardino 106"
],
[
"https://static.wixstatic.com/media/ad50e8_7ef0445f48474525a51b9cba1b483f73~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Giardino tipo 04"
]
],
"brisa": [
[
"https://static.wixstatic.com/media/ad50e8_e2e37e2014454ef5bac009ba2a0cb430~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Planta tipo 1"
],
[
"https://static.wixstatic.com/media/ad50e8_2c2fe3e9946744d49c3fff338f73d110~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Planta tipo 2"
],
[
"https://static.wixstatic.com/media/ad50e8_a1c30b45c1094c68be1b37f705ec42be~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Tipo 1 Giardino"
],
[
"https://static.wixstatic.com/media/ad50e8_9e709b1c67d3440cb1c9ad7d25c010ca~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Tipo 2 Giardino"
]
],
"bangalo": [
[
"https://static.wixstatic.com/media/ad50e8_e635dd67555544bc9edef0b062d6fad8~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Planta tipo"
],
[
"https://static.wixstatic.com/media/ad50e8_4e9c8fc66e70445fb8b31f46d3a9d430~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Planta tipo 02"
],
[
"https://static.wixstatic.com/media/ad50e8_5dce63485cd64c4d84ded9dc0ec6151c~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Planta tipo 03"
],
[
"https://static.wixstatic.com/media/ad50e8_cf1b7ec3adbf48eebdebba5abf17de09~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Planta tipo ampliada"
],
[
"https://static.wixstatic.com/media/ad50e8_dd9a216271d4443bbd7147e8e106baf3~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Giardino tipo 01"
],
[
"https://static.wixstatic.com/media/ad50e8_2182dbfa509744928eeeb80d601fbc50~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Giardino tipo 02"
]
],
"aruba-beach-club": [
[
"https://static.wixstatic.com/media/ad50e8_d23713ea2b924c4a8e9320e4ba499431~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Tipo 01"
],
[
"https://static.wixstatic.com/media/ad50e8_8b732ee7d15640e3821e68e0805f6e23~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Tipo 02"
],
[
"https://static.wixstatic.com/media/ad50e8_0b6e3564b5bf4ac585bc523055bdc538~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Tipo 03"
],
[
"https://static.wixstatic.com/media/ad50e8_d66b248a5824457da73afeaf69ac2bd3~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Giardino 01"
],
[
"https://static.wixstatic.com/media/ad50e8_94207277bd8446d2a6fc825109898f5a~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Giardino 02"
],
[
"https://static.wixstatic.com/media/ad50e8_f149d71523474506a7378e51c8f406e8~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Giardino 03"
]
],
"belvedere-beach-house": [
[
"https://static.wixstatic.com/media/ad50e8_4c6bbb32dcd2429689d8b0a9b36ebfb4~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Pavimento tipo A"
],
[
"https://static.wixstatic.com/media/ad50e8_4dc5a87a3c55404a84865e03b63142fa~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Pavimento tipo B"
],
[
"https://static.wixstatic.com/media/ad50e8_dda42a7faa18400c9808fc6718a0badd~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Cobertura A"
]
],
"lanai-home-club": [
[
"https://static.wixstatic.com/media/ad50e8_93e9f3f62ff84f2182abf399476058db~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Final 1 · 3 suítes · 122,54 m²"
],
[
"https://static.wixstatic.com/media/ad50e8_617a617ff31448ab99a855dc8aed2395~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Final 1 · 2 suítes sala ampliada · 122,54 m²"
],
[
"https://static.wixstatic.com/media/ad50e8_d52a9ae1d1f94c1bb29465e0b668361f~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Final 2 · 3 suítes · 120,58 m²"
],
[
"https://static.wixstatic.com/media/ad50e8_901b7eefd4d84e47aecc9b64eb792d74~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Final 2 · 2 suítes sala ampliada · 120,58 m²"
],
[
"https://static.wixstatic.com/media/ad50e8_aebce9e8a1714481910cfc27de155de7~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Final 3 · 2 suítes · 79,04 m²"
],
[
"https://static.wixstatic.com/media/ad50e8_d41dff4e6879442c8d91ec5ecf4215bd~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Final 5 · 2 suítes · 77,41 m²"
],
[
"https://static.wixstatic.com/media/ad50e8_01e08c9d474945919b4861cecad57378~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Giardino final 1 · 169,58 m²"
],
[
"https://static.wixstatic.com/media/ad50e8_0259fd6977f44b5f8e026d02b356ed2b~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Giardino final 2 · 178,92 m²"
]
],
"curacao-home-club": [
[
"https://static.wixstatic.com/media/ad50e8_df8c4045fcad495fb46417c5bb921750~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Tipo 01"
],
[
"https://static.wixstatic.com/media/ad50e8_dfc5ab9eaada41b286042b9f79487eb0~mv2.png/v1/fit/w_1600,h_1200,q_85,enc_auto/planta.jpg",
"Planta humanizada · Tipo 02"
]
]
};
EMPS.forEach((e) => { if (PL_EXTRA[e.id]) e.plantas = (e.plantas || []).concat(PL_EXTRA[e.id]); });
