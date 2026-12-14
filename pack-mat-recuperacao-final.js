/* CADERNO: Matemática — Recuperação Final (percurso "Missão Camisa 10", tutor Xará)
   Content Pack mat-recuperacao-final-v1 · mesmo motor do EXPLICA AI (core.js / app.js / tutor.js).
   ESCOPO: lista oficial de conteúdos da recuperação — Álgebra, Aritmética e Geometria.
   EXEMPLOS E EXERCÍCIOS: autorais do EXPLICA AI (não são do livro). Contas conferidas por programa (frações exatas).
   Não tem relação com o caderno de Função Quadrática (outro perfil). Sem dados pessoais no bundle. */
(() => {
'use strict';
const { $, $$, h, shuffle, fx, say, sayBtn, toast, esc } = EA;
const ID = 'mat-recuperacao-final-v1';
const R = '#/c/' + ID + '/';
const ST = () => EA.state();

/* ---------------- números: frações exatas para conferir respostas ---------------- */
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const F = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return [n / g, d / g]; };
const fadd = (a, b) => F(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const fsub = (a, b) => F(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
const fmul = (a, b) => F(a[0] * b[0], a[1] * b[1]);
const fdiv = (a, b) => F(a[0] * b[1], a[1] * b[0]);
const fstr = (f) => f[1] === 1 ? String(f[0]) : `${f[0]}/${f[1]}`;
const br = (x) => { const r = Math.round(x * 1e6) / 1e6; return String(r).replace('.', ','); };
/* lê a resposta do aluno: inteiro, decimal com vírgula ou ponto, ou fração a/b → fração exata */
function parseNum(s) {
  s = String(s || '').trim().replace(/\s+/g, '').replace(/^r\$/i, '');
  let m = s.match(/^(-?\d+)\/(\d+)$/); if (m && +m[2] !== 0) return F(+m[1], +m[2]);
  m = s.match(/^(-?)(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?$/) || s.match(/^(-?)(\d+)(?:\.(\d+))?$/);
  if (!m) return null;
  const int = m[2].replace(/\./g, ''), dec = m[3] || '', sign = m[1] ? -1 : 1;
  return F(sign * parseInt(int + dec, 10), Math.pow(10, dec.length));
}
const same = (a, b) => a && b && a[0] * b[1] === b[0] * a[1];
const R_ = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (a) => a[Math.floor(Math.random() * a.length)];

/* ---------------- tópicos (cada um aponta para itens oficiais) ---------------- */
const TOPICS = {
  eq:    { name: 'Termo desconhecido', sub: 'Equação do 1º grau', ico: '❓', c: 'var(--color-brand-primary)', bg: 'var(--learn-clima-bg)', route: 'algebra', sec: 'a1', acts: ['g_eq', 'lab_bal'], block: 'Álgebra',
           official: ['O termo desconhecido', 'Equação do 1° grau', 'Resolução de uma equação do primeiro grau'] },
  pct:   { name: 'Porcentagem', sub: 'Razão centesimal · fator', ico: '％', c: 'var(--learn-zm)', bg: 'var(--learn-zm-bg)', route: 'algebra', sec: 'a2', acts: ['g_pct', 'g_fat', 'lab_pct'], block: 'Álgebra',
           official: ['Porcentagem', 'Razão Centesimal', 'Fator Multiplicativo (Aumento e Desconto)'] },
  juros: { name: 'Juros simples', sub: 'Juro · montante', ico: '💰', c: 'var(--learn-vegetacao)', bg: 'var(--learn-vegetacao-bg)', route: 'algebra', sec: 'a3', acts: ['g_jur'], block: 'Álgebra',
           official: ['Juro', 'Montante'] },
  fra:   { name: 'Frações', sub: '+ − × ÷', ico: '🍕', c: 'var(--learn-relevo)', bg: 'var(--learn-relevo-bg)', route: 'aritmetica', sec: 'r1', acts: ['g_fra', 'lab_piz'], block: 'Aritmética',
           official: ['Operações com números fracionários', 'Adição de frações', 'Subtração de frações', 'Multiplicação de frações', 'Divisão de frações'] },
  dec:   { name: 'Números decimais', sub: 'Fração decimal · operações', ico: '🔢', c: 'var(--learn-st)', bg: 'var(--learn-st-bg)', route: 'aritmetica', sec: 'r2', acts: ['g_dfr', 'g_dop', 'lab_lin'], block: 'Aritmética',
           official: ['Transformação de número decimal em fração decimal', 'Transformação de fração decimal em número decimal', 'Operações com números decimais (adição, subtração, multiplicação e divisão)'] },
  vol:   { name: 'Volume e capacidade', sub: 'Cubo · paralelepípedo · litro', ico: '🧊', c: 'var(--learn-clima)', bg: 'var(--learn-clima-bg)', route: 'geometria', sec: 'g1', acts: ['g_vol', 'g_cap', 'lab_cub'], block: 'Geometria',
           official: ['Medidas de capacidade', 'Conversão entre capacidade e volume', 'Cálculo de volume', 'Paralelepípedo', 'Cubo'] },
  massa: { name: 'Massa', sub: 'Grama · múltiplos', ico: '⚖️', c: 'var(--learn-ag)', bg: 'var(--learn-zm-bg)', route: 'geometria', sec: 'g2', acts: ['g_mas'], block: 'Geometria',
           official: ['Unidades de medida de massa (grama)', 'Múltiplos e Submúltiplos da unidade grama', 'Conversão de unidades de medida de massa'] },
  tempo: { name: 'Tempo', sub: 'Hora · minuto · segundo', ico: '⏱️', c: 'var(--learn-mn)', bg: 'var(--learn-relevo-bg)', route: 'geometria', sec: 'g3', acts: ['g_tem', 'lab_rel'], block: 'Geometria',
           official: ['Unidades de tempo (hora)', 'Múltiplos e Submúltiplos da unidade de tempo', 'Conversão de unidades de medida de tempo'] },
};
const BADGES = [
  { id: 'alg', t: '❓ Detetive do x', test: m => m.eq >= 80 },
  { id: 'pct', t: '％ Rei da porcentagem', test: m => m.pct >= 80 && m.juros >= 60 },
  { id: 'fra', t: '🍕 Mestre das frações', test: m => m.fra >= 80 },
  { id: 'geo', t: '🧊 Medidor oficial', test: m => m.vol >= 70 && m.massa >= 70 && m.tempo >= 70 },
  { id: 'c10', t: '🔟 Camisa 10 da Matemática', test: m => m.all >= 90 },
];
const ERR = {
  inv: { n: 'Operação inversa trocada', fix: 'Para isolar o x, faça a operação contrária dos dois lados: + vira −, × vira ÷.' },
  pct: { n: 'Porcentagem calculada errado', fix: 'p% de N = p ÷ 100 × N. Ex.: 20% de 50 = 0,20 × 50 = 10.' },
  fat: { n: 'Fator de aumento ou desconto', fix: 'Aumento de p%: × (1 + p/100). Desconto de p%: × (1 − p/100).' },
  jur: { n: 'Juro × montante', fix: 'Juro J = C × i × t. Montante M = C + J (o total).' },
  tax: { n: 'Taxa e tempo em unidades diferentes', fix: 'Taxa ao mês com tempo em meses; taxa ao ano com tempo em anos.' },
  den: { n: 'Somou os denominadores', fix: 'Na soma e na subtração, os denominadores precisam ser iguais e NÃO se somam.' },
  div: { n: 'Divisão de frações', fix: 'Dividir por uma fração = multiplicar pelo inverso dela.' },
  vir: { n: 'Vírgula no lugar errado', fix: 'Some e subtraia com vírgula embaixo de vírgula; na multiplicação, conte as casas decimais.' },
  dfr: { n: 'Decimal × fração decimal', fix: 'Uma casa → décimos (/10); duas casas → centésimos (/100); três → milésimos (/1000).' },
  vol: { n: 'Volume calculado errado', fix: 'Volume do paralelepípedo = comprimento × largura × altura. Cubo = aresta × aresta × aresta.' },
  cap: { n: 'Capacidade × volume', fix: '1 L = 1 dm³ = 1.000 cm³ · 1 mL = 1 cm³.' },
  mas: { n: 'Conversão de massa', fix: 'kg → g: × 1.000. g → kg: ÷ 1.000. g → mg: × 1.000.' },
  tem: { n: 'Tempo convertido como decimal', fix: '1 h = 60 min, não 100 min. 1,5 h = 1 h 30 min.' },
};

/* ---------------- banco de perguntas (autorais, conferidas por programa) ---------------- */
const Q = [
  // álgebra — termo desconhecido
  { id: 'e1', t: 'eq', p: 'Qual é o valor de x em x + 7 = 15?', o: ['8', '22', '7', '15'], e: { 22: 'inv' }, h: 'Que número somado com 7 dá 15? Ou: 15 − 7.', r: ['x + 7 = 15 → x = 15 − 7 = 8', 'Confira: 8 + 7 = 15 ✓'] },
  { id: 'e2', t: 'eq', p: 'Resolva: x − 9 = 12', o: ['21', '3', '12', '108'], e: { 3: 'inv' }, h: 'O contrário de tirar 9 é somar 9.', r: ['x − 9 = 12 → x = 12 + 9 = 21', 'Confira: 21 − 9 = 12 ✓'] },
  { id: 'e3', t: 'eq', p: 'Resolva: 4x = 36', o: ['9', '32', '40', '144'], e: { 32: 'inv', 40: 'inv', 144: 'inv' }, h: '4x quer dizer 4 vezes x. O contrário de × 4 é ÷ 4.', r: ['4x = 36 → x = 36 ÷ 4 = 9', 'Confira: 4 × 9 = 36 ✓'] },
  { id: 'e4', t: 'eq', p: 'Resolva: 3x + 5 = 20', o: ['5', '15', '25/3', '75'], e: { '25/3': 'inv' }, h: 'Primeiro tire o 5 dos dois lados. Depois divida por 3.', r: ['3x + 5 = 20 → 3x = 15 → x = 5', 'Confira: 3 × 5 + 5 = 20 ✓'] },
  { id: 'e5', t: 'eq', p: 'Um número mais 12 é igual a 30. Qual é a equação?', o: ['x + 12 = 30', 'x − 12 = 30', '12x = 30', 'x = 30 + 12'], h: '“Um número” vira x. “mais 12” vira + 12.', r: ['O termo desconhecido é o x: x + 12 = 30 → x = 18.'] },
  { id: 'e6', t: 'eq', p: 'Na equação 2x − 4 = 10, o que é o “termo desconhecido”?', o: ['x', '2', '4', '10'], r: ['Termo desconhecido = o valor que procuramos, representado por uma letra (x).', 'Aqui x = 7.'] },
  // álgebra — porcentagem, razão centesimal, fator
  { id: 'p1', t: 'pct', p: 'Quanto é 20% de 50?', o: ['10', '20', '30', '2,5'], e: { 30: 'pct', '2,5': 'pct' }, h: '10% de 50 é 5. Então 20% é o dobro.', r: ['20% de 50 = 20/100 × 50 = 10'] },
  { id: 'p2', t: 'pct', p: 'Quanto é 25% de 80?', o: ['20', '25', '55', '32'], e: { 55: 'pct' }, h: '25% é a quarta parte.', r: ['25% = 1/4 → 80 ÷ 4 = 20'] },
  { id: 'p3', t: 'pct', p: '35% escrito como razão centesimal é…', o: ['35/100', '35/10', '3,5/100', '100/35'], h: 'Centesimal = denominador 100.', r: ['p% = p/100 → 35% = 35/100 = 0,35'] },
  { id: 'p4', t: 'pct', p: '0,07 em porcentagem é…', o: ['7%', '70%', '0,07%', '0,7%'], e: { '70%': 'dfr' }, r: ['0,07 = 7/100 = 7%'] },
  { id: 'p5', t: 'pct', p: 'Um preço vai ter AUMENTO de 10%. Qual é o fator multiplicativo?', o: ['1,10', '0,90', '0,10', '10'], e: { '0,90': 'fat', '0,10': 'fat' }, h: 'Aumento: 100% + 10% = 110%.', r: ['Aumento de 10% → × 1,10'] },
  { id: 'p6', t: 'pct', p: 'Um tênis de R$ 200,00 tem DESCONTO de 15%. Quanto vai custar?', o: ['R$ 170,00', 'R$ 185,00', 'R$ 230,00', 'R$ 30,00'], e: { 'R$ 230,00': 'fat', 'R$ 30,00': 'fat' }, h: 'Desconto de 15% → paga 85%. Fator 0,85.', r: ['200 × 0,85 = 170', 'Ou: 15% de 200 = 30 → 200 − 30 = 170'] },
  { id: 'p7', t: 'pct', p: 'Fator multiplicativo 0,75 significa…', o: ['desconto de 25%', 'aumento de 75%', 'desconto de 75%', 'aumento de 25%'], e: { 'desconto de 75%': 'fat' }, r: ['0,75 = 75% do valor → tirou 25%.'] },
  // juros simples
  { id: 'j1', t: 'juros', p: 'R$ 1.000,00 aplicados a 2% ao mês, por 3 meses, em juros simples. Qual é o JURO?', o: ['R$ 60,00', 'R$ 1.060,00', 'R$ 20,00', 'R$ 600,00'], e: { 'R$ 1.060,00': 'jur' }, h: 'J = C × i × t = 1.000 × 0,02 × 3.', r: ['J = 1.000 × 2/100 × 3 = 60', 'Taxa ao mês e tempo em meses ✓'] },
  { id: 'j2', t: 'juros', p: 'No mesmo caso (R$ 1.000,00; 2% ao mês; 3 meses), qual é o MONTANTE?', o: ['R$ 1.060,00', 'R$ 60,00', 'R$ 1.006,00', 'R$ 1.600,00'], e: { 'R$ 60,00': 'jur' }, h: 'Montante = capital + juro.', r: ['M = C + J = 1.000 + 60 = 1.060'] },
  { id: 'j3', t: 'juros', p: 'Taxa de 5% ao MÊS, por 1 ANO. Para calcular, o tempo deve ser…', o: ['12 meses', '1', '365 dias', '5 anos'], e: { 1: 'tax' }, h: 'A taxa é ao mês. Quantos meses tem 1 ano?', r: ['Taxa e tempo na mesma unidade: ao mês → 12 meses.'] },
  { id: 'j4', t: 'juros', p: 'O que é o juro?', o: ['O valor que se paga ou ganha pelo uso do dinheiro', 'O total no final', 'O dinheiro emprestado no começo', 'A taxa em %'], r: ['Juro = o “aluguel” do dinheiro.', 'Capital = valor inicial · Montante = capital + juro.'] },
  // aritmética — frações
  { id: 'f1', t: 'fra', p: '2/7 + 3/7 = ?', o: ['5/7', '5/14', '6/7', '1/7'], e: { '5/14': 'den' }, h: 'Denominadores iguais: some só os numeradores.', r: ['Mesmo denominador: 2 + 3 = 5 → 5/7', 'O 7 não se soma.'] },
  { id: 'f2', t: 'fra', p: '1/2 + 1/3 = ?', o: ['5/6', '2/5', '2/6', '1/5'], e: { '2/5': 'den', '2/6': 'den' }, h: 'Deixe os dois com denominador 6.', r: ['1/2 = 3/6 · 1/3 = 2/6 → 3/6 + 2/6 = 5/6'] },
  { id: 'f3', t: 'fra', p: '3/4 − 1/2 = ?', o: ['1/4', '2/2', '2/4', '1/2'], e: { '2/2': 'den' }, h: '1/2 = 2/4.', r: ['3/4 − 2/4 = 1/4'] },
  { id: 'f4', t: 'fra', p: '2/3 × 3/5 = ?', o: ['2/5', '5/8', '6/8', '10/9'], h: 'Multiplicação: numerador × numerador e denominador × denominador.', r: ['2/3 × 3/5 = 6/15 = 2/5'] },
  { id: 'f5', t: 'fra', p: '3/4 ÷ 1/2 = ?', o: ['3/2', '3/8', '4/6', '2/3'], e: { '3/8': 'div' }, h: 'Divisão: conserve a primeira e multiplique pelo inverso da segunda.', r: ['3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 3/2'] },
  { id: 'f6', t: 'fra', p: 'Ana comeu 1/4 da pizza e depois mais 2/4. Que fração da pizza ela comeu?', o: ['3/4', '3/8', '2/4', '1/2'], e: { '3/8': 'den' }, r: ['1/4 + 2/4 = 3/4'] },
  { id: 'f7', t: 'fra', p: '5 × 2/3 = ?', o: ['10/3', '10/15', '7/3', '5/6'], h: '5 = 5/1.', r: ['5/1 × 2/3 = 10/3'] },
  // aritmética — decimais
  { id: 'd1', t: 'dec', p: '0,3 em fração decimal é…', o: ['3/10', '3/100', '30/10', '1/3'], e: { '3/100': 'dfr', '1/3': 'dfr' }, h: 'Uma casa depois da vírgula = décimos.', r: ['0,3 = três décimos = 3/10'] },
  { id: 'd2', t: 'dec', p: '0,45 em fração decimal é…', o: ['45/100', '45/10', '45/1000', '4/5'], e: { '45/10': 'dfr', '45/1000': 'dfr' }, h: 'Duas casas = centésimos.', r: ['0,45 = 45/100'] },
  { id: 'd3', t: 'dec', p: '7/1000 em número decimal é…', o: ['0,007', '0,07', '0,7', '7,000'], e: { '0,07': 'dfr', '0,7': 'dfr' }, h: '/1000 = milésimos: três casas depois da vírgula.', r: ['7/1000 = 0,007'] },
  { id: 'd4', t: 'dec', p: '2,5 + 1,35 = ?', o: ['3,85', '1,60', '3,40', '4,85'], e: { '1,60': 'vir', '3,40': 'vir' }, h: 'Vírgula embaixo de vírgula: 2,50 + 1,35.', r: ['2,50 + 1,35 = 3,85'] },
  { id: 'd5', t: 'dec', p: '5 − 1,25 = ?', o: ['3,75', '4,75', '4,25', '3,25'], e: { '4,75': 'vir', '4,25': 'vir' }, h: '5 = 5,00.', r: ['5,00 − 1,25 = 3,75'] },
  { id: 'd6', t: 'dec', p: '0,4 × 0,2 = ?', o: ['0,08', '0,8', '8', '0,008'], e: { '0,8': 'vir' }, h: '4 × 2 = 8. Quantas casas decimais no total?', r: ['4 × 2 = 8; são 2 casas (1 + 1) → 0,08'] },
  { id: 'd7', t: 'dec', p: '7,2 ÷ 4 = ?', o: ['1,8', '18', '0,18', '2,8'], e: { 18: 'vir', '0,18': 'vir' }, h: '72 ÷ 4 = 18. Depois volte a vírgula.', r: ['7,2 ÷ 4 = 1,8', 'Confira: 1,8 × 4 = 7,2 ✓'] },
  { id: 'd8', t: 'dec', p: 'Uma chuteira custa R$ 89,90 e a meia R$ 12,50. Quanto custa tudo?', o: ['R$ 102,40', 'R$ 101,40', 'R$ 92,40', 'R$ 102,140'], e: { 'R$ 102,140': 'vir' }, r: ['89,90 + 12,50 = 102,40'] },
  // geometria — volume e capacidade
  { id: 'v1', t: 'vol', p: 'Volume de um paralelepípedo com 5 cm × 3 cm × 2 cm:', o: ['30 cm³', '10 cm³', '30 cm²', '15 cm³'], e: { '10 cm³': 'vol', '30 cm²': 'vol' }, h: 'comprimento × largura × altura.', r: ['V = 5 × 3 × 2 = 30 cm³', 'Volume usa unidade cúbica: cm³.'] },
  { id: 'v2', t: 'vol', p: 'Volume de um cubo de aresta 4 cm:', o: ['64 cm³', '12 cm³', '16 cm³', '48 cm³'], e: { '12 cm³': 'vol', '16 cm³': 'vol' }, h: 'aresta × aresta × aresta.', r: ['V = 4 × 4 × 4 = 64 cm³'] },
  { id: 'v3', t: 'vol', p: '1 litro é igual a…', o: ['1.000 mL', '100 mL', '10 mL', '1.000 L'], e: { '100 mL': 'cap' }, r: ['1 L = 1.000 mL'] },
  { id: 'v4', t: 'vol', p: '1 dm³ equivale a quantos litros?', o: ['1 L', '1 mL', '10 L', '100 mL'], e: { '1 mL': 'cap' }, r: ['1 dm³ = 1 L', '1 cm³ = 1 mL'] },
  { id: 'v5', t: 'vol', p: 'Uma caixa tem volume de 2.000 cm³. Quantos litros cabem nela?', o: ['2 L', '20 L', '200 L', '0,2 L'], e: { '20 L': 'cap', '200 L': 'cap' }, h: '1.000 cm³ = 1 L.', r: ['2.000 cm³ = 2.000 mL = 2 L'] },
  { id: 'v6', t: 'vol', p: 'Uma garrafa de 1,5 L tem quantos mL?', o: ['1.500 mL', '150 mL', '15 mL', '1.005 mL'], e: { '150 mL': 'cap' }, r: ['1,5 × 1.000 = 1.500 mL'] },
  { id: 'v7', t: 'vol', p: 'Qual é unidade de CAPACIDADE?', o: ['litro (L)', 'metro (m)', 'grama (g)', 'hora (h)'], r: ['Capacidade: litro e mililitro.', 'Massa: grama · comprimento: metro · tempo: hora.'] },
  // geometria — massa
  { id: 'm1', t: 'massa', p: '3 kg = quantos gramas?', o: ['3.000 g', '300 g', '30 g', '0,003 g'], e: { '300 g': 'mas', '0,003 g': 'mas' }, h: '1 kg = 1.000 g.', r: ['3 × 1.000 = 3.000 g'] },
  { id: 'm2', t: 'massa', p: '2.500 g = quantos quilogramas?', o: ['2,5 kg', '25 kg', '250 kg', '2.500.000 kg'], e: { '25 kg': 'mas', '250 kg': 'mas' }, h: 'g → kg: divida por 1.000.', r: ['2.500 ÷ 1.000 = 2,5 kg'] },
  { id: 'm3', t: 'massa', p: 'Qual é um MÚLTIPLO do grama?', o: ['quilograma (kg)', 'miligrama (mg)', 'centigrama (cg)', 'decigrama (dg)'], r: ['Múltiplos (maiores): kg, hg, dag.', 'Submúltiplos (menores): dg, cg, mg.'] },
  { id: 'm4', t: 'massa', p: '1 g = quantos miligramas?', o: ['1.000 mg', '100 mg', '10 mg', '0,001 mg'], e: { '100 mg': 'mas' }, r: ['1 g = 1.000 mg'] },
  { id: 'm5', t: 'massa', p: 'Ordem do MAIOR para o MENOR:', o: ['kg → hg → dag → g → dg → cg → mg', 'mg → cg → dg → g → dag → hg → kg', 'kg → g → hg → mg', 'g → kg → mg'], r: ['kg · hg · dag · g · dg · cg · mg', 'Cada passo para a direita: × 10.'] },
  // geometria — tempo
  { id: 't1', t: 'tempo', p: '1 hora tem quantos minutos?', o: ['60', '100', '24', '3.600'], e: { 100: 'tem' }, r: ['1 h = 60 min', '1 min = 60 s · 1 h = 3.600 s'] },
  { id: 't2', t: 'tempo', p: '1,5 h é igual a…', o: ['1 h 30 min', '1 h 50 min', '1 h 5 min', '150 min'], e: { '1 h 50 min': 'tem', '1 h 5 min': 'tem', '150 min': 'tem' }, h: 'Meia hora = metade de 60 minutos.', r: ['0,5 h = 30 min → 1,5 h = 1 h 30 min = 90 min', 'Tempo não é decimal comum: 1 h = 60 min.'] },
  { id: 't3', t: 'tempo', p: '135 minutos são…', o: ['2 h 15 min', '1 h 35 min', '1 h 75 min', '13 h 5 min'], e: { '1 h 35 min': 'tem' }, h: 'Quantas vezes 60 cabe em 135?', r: ['135 = 120 + 15 → 2 h 15 min'] },
  { id: 't4', t: 'tempo', p: 'Um jogo de futebol tem 2 tempos de 45 min. Quanto tempo de bola rolando, sem acréscimos?', o: ['1 h 30 min', '1 h 50 min', '90 h', '2 h 45 min'], e: { '1 h 50 min': 'tem' }, r: ['45 + 45 = 90 min = 1 h 30 min'] },
  { id: 't5', t: 'tempo', p: '3 minutos têm quantos segundos?', o: ['180 s', '300 s', '30 s', '360 s'], e: { '300 s': 'tem' }, r: ['3 × 60 = 180 s'] },
  { id: 't6', t: 'tempo', p: '1 dia tem quantas horas?', o: ['24', '12', '60', '100'], r: ['1 dia = 24 h (múltiplo da hora)', '1 semana = 7 dias'] },
];
const QC = { e1: 'equacao', e2: 'equacao', e3: 'equacao', e4: 'equacao', e5: 'termo', e6: 'termo', p1: 'porcentagem', p2: 'porcentagem', p3: 'centesimal', p4: 'centesimal', p5: 'fator', p6: 'fator', p7: 'fator',
  j1: 'juros', j2: 'juros', j3: 'juros', j4: 'juros', f1: 'fracao-soma', f2: 'fracao-soma', f3: 'fracao-soma', f4: 'fracao-mult', f5: 'fracao-div', f6: 'fracao-soma', f7: 'fracao-mult',
  d1: 'dec-fracao', d2: 'dec-fracao', d3: 'dec-fracao', d4: 'dec-ops', d5: 'dec-ops', d6: 'dec-ops', d7: 'dec-ops', d8: 'dec-ops',
  v1: 'volume', v2: 'volume', v3: 'capacidade', v4: 'capacidade', v5: 'capacidade', v6: 'capacidade', v7: 'capacidade', m1: 'massa', m2: 'massa', m3: 'massa', m4: 'massa', m5: 'massa',
  t1: 'tempo', t2: 'tempo', t3: 'tempo', t4: 'tempo', t5: 'tempo', t6: 'tempo' };
Q.forEach(q => { q.c = QC[q.id]; });

const CONCEPTS = [
  { id: 'termo', t: 'eq', n: 'Termo desconhecido', a: ['termo desconhecido', 'incognita', 'x', 'letra'], s: 'É o número que a gente ainda não sabe. Representamos com uma letra, quase sempre x.', d: 'O termo desconhecido (incógnita) é o valor procurado numa equação, representado por uma letra.', ex: 'Em x + 5 = 9, o termo desconhecido é x, e x = 4.', sum: 'x = o número que procuramos.' },
  { id: 'equacao', t: 'eq', n: 'Equação do 1º grau', a: ['equacao', 'equacao do primeiro grau', 'resolver equacao', 'isolar'], s: 'Equação é uma igualdade com um termo desconhecido. Para resolver, deixe o x sozinho fazendo a operação contrária dos dois lados.', d: 'Na equação do 1º grau o x aparece sozinho (sem ser x²). Para resolver, faça a mesma conta dos dois lados do = até o x ficar sozinho.', ex: '3x + 5 = 20 → 3x = 15 → x = 5. Confira: 3 · 5 + 5 = 20.', sum: 'Operação contrária dos dois lados.', vis: { route: 'algebra', label: 'Ver a balança' },
    m: [{ k: ['somar', 'soma'], r: 'Se o número está somando, ele passa subtraindo (você tira dos dois lados).' }] },
  { id: 'porcentagem', t: 'pct', n: 'Porcentagem', a: ['porcentagem', 'por cento', '%'], s: 'p% quer dizer p em cada 100. p% de N = p ÷ 100 × N.', d: 'Porcentagem é uma razão de denominador 100. Para calcular p% de N, multiplique N por p/100.', ex: '20% de 50 = 0,20 × 50 = 10.', sum: 'p% de N = p/100 × N.' },
  { id: 'centesimal', t: 'pct', n: 'Razão centesimal', a: ['razao centesimal', 'centesimal'], s: 'Razão centesimal é uma fração com denominador 100: 35% = 35/100 = 0,35.', d: 'Toda porcentagem pode ser escrita como razão centesimal (p/100) ou como número decimal.', ex: '7% = 7/100 = 0,07.', sum: 'p% = p/100.' },
  { id: 'fator', t: 'pct', n: 'Fator multiplicativo', a: ['fator', 'aumento', 'desconto', 'fator multiplicativo'], s: 'Aumento de p%: multiplique por (1 + p/100). Desconto de p%: multiplique por (1 − p/100).', d: 'O fator multiplicativo transforma o valor inicial no valor final em uma conta só.', ex: 'Desconto de 15% em R$ 200: 200 × 0,85 = R$ 170.', sum: 'aumento: × (1 + p/100) · desconto: × (1 − p/100). Ex.: +10% → × 1,10 · −15% → × 0,85.' },
  { id: 'juros', t: 'juros', n: 'Juros simples', a: ['juros', 'juro', 'montante', 'capital', 'taxa'], s: 'Juro J = C × i × t. Montante M = C + J. Taxa e tempo na mesma unidade.', d: 'No regime de juros simples, o juro de cada período é sempre calculado sobre o capital inicial: J = C · i · t, com i em forma decimal e t na mesma unidade da taxa.', ex: 'R$ 1.000 a 2% ao mês por 3 meses: J = 60; M = 1.060.', sum: 'J = C·i·t · M = C + J.',
    m: [{ k: ['ano', 'meses'], r: 'Taxa ao mês → tempo em meses. Taxa ao ano → tempo em anos.' }] },
  { id: 'fracao-soma', t: 'fra', n: 'Adição e subtração de frações', a: ['somar fracao', 'soma de fracoes', 'subtracao de fracoes', 'mmc', 'denominador'], s: 'Com denominadores iguais, some (ou subtraia) só os numeradores. Com diferentes, deixe os denominadores iguais primeiro.', d: 'Adição e subtração exigem frações equivalentes com o mesmo denominador; o denominador comum não se soma.', ex: '1/2 + 1/3 = 3/6 + 2/6 = 5/6.', sum: 'Iguala o de baixo, soma o de cima.',
    m: [{ k: ['soma denominador', 'somar embaixo'], r: 'Não some os denominadores: 2/7 + 3/7 = 5/7.' }] },
  { id: 'fracao-mult', t: 'fra', n: 'Multiplicação de frações', a: ['multiplicar fracao', 'multiplicacao de fracoes'], s: 'Multiplique em cima com em cima e embaixo com embaixo. Depois simplifique.', d: 'a/b × c/d = (a·c)/(b·d).', ex: '2/3 × 3/5 = 6/15 = 2/5.', sum: 'cima × cima, baixo × baixo.' },
  { id: 'fracao-div', t: 'fra', n: 'Divisão de frações', a: ['dividir fracao', 'divisao de fracoes', 'inverso'], s: 'Conserve a primeira e multiplique pelo inverso da segunda.', d: 'a/b ÷ c/d = a/b × d/c.', ex: '3/4 ÷ 1/2 = 3/4 × 2/1 = 3/2.', sum: 'vira a segunda e multiplica.' },
  { id: 'dec-fracao', t: 'dec', n: 'Decimal ↔ fração decimal', a: ['fracao decimal', 'decimo', 'centesimo', 'milesimo'], s: 'Uma casa depois da vírgula = décimos (/10). Duas = centésimos (/100). Três = milésimos (/1000).', d: 'Fração decimal tem denominador 10, 100, 1000…; o número de zeros é o número de casas decimais.', ex: '0,45 = 45/100 · 7/1000 = 0,007.', sum: 'casas decimais = zeros do denominador.' },
  { id: 'dec-ops', t: 'dec', n: 'Operações com decimais', a: ['decimal', 'decimais', 'virgula', 'somar decimal', 'multiplicar decimal', 'dividir decimal'], s: 'Somar e subtrair: vírgula embaixo de vírgula. Multiplicar: conte as casas decimais. Dividir: confira multiplicando.', d: 'Na adição e subtração alinham-se as vírgulas; na multiplicação, o produto tem tantas casas quanto a soma das casas dos fatores.', ex: '0,4 × 0,2 = 0,08.', sum: 'vírgula com vírgula · conte as casas.' },
  { id: 'volume', t: 'vol', n: 'Volume (cubo e paralelepípedo)', a: ['volume', 'cubo', 'paralelepipedo', 'cm3', 'aresta'], s: 'Volume do paralelepípedo = comprimento × largura × altura. Cubo = aresta × aresta × aresta. Unidade cúbica: cm³.', d: 'O volume mede o espaço que cabe dentro. Em caixas retangulares: comprimento × largura × altura.', ex: 'Cubo de aresta 4 cm: 64 cm³.', sum: 'c × l × a.' },
  { id: 'capacidade', t: 'vol', n: 'Capacidade e volume', a: ['capacidade', 'litro', 'mililitro', 'ml', 'dm3'], s: '1 L = 1.000 mL. 1 dm³ = 1 L. 1 cm³ = 1 mL.', d: 'Capacidade mede quanto cabe num recipiente; relaciona-se ao volume por 1 dm³ = 1 L.', ex: '2.000 cm³ = 2 L.', sum: '1 L = 1 dm³ = 1.000 cm³.' },
  { id: 'massa', t: 'massa', n: 'Massa', a: ['massa', 'grama', 'quilo', 'kg', 'mg', 'peso'], s: 'Unidade base: grama (g). kg, hg, dag são maiores; dg, cg, mg são menores. Cada passo vale × 10.', d: 'Múltiplos do grama: kg (1.000 g), hg (100 g), dag (10 g). Submúltiplos: dg, cg, mg.', ex: '2.500 g = 2,5 kg.', sum: '1 kg = 1.000 g · 1 g = 1.000 mg.' },
  { id: 'tempo', t: 'tempo', n: 'Medidas de tempo', a: ['tempo', 'hora', 'minuto', 'segundo', 'dia'], s: '1 h = 60 min. 1 min = 60 s. 1 dia = 24 h. Tempo não é decimal: 1,5 h = 1 h 30 min.', d: 'O tempo conta de 60 em 60: 60 segundos fazem 1 minuto e 60 minutos fazem 1 hora.', ex: '135 min = 2 h 15 min.', sum: '× 60 ou ÷ 60, não × 100.',
    m: [{ k: ['100'], r: '1 hora tem 60 minutos, não 100.' }] },
];

/* ---------------- treino com contas geradas e conferidas (exato) ---------------- */
const GEN = {
  g_eq: () => { const x = R_(2, 12), a = R_(2, 6), b = R_(1, 15), c = a * x + b; return { p: `Resolva: ${a}x + ${b} = ${c}. Quanto vale x?`, ans: [F(x)], steps: [`${a}x = ${c} − ${b} = ${c - b}`, `x = ${c - b} ÷ ${a} = ${x}`, `Confira: ${a} × ${x} + ${b} = ${c} ✓`] }; },
  g_pct: () => { const p = pick([10, 20, 25, 50, 5, 15, 30]), n = pick([40, 60, 80, 120, 200, 300]), v = F(p * n, 100); return { p: `Quanto é ${p}% de ${n}?`, ans: [v], steps: [`${p}% = ${p}/100`, `${p}/100 × ${n} = ${br(v[0] / v[1])}`] }; },
  g_fat: () => { const up = Math.random() < .5, p = pick([10, 20, 25, 50]), n = pick([40, 60, 80, 100, 200]); const f = F(100 + (up ? p : -p), 100), v = fmul(F(n), f);
    return { p: `Um produto de R$ ${n},00 vai ter ${up ? 'AUMENTO' : 'DESCONTO'} de ${p}%. Qual é o novo preço (em reais)?`, ans: [v], unit: 'R$', steps: [`Fator: ${up ? '1 + ' : '1 − '}${p}/100 = ${br(f[0] / f[1])}`, `${n} × ${br(f[0] / f[1])} = ${br(v[0] / v[1])}`] }; },
  g_jur: () => { const C = pick([100, 200, 300, 500, 1000]), i = pick([1, 2, 3, 5]), t = R_(2, 4), J = F(C * i * t, 100), M = fadd(F(C), J);
    return { p: `Capital de R$ ${C},00, taxa de ${i}% ao mês, por ${t} meses (juros simples).`, labels: ['Juro (R$)', 'Montante (R$)'], ans: [J, M], steps: [`Taxa ao mês e tempo em meses ✓`, `J = ${C} × ${i}/100 × ${t} = ${br(J[0] / J[1])}`, `M = ${C} + ${br(J[0] / J[1])} = ${br(M[0] / M[1])}`] }; },
  g_fra: () => { const op = pick(['+', '−', '×', '÷']), a = F(R_(1, 5), pick([2, 3, 4, 5, 6])), b = F(R_(1, 5), pick([2, 3, 4, 6]));
    const v = op === '+' ? fadd(a, b) : op === '−' ? (a[0] * b[1] >= b[0] * a[1] ? fsub(a, b) : fsub(b, a)) : op === '×' ? fmul(a, b) : fdiv(a, b);
    const [x, y] = op === '−' && a[0] * b[1] < b[0] * a[1] ? [b, a] : [a, b];
    const st = op === '÷' ? [`${fstr(x)} ÷ ${fstr(y)} = ${fstr(x)} × ${y[1]}/${y[0]}`, `= ${fstr(v)} (simplificada)`] : op === '×' ? [`(${x[0]}×${y[0]})/(${x[1]}×${y[1]})`, `= ${fstr(v)} (simplificada)`] : (() => { const m = x[1] * y[1] / gcd(x[1], y[1]); return [`Denominador comum (primeiro número na tabuada de ${x[1]} e de ${y[1]}): ${m}`, `${fstr(x)} = ${x[0] * m / x[1]}/${m} e ${fstr(y)} = ${y[0] * m / y[1]}/${m}`, `${x[0] * m / x[1]} ${op} ${y[0] * m / y[1]} = ${op === '+' ? x[0] * m / x[1] + y[0] * m / y[1] : x[0] * m / x[1] - y[0] * m / y[1]} → ${fstr(v)} (simplificada)`]; })();
    return { p: `Calcule: ${fstr(x)} ${op} ${fstr(y)} (responda como fração, ex.: 5/6)`, ans: [v], frac: true, steps: st }; },
  g_dfr: () => { const toF = Math.random() < .5, k = pick([1, 2, 3]), d = Math.pow(10, k); let n = R_(1, d - 1); while (n % 10 === 0) n = R_(1, d - 1);
    return toF ? { p: `Escreva ${br(n / d)} como fração decimal (ex.: 45/100).`, ans: [F(n, d)], frac: true, keep: `${n}/${d}`, steps: [`${k} casa(s) decimal(is) → denominador ${d}`, `${br(n / d)} = ${n}/${d}`] }
      : { p: `Escreva ${n}/${d} como número decimal.`, ans: [F(n, d)], steps: [`/${d} → ${k} casa(s) depois da vírgula`, `${n}/${d} = ${br(n / d)}`] }; },
  g_dop: () => { const op = pick(['+', '−', '×', '÷']); let a, b, v;
    if (op === '÷') { b = R_(2, 6); v = F(R_(11, 99), 10); a = fmul(v, F(b)); b = F(b); } else if (op === '×') { a = F(R_(2, 9), 10); b = F(R_(2, 9)); if (Math.random() < .5) b = F(R_(2, 9), 10); v = fmul(a, b); } else { a = F(R_(11, 999), pick([10, 100])); b = F(R_(1, 99), pick([10, 100])); if (op === '−' && a[0] * b[1] < b[0] * a[1]) [a, b] = [b, a]; v = op === '+' ? fadd(a, b) : op === '−' ? fsub(a, b) : fmul(a, b); }
    const d = (f) => br(f[0] / f[1]);
    return { p: `Calcule: ${d(a)} ${op} ${d(b)}`, ans: [v], steps: [op === '×' ? 'Multiplique sem vírgula e conte as casas decimais.' : op === '÷' ? 'Divida e confira multiplicando.' : 'Vírgula embaixo de vírgula.', `${d(a)} ${op} ${d(b)} = ${d(v)}`] }; },
  g_vol: () => { if (Math.random() < .4) { const a = R_(2, 9); return { p: `Volume de um cubo de aresta ${a} cm (em cm³):`, ans: [F(a * a * a)], unit: 'cm³', steps: [`V = ${a} × ${a} × ${a} = ${a * a * a} cm³`] }; }
    const c = R_(2, 12), l = R_(2, 8), al = R_(2, 6); return { p: `Volume de um paralelepípedo de ${c} cm × ${l} cm × ${al} cm (em cm³):`, ans: [F(c * l * al)], unit: 'cm³', steps: [`V = ${c} × ${l} × ${al} = ${c * l * al} cm³`] }; },
  g_cap: () => { const k = pick(['L>mL', 'mL>L', 'cm3>L', 'dm3>L']);
    if (k === 'L>mL') { const v = F(R_(1, 30), 2); return { p: `${br(v[0] / v[1])} L = quantos mL?`, ans: [fmul(v, F(1000))], unit: 'mL', steps: ['1 L = 1.000 mL', `${br(v[0] / v[1])} × 1.000 = ${br(v[0] / v[1] * 1000)} mL`] }; }
    if (k === 'mL>L') { const n = R_(1, 40) * 250; return { p: `${n} mL = quantos litros?`, ans: [F(n, 1000)], unit: 'L', steps: ['mL → L: ÷ 1.000', `${n} ÷ 1.000 = ${br(n / 1000)} L`] }; }
    if (k === 'cm3>L') { const n = R_(1, 12) * 500; return { p: `${n} cm³ = quantos litros?`, ans: [F(n, 1000)], unit: 'L', steps: ['1 cm³ = 1 mL e 1.000 mL = 1 L', `${n} cm³ = ${n} mL = ${br(n / 1000)} L`] }; }
    const n = R_(2, 40); return { p: `${n} dm³ = quantos litros?`, ans: [F(n)], unit: 'L', steps: ['1 dm³ = 1 L', `${n} dm³ = ${n} L`] }; },
  g_mas: () => { const k = pick(['kg>g', 'g>kg', 'g>mg', 'mg>g']);
    if (k === 'kg>g') { const v = F(R_(1, 40), 4); return { p: `${br(v[0] / v[1])} kg = quantos gramas?`, ans: [fmul(v, F(1000))], unit: 'g', steps: ['1 kg = 1.000 g', `${br(v[0] / v[1])} × 1.000 = ${br(v[0] / v[1] * 1000)} g`] }; }
    if (k === 'g>kg') { const n = R_(1, 60) * 125; return { p: `${n} g = quantos quilogramas?`, ans: [F(n, 1000)], unit: 'kg', steps: ['g → kg: ÷ 1.000', `${n} ÷ 1.000 = ${br(n / 1000)} kg`] }; }
    if (k === 'g>mg') { const n = R_(1, 9); return { p: `${n} g = quantos miligramas?`, ans: [F(n * 1000)], unit: 'mg', steps: ['1 g = 1.000 mg', `${n} × 1.000 = ${n * 1000} mg`] }; }
    const n = R_(1, 20) * 250; return { p: `${n} mg = quantos gramas?`, ans: [F(n, 1000)], unit: 'g', steps: ['mg → g: ÷ 1.000', `${n} ÷ 1.000 = ${br(n / 1000)} g`] }; },
  g_tem: () => { const k = pick(['h>min', 'min>hmin', 'min>s', 'hdec>min']);
    if (k === 'h>min') { const n = R_(2, 9); return { p: `${n} h = quantos minutos?`, ans: [F(n * 60)], unit: 'min', steps: ['1 h = 60 min', `${n} × 60 = ${n * 60} min`] }; }
    if (k === 'min>hmin') { const n = R_(61, 299); const hh = Math.floor(n / 60), mm = n % 60; return { p: `${n} minutos = quantas horas e quantos minutos?`, labels: ['horas', 'minutos'], ans: [F(hh), F(mm)], steps: [`${n} ÷ 60 = ${hh}, sobram ${mm}`, `${n} min = ${hh} h ${mm} min`] }; }
    if (k === 'min>s') { const n = R_(2, 15); return { p: `${n} min = quantos segundos?`, ans: [F(n * 60)], unit: 's', steps: ['1 min = 60 s', `${n} × 60 = ${n * 60} s`] }; }
    const n = R_(1, 6); return { p: `${n},5 h = quantos minutos?`, ans: [F(n * 60 + 30)], unit: 'min', steps: [`${n} h = ${n * 60} min; 0,5 h = 30 min (metade de 60)`, `Total: ${n * 60 + 30} min`, 'Cuidado: não é ' + n + ' h 50 min.'] }; },
};
function Trainer(el, keys, label) {
  let item, key, tries = 0, done = 0; const per = {};
  function next() {
    key = pick(keys); item = GEN[key](); tries = 0;
    const labels = item.labels || [item.unit ? `Resposta (${item.unit})` : 'Resposta'];
    el.innerHTML = `<div class="mt-box"><p class="muted" style="font-size:13px">${esc(label)} · contas novas a cada vez · ${done} certa(s)</p>
      <p class="mt-q">${esc(item.p)}</p><div class="mt-row">${labels.map((l, i) => `<label class="mt-l"><span>${esc(l)}</span><input class="mt-in" inputmode="${item.frac ? 'text' : 'decimal'}" autocomplete="off" data-i="${i}"></label>`).join('')}</div>
      <div class="en-acts" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn btn-primary sm" data-a="ok" type="button">Conferir</button><button class="btn btn-ghost sm" data-a="hint" type="button">💡 Pista</button><button class="btn btn-ghost sm" data-a="show" type="button">Ver resolução</button></div>
      <div class="mt-fb" aria-live="polite"></div></div>`;
    const fb = $('.mt-fb', el), ins = $$('.mt-in', el);
    ins[0].focus({ preventScroll: true });
    ins.forEach(x => x.onkeydown = (e) => { if (e.key === 'Enter') $('[data-a="ok"]', el).click(); });
    const steps = () => `<ol class="mt-steps">${item.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`;
    $('[data-a="hint"]', el).onclick = () => { fb.innerHTML = `<div class="callout" style="display:block">💡 ${esc(item.steps[0])}</div>`; };
    $('[data-a="show"]', el).onclick = () => { fb.innerHTML = `<div class="callout" style="display:block"><b>Resolução</b>${steps()}<button class="btn btn-ghost sm" data-a="nx" type="button">Outra conta</button></div>`; $('[data-a="nx"]', fb).onclick = next; };
    $('[data-a="ok"]', el).onclick = () => {
      const vals = ins.map(x => parseNum(x.value));
      if (vals.some(v => !v)) { fb.innerHTML = '<div class="callout" style="display:block">Escreva um número (pode usar vírgula ou fração, como 5/6).</div>'; return; }
      const okAll = vals.every((v, i) => same(v, item.ans[i]));
      const notSimpl = item.frac && !item.keep && okAll && vals.some((v, i) => { const raw = ins[i].value.trim().match(/^(-?\d+)\/(\d+)$/); return raw && gcd(+raw[1], +raw[2]) > 1; });
      if (okAll) {
        fx.ok(); done++; per[key] = (per[key] || 0) + 1; if (per[key] >= 3) EA.act(key, '✓ Treino concluído');
        fb.innerHTML = `<div class="remind good"><div class="h">✓ Certo!${notSimpl ? ` Dá para simplificar: ${fstr(item.ans[0])}.` : ''}</div>${steps()}<button class="btn btn-dark sm" data-a="nx" type="button">Próxima conta →</button></div>`;
        $('[data-a="nx"]', fb).onclick = next;
      } else {
        tries++; fx.err();
        fb.innerHTML = `<div class="remind fix"><p class="fix-h"><span>Ainda não. ${tries === 1 ? 'Confira a conta e tente de novo, ou peça uma pista.' : 'Veja a resolução:'}</span></p>${tries >= 2 ? steps() + `<p>Resposta: <b>${(item.keep ? [item.keep] : item.ans.map(a => (item.frac ? fstr(a) : br(a[0] / a[1])))).join(' e ')}</b></p><button class="btn btn-dark sm" data-a="nx" type="button">Outra conta</button>` : ''}</div>`;
        const nx = $('[data-a="nx"]', fb); if (nx) nx.onclick = next;
      }
    };
  }
  next();
}

/* ---------------- Laboratório visual (tocar, ver, conferir) ---------------- */
/* palavras-chave do "Explica de volta" (variações separadas por |) */
const KW = {
  equacao: ['contrária|contraria|inversa|oposta', 'dois lados|os dois lados|ambos', 'x sozinho|isolar|deixar o x'],
  porcentagem: ['100|cem', 'dividir|÷|/', 'multiplic|vezes|×'],
  fator: ['aumento', 'desconto', '1 +|1+|mais 1', '1 -|1−|menos'],
  juros: ['juro', 'montante', 'capital', 'taxa', 'tempo|meses'],
  'fracao-soma': ['denominador', 'igual|iguais|mesmo', 'numerador|de cima', 'não soma|nao soma|não se soma'],
  'fracao-div': ['inverso|inverte|vira', 'multiplic'],
  'dec-fracao': ['casa|casas', '10|100|1000', 'décimo|decimo|centésimo|centesimo'],
  'dec-ops': ['vírgula|virgula', 'embaixo|alinhad|casas'],
  volume: ['comprimento', 'largura', 'altura', 'cm3|cm³|cúbico|cubico'],
  capacidade: ['litro', '1000|1.000|mil', 'ml|mililitro', 'dm3|dm³'],
  massa: ['grama', 'kg|quilo', '1000|1.000|mil'],
  tempo: ['60|sessenta', 'hora', 'minuto', 'não é 100|nao e 100|não 100|nao 100'],
};
const warn = (emo, title, body) => `<div class="warn"><span class="emo" aria-hidden="true">${emo}</span><div><b>${title}</b><p>${body}</p></div></div>`;
const CNT = {};
const labOK = (fb, html, key) => { fx.ok(); CNT[key] = (CNT[key] || 0) + 1; if (CNT[key] >= 3) EA.act(key, '⭐ Laboratório concluído'); fb.innerHTML = `<div class="remind good"><div class="h">✓ Certo!</div>${html}</div>`; };
const labNO = (fb, html) => { fx.err(); fb.innerHTML = `<div class="remind fix"><p>${html}</p></div>`; };
const optsBtns = (vals) => `<div class="lab-opts">${shuffle([...new Set(vals.map(String))]).map(v => `<button type="button" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>`;
const tapKeys = (node, fn) => { node.addEventListener('click', fn); node.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } }); };
const nextBtn = (fb, label, fn) => { fb.insertAdjacentHTML('beforeend', `<button class="btn btn-dark sm" type="button" data-n style="margin-top:8px">${label}</button>`); $('[data-n]', fb).onclick = fn; };

/* Balança: a·x + b = c. Tire pesinhos dos dois lados, reparta, descubra x. */
function LabBalanca(el) {
  let a, x, b, c, b0, c0, split;
  const ax = () => (a === 1 ? 'x' : a + 'x');
  const draw = () => {
    const left = Array.from({ length: a }, (_, k) => `<rect x="${28 + k * 42}" y="134" width="36" height="36" rx="6" fill="var(--color-brand-primary)"/><text x="${46 + k * 42}" y="159" text-anchor="middle" font-family="Lexend,Arial" font-size="20" font-weight="700" fill="#fff">x</text>`).join('')
      + Array.from({ length: b }, (_, k) => `<circle cx="${36 + (k % 5) * 24}" cy="${118 - Math.floor(k / 5) * 22}" r="9" fill="#D9A21C"/>`).join('');
    const per = c / a;
    const right = Array.from({ length: c }, (_, k) => { const col = split ? ['#2872D9', '#E0527A', '#23935A'][Math.floor(k / per)] : '#D9A21C';
      return `<circle cx="${212 + (k % 5) * 24}" cy="${160 - Math.floor(k / 5) * 22}" r="9" fill="${col}"/>`; }).join('');
    $('.bal', el).innerHTML = `<svg viewBox="0 0 360 200" role="img" aria-label="Balança: ${a} caixa(s) x e ${b} pesinho(s) de um lado; ${c} pesinho(s) do outro">
      <polygon points="180,180 166,196 194,196" fill="#4A5568"/><rect x="176" y="34" width="8" height="150" fill="#4A5568"/><rect x="20" y="30" width="320" height="8" rx="4" fill="#4A5568"/>
      <rect x="18" y="172" width="150" height="8" rx="4" fill="#9AA4B2"/><rect x="192" y="172" width="150" height="8" rx="4" fill="#9AA4B2"/>
      <line x1="40" y1="38" x2="30" y2="172" stroke="#9AA4B2" stroke-width="2"/><line x1="150" y1="38" x2="160" y2="172" stroke="#9AA4B2" stroke-width="2"/>
      <line x1="210" y1="38" x2="200" y2="172" stroke="#9AA4B2" stroke-width="2"/><line x1="320" y1="38" x2="330" y2="172" stroke="#9AA4B2" stroke-width="2"/>${left}${right}</svg>`;
    $('.lab-q', el).textContent = `${ax()}${b ? ' + ' + b : ''} = ${c}`;
  };
  const start = () => {
    a = R_(1, 3); x = R_(1, 5); b = R_(1, 6); c = a * x + b; b0 = b; c0 = c; split = false;
    el.innerHTML = `<div class="lab-stage"><p class="muted">A balança está equilibrada. O que você fizer de um lado, faça do outro.</p><p class="lab-q mt-big"></p><div class="bal"></div>
      <div class="lab-row"><button class="btn btn-primary sm" data-a="tira" type="button">Tirar 1 pesinho dos dois lados</button>${a > 1 ? `<button class="btn btn-ghost sm" data-a="rep" type="button">Repartir em ${a} grupos</button>` : ''}</div><div class="lab-fb" aria-live="polite"></div></div>`;
    draw(); const fb = $('.lab-fb', el);
    const ask = () => {
      fb.innerHTML = `<p><b>Quanto vale x?</b></p>${optsBtns([x, x + 1, x > 1 ? x - 1 : x + 2, c])}`;
      $$('[data-v]', fb).forEach(bt => bt.onclick = () => {
        if (+bt.dataset.v === x) { labOK(fb, `<p>${ax()} + ${b0} = ${c0} → ${ax()} = ${c0 - b0} → <b>x = ${x}</b></p><p>Confira: ${a === 1 ? '' : a + ' × '}${x} + ${b0} = ${c0} ✓</p>`, 'lab_bal'); nextBtn(fb, 'Outra balança', start); }
        else { bt.classList.add('wrong'); fx.err(); }
      });
    };
    $('[data-a="tira"]', el).onclick = () => {
      if (!b) { fx.err(); fb.innerHTML = `<p>Do lado do x já não tem pesinho solto.${a > 1 ? ' Agora reparta.' : ''}</p>`; return; }
      b--; c--; fx.tap(); draw();
      if (b) fb.innerHTML = '<p>Tirou 1 dos dois lados. Continua equilibrada.</p>';
      else if (a === 1) ask();
      else fb.innerHTML = `<p>Pronto: só as ${a} caixas x de um lado. Agora reparta os ${c} pesinhos em ${a} grupos iguais.</p>`;
    };
    const rb = $('[data-a="rep"]', el);
    if (rb) rb.onclick = () => { if (b) { fx.err(); fb.innerHTML = '<p>Primeiro tire os pesinhos soltos do lado do x.</p>'; return; } split = true; draw(); fx.tap(); ask(); };
  };
  start();
}
/* Pizza: pinte a fração (ou a soma de frações com o mesmo denominador). */
function LabPizza(el) {
  let d, n, parts, sel;
  const wedge = (i) => { const a0 = (i / d) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / d) * 2 * Math.PI - Math.PI / 2, r = 100;
    return `M110 110 L${(110 + r * Math.cos(a0)).toFixed(2)} ${(110 + r * Math.sin(a0)).toFixed(2)} A${r} ${r} 0 0 1 ${(110 + r * Math.cos(a1)).toFixed(2)} ${(110 + r * Math.sin(a1)).toFixed(2)} Z`; };
  const start = () => {
    const sum = Math.random() < .45; d = pick(sum ? [4, 6, 8] : [2, 3, 4, 5, 6, 8]); sel = new Set();
    if (sum) { const n1 = R_(1, d - 2), n2 = R_(1, d - 1 - n1); parts = [n1, n2]; n = n1 + n2; } else { parts = null; n = R_(1, d - 1); }
    el.innerHTML = `<div class="lab-stage"><p class="lab-q">${parts ? `Pinte ${parts[0]}/${d} + ${parts[1]}/${d}. Quanto dá?` : `Pinte ${n}/${d} da pizza.`}</p>
      <svg viewBox="0 0 220 220" role="group" aria-label="Pizza dividida em ${d} pedaços iguais" style="max-width:280px">${Array.from({ length: d }, (_, i) => `<path class="tap" data-s="${i}" tabindex="0" role="button" aria-label="pedaço ${i + 1}" d="${wedge(i)}" fill="#FFF3CF" stroke="#C05621" stroke-width="3"/>`).join('')}</svg>
      <p class="center muted" style="margin-top:6px">Pintados: <b class="cnt">0/${d}</b></p>
      <div class="lab-row"><button class="btn btn-primary sm" data-a="ok" type="button">Conferir</button></div><div class="lab-fb" aria-live="polite"></div></div>`;
    const fb = $('.lab-fb', el);
    $$('[data-s]', el).forEach(s => tapKeys(s, () => { const i = +s.dataset.s; sel.has(i) ? sel.delete(i) : sel.add(i); s.setAttribute('fill', sel.has(i) ? '#E8792F' : '#FFF3CF'); fx.tap(); $('.cnt', el).textContent = `${sel.size}/${d}`; }));
    $('[data-a="ok"]', el).onclick = () => {
      if (sel.size === n) { labOK(fb, `<p>${parts ? `${parts[0]}/${d} + ${parts[1]}/${d} = <b>${n}/${d}</b>. O denominador (${d}) não muda: só somamos os pedaços.` : `<b>${n}/${d}</b>: ${n} de ${d} pedaços iguais.`}</p>`, 'lab_piz'); nextBtn(fb, 'Outra pizza', start); }
      else labNO(fb, `Você pintou ${sel.size}/${d}. ${parts ? `Some só os de cima: ${parts[0]} + ${parts[1]}.` : `Precisa pintar ${n} pedaços.`}`);
    };
  };
  start();
}
/* Reta numérica: décimos entre 0 e 1. */
function LabReta(el) {
  const start = () => {
    const k = R_(1, 9), asF = Math.random() < .4;
    el.innerHTML = `<div class="lab-stage"><p class="lab-q">Toque em <b>${asF ? k + '/10' : '0,' + k}</b> na reta.</p>
      <svg viewBox="0 0 360 110" role="group" aria-label="Reta numérica de 0 a 1 dividida em décimos"><line x1="30" y1="50" x2="330" y2="50" stroke="#0B101B" stroke-width="3"/>
      ${Array.from({ length: 11 }, (_, i) => `<g class="tap" data-t="${i}" tabindex="0" role="button" aria-label="marca ${i} de 10"><rect class="tap-hit" x="${15 + i * 30}" y="6" width="30" height="88"/><line x1="${30 + i * 30}" y1="${i % 10 ? 40 : 34}" x2="${30 + i * 30}" y2="${i % 10 ? 60 : 66}" stroke="#0B101B" stroke-width="${i % 10 ? 2 : 3}"/><circle class="dot" cx="${30 + i * 30}" cy="50" r="0" fill="#E8792F"/></g>`).join('')}
      <text x="30" y="90" text-anchor="middle" font-family="Lexend,Arial" font-size="16" font-weight="700">0</text><text x="330" y="90" text-anchor="middle" font-family="Lexend,Arial" font-size="16" font-weight="700">1</text></svg><div class="lab-fb" aria-live="polite"></div></div>`;
    const fb = $('.lab-fb', el);
    $$('[data-t]', el).forEach(g => tapKeys(g, () => {
      const i = +g.dataset.t; $('.dot', g).setAttribute('r', 9);
      if (i === k) { labOK(fb, `<p><b>0,${k} = ${k}/10</b> (${k} décimos). Uma casa depois da vírgula = décimos.</p>`, 'lab_lin'); nextBtn(fb, 'Outro número', start); }
      else { labNO(fb, `Essa marca é ${i === 0 ? '0' : i === 10 ? '1' : '0,' + i} (${i}/10). Conte os pedacinhos a partir do 0.`); setTimeout(() => $('.dot', g).setAttribute('r', 0), 700); }
    }));
  };
  start();
}
/* Cubinhos: conte o volume de um bloco feito de cubos de 1 cm³. */
function LabCubos(el) {
  const start = () => {
    const C = R_(2, 4), L = R_(2, 3), A = R_(1, 3), V = C * L * A, u = 22, ox = 150, oy = 30;
    const P = (x, y, z) => `${(ox + (x - y) * u * .866).toFixed(1)},${(oy + (x + y) * u * .5 - z * u + A * u).toFixed(1)}`;
    let cubes = '';
    for (let z = 0; z < A; z++) for (let x = 0; x < C; x++) for (let y = 0; y < L; y++)
      cubes += `<polygon points="${P(x, y, z + 1)} ${P(x + 1, y, z + 1)} ${P(x + 1, y + 1, z + 1)} ${P(x, y + 1, z + 1)}" fill="#9CC3F5" stroke="#1F3A68" stroke-width="1.2"/>`
        + `<polygon points="${P(x + 1, y, z)} ${P(x + 1, y + 1, z)} ${P(x + 1, y + 1, z + 1)} ${P(x + 1, y, z + 1)}" fill="#5B8FD9" stroke="#1F3A68" stroke-width="1.2"/>`
        + `<polygon points="${P(x, y + 1, z)} ${P(x + 1, y + 1, z)} ${P(x + 1, y + 1, z + 1)} ${P(x, y + 1, z + 1)}" fill="#3F6FB8" stroke="#1F3A68" stroke-width="1.2"/>`;
    el.innerHTML = `<div class="lab-stage"><p class="lab-q">Quantos cubinhos de 1 cm³ formam este bloco?</p>
      <svg viewBox="0 0 300 ${Math.ceil(oy + (C + L) * u * .5 + A * u + 20)}" role="img" aria-label="Bloco de ${C} por ${L} por ${A} cubinhos" style="max-width:320px">${cubes}</svg>
      <p class="center muted">comprimento ${C} · largura ${L} · altura ${A}</p>${optsBtns([V, C * L === V ? V + C : C * L, C + L + A === V ? V + 1 : C + L + A, V + C * L])}<div class="lab-fb" aria-live="polite"></div></div>`;
    const fb = $('.lab-fb', el);
    $$('[data-v]', el).forEach(bt => bt.onclick = () => {
      if (+bt.dataset.v === V) { bt.classList.add('right'); labOK(fb, `<p>${C} × ${L} × ${A} = <b>${V} cubinhos = ${V} cm³</b>. Uma camada tem ${C * L}; são ${A} camada(s).</p>`, 'lab_cub'); nextBtn(fb, 'Outro bloco', start); }
      else { bt.classList.add('wrong'); labNO(fb, `Conte uma camada (${C} × ${L}) e multiplique pela altura (${A}).`); }
    });
  };
  start();
}
/* Relógio: ler as horas e somar duração. */
function LabRelogio(el) {
  const fmt = (hh, mm) => `${hh}h${String(mm).padStart(2, '0')}`;
  const start = () => {
    const h = R_(1, 10), m = pick([0, 15, 30, 45, 10, 20, 40, 50]), dur = Math.random() < .5;
    const ma = m * 6, ha = (h % 12) * 30 + m * .5;
    const hand = (ang, len, w, col) => `<line x1="100" y1="100" x2="${(100 + len * Math.sin(ang * Math.PI / 180)).toFixed(1)}" y2="${(100 - len * Math.cos(ang * Math.PI / 180)).toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
    const nums = Array.from({ length: 12 }, (_, i) => { const n = i + 1, ag = n * 30 * Math.PI / 180; return `<text x="${(100 + 72 * Math.sin(ag)).toFixed(1)}" y="${(106 - 72 * Math.cos(ag)).toFixed(1)}" text-anchor="middle" font-family="Lexend,Arial" font-size="16" font-weight="700">${n}</text>`; }).join('');
    let q, right, opts, why, tip;
    if (!dur) {
      q = 'Que horas o relógio mostra?'; right = fmt(h, m);
      opts = [right, fmt(m / 5 || 12, (h % 12) * 5), fmt(h + 1, m), fmt(h, (m + 30) % 60)];
      why = `O ponteiro <b>pequeno</b> marca a hora (${h}); o <b>grande</b> marca os minutos (${m}).`; tip = 'O ponteiro pequeno é a hora; o grande, os minutos (cada número vale 5 minutos).';
    } else {
      const add = pick([[1, 30], [0, 45], [2, 15], [1, 45]]), tm = h * 60 + m + add[0] * 60 + add[1]; right = fmt(Math.floor(tm / 60), tm % 60);
      const dlab = `${add[0] ? add[0] + ' h ' : ''}${add[1]} min`;
      q = `${pick(["O filme", "A viagem", "O treino", "A festa", "O jogo"])} começa na hora do relógio e dura ${dlab}. A que horas termina?`;
      const noCarry = `${h + add[0]}h${m + add[1]}`; // erro comum: não transformar 60 min em 1 h
      opts = [right, fmt(Math.floor((tm + 15) / 60), (tm + 15) % 60), fmt(Math.floor((tm - 15) / 60), (tm - 15) % 60), m + add[1] >= 60 ? noCarry : fmt(Math.floor((tm + 60) / 60), (tm + 60) % 60)];
      why = `${fmt(h, m)} + ${dlab} = <b>${right}</b>. Lembre: 60 minutos fazem 1 hora.`; tip = `Comece em ${fmt(h, m)} e some ${dlab}. A cada 60 minutos, vira mais 1 hora.`;
    }
    el.innerHTML = `<div class="lab-stage"><p class="lab-q">${q}</p><svg viewBox="0 0 200 200" role="img" aria-label="Relógio marcando ${fmt(h, m)}" style="max-width:240px">
      <circle cx="100" cy="100" r="92" fill="#fff" stroke="#0B101B" stroke-width="5"/>${nums}${hand(ha, 48, 7, '#0B101B')}${hand(ma, 70, 4, '#E8792F')}<circle cx="100" cy="100" r="6" fill="#0B101B"/></svg>
      ${optsBtns(opts)}<div class="lab-fb" aria-live="polite"></div></div>`;
    const fb = $('.lab-fb', el);
    $$('[data-v]', el).forEach(bt => bt.onclick = () => {
      if (bt.dataset.v === right) { bt.classList.add('right'); labOK(fb, `<p>${why}</p>`, 'lab_rel'); nextBtn(fb, 'Outro relógio', start); }
      else { bt.classList.add('wrong'); labNO(fb, `${tip} Tente de novo.`); }
    });
  };
  start();
}
/* Quadro de 100: pinte a porcentagem (toque na linha = 10%, no quadradinho = 1%). */
function LabPct(el) {
  const start = () => {
    const p = pick([10, 20, 25, 30, 50, 75, 5, 15, 40]), on = new Set();
    el.innerHTML = `<div class="lab-stage"><p class="lab-q">Pinte <b>${p}%</b> do quadro.</p><p class="muted" style="font-size:13px">Toque no “10%” da linha para pintar 10 de uma vez, ou em cada quadradinho.</p>
      <svg viewBox="0 0 340 304" role="group" aria-label="Quadro de 100 quadradinhos">${Array.from({ length: 10 }, (_, r) => `<g class="tap" data-r="${r}" tabindex="0" role="button" aria-label="linha ${r + 1}: 10 por cento"><rect x="0" y="${r * 30 + 3}" width="34" height="26" rx="6" fill="#E3EEFC"/><text x="17" y="${r * 30 + 21}" text-anchor="middle" font-family="Lexend,Arial" font-size="12" font-weight="700">10%</text></g>`
        + Array.from({ length: 10 }, (_, c) => `<rect class="tap sq" data-q="${r * 10 + c}" x="${40 + c * 30}" y="${r * 30 + 2}" width="28" height="28" rx="4" fill="#fff" stroke="#9AA4B2"/>`).join('')).join('')}</svg>
      <p class="center muted">Pintados: <b class="cnt">0%</b></p><div class="lab-row"><button class="btn btn-primary sm" data-a="ok" type="button">Conferir</button><button class="btn btn-ghost sm" data-a="clr" type="button">Limpar</button></div><div class="lab-fb" aria-live="polite"></div></div>`;
    const fb = $('.lab-fb', el), paint = () => { $$('.sq', el).forEach(s => s.setAttribute('fill', on.has(+s.dataset.q) ? '#E0527A' : '#fff')); $('.cnt', el).textContent = on.size + '%'; };
    $$('.sq', el).forEach(s => s.addEventListener('click', () => { const i = +s.dataset.q; on.has(i) ? on.delete(i) : on.add(i); fx.tap(); paint(); }));
    $$('[data-r]', el).forEach(g => tapKeys(g, () => { const r = +g.dataset.r, row = Array.from({ length: 10 }, (_, c) => r * 10 + c), all = row.every(i => on.has(i)); row.forEach(i => (all ? on.delete(i) : on.add(i))); fx.tap(); paint(); }));
    $('[data-a="clr"]', el).onclick = () => { on.clear(); paint(); };
    $('[data-a="ok"]', el).onclick = () => {
      if (on.size === p) { labOK(fb, `<p><b>${p}% = ${p}/100 = ${br(p / 100)}</b>: ${p} de cada 100.</p>`, 'lab_pct'); nextBtn(fb, 'Outra porcentagem', start); }
      else labNO(fb, `Você pintou ${on.size}%. Precisa de ${p} quadradinhos de 100.`);
    };
  };
  start();
}
const LABS = {
  bal: ['⚖️ Balança', LabBalanca, 'equacao', 'balança da equação'], piz: ['🍕 Pizza', LabPizza, 'fracao-soma', 'pizza das frações'],
  lin: ['📏 Reta', LabReta, 'dec-fracao', 'reta dos decimais'], cub: ['🧊 Cubinhos', LabCubos, 'volume', 'cubinhos do volume'],
  rel: ['🕒 Relógio', LabRelogio, 'tempo', 'relógio'], pct: ['％ Quadro 100', LabPct, 'porcentagem', 'quadro de 100'],
};

/* ---------------- telas ---------------- */
const SRC_DOC = `<span class="src-b mat">${EA.icon('file', 14)}Lista oficial de conteúdos</span>`;
const SRC_EXTRA = `<span class="src-b ext">${EA.icon('facet', 14)}Exemplos do EXPLICA AI</span>`;
const STYLE = `<style>.mt-hero::before{background:radial-gradient(110% 90% at 15% 15%,color-mix(in srgb,var(--color-brand-accent) 50%,transparent),transparent 60%),linear-gradient(200deg,var(--color-brand-primary),var(--ink-900)) !important;opacity:1 !important;animation:none !important}
.mt-box{border-radius:var(--r-lg);background:var(--color-background-sunken);padding:14px;margin-top:10px}.mt-q{font-size:18px;font-weight:700;margin:6px 0 10px}
.mt-row{display:flex;gap:10px;flex-wrap:wrap}.mt-l{display:grid;gap:4px;font-size:13px;color:var(--color-text-muted)}
.mt-in{width:150px;min-height:44px;padding:8px 12px;border-radius:12px;border:1.5px solid var(--color-border-strong);font:inherit;font-size:18px;color:var(--ink);background:var(--card)}
.mt-in:focus-visible{outline:3px solid var(--color-brand-primary);outline-offset:2px}.mt-fb{margin-top:10px}.mt-steps{margin:8px 0 10px 20px;display:grid;gap:4px}
.mt-big{font-size:20px;font-weight:700;text-align:center;margin:10px 0}.mt-tbl{width:100%;border-collapse:collapse;margin:8px 0;font-size:15px}.mt-tbl th,.mt-tbl td{padding:8px 6px;border-bottom:1px solid var(--color-border-subtle);text-align:center}
.mt-ex{display:grid;gap:6px;margin:8px 0}.mt-ex li{margin-left:18px}</style>`;
const xara = (t) => `<div class="callout" style="margin:12px 0"><span class="emo" aria-hidden="true">⚽</span><p><b>Xará:</b> ${t}</p></div>`;
const sec = (id, title, src, body) => `<section class="section" id="${id}"><div class="section-h"><h2>${title}</h2></div><div style="margin:-4px 0 10px">${src}</div>${body}</section>`;
const ex = (title, steps) => `<div class="callout" style="display:block"><p class="eyebrow">Veja um exemplo</p><p><b>${title}</b></p><ol class="mt-steps">${steps.map(s => `<li>${s}</li>`).join('')}</ol></div>`;
const goTo = () => { const s = new URLSearchParams(location.hash.split('?')[1] || '').get('s'); if (s) setTimeout(() => { const t = document.getElementById(s); t && t.scrollIntoView({ block: 'start' }); }, 120); };
const today = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
function examLine(S) {
  if (!S.exam_date) return 'Digite a data da sua prova. Ela fica só neste aparelho.';
  const [y, mo, d] = S.exam_date.split('-').map(Number), n = Math.round((new Date(y, mo - 1, d) - today()) / 864e5), b = `${String(d).padStart(2, '0')}/${String(mo).padStart(2, '0')}`;
  return n > 1 ? `Prova em ${b}: faltam ${n} dias.` : n === 1 ? `Prova em ${b}: é amanhã.` : n === 0 ? `Prova em ${b}: é hoje. Revise seus erros e confie no treino.` : `A prova de ${b} já passou. O caderno continua aqui para revisar.`;
}

const V = {};
V.home = (el) => {
  EA.ctx.reset({ screen: 'home', title: 'Início do caderno de Matemática', concept: null });
  const m = EA.mastery(), S = ST(), errs = Object.entries(S.errtypes || {}).filter(([k]) => ERR[k]).sort((a, b) => b[1] - a[1]);
  const blocks = ['Álgebra', 'Aritmética', 'Geometria'];
  el.append(h(`<div>${STYLE}
    <section class="hero mt-hero"><div class="flag"><span>5º ANO</span><span>MATEMÁTICA</span></div>
      <h1>Missão<em>Camisa 10</em></h1><p class="sub">Matemática · Recuperação final</p>
      <div class="motto"><b>👀 Veja</b><b>👆 Toque</b><b>✍️ Calcule</b><b>🎯 Acerte</b></div></section>
    <div class="mastery"><div class="ring" style="--p:${m.all}"><div>${m.all}%</div></div>
      <p><strong>Domínio firme</strong>Enche de verdade quando você acerta sem pista em dias diferentes. Não é previsão de nota.</p></div>
    ${EA.dailyCard(R)}
    <div class="callout" style="display:block;margin-top:12px"><p class="eyebrow">Sua prova</p><p id="mtExam" style="margin-top:4px">${esc(examLine(S))}</p>
      <label style="display:grid;gap:6px;margin-top:8px"><span class="muted" style="font-size:13px">Data da prova (fica só neste aparelho)</span><input type="date" id="mtDate" class="mt-in" style="width:220px" value="${esc(S.exam_date || '')}"></label></div>
    <div class="cta-grid">
      <a class="btn btn-primary" href="${R}missao">${EA.icon('play', 20)} Começar missão</a>
      <div class="btn-row"><a class="btn btn-ghost" href="${R}revisao"><i>${EA.icon('review', 24)}</i>Revisão rápida</a><a class="btn btn-ghost" href="${R}simulado"><i>${EA.icon('target', 24)}</i>Simulado</a></div>
      <a class="btn btn-dark" href="${R}lab">${EA.icon('bulb', 20)} Laboratório visual</a>
    </div>
    ${errs.length ? `<section class="section"><div class="section-h"><h2>Seus erros mais frequentes</h2></div><div style="display:grid;gap:8px">${errs.slice(0, 3).map(([k, n]) => `<div class="callout" style="display:block;background:var(--color-feedback-error-bg);border-color:var(--color-feedback-error-border)"><p><b>${ERR[k].n}</b> · ${n}×<br>${ERR[k].fix}</p></div>`).join('')}</div></section>` : ''}
    ${blocks.map(b => `<section class="section"><div class="section-h"><h2>${b}</h2></div><div class="trail">${Object.entries(TOPICS).filter(([, t]) => t.block === b).map(([k, t]) => `
      <a href="${R}${t.route}?s=${t.sec}"><span class="ico" style="background:${t.bg}">${t.ico}</span><div><h3>${t.name}</h3><p>${t.sub}</p><div class="bar"><i style="width:${m[k]}%;--c:${t.c}"></i></div></div><span class="go">${EA.icon('chevronRight', 20)}</span></a>`).join('')}</div></section>`).join('')}
    <section class="section"><div class="section-h"><h2>Conquistas</h2></div><div class="badges" tabindex="0" role="region" aria-label="Conquistas">${BADGES.map(b => `<span class="badge ${S.badges[b.id] ? 'on' : ''}">${b.t}</span>`).join('')}</div></section>
    <p class="muted center" style="margin:18px 0 6px;font-size:13px">Os assuntos vêm da lista oficial de conteúdos da recuperação. Exemplos e exercícios são do EXPLICA AI, com contas conferidas por programa: não são do livro. Seu progresso fica salvo só neste aparelho.</p>
  </div>`));
  $('#mtDate', el).onchange = (e) => { S.exam_date = e.target.value || null; EA.save(); $('#mtExam', el).textContent = examLine(S); toast('Data salva neste aparelho'); };
};
V.lab = (el) => {
  const want = new URLSearchParams(location.hash.split('?')[1] || '').get('l'); const cur = LABS[want] ? want : 'bal';
  el.append(h(`<div>${STYLE}<p class="eyebrow">👆 Laboratório visual</p><h1 class="screen-title">Veja a conta acontecer</h1>
    <p class="lead">Toque, pinte, conte. Cada atividade traz desafios novos a cada vez.</p>
    <div class="seg" role="group" aria-label="Escolha a atividade" style="flex-wrap:wrap">${Object.entries(LABS).map(([k, l]) => `<button data-l="${k}">${l[0]}</button>`).join('')}</div><div class="lab-host"></div></div>`));
  const host = $('.lab-host', el);
  const go = (k) => { $$('[data-l]', el).forEach(b => b.classList.toggle('on', b.dataset.l === k)); EA.ctx.reset({ screen: 'lab', title: 'Laboratório: ' + LABS[k][3], concept: LABS[k][2] }); LABS[k][1](host); };
  $$('[data-l]', el).forEach(b => b.onclick = () => { fx.tap(); go(b.dataset.l); });
  go(cur);
};
V.missao = (el) => EA.dailyScreen(el, { R, title: 'Treino de hoje, camisa 10', visual: {
  eq: { href: R + 'lab?l=bal', label: 'Balança da equação' }, pct: { href: R + 'lab?l=pct', label: 'Quadro de 100: porcentagem' }, juros: { href: R + 'algebra?s=a3', label: 'Treino de juros' },
  fra: { href: R + 'lab?l=piz', label: 'Pizza das frações' }, dec: { href: R + 'lab?l=lin', label: 'Reta dos decimais' }, vol: { href: R + 'lab?l=cub', label: 'Conte os cubinhos' },
  massa: { href: R + 'geometria?s=g2', label: 'Treino de massa' }, tempo: { href: R + 'lab?l=rel', label: 'Relógio' } } });

V.algebra = (el) => {
  EA.ctx.reset({ screen: 'algebra', title: 'Álgebra', concept: 'equacao' });
  el.append(h(`<div>${STYLE}<p class="eyebrow">Bloco 1</p><h1 class="screen-title">Álgebra</h1>
    ${sec('a1', '❓ Termo desconhecido e equação do 1º grau', SRC_DOC, `<p class="lead">O <b>termo desconhecido</b> é o número que procuramos (x). A equação é uma <b>balança equilibrada</b>: o que fizer de um lado, faça do outro.</p>
      <p class="mt-big">x + 7 = 15 → x = 15 − 7 → <b>x = 8</b></p>
      ${ex('3x + 5 = 20', ['Tire 5 dos dois lados: 3x = 15', 'Divida os dois lados por 3: x = 5', 'Confira: 3 × 5 + 5 = 20 ✓'])}
      <p class="muted" style="font-size:13px">Operação contrária: + ↔ − · × ↔ ÷</p>
      <a class="btn btn-dark sm" href="${R}lab?l=bal" style="margin:10px 0">⚖️ Resolver na balança</a><div class="mt-t" data-k="g_eq" data-l="Treino de equações"></div><div class="mt-qz" data-t="eq"></div>`)}
    ${sec('a2', '％ Porcentagem, razão centesimal e fator', SRC_DOC, `<p class="lead"><b>p%</b> = p em cada 100 = razão centesimal <b>p/100</b>.</p>
      <table class="mt-tbl"><thead><tr><th scope="col">%</th><th scope="col">razão centesimal</th><th scope="col">decimal</th></tr></thead><tbody><tr><td>25%</td><td>25/100</td><td>0,25</td></tr><tr><td>7%</td><td>7/100</td><td>0,07</td></tr><tr><td>50%</td><td>50/100</td><td>0,5</td></tr></tbody></table>
      ${ex('20% de 50', ['Jeito fácil: 10% de 50 = 50 ÷ 10 = 5', '20% é o dobro de 10%: 2 × 5 = 10', 'Ou: 20% = 20/100 → 50 ÷ 100 × 20 = 10'])}
      <p class="muted" style="font-size:13px">Razão é outro nome para fração. Razão centesimal = fração com 100 embaixo.</p>
      <p class="lead" style="margin-top:10px"><b>Fator multiplicativo:</b> aumento de p% → × (1 + p/100) · desconto de p% → × (1 − p/100)</p>
      ${ex('Tênis de R$ 200 com 15% de desconto', ['Paga 100% − 15% = 85% → fator 0,85', '200 × 0,85 = R$ 170', 'Sem vírgula: 10% de 200 = 20; 5% = 10; 15% = 30 → 200 − 30 = R$ 170'])}
      ${ex('Mochila de R$ 80 com 10% de aumento', ['Paga 100% + 10% = 110% → fator 1,10', '10% de 80 = 8', '80 + 8 = R$ 88'])}
      <div class="mt-t" data-k="g_pct,g_fat" data-l="Treino de porcentagem"></div><div class="mt-qz" data-t="pct"></div>`)}
    ${sec('a3', '💰 Juros simples', SRC_DOC, `<p class="lead"><b>Capital (C)</b> = valor inicial · <b>Juro (J)</b> = o “aluguel” do dinheiro · <b>Montante (M)</b> = C + J</p>
      <p class="mt-big">J = C × i × t &nbsp;·&nbsp; M = C + J</p>
      <p class="lead"><b>i</b> = taxa (2% vira 2/100) · <b>t</b> = tempo (quantos meses ou anos)</p>
      ${ex('R$ 1.000 a 2% ao mês por 3 meses', ['Taxa ao mês e tempo em meses: unidades combinam ✓', 'J = 1.000 × 2/100 × 3 = R$ 60', 'M = 1.000 + 60 = R$ 1.060'])}
      ${warn('💰', 'JURO ≠ MONTANTE', '<b>Juro</b> é só o que foi acrescentado. <b>Montante</b> é o total: capital + juro.')}
      <div class="callout" style="display:block"><p><b>Atenção:</b> taxa ao <b>mês</b> → tempo em <b>meses</b>. Taxa ao <b>ano</b> → tempo em <b>anos</b>. 1 ano = 12 meses.</p></div>
      <div class="mt-t" data-k="g_jur" data-l="Treino de juros"></div><div class="mt-qz" data-t="juros"></div>`)}
  </div>`));
  mount(el);
};
V.aritmetica = (el) => {
  EA.ctx.reset({ screen: 'aritmetica', title: 'Aritmética', concept: 'fracao-soma' });
  el.append(h(`<div>${STYLE}<p class="eyebrow">Bloco 2</p><h1 class="screen-title">Aritmética</h1>
    ${sec('r1', '🍕 Operações com frações', SRC_DOC, `<table class="mt-tbl"><thead><tr><th scope="col">Operação</th><th scope="col">Como fazer</th></tr></thead><tbody>
      <tr><td>+ e −</td><td style="text-align:left">Deixe os denominadores iguais. Some ou subtraia só os numeradores.</td></tr>
      <tr><td>×</td><td style="text-align:left">Cima × cima, baixo × baixo.</td></tr><tr><td>÷</td><td style="text-align:left">Conserve a 1ª e multiplique pelo inverso da 2ª.</td></tr></tbody></table>
      ${ex('1/2 + 1/3', ['Tabuada do 2: 2, 4, 6… Tabuada do 3: 3, 6… O primeiro que aparece nas duas é 6', '1/2 = 3/6 e 1/3 = 2/6 (frações equivalentes: valem o mesmo pedaço)', '3/6 + 2/6 = 5/6'])}
      <p class="muted" style="font-size:13px"><b>Simplificar:</b> divida o de cima e o de baixo pelo mesmo número. 6/4 → ÷ 2 → 3/2.</p>
      ${ex('3/4 ÷ 1/2', ['Inverso de 1/2 é 2/1', '3/4 × 2/1 = 6/4', 'Simplifique: 6/4 = 3/2'])}
      ${warn('🚫', 'NÃO SOME OS DENOMINADORES', '2/7 + 3/7 = <b>5/7</b>, e não 5/14. O de baixo diz o tamanho do pedaço: ele não muda.')}
      <a class="btn btn-dark sm" href="${R}lab?l=piz" style="margin:10px 0">🍕 Ver na pizza</a>
      <div class="mt-t" data-k="g_fra" data-l="Treino de frações"></div><div class="mt-qz" data-t="fra"></div>`)}
    ${sec('r2', '🔢 Números e frações decimais', SRC_DOC, `<table class="mt-tbl"><thead><tr><th scope="col">Casas depois da vírgula</th><th scope="col">Nome</th><th scope="col">Exemplo</th></tr></thead><tbody>
      <tr><td>1</td><td>décimos</td><td>0,3 = 3/10</td></tr><tr><td>2</td><td>centésimos</td><td>0,45 = 45/100</td></tr><tr><td>3</td><td>milésimos</td><td>0,007 = 7/1000</td></tr></tbody></table>
      ${ex('2,5 + 1,35', ['Vírgula embaixo de vírgula: 2,50 + 1,35', 'Resultado: 3,85'])}
      ${ex('0,4 × 0,2', ['Sem vírgula: 4 × 2 = 8', 'Casas decimais: 1 + 1 = 2', 'Resultado: 0,08'])}
      ${ex('7,2 ÷ 4', ['72 ÷ 4 = 18', 'Volte a vírgula uma casa: 1,8', 'Confira: 1,8 × 4 = 7,2 ✓'])}
      <div class="mt-t" data-k="g_dfr,g_dop" data-l="Treino de decimais"></div><div class="mt-qz" data-t="dec"></div>`)}
  </div>`));
  mount(el);
};
V.geometria = (el) => {
  EA.ctx.reset({ screen: 'geometria', title: 'Geometria e medidas', concept: 'volume' });
  el.append(h(`<div>${STYLE}<p class="eyebrow">Bloco 3</p><h1 class="screen-title">Geometria</h1>
    ${sec('g1', '🧊 Volume e capacidade', SRC_DOC, `<p class="lead"><b>Paralelepípedo:</b> V = comprimento × largura × altura · <b>Cubo:</b> V = aresta × aresta × aresta</p>
      <svg viewBox="0 0 320 150" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="Paralelepípedo de 5 por 3 por 2 centímetros"><g fill="none" stroke="currentColor" stroke-width="2.5"><path d="M40 60 L200 60 L200 130 L40 130 Z"/><path d="M40 60 L90 25 L250 25 L200 60"/><path d="M250 25 L250 95 L200 130"/></g><g font-family="Lexend,Arial" font-size="15" fill="currentColor"><text x="105" y="148">5 cm</text><text x="232" y="88">2 cm</text><text x="256" y="52">3 cm</text></g></svg>
      ${ex('Caixa de 5 cm × 3 cm × 2 cm', ['V = 5 × 3 × 2', 'V = 30 cm³ (unidade cúbica)'])}
      ${warn('🧊', 'VOLUME É cm³, ÁREA É cm²', 'Volume tem 3 medidas multiplicadas (comprimento × largura × altura).')}
      <a class="btn btn-dark sm" href="${R}lab?l=cub" style="margin:10px 0">🧊 Contar cubinhos</a>
      <table class="mt-tbl"><caption class="muted" style="font-size:13px">Capacidade × volume</caption><tbody><tr><td>1 L = 1.000 mL</td></tr><tr><td>1 dm³ = 1 L</td></tr><tr><td>1 cm³ = 1 mL</td></tr></tbody></table>
      ${ex('Caixa de 2.000 cm³', ['2.000 cm³ = 2.000 mL', '2.000 mL ÷ 1.000 = 2 L'])}
      <div class="mt-t" data-k="g_vol,g_cap" data-l="Treino de volume e capacidade"></div><div class="mt-qz" data-t="vol"></div>`)}
    ${sec('g2', '⚖️ Massa', SRC_DOC, `<table class="mt-tbl"><thead><tr><th scope="col">kg</th><th scope="col">hg</th><th scope="col">dag</th><th scope="col"><b>g</b></th><th scope="col">dg</th><th scope="col">cg</th><th scope="col">mg</th></tr></thead>
      <tbody><tr><td colspan="3">múltiplos (maiores)</td><td>base</td><td colspan="3">submúltiplos (menores)</td></tr></tbody></table>
      <p class="muted" style="font-size:13px">Cada casa para a direita: × 10. 1 kg = 1.000 g · 1 g = 1.000 mg.</p>
      ${ex('2.500 g em kg', ['g → kg: três casas para a esquerda (÷ 1.000)', '2.500 ÷ 1.000 = 2,5 kg'])}
      ${ex('3 kg em g', ['kg → g: três casas para a direita (× 1.000)', '3 × 1.000 = 3.000 g'])}
      <div class="mt-t" data-k="g_mas" data-l="Treino de massa"></div><div class="mt-qz" data-t="massa"></div>`)}
    ${sec('g3', '⏱️ Tempo', SRC_DOC, `<table class="mt-tbl"><tbody><tr><td>1 dia = 24 h</td><td>1 h = 60 min</td><td>1 min = 60 s</td></tr></tbody></table>
      ${warn('⏱️', '1 HORA = 60 MINUTOS, NÃO 100', 'Então 1,5 h = <b>1 h 30 min</b> (e não 1 h 50 min).')}
      <a class="btn btn-dark sm" href="${R}lab?l=rel" style="margin:10px 0">🕒 Treinar no relógio</a>
      ${ex('135 minutos em horas', ['Quantas vezes 60 cabe em 135? 2 vezes (120)', 'Sobram 135 − 120 = 15', '135 min = 2 h 15 min'])}
      ${xara('Um filme de 100 min: 60 min = 1 h, sobram 40 min → 1 h 40 min.')}
      <div class="mt-t" data-k="g_tem" data-l="Treino de tempo"></div><div class="mt-qz" data-t="tempo"></div>`)}
  </div>`));
  mount(el);
};
function mount(el) {
  $$('.mt-t', el).forEach(d => Trainer(d, d.dataset.k.split(','), d.dataset.l));
  $$('.mt-qz', el).forEach(d => { const qb = EA.quizBlock([d.dataset.t], 4); d.replaceWith(qb); });
  goTo();
}
V.revisao = (el) => {
  EA.ctx.reset({ screen: 'revisao', title: 'Revisão rápida', concept: null });
  const S = ST(), due = Q.filter(q => S.wrong[q.id]).sort((a, b) => S.wrong[a.id] - S.wrong[b.id]);
  const helped = Q.filter(q => S.helped && S.helped[q.id]);
  const rest = shuffle(Q.filter(q => !S.wrong[q.id] && !S.correct[q.id])).concat(shuffle(Q.filter(q => S.correct[q.id])));
  const qs = [...new Set(due.concat(helped, rest))].slice(0, Math.max(8, Math.min(due.length + helped.length, 12)));
  el.append(h(`<div>${STYLE}<p class="eyebrow">🧠 Revisão</p><h1 class="screen-title">${due.length ? 'Primeiro, o que você errou' : 'Vamos treinar a memória'}</h1>
    <p class="lead">${due.length ? `${due.length} pergunta(s) que você errou voltaram.` : 'Perguntas curtas dos três blocos.'}${helped.length ? ` ${helped.length} que você acertou com pista ou só na segunda tentativa também voltam, agora sem ajuda.` : ''}</p><div class="quiz"></div></div>`));
  EA.Quiz($('.quiz', el), qs, { label: 'Revisão' });
};
V.simulado = (el) => {
  EA.ctx.reset({ screen: 'simulado', title: 'Simulado', concept: null, exam: true });
  const pk = [], byT = Object.keys(TOPICS).map(k => shuffle(Q.filter(q => q.t === k)));
  while (pk.length < 16) for (const l of byT) if (l.length && pk.length < 16) pk.push(l.shift());
  el.append(h(`<div>${STYLE}<p class="eyebrow">🎯 Simulado do EXPLICA AI</p><h1 class="screen-title">16 questões, sem pista</h1>
    <p class="lead">Treino com os três blocos. Não é a prova oficial e a nota daqui não é previsão da nota oficial.</p><div class="quiz"></div></div>`));
  EA.Quiz($('.quiz', el), shuffle(pk), { mode: 'exam' });
};

CONCEPTS.forEach(c => { if (KW[c.id]) c.kw = KW[c.id]; });
EA.registerPack({
  id: ID, version: 1, status: 'active',
  owner_profile_ids: ['joao'],
  icon: '🔢', subject: 'Matemática', title: 'Recuperação final', subtitle: 'Missão Camisa 10 · Álgebra · Aritmética · Geometria',
  education_level: '5º ano do Ensino Fundamental', goal: 'Prova de recuperação', exam_name: 'Prova de Matemática', exam_date: null,
  color: 'var(--color-brand-primary)', cover: 'img/og.jpg',
  sources: [{ type: 'pdf', name: 'Lista oficial de conteúdos da recuperação final (Matemática)' }, { type: 'notes', name: 'Exemplos e exercícios autorais do EXPLICA AI, contas conferidas por programa' }],
  common_mistakes: Object.values(ERR).map(e => e.n), errors: ERR, mastery: 'firm',
  tutor_context: 'Caderno de Matemática (5º ano): termo desconhecido e equação do 1º grau; porcentagem, razão centesimal e fator multiplicativo; juros simples (juro e montante); operações com frações; números decimais e frações decimais; volume (cubo e paralelepípedo) e capacidade; unidades de massa; unidades de tempo.',
  topics: TOPICS, badges: BADGES, questions: Q, concepts: CONCEPTS,
  tabs: [['home', 'book', 'Caderno'], ['algebra', 'facet', 'Álgebra'], ['aritmetica', 'layers', 'Aritmética'], ['geometria', 'compass', 'Geometria'], ['lab', 'bulb', 'Lab']],
  screens: V,
  _test: { GEN, parseNum, same, fstr },
});
})();
