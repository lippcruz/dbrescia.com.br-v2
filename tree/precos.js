// Preços do rodízio por unidade. Para reajustar, altere as tabelas abaixo e a vigência.
// Os cardápios completos ficam em tree/cardapios/<unidade>.pdf (substitua o arquivo mantendo o nome).
// Sobremesas e vinhos: PDFs em tree/cardapios/, ligados a cada unidade em `cartas` abaixo.
window.DBRESCIA_PRECOS = (() => {
  const tabela = (almocoSemana, almocoFimDeSemana, jantar, infantil) => ({
    almocoSemana,
    almocoFimDeSemana,
    jantar,
    infantil,
    buffet: '119,90'
  });
  // Tabela de dezembro de 2026 (usuário, 2026-12-01). Jantar: valor único, todos os dias.
  const grupoA = tabela('164,90', '179,90', '154,90', '99,90'); // Santo André, Guarulhos, Marginal Tietê
  const grupoB = tabela('169,90', '189,90', '159,90', '99,90'); // São Bernardo, Morumbi
  const grupoC = tabela('189,90', '199,90', '179,90', '99,90'); // Paraíso, Vila Mariana, Barra Funda
  const grupoD = tabela('199,90', '209,90', '184,90', '99,90'); // Faria Lima

  // Promoções: aparecem como "de / por". Sem `ate`, ficam no ar até serem removidas daqui;
  // com `ate: 'AAAA-MM-DD'`, somem sozinhas depois dessa data (inclusive).
  // `dias` são os dias da promoção e `demaisDias` os dias em que vale o preço normal.
  // Exemplo: { periodo: 'jantar', preco: '129,90', dias: 'dom a ter', demaisDias: 'qua a sáb', unidades: ['paraiso'] }
  // Promoção de jantar retirada em 2026-11-19 a pedido do usuário.
  const promocoes = [];

  // Sobremesas: carta única. Vinhos: duas cartas, nomeadas pelas unidades (usuário, 2026-11-25).
  const sobremesas = 'cardapios/sobremesas.pdf';
  const vinhosFariaLima = { sobremesas, vinhos: 'cardapios/vinhos-farialima-paraiso-sbc-morumbi-mariana-barrafunda.pdf' };
  const vinhosSantoAndre = { sobremesas, vinhos: 'cardapios/vinhos-santoandre-guarulhos-tiete.pdf' };
  const cartas = {
    'sao-bernardo': vinhosFariaLima,
    morumbi: vinhosFariaLima,
    'vila-mariana': vinhosFariaLima,
    'faria-lima': vinhosFariaLima,
    paraiso: vinhosFariaLima,
    'barra-funda': vinhosFariaLima,
    'santo-andre': vinhosSantoAndre,
    guarulhos: vinhosSantoAndre,
    'marginal-tiete': vinhosSantoAndre,
  };

  return {
    cartas,
    vigencia: 'dezembro de 2026',
    promocoes,
    unidades: {
      'santo-andre': grupoA,
      guarulhos: grupoA,
      'marginal-tiete': grupoA,
      'sao-bernardo': grupoB,
      morumbi: grupoB,
      paraiso: grupoC,
      'vila-mariana': grupoC,
      'barra-funda': grupoC,
      'faria-lima': grupoD
    }
  };
})();
