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

//--IMGS--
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
