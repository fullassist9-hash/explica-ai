/* EXPLICA AI — base do tutor (sem IA) para o caderno de Matemática · recuperação final 5º ano.
   KB por conceito (q, an, ana, why, al) + resolvedor de contas com passo a passo (frações exatas).
   Exemplos e explicações são do EXPLICA AI; não são do livro. */
(() => {
'use strict';
const P = EA.packs['mat-recuperacao-final-v1']; if (!P) return;
const KB = {
  termo: { q: ['x', 'incognita', 'letra', 'o que e x', 'valor de x', 'numero escondido', 'numero que falta', 'descobrir o numero'],
    an: 'O x é um número escondido. A conta te dá pistas para descobrir quem ele é. Em x + 3 = 10, o x é 7, porque 7 + 3 = 10.',
    ana: 'É como uma caixinha fechada com um número dentro. A equação é a pista para abrir a caixinha.',
    why: 'Usamos uma letra porque ainda não sabemos o número. Quando descobrimos, trocamos a letra pelo número.',
    al: 'O x não é sempre 10 nem "vezes": aqui ele é um número que você vai descobrir.' },
  equacao: { q: ['troca o sinal', 'trocar o sinal', 'troca de sinal', 'muda o sinal', 'troca de lado', 'muda de lado', 'passa para o outro lado', 'passar pro outro lado', 'equacao', 'equacoes', 'equaçao', 'ekuacao', 'resolver equacao', 'como resolve', 'isolar', 'isolar o x', 'passar para o outro lado', 'troca de sinal', 'operacao inversa', 'operacao contraria', 'balanca', 'primeiro grau', '1 grau', 'achar o x', 'descobrir x'],
    an: 'Deixe o x sozinho. Se tem + 5 junto do x, tire 5 dos dois lados. Se tem 3 vezes x, divida os dois lados por 3. Exemplo: 3x + 5 = 20 → 3x = 15 → x = 5.',
    ana: 'Pense numa balança equilibrada: o que você tirar de um prato, tire do outro, e ela continua em equilíbrio. No fim, o x fica sozinho num prato.',
    why: 'Fazendo a mesma conta dos dois lados do =, a igualdade continua verdadeira. É por isso que dá certo.',
    al: 'Faça a operação CONTRÁRIA: + vira −, × vira ÷. E sempre confira trocando o x pelo número que achou.' },
  porcentagem: { q: ['divide por 100', 'dividir por 100', 'divido por 100', 'porcentagem', 'porcentajem', 'porsentagem', 'por cento', 'porcento', 'percentual', 'quanto e por cento', 'calcular porcentagem', '10 por cento', '50 por cento', '25 por cento', 'metade', 'por cento de'],
    an: 'Por cento quer dizer "de cada 100". 20% de 50: divida 50 por 100 (dá 0,5) e multiplique por 20 = 10. Atalho: 10% é dividir por 10; 50% é a metade; 25% é dividir por 4.',
    ana: 'Imagine 100 figurinhas. 30% são 30 dessas 100. Se forem 200 figurinhas, 30% são 60 (o dobro).',
    why: 'O símbolo % é uma fração com 100 embaixo: 20% = 20/100. Por isso dividimos por 100.',
    al: '20% de 50 não é 20 nem 70: é 10. Primeiro divida por 100, depois multiplique.' },
  centesimal: { q: ['razao centesimal', 'centesimal', 'razao', 'sobre 100', 'fracao com 100', 'virar porcentagem', 'transformar em porcentagem', 'fracao para porcentagem'],
    an: 'Razão centesimal é uma fração com 100 embaixo. 35/100 = 35% = 0,35. Razão é só outro nome para fração.',
    ana: 'É como contar "quantos em cada 100": 35 em cada 100 é 35%.',
    why: 'Como % significa "por cem", toda fração com denominador 100 vira porcentagem direto.',
    al: 'Para virar porcentagem, o de baixo tem que ser 100: 1/4 = 25/100 = 25%.' },
  fator: { q: ['fator', 'fator multiplicativo', 'aumento', 'aumentar', 'desconto', 'descontar', 'promocao', 'ficou mais caro', 'ficou mais barato', 'preco final', 'quanto vai custar', 'acrescimo', 'reajuste', 'abatimento'],
    an: 'Aumento de 10%: você paga 110% do preço, ou seja, × 1,10. Desconto de 15%: você paga 85%, ou seja, × 0,85. Exemplo: R$ 80 com aumento de 10% → 80 × 1,10 = R$ 88.',
    ana: 'Pense no preço como 100%. Com aumento você soma (100% + 10% = 110%); com desconto você tira (100% − 15% = 85%). Depois é só achar essa porcentagem do preço.',
    why: 'Fazer × 1,10 é o mesmo que pegar o preço inteiro (× 1) e somar 10% dele (× 0,10) de uma vez só.',
    al: 'Desconto de 20% NÃO é × 0,20 (isso dá só o desconto). O preço final é × 0,80.' },
  juros: { q: ['juros', 'juro', 'juros simples', 'montante', 'capital', 'taxa', 'ao mes', 'emprestimo', 'emprestou', 'investiu', 'rende', 'rendeu', 'aplicacao', 'poupanca', 'divida', 'banco cobra'],
    an: 'Juro é o "aluguel" do dinheiro. J = C × i × t: C é o valor guardado ou emprestado, i é a taxa (2% vira 2/100) e t é o tempo. Montante = C + J. Ex.: R$ 100 a 2% ao mês por 3 meses: J = 100 × 2/100 × 3 = R$ 6; M = R$ 106.',
    ana: 'Imagine que todo mês o banco te dá uma "mesada" fixa de 2% do que você guardou. Em 3 meses são 3 mesadas iguais.',
    why: 'No juro simples, o juro de cada mês é sempre calculado sobre o valor do começo, então é sempre igual. Por isso basta multiplicar pelo tempo.',
    al: 'Juro ≠ montante. Juro é só o que foi acrescentado; montante é o total (capital + juro). E taxa e tempo precisam estar no mesmo período (ao mês com meses).' },
  'fracao-soma': { q: ['fracao', 'fracoes', 'fraçao', 'frasao', 'frascao', 'somar fracao', 'soma de fracao', 'somar fracoes', 'subtrair fracao', 'menos fracao', 'mmc', 'denominador', 'denominadores', 'numerador', 'denominador diferente', 'denominador igual', 'mesmo denominador', 'em cima e embaixo', 'de cima', 'de baixo', 'simplificar', 'equivalente', 'fracao equivalente'],
    an: 'Se o número de baixo é igual, some só os de cima: 2/7 + 3/7 = 5/7. Se é diferente, deixe os de baixo iguais primeiro: 1/2 + 1/3 → 3/6 + 2/6 = 5/6.',
    ana: 'O número de baixo diz o tamanho do pedaço da pizza. Só dá para somar pedaços do mesmo tamanho. Se forem diferentes, você corta de novo até ficarem iguais.',
    why: 'Somar 1/2 com 1/3 seria somar pedaços de tamanhos diferentes. Trocando por sextos (3/6 e 2/6), os pedaços ficam iguais e dá para contar.',
    al: 'Nunca some os de baixo: 2/7 + 3/7 = 5/7, e não 5/14. Para achar o denominador comum, procure o primeiro número que aparece na tabuada dos dois (2, 4, 6… e 3, 6… → 6).' },
  'fracao-mult': { q: ['quartos de', 'tercos de', 'terco de', 'quarto de', 'quintos de', 'meio de', 'fracao de', 'multiplicar fracao', 'multiplicacao de fracao', 'vezes fracao', 'fracao vezes', 'fracao de um numero', 'metade de', 'um terco de', 'dois tercos de', 'tres quartos de'],
    an: 'Multiplique em cima com em cima e embaixo com embaixo: 2/3 × 4/5 = 8/15. Fração de um número: 3/4 de 20 = 20 ÷ 4 × 3 = 15.',
    ana: '"De" vira vezes: metade de 1/3 é 1/2 × 1/3 = 1/6, um pedaço ainda menor.',
    why: 'Multiplicar por uma fração é pegar uma parte de uma parte. Por isso os pedaços (os de baixo) se multiplicam.',
    al: 'Na multiplicação não precisa igualar os de baixo. Isso só é na soma e na subtração.' },
  'fracao-div': { q: ['dividir fracoes', 'divisao de fracoes', 'divide fracao', 'divide fracoes', 'inverte', 'inverter a fracao', 'inverte a fracao', 'dividir fracao', 'divisao de fracao', 'fracao dividida', 'dividido por fracao', 'inverso', 'inverter', 'virar a fracao', 'multiplica pelo inverso'],
    an: 'Repita a primeira fração e multiplique pelo inverso da segunda (vire ela de cabeça para baixo): 3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 3/2.',
    ana: 'Dividir por 1/2 é perguntar "quantas metades cabem?". Em 3 inteiros cabem 6 metades, então 3 ÷ 1/2 = 6.',
    why: 'Dividir e multiplicar pelo inverso dão o mesmo resultado, e multiplicar é mais fácil.',
    al: 'Só a SEGUNDA fração vira. A primeira fica igual.' },
  'dec-fracao': { q: ['decimal em fracao', 'fracao em decimal', 'transforma decimal', 'transformar decimal', 'transforma em fracao', 'virar decimal', 'decimal para fracao', 'fracao para decimal', 'fracao decimal', 'decimo', 'decimos', 'centesimo', 'centesimos', 'milesimo', 'casas decimais', 'quantas casas', 'virar fracao', 'transformar decimal', 'zero virgula', '0 virgula', 'reta numerica', 'reta'],
    an: 'Conte as casas depois da vírgula: 1 casa = décimos (÷10), 2 casas = centésimos (÷100), 3 casas = milésimos (÷1000). 0,7 = 7/10; 0,25 = 25/100; 0,125 = 125/1000.',
    ana: 'Na reta de 0 a 1 dividida em 10 pedacinhos, 0,7 é o 7º pedacinho: 7/10.',
    why: 'Cada casa depois da vírgula é 10 vezes menor que a anterior, igual ao dinheiro: 0,10 é 10 centavos de 100.',
    al: 'Número de casas = número de zeros do denominador. 0,45 tem 2 casas → 45/100 (não 45/10).' },
  'dec-ops': { q: ['decimal', 'decimais', 'numero com virgula', 'virgula', 'somar decimal', 'soma com virgula', 'subtrair decimal', 'multiplicar decimal', 'vezes com virgula', 'dividir decimal', 'divisao com virgula', 'conta com virgula', 'dinheiro', 'troco', 'centavos'],
    an: 'Somar e subtrair: coloque vírgula embaixo de vírgula (complete com zeros). Multiplicar: faça sem vírgula e depois conte as casas dos dois números juntas. 0,4 × 0,2 = 0,08 (8 com 2 casas).',
    ana: 'Pense em dinheiro: R$ 2,50 + R$ 1,75 = R$ 4,25. Reais embaixo de reais, centavos embaixo de centavos.',
    why: 'Alinhar a vírgula garante que você soma décimos com décimos e centésimos com centésimos.',
    al: 'Na multiplicação NÃO precisa alinhar a vírgula. Na soma precisa.' },
  volume: { q: ['volume', 'cubo', 'paralelepipedo', 'paralelepipido', 'caixa', 'cm3', 'cm cubico', 'cubico', 'aresta', 'comprimento largura altura', 'quantos cubinhos', 'cubinhos', 'bloco', 'espaco ocupa'],
    an: 'Volume é quanto espaço cabe dentro. Na caixa: comprimento × largura × altura. Caixa 5 × 3 × 2 = 30 cm³. No cubo, as 3 medidas são iguais: aresta × aresta × aresta.',
    ana: 'Imagine encher a caixa de cubinhos de 1 cm. Uma camada no fundo tem comprimento × largura cubinhos; depois você empilha tantas camadas quanto a altura.',
    why: 'Multiplicamos as 3 medidas porque o volume ocupa as 3 direções: frente, lado e altura.',
    al: 'Volume é em cm³ (3 medidas). Área é em cm² (2 medidas). Não esqueça a altura!' },
  capacidade: { q: ['capacidade', 'litro', 'litros', 'mililitro', 'mililitros', 'ml', 'dm3', 'quanto cabe', 'garrafa', 'copo', 'agua', 'liquido', 'converter litro', 'litro em ml', 'ml em litro'],
    an: '1 litro = 1.000 mL. De L para mL: × 1.000. De mL para L: ÷ 1.000. E 1 dm³ = 1 L; 1 cm³ = 1 mL.',
    ana: 'Uma garrafa de 2 litros enche 8 copos de 250 mL, porque 8 × 250 = 2.000 mL = 2 L.',
    why: '"Mili" quer dizer milésima parte: 1 mL é 1 pedacinho de um litro dividido em 1.000.',
    al: '1 L = 1.000 mL (não 100). Cuidado ao converter: 0,5 L = 500 mL.' },
  massa: { q: ['massa', 'peso', 'pesa', 'grama', 'gramas', 'quilo', 'quilos', 'kg', 'quilograma', 'mg', 'miligrama', 'tonelada', 'converter kg', 'kg em g', 'g em kg', 'balanca de cozinha'],
    an: '1 kg = 1.000 g. De kg para g: × 1.000 (3 kg = 3.000 g). De g para kg: ÷ 1.000 (500 g = 0,5 kg). E 1 g = 1.000 mg.',
    ana: 'Um pacote de arroz de 1 kg pesa o mesmo que 1.000 pacotinhos de 1 g.',
    why: '"Quilo" quer dizer mil. Por isso 1 quilograma são mil gramas.',
    al: 'No dia a dia falamos "peso", mas na Matemática o nome é massa. E 1 kg = 1.000 g (não 100).' },
  tempo: { q: ['tempo', 'hora', 'horas', 'minuto', 'minutos', 'segundo', 'segundos', 'dia', 'dias', 'semana', 'relogio', 'que horas', 'duracao', 'quanto tempo', 'comeca', 'termina', 'acaba', 'meia hora', 'hora e meia', '1h30', 'converter hora'],
    an: '1 hora = 60 minutos; 1 minuto = 60 segundos; 1 dia = 24 horas. Para somar tempo, quando os minutos passam de 60, vira mais 1 hora: 2h50 + 20 min = 3h10.',
    ana: 'No relógio, o ponteiro grande dá uma volta inteira em 60 minutos. Cada volta inteira = 1 hora a mais no ponteiro pequeno.',
    why: 'O tempo conta de 60 em 60, e não de 100 em 100. Por isso 1,5 h é 1 h 30 min.',
    al: '1 hora tem 60 minutos, NÃO 100. 1,5 h = 1 h 30 min (não 1 h 50 min).' },
};
P.concepts.forEach(c => { const k = KB[c.id]; if (!k) return; c.q = k.q; c.an = k.an; c.ana = k.ana; c.why = k.why; c.al = k.al; c.close = 'Quer que eu te teste?'; });

/* ---------- resolvedor com passo a passo (frações exatas) ---------- */
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const F = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
const add = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d), sub = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a, b) => F(a.n * b.n, a.d * b.d), div = (a, b) => F(a.n * b.d, a.d * b.n);
const parseNum = (s) => { s = String(s).replace(/\./g, m => m).trim(); if (/^\d+\/\d+$/.test(s)) { const [n, d] = s.split('/').map(Number); return d ? { n, d, frac: true } : null; }
  const m = s.replace('.', ',').match(/^(\d+)(?:,(\d+))?$/); if (!m) return null; const dec = m[2] || ''; return { ...F(Number(m[1] + dec), 10 ** dec.length), dec: dec.length }; };
const terminates = (f) => { let d = f.d; while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; return d === 1; };
const dstr = (f) => { if (!terminates(f)) return null; let k = 0, d = f.d; while (d % 10 !== 0 && d !== 1 && k < 8) { k++; d = f.d; break; }
  const v = f.n / f.d; let s = (Math.round(v * 1e6) / 1e6).toString(); return s.replace('.', ','); };
const fstr = (f) => (f.d === 1 ? String(f.n) : `${f.n}/${f.d}`);
const nstr = (f) => (f.d === 1 ? String(f.n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : (dstr(f) || fstr(f)));
const money = (f) => 'R$ ' + (f.n / f.d).toFixed(2).replace('.', ',');
const lcm = (a, b) => a / gcd(a, b) * b;

function fracSteps(a, op, b) {
  const st = [];
  let r;
  if (op === '+' || op === '-') {
    const sym = op === '+' ? '+' : '−';
    if (a.d === b.d) { st.push(`Os de baixo são iguais (${a.d}): ${op === '+' ? 'some' : 'subtraia'} só os de cima. ${a.n} ${sym} ${b.n} = ${op === '+' ? a.n + b.n : a.n - b.n}.`); r = F(op === '+' ? a.n + b.n : a.n - b.n, a.d); st.push(`O de baixo continua ${a.d}: ${op === '+' ? a.n + b.n : a.n - b.n}/${a.d}.`); }
    else { const m = lcm(a.d, b.d), an = a.n * (m / a.d), bn = b.n * (m / b.d);
      st.push(`Os de baixo são diferentes (${a.d} e ${b.d}). Primeiro número que aparece na tabuada dos dois: ${m}.`);
      st.push(`Troque: ${fstr(a)} = ${an}/${m} e ${fstr(b)} = ${bn}/${m}.`);
      st.push(`Agora ${op === '+' ? 'some' : 'subtraia'} os de cima: ${an} ${sym} ${bn} = ${op === '+' ? an + bn : an - bn} → ${op === '+' ? an + bn : an - bn}/${m}.`);
      r = F(op === '+' ? an + bn : an - bn, m); }
  } else if (op === '*') { st.push(`Em cima × em cima: ${a.n} × ${b.n} = ${a.n * b.n}. Embaixo × embaixo: ${a.d} × ${b.d} = ${a.d * b.d}.`); r = mul(a, b); st.push(`Fica ${a.n * b.n}/${a.d * b.d}.`); }
  else { st.push(`Repita a primeira (${fstr(a)}) e multiplique pelo inverso da segunda: ${fstr(b)} vira ${b.d}/${b.n}.`); st.push(`${fstr(a)} × ${b.d}/${b.n} = ${a.n * b.d}/${a.d * b.n}.`); r = div(a, b); }
  const raw = op === '*' ? a.d * b.d : op === '/' ? a.d * b.n : (a.d === b.d ? a.d : lcm(a.d, b.d));
  if (r.d !== raw && r.n !== 0) st.push(`Simplificando (divida em cima e embaixo pelo mesmo número): ${fstr(r)}.`);
  return { r, st };
}
function solve(raw) {
  let t = ' ' + String(raw).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '') + ' ';
  t = t.replace(/\bmais\b/g, '+').replace(/\bmenos\b/g, '-').replace(/\bvezes\b/g, '*').replace(/dividido por|divido por|dividido/g, '/').replace(/[×]/g, '*').replace(/[÷:]/g, ' ÷ ').replace(/[−–]/g, '-').replace(/\s+/g, ' ');
  const N = '(\\d+(?:[.,]\\d+)?)', FR = '(\\d+\\s*/\\s*\\d+|\\d+(?:[.,]\\d+)?)';
  let m;
  // fração de um número: 3/4 de 20, três quartos de 20, metade de 30
  const NUMW = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9 };
  const DENW = { meio: 2, meios: 2, metade: 2, terco: 3, tercos: 3, quarto: 4, quartos: 4, quinto: 5, quintos: 5, sexto: 6, sextos: 6, setimo: 7, setimos: 7, oitavo: 8, oitavos: 8, decimo: 10, decimos: 10 };
  {
    let fm = t.match(/(\d+)\s*\/\s*(\d+)\s*(?:de|do|da)\s*(?:r\$\s*)?(\d+(?:[.,]\d+)?)/), a, b, n;
    if (fm) { a = +fm[1]; b = +fm[2]; n = parseNum(fm[3]); }
    else if ((fm = t.match(/\b(\d+|um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove)?\s*(meio|meios|metade|terco|tercos|quarto|quartos|quinto|quintos|sexto|sextos|setimo|setimos|oitavo|oitavos|decimo|decimos)\s*(?:de|do|da)\s*(?:r\$\s*)?(\d+(?:[.,]\d+)?)/))) {
      a = fm[1] ? (NUMW[fm[1]] || +fm[1]) : 1; b = DENW[fm[2]]; n = parseNum(fm[3]); }
    if (n && b) { const N0 = F(n.n, n.d), part = div(N0, F(b)), r = mul(part, F(a));
      return { text: `${a}/${b} de ${nstr(N0)} = ${nstr(r)}`, concept: 'fracao-mult', steps: [`Divida ${nstr(N0)} em ${b} partes iguais: ${nstr(N0)} ÷ ${b} = ${nstr(part)}.`, `Pegue ${a} parte(s): ${nstr(part)} × ${a} = ${nstr(r)}.`, `"De" vira vezes: ${a}/${b} × ${nstr(N0)} = ${nstr(r)}.`] }; }
  }
  // equação com x
  if (/=/.test(t) && /\d*\s*x\b/.test(t) && (m = t.match(/(-?\s*\d*[.,]?\d*\s*x(?:\s*[+\-]\s*\d+(?:[.,]\d+)?)?|\d+(?:[.,]\d+)?\s*[+\-]\s*\d*\s*x)\s*=\s*(-?\d+(?:[.,]\d+)?)/))) {
    const lhs = m[1].replace(/\s/g, ''), rhs = parseNum(m[2].replace('-', '')); if (!rhs) return null; const R = m[2].trim().startsWith('-') ? F(-rhs.n, rhs.d) : F(rhs.n, rhs.d);
    let a = F(0), b = F(0);
    for (const term of lhs.match(/[+\-]?[^+\-]+/g)) { const neg = term[0] === '-'; const body = term.replace(/^[+\-]/, '');
      if (body.includes('x')) { const co = body.replace('x', ''); const v = co === '' ? F(1) : parseNum(co); if (!v) return null; a = add(a, neg ? F(-v.n, v.d) : F(v.n, v.d)); }
      else { const v = parseNum(body); if (!v) return null; b = add(b, neg ? F(-v.n, v.d) : F(v.n, v.d)); } }
    if (a.n === 0) return null;
    const st = [], ax = (a.n === 1 && a.d === 1) ? 'x' : `${nstr(a)}x`;
    let right = R;
    if (b.n !== 0) { right = sub(R, b); st.push(b.n > 0 ? `Tire ${nstr(b)} dos dois lados: ${ax} = ${nstr(R)} − ${nstr(b)} = ${nstr(right)}.` : `Some ${nstr(F(-b.n, b.d))} dos dois lados: ${ax} = ${nstr(R)} + ${nstr(F(-b.n, b.d))} = ${nstr(right)}.`); }
    const x = div(right, a);
    if (!(a.n === 1 && a.d === 1)) st.push(`Divida os dois lados por ${nstr(a)}: x = ${nstr(right)} ÷ ${nstr(a)} = ${nstr(x)}.`);
    st.push(`Confira: troque o x por ${nstr(x)} → ${a.n === 1 && a.d === 1 ? '' : nstr(a) + ' × '}${nstr(x)}${b.n ? (b.n > 0 ? ' + ' + nstr(b) : ' − ' + nstr(F(-b.n, b.d))) : ''} = ${nstr(R)} ✓`);
    return { text: `x = ${nstr(x)}`, steps: st, concept: 'equacao' };
  }
  // porcentagem ↔ fração
  if ((m = t.match(/(\d+(?:[.,]\d+)?)\s*(?:%|por cento)\s*(?:em|como|para|vira|=)?\s*(?:uma\s*)?fra/))) {
    const p = parseNum(m[1]); if (p) { const r = F(p.n, p.d * 100); return { text: `${nstr(F(p.n, p.d))}% = ${p.d === 1 ? p.n : nstr(F(p.n, p.d))}/100${r.d !== 100 ? ' = ' + fstr(r) : ''}`, concept: 'centesimal', steps: [`% quer dizer "de cada 100": ${nstr(F(p.n, p.d))}% = ${nstr(F(p.n, p.d))}/100.`, r.d !== 100 ? `Simplificando (divida em cima e embaixo pelo mesmo número): ${fstr(r)}.` : 'Essa fração já está na forma mais simples com 100 embaixo.', `Como decimal: ${dstr(r) || fstr(r)}.`] }; }
  }
  if ((m = t.match(/(\d+)\s*\/\s*(\d+)\s*(?:em|como|para|vira|=)\s*(?:%|porcentagem|por cento)/))) {
    const r = mul(F(+m[1], +m[2]), F(100)); return { text: `${m[1]}/${m[2]} = ${nstr(r)}%`, concept: 'centesimal', steps: [`Para virar porcentagem, deixe 100 embaixo (ou multiplique por 100).`, `${m[1]}/${m[2]} × 100 = ${nstr(r)}.`, `Então ${m[1]}/${m[2]} = ${nstr(r)}%.`] };
  }
  // juros simples
  if (/juro/.test(t) && (m = t.match(/(\d+(?:[.,]\d+)?)\s*%/))) {
    const i = parseNum(m[1]); const nums = [...t.matchAll(/(\d+(?:\.\d{3})*(?:,\d+)?)/g)].map(x => x[1]);
    const tm = t.match(/(\d+)\s*(meses|mes|anos|ano|dias|dia)/); const cm = t.match(/r\$\s*(\d+(?:\.\d{3})*(?:,\d+)?)/) || null;
    const C = cm ? parseNum(cm[1].replace(/\./g, '')) : parseNum((nums.map(s => s.replace(/\./g, '')).filter(s => s !== m[1] && (!tm || s !== tm[1])).sort((x, y) => parseFloat(y) - parseFloat(x))[0]) || '');
    if (i && C && tm) { const T = F(Number(tm[1])), rate = F(i.n, i.d * 100), J = mul(mul(F(C.n, C.d), rate), T), M = add(F(C.n, C.d), J);
      return { text: `Juro = ${money(J)} · Montante = ${money(M)}`, concept: 'juros', steps: [
        `C = capital = ${money(F(C.n, C.d))}; i = taxa = ${nstr(F(i.n, i.d))}% = ${nstr(F(i.n, i.d))}/100; t = tempo = ${tm[1]} ${tm[2]}.`,
        `J = C × i × t = ${nstr(F(C.n, C.d))} × ${nstr(F(i.n, i.d))}/100 × ${tm[1]} = ${money(J)}.`,
        `Montante = capital + juro = ${money(F(C.n, C.d))} + ${money(J)} = ${money(M)}.`,
        'Taxa e tempo precisam estar no mesmo período (ao mês com meses, ao ano com anos).'] }; }
  }
  // aumento / desconto
  if (/(aumento|acrescimo|reajuste|desconto|abatimento|aumentar|descontar)/.test(t) && (m = t.match(/(\d+(?:[.,]\d+)?)\s*%/))) {
    const p = parseNum(m[1]); const others = [...t.matchAll(/(\d+(?:[.,]\d+)?)(?!\s*%)/g)].map(x => x[1]).filter(s => s !== m[1]);
    const base = others.length ? parseNum(others.sort((x, y) => parseFloat(y.replace(',', '.')) - parseFloat(x.replace(',', '.')))[0]) : null;
    if (p && base) { const up = /(aumento|acrescimo|reajuste|aumentar)/.test(t); const fac = up ? add(F(1), F(p.n, p.d * 100)) : sub(F(1), F(p.n, p.d * 100)); const res = mul(F(base.n, base.d), fac), part = mul(F(base.n, base.d), F(p.n, p.d * 100));
      return { text: `Preço final = ${nstr(res)}`, concept: 'fator', steps: [
        `${up ? 'Aumento' : 'Desconto'} de ${nstr(F(p.n, p.d))}%: você paga 100% ${up ? '+' : '−'} ${nstr(F(p.n, p.d))}% = ${nstr(mul(fac, F(100)))}% do preço.`,
        `Fator: ${nstr(mul(fac, F(100)))}% = ${dstr(fac) || fstr(fac)}.`,
        `${nstr(F(base.n, base.d))} × ${dstr(fac) || fstr(fac)} = ${nstr(res)}.`,
        `Outro caminho: ${nstr(F(p.n, p.d))}% de ${nstr(F(base.n, base.d))} = ${nstr(part)}; ${nstr(F(base.n, base.d))} ${up ? '+' : '−'} ${nstr(part)} = ${nstr(res)}.`] }; }
  }
  // porcentagem de um número
  if ((m = t.match(new RegExp(N + '\\s*(?:%|por cento)\\s*(?:de|do|da|sobre|em)?\\s*(?:r\\$\\s*)?' + N)))) {
    const p = parseNum(m[1]), n = parseNum(m[2]); if (p && n) { const r = mul(F(p.n, p.d * 100), F(n.n, n.d)); const st = [`${nstr(F(p.n, p.d))}% = ${nstr(F(p.n, p.d))}/100.`, `${nstr(F(n.n, n.d))} ÷ 100 = ${nstr(F(n.n, n.d * 100))}.`, `${nstr(F(n.n, n.d * 100))} × ${nstr(F(p.n, p.d))} = ${nstr(r)}.`];
      const pv = p.n / p.d; if (pv === 10) st.push(`Atalho: 10% é dividir por 10 → ${nstr(F(n.n, n.d))} ÷ 10 = ${nstr(r)}.`); else if (pv === 50) st.push(`Atalho: 50% é a metade.`); else if (pv === 25) st.push(`Atalho: 25% é dividir por 4.`); else if (pv % 10 === 0 && pv < 100) st.push(`Atalho: 10% de ${nstr(F(n.n, n.d))} = ${nstr(F(n.n, n.d * 10))}; vezes ${pv / 10} = ${nstr(r)}.`);
      return { text: `${nstr(F(p.n, p.d))}% de ${nstr(F(n.n, n.d))} = ${nstr(r)}`, steps: st, concept: 'porcentagem' }; }
  }
  // volume
  if (/(volume|cubo|caixa|paralelep|cm3|cm³|bloco)/.test(t)) {
    const nums = [...t.matchAll(/(\d+(?:[.,]\d+)?)/g)].map(x => parseNum(x[1])).filter(Boolean);
    const un = (t.match(/\b(mm|cm|dm|m)\b/) || [, 'cm'])[1];
    if (/cubo/.test(t) && nums.length === 1) { const a = F(nums[0].n, nums[0].d), V = mul(mul(a, a), a); return { text: `Volume = ${nstr(V)} ${un}³`, concept: 'volume', steps: [`No cubo as 3 medidas são iguais (aresta = ${nstr(a)} ${un}).`, `V = ${nstr(a)} × ${nstr(a)} × ${nstr(a)} = ${nstr(V)} ${un}³.`] }; }
    if (nums.length >= 3) { const [a, b, c] = nums.slice(0, 3).map(v => F(v.n, v.d)); const V = mul(mul(a, b), c); return { text: `Volume = ${nstr(V)} ${un}³`, concept: 'volume', steps: [`V = comprimento × largura × altura.`, `${nstr(a)} × ${nstr(b)} = ${nstr(mul(a, b))} (uma camada).`, `${nstr(mul(a, b))} × ${nstr(c)} = ${nstr(V)} ${un}³.`] }; }
  }
  // conversão de unidades
  const U = { kg: ['m', 1000], g: ['m', 1], grama: ['m', 1], gramas: ['m', 1], mg: ['m', 0.001], quilo: ['m', 1000], quilos: ['m', 1000], tonelada: ['m', 1e6], toneladas: ['m', 1e6],
    l: ['c', 1000], litro: ['c', 1000], litros: ['c', 1000], ml: ['c', 1], mililitro: ['c', 1], mililitros: ['c', 1], dm3: ['c', 1000], cm3: ['c', 1],
    h: ['t', 60], hora: ['t', 60], horas: ['t', 60], min: ['t', 1], minuto: ['t', 1], minutos: ['t', 1], s: ['t', 1 / 60], segundo: ['t', 1 / 60], segundos: ['t', 1 / 60], dia: ['t', 1440], dias: ['t', 1440] };
  const UN = Object.keys(U).sort((x, y) => y.length - x.length).join('|');
  const tt = t.replace(/cm³/g, 'cm3').replace(/dm³/g, 'dm3');
  let cv = tt.match(new RegExp(N + '\\s*(' + UN + ')\\b[^\\d]*?(?:em|para|=|e quantos|sao quantos|quantos|quantas|tem quantos|tem quantas|a)\\s*(' + UN + ')\\b'));
  if (!cv) { const q2 = tt.match(new RegExp('quant[oa]s\\s+(' + UN + ')\\b[^\\d]*?' + N + '\\s*(' + UN + ')\\b')); if (q2) cv = [q2[0], q2[2], q2[3], q2[1]]; }
  if (cv && U[cv[2]] && U[cv[3]] && U[cv[2]][0] === U[cv[3]][0] && cv[2] !== cv[3]) {
    const v = parseNum(cv[1]); const f1 = U[cv[2]][1], f2 = U[cv[3]][1]; const ratio = f1 / f2; const res = mul(F(v.n, v.d), ratio >= 1 ? F(Math.round(ratio)) : F(1, Math.round(1 / ratio)));
    const fam = U[cv[2]][0]; const rule = fam === 'm' ? '1 kg = 1.000 g · 1 g = 1.000 mg' : fam === 'c' ? '1 L = 1.000 mL · 1 dm³ = 1 L · 1 cm³ = 1 mL' : '1 h = 60 min · 1 min = 60 s · 1 dia = 24 h';
    const k = ratio >= 1 ? Math.round(ratio) : Math.round(1 / ratio);
    const u2 = res.n === res.d ? cv[3].replace(/s$/, '') : cv[3];
    return { text: `${nstr(F(v.n, v.d))} ${cv[2]} = ${nstr(res)} ${u2}`, concept: fam === 'm' ? 'massa' : fam === 'c' ? 'capacidade' : 'tempo', steps: [rule + '.', `De ${cv[2]} para ${cv[3]}: ${ratio >= 1 ? '× ' : '÷ '}${nstr(F(k))}.`, `${nstr(F(v.n, v.d))} ${ratio >= 1 ? '×' : '÷'} ${nstr(F(k))} = ${nstr(res)} ${cv[3]}.`] };
  }
  // soma de tempo: 1h30 + 45 min
  if ((m = t.match(/(\d+)\s*h\s*(\d+)?\s*(?:min)?\s*\+\s*(?:(\d+)\s*h)?\s*(\d+)?\s*min/))) {
    const tot = Number(m[1]) * 60 + Number(m[2] || 0) + Number(m[3] || 0) * 60 + Number(m[4] || 0), H = Math.floor(tot / 60), Mi = tot % 60;
    return { text: `${H}h${String(Mi).padStart(2, '0')}`, concept: 'tempo', steps: [`Some horas com horas e minutos com minutos: ${Number(m[1]) + Number(m[3] || 0)} h e ${Number(m[2] || 0) + Number(m[4] || 0)} min.`, Number(m[2] || 0) + Number(m[4] || 0) >= 60 ? `${Number(m[2] || 0) + Number(m[4] || 0)} min passa de 60: vira 1 h e ${(Number(m[2] || 0) + Number(m[4] || 0)) - 60} min.` : 'Os minutos não passaram de 60.', `Resultado: ${H}h${String(Mi).padStart(2, '0')}.`] };
  }
  // conta entre dois números (frações ou decimais)
  const toDec = /(decimal|virgula|vira)/.test(t) && /\/\s*(10|100|1000)\b/.test(t);
  if (!toDec && (m = t.match(new RegExp(FR + '\\s*([+\\-*x÷/])\\s*' + FR)))) {
    let [, A, op, B] = m; if (op === 'x') op = '*'; if (op === '÷') op = '/';
    // "3/4" sozinho é fração, não divisão: só trate / como divisão se houver espaços ou ÷
    if (op === '/' && !/\s\/\s|÷/.test(m[0]) && !/\//.test(A) && !/\//.test(B)) return null;
    const a = parseNum(A.replace(/\s/g, '')), b = parseNum(B.replace(/\s/g, '')); if (!a || !b) return null;
    const isFr = a.frac || b.frac;
    if (isFr) { const { r, st } = fracSteps(F(a.n, a.d), op, F(b.n, b.d)); return { text: `${fstr(F(a.n, a.d))} ${op === '*' ? '×' : op === '/' ? '÷' : op === '-' ? '−' : '+'} ${fstr(F(b.n, b.d))} = ${fstr(r)}${r.d !== 1 && dstr(r) ? ` (= ${dstr(r)})` : ''}`, steps: st, concept: op === '*' ? 'fracao-mult' : op === '/' ? 'fracao-div' : 'fracao-soma' }; }
    if (!(a.dec || b.dec)) { if (op === '/' && b.n === 0) return null; const r = op === '+' ? add(a, b) : op === '-' ? sub(a, b) : op === '*' ? mul(a, b) : div(a, b); return { text: `${A} ${op === '*' ? '×' : op === '/' ? '÷' : op} ${B} = ${nstr(r)}${r.d !== 1 ? ` (${fstr(r)})` : ''}`, steps: [], concept: r.d !== 1 ? 'fracao-div' : null }; }
    const r = op === '+' ? add(a, b) : op === '-' ? sub(a, b) : op === '*' ? mul(a, b) : (b.n ? div(a, b) : null); if (!r) return null;
    const st = op === '+' || op === '-' ? [`Coloque vírgula embaixo de vírgula (complete com zeros se precisar).`, `${op === '+' ? 'Some' : 'Subtraia'} como números inteiros e desça a vírgula no mesmo lugar.`, `Resultado: ${nstr(r)}.`]
      : op === '*' ? [`Faça sem vírgula: ${A.replace(/[.,]/, '').replace(/^0+(?=\d)/, '')} × ${B.replace(/[.,]/, '').replace(/^0+(?=\d)/, '')}.`, `Conte as casas depois da vírgula dos dois números: ${(a.dec || 0)} + ${(b.dec || 0)} = ${(a.dec || 0) + (b.dec || 0)}.`, `Coloque a vírgula com ${(a.dec || 0) + (b.dec || 0)} casa(s): ${nstr(r)}.`]
      : [`Multiplique os dois números por 10, 100… até o de baixo ficar sem vírgula (o resultado não muda).`, `Divida normalmente: ${nstr(r)}.`];
    return { text: `${A} ${op === '*' ? '×' : op === '/' ? '÷' : op === '-' ? '−' : '+'} ${B} = ${nstr(r)}`, steps: st, concept: 'dec-ops' };
  }
  // decimal ↔ fração decimal
  if ((m = t.match(/(\d+,\d+)\s*(?:em|para|vira|como|=|e)?\s*fra/)) || (m = t.match(/fra\w*\s*(?:de|do)?\s*(\d+,\d+)/))) {
    const s = m[1], dec = s.split(',')[1].length, n = Number(s.replace(',', '')), d = 10 ** dec, red = F(n, d);
    return { text: `${s} = ${n}/${d}`, concept: 'dec-fracao', steps: [`${s} tem ${dec} casa(s) depois da vírgula → denominador ${d} (${dec} zero${dec > 1 ? 's' : ''}).`, `Tire a vírgula e coloque sobre ${d}: ${n}/${d}.`, red.d !== d ? `Simplificada, fica ${fstr(red)} (mas a fração DECIMAL é ${n}/${d}).` : 'Essa já é a fração decimal.'] };
  }
  if ((m = t.match(/(\d+)\s*\/\s*(10|100|1000)\b/)) && /(decimal|virgula|numero decimal|vira|em decimal)/.test(t)) {
    const n = Number(m[1]), d = Number(m[2]); const r = F(n, d);
    return { text: `${n}/${d} = ${dstr(r)}`, concept: 'dec-fracao', steps: [`O de baixo é ${d}: ${String(d).length - 1} casa(s) depois da vírgula.`, `${n} com ${String(d).length - 1} casa(s) = ${dstr(r)}.`] };
  }
  return null;
}
P.solve = solve;
P.tutorNeg = [/\bcapital (do|da|dos|das) (?!r\b)[a-z]{3,}/, /\bcapital de (?!r\b)(?!\d)[a-z]{4,}/];
P._kbTest = { solve, F };
P.tutorKB = true;
P.tutorHint = 'Você também pode escrever uma conta, como 3/4 + 1/6, 20% de 50, 3x + 5 = 20, 2,5 kg em g ou juros de R$ 200 a 2% ao mês por 3 meses.';
})();
