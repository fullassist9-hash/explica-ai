/* CADERNO: Inglês — Recuperação Final (percurso "Missão Camisa 10", tutor Xará)
   Content Pack ing-recuperacao-final-v1 · mesmo motor do EXPLICA AI (core.js / app.js / tutor.js).
   ESCOPO: lista oficial de conteúdos da escola (6. Let's play together! · 7. Unit Goodbye).
   EXEMPLOS E EXERCÍCIOS: autorais do EXPLICA AI. NÃO são do livro (páginas do livro não recebidas).
   Privacidade: sem escola, turma, horário ou agenda no bundle. A data da prova é digitada no aparelho (estado local). */
(() => {
'use strict';
const { $, $$, h, shuffle, fx, say, sayBtn, toast, esc } = EA;
const ID = 'ing-recuperacao-final-v1';
const R = '#/c/' + ID + '/';
const ST = () => EA.state();
const en = (t, cls = '') => sayBtn(t, cls, 'en');

/* ---------------- tópicos (cada um aponta para itens oficiais da lista) ---------------- */
const TOPICS = {
  plans:  { name: 'Going to · planos', sub: 'am/is/are + going to + verbo', ico: '🗓️', c: 'var(--color-brand-primary)', bg: 'var(--learn-clima-bg)', route: 'planos', acts: ['act_b_plans', 'act_sort'],
            official: ['Going to', 'Not going to', 'Are you going to...?', 'What are you going to do?', 'Yes, I (he/she) am (is) / No, I (he/she) am (is) not'] },
  sports: { name: 'Sports · convites · advérbios', sub: 'Activities, inviting, -ly', ico: '⚽', c: 'var(--learn-vegetacao)', bg: 'var(--learn-vegetacao-bg)', route: 'esportes', acts: ['act_adv'],
            official: ['Review 3: Our World (Unit 5 and 6)', 'Activities and sports', 'Inviting people for sports', 'Adverbs of manner'] },
  city:   { name: 'City · coisas · materiais', sub: 'Places, directions, made of', ico: '🏙️', c: 'var(--learn-relevo)', bg: 'var(--learn-relevo-bg)', route: 'cidade', acts: ['act_dir', 'act_city'],
            official: ['Places in city', 'Everyday things', 'Materials', 'Giving Directions'] },
  likes:  { name: 'Like · love · hate', sub: 'Preferências: verbo + -ing', ico: '❤️', c: 'var(--learn-zm)', bg: 'var(--learn-zm-bg)', route: 'gostos', acts: ['act_b_likes'],
            official: ['I (Like, Love, Hate, Don\'t like) + going to', 'What do you like doing?', 'I like...', 'Do you like...?', 'Yes, I do / No, I don\'t'] },
  whose:  { name: 'This · Whose · Mine', sub: 'Demonstrativos e posse', ico: '🎒', c: 'var(--learn-st)', bg: 'var(--learn-st-bg)', route: 'posse', acts: ['act_b_whose', 'act_scene'],
            official: ['Demonstratives', 'Whose', 'Possessive Pronouns'] },
};
const BADGES = [
  { id: 'plan', t: '🗓️ Craque do going to', test: m => m.plans >= 80 },
  { id: 'pref', t: '❤️ Plano × preferência', test: (m, S) => !!S.acts.act_sort && ['li6', 'li7'].every(id => S.correct[id]) },
  { id: 'city', t: '🏙️ Guia da cidade', test: m => m.city >= 80 },
  { id: 'mine', t: '🎒 Dono da bola (mine!)', test: m => m.whose >= 80 },
  { id: 'c10', t: '🔟 Camisa 10 do Inglês', test: m => m.all >= 90 },
];
/* tipos de erro: a alternativa escolhida pode indicar um erro pedagógico (só quando a alternativa é inequívoca) */
const ERR = {
  be: { n: 'am / is / are trocado', fix: 'I → am · he/she/it → is · you/we/they → are.' },
  nobe: { n: 'Faltou am/is/are', fix: 'Going to precisa de am/is/are antes: I AM going to…' },
  ing: { n: 'Verbo com -ing depois de going to', fix: 'Depois de going to vem o verbo puro: going to PLAY (não playing).' },
  plan: { n: 'Plano × preferência', fix: 'am/is/are + going to + verbo = plano. like/love/hate + atividade = do que você gosta.' },
  doq: { n: 'Resposta curta errada', fix: 'Pergunta com DO → Yes, I do / No, I don\'t. Pergunta com ARE/IS → Yes, I am / he is.' },
  wh: { n: 'Respondeu sim/não a uma pergunta com What', fix: 'What pede uma informação: "What are you going to do?" → "I\'m going to…".' },
  well: { n: 'good × well', fix: 'Advérbio de good é WELL: She plays well.' },
  ly: { n: 'Advérbio sem -ly', fix: 'Como a pessoa faz? quick → quickly, slow → slowly, careful → carefully.' },
  mine: { n: 'my × mine', fix: 'my/your/her vêm antes do nome (my ball). mine/yours/hers ficam sozinhos (it\'s mine).' },
  whose: { n: 'Whose × Who', fix: 'Whose = de quem? · Who = quem?' },
  demo: { n: 'this / that / these / those', fix: 'Perto: this (1) · these (vários). Longe: that (1) · those (vários).' },
};

/* ---------------- banco de perguntas (autorais; escopo = lista oficial) ---------------- */
const Q = [
  // plans — be going to
  { id: 'pl1', t: 'plans', p: 'Complete: “I ___ going to play football tomorrow.”', say: 'I am going to play football tomorrow.', o: ['am', 'is', 'are', 'do'], e: { is: 'be', are: 'be' }, h: 'Quem é o sujeito? <b>I</b>. Com I usamos…', r: ['I → AM: I am going to play.', 'Plano para o futuro = am/is/are + going to + verbo.'] },
  { id: 'pl2', t: 'plans', p: 'Complete: “She ___ going to watch the game tonight.”', say: 'She is going to watch the game tonight.', o: ['is', 'am', 'are', 'does'], e: { am: 'be', are: 'be' }, h: 'He, she e it usam o mesmo verbo.', r: ['she → IS: She is going to watch.'] },
  { id: 'pl3', t: 'plans', p: 'Complete: “They ___ going to visit their grandma.”', say: 'They are going to visit their grandma.', o: ['are', 'is', 'am', 'do'], e: { is: 'be', am: 'be' }, h: 'They = eles (vários).', r: ['you / we / they → ARE.'] },
  { id: 'pl4', t: 'plans', p: 'Qual é a frase NEGATIVA correta?', o: ['He is not going to swim.', 'He not going to swim.', 'He is going not to swim.', 'He don\'t going to swim.'], e: { 'He not going to swim.': 'nobe' }, h: 'O <b>not</b> fica logo depois de am/is/are.', r: ['Negativa: he IS NOT going to swim.', 'Também pode: He isn\'t going to swim.'] },
  { id: 'pl5', t: 'plans', p: 'Qual é a PERGUNTA correta?', o: ['Are you going to play tennis?', 'You are going to play tennis?', 'Do you going to play tennis?', 'Are you go to play tennis?'], h: 'Na pergunta, am/is/are vai para o começo.', r: ['Pergunta: ARE you going to play…?', 'am/is/are troca de lugar com o sujeito.'] },
  { id: 'pl6', t: 'plans', p: '“Is she going to run?” Resposta curta AFIRMATIVA:', say: 'Is she going to run?', o: ['Yes, she is.', 'Yes, she does.', 'Yes, she going.', 'Yes, she are.'], e: { 'Yes, she does.': 'doq', 'Yes, she are.': 'be' }, h: 'A pergunta começou com <b>Is</b>. A resposta usa o mesmo verbo.', r: ['Is she…? → Yes, she IS. / No, she is not.'] },
  { id: 'pl7', t: 'plans', p: '“Are you going to study tonight?” Resposta curta NEGATIVA:', say: 'Are you going to study tonight?', o: ['No, I am not.', 'No, I don\'t.', 'No, I not.', 'No, I is not.'], e: { 'No, I don\'t.': 'doq', 'No, I is not.': 'be' }, h: 'Responda sobre você: I + am.', r: ['Are you…? → Yes, I am. / No, I am not (No, I\'m not).'] },
  { id: 'pl8', t: 'plans', p: '“What are you going to do on Saturday?” Melhor resposta:', say: 'What are you going to do on Saturday?', o: ['I am going to play football.', 'Yes, I am.', 'I like football.', 'I am play football.'], e: { 'Yes, I am.': 'wh', 'I like football.': 'plan' }, h: '<b>What</b> pede uma informação, não sim ou não.', r: ['What…? → diga O QUE vai fazer: I\'m going to play football.'] },
  { id: 'pl9', t: 'plans', p: 'Qual frase fala de um PLANO?', o: ['I am going to play video games tonight.', 'I like playing video games.', 'I love video games.', 'I hate losing games.'], e: { 'I like playing video games.': 'plan' }, h: 'Plano tem am/is/are + going to + verbo.', r: ['Plano: I AM GOING TO play.', 'like / love / hate falam do que você gosta.'] },
  { id: 'pl10', t: 'plans', p: 'Complete: “He is going to ___ the match.”', say: 'He is going to watch the match.', o: ['watch', 'watching', 'watches', 'watched'], e: { watching: 'ing' }, h: 'Depois de going to, o verbo fica sem nada: sem -ing, sem -s.', r: ['going to + verbo puro: going to WATCH.'] },
  { id: 'pl11', t: 'plans', p: 'Complete: “We ___ going to go to the beach. It\'s raining!” (negativa)', say: 'We are not going to go to the beach. It\'s raining!', o: ['are not', 'is not', 'don\'t', 'not'], e: { 'is not': 'be', not: 'nobe' }, h: 'We usa are. Depois vem o not.', r: ['We ARE NOT going to go… (We aren\'t going to go…).'] },
  // sports — activities, inviting, adverbs
  { id: 'sp1', t: 'sports', p: '“Swimming” é…', say: 'swimming', o: ['natação', 'corrida', 'ciclismo', 'skate'], r: ['swimming = natação', 'running = corrida · cycling = ciclismo'] },
  { id: 'sp2', t: 'sports', p: '“Volleyball” é…', say: 'volleyball', o: ['vôlei', 'basquete', 'handebol', 'futebol'], r: ['volleyball = vôlei', 'basketball = basquete'] },
  { id: 'sp3', t: 'sports', p: 'Como CONVIDAR um amigo para jogar?', o: ['Let\'s play basketball!', 'I played basketball.', 'Basketball is a ball.', 'I am basketball.'], h: 'Convite começa com <b>Let\'s</b>… ou <b>Do you want to</b>…?', r: ['Convite: Let\'s play…! / Do you want to play…?'] },
  { id: 'sp4', t: 'sports', p: '“Do you want to play football with me?” Para ACEITAR:', say: 'Do you want to play football with me?', o: ['Sure! Good idea.', 'No, I am football.', 'Yes, I do football.', 'I is OK.'], r: ['Aceitar: Sure! / Good idea! / OK, let\'s go!', 'Recusar com educação: Sorry, I can\'t.'] },
  { id: 'sp5', t: 'sports', p: '“Let\'s go skateboarding!” Para RECUSAR com educação:', say: 'Let\'s go skateboarding!', o: ['Sorry, I can\'t. I\'m busy.', 'Yes, let\'s go!', 'Good idea!', 'Sure!'], r: ['Recusar: Sorry, I can\'t.', 'As outras opções aceitam o convite.'] },
  { id: 'sp6', t: 'sports', p: 'Complete: “He runs very ___.” (quick)', say: 'He runs very quickly.', o: ['quickly', 'quick', 'quickness', 'quicks'], e: { quick: 'ly' }, h: 'Como ele corre? Advérbio de modo costuma terminar em <b>-ly</b>.', r: ['quick → quickly', 'Advérbio de modo responde: COMO?'] },
  { id: 'sp7', t: 'sports', p: 'Complete: “She plays football very ___.” (good)', say: 'She plays football very well.', o: ['well', 'good', 'goodly', 'goods'], e: { good: 'well', goodly: 'well' }, h: 'good é especial: o advérbio dele é outra palavra.', r: ['good → WELL (irregular).', 'She is a good player. She plays well.'] },
  { id: 'sp8', t: 'sports', p: 'Advérbio de modo (adverb of manner) responde à pergunta…', o: ['Como? (How?)', 'Onde? (Where?)', 'Quando? (When?)', 'De quem? (Whose?)'], r: ['Adverb of manner = COMO a ação acontece.', 'slowly, quickly, carefully, well'] },
  { id: 'sp9', t: 'sports', p: 'Complete: “Ride your bike ___.” (careful)', say: 'Ride your bike carefully.', o: ['carefully', 'careful', 'carefuly', 'care'], e: { careful: 'ly' }, h: 'careful + ly. Cuidado: são dois L.', r: ['careful → carefully'] },
  { id: 'sp10', t: 'sports', p: 'Complete: “The turtle walks ___.” (slow)', say: 'The turtle walks slowly.', o: ['slowly', 'slow', 'slowing', 'slows'], e: { slow: 'ly' }, r: ['slow → slowly'] },
  // city — places, everyday things, materials, directions
  { id: 'ci1', t: 'city', p: '“Library” significa…', say: 'library', o: ['biblioteca', 'livraria', 'laboratório', 'loja'], h: 'Cuidado: parece “livraria”, mas não é.', r: ['library = biblioteca (pegar livros emprestados)', 'livraria = bookstore'] },
  { id: 'ci2', t: 'city', p: '“Where can you buy bread?”', say: 'Where can you buy bread?', o: ['At the bakery.', 'At the library.', 'At the bank.', 'At the hospital.'], r: ['bakery = padaria'] },
  { id: 'ci3', t: 'city', p: '“Where can you send a letter?”', say: 'Where can you send a letter?', o: ['At the post office.', 'At the cinema.', 'At the park.', 'At the school.'], r: ['post office = correio'] },
  { id: 'ci4', t: 'city', p: '“Umbrella” é…', say: 'umbrella', o: ['guarda-chuva', 'carteira', 'chave', 'relógio'], r: ['umbrella = guarda-chuva', 'wallet = carteira · key = chave · watch = relógio'] },
  { id: 'ci5', t: 'city', p: '“This chair is made of ___.” (madeira)', say: 'This chair is made of wood.', o: ['wood', 'glass', 'metal', 'paper'], r: ['wood = madeira', 'made of = feito de'] },
  { id: 'ci6', t: 'city', p: 'Material “glass” é…', say: 'glass', o: ['vidro', 'madeira', 'papel', 'plástico'], r: ['glass = vidro (a window is made of glass)'] },
  { id: 'ci7', t: 'city', p: '“Turn left” significa…', say: 'Turn left.', o: ['Vire à esquerda.', 'Vire à direita.', 'Siga em frente.', 'Atravesse a rua.'], r: ['turn left = vire à esquerda', 'turn right = vire à direita · go straight = siga em frente'] },
  { id: 'ci8', t: 'city', img: 'img/en-mapa-cidade.svg', p: 'Use o mapa. Você está na estrela, olhando para cima. “Go straight. It\'s on your left.” Onde você chega primeiro?', say: 'Go straight. It\'s on your left.', o: ['Bank', 'Supermarket', 'Hospital', 'Cinema'], h: 'Olhando para cima, sua mão esquerda aponta para o lado do Bank.', r: ['on your left = à sua esquerda', 'Primeiro prédio à esquerda: Bank.'] },
  { id: 'ci9', t: 'city', img: 'img/en-mapa-cidade.svg', p: 'Use o mapa. Você está na estrela, olhando para cima. “Go straight. Cross Main Street. It\'s on your right.”', say: 'Go straight. Cross Main Street. It\'s on your right.', o: ['Hospital', 'Supermarket', 'School', 'Bank'], h: '<b>Cross</b> = atravessar. Depois da Main Street, olhe à direita.', r: ['cross = atravessar', 'Depois da Main Street, à direita: Hospital.'] },
  { id: 'ci10', t: 'city', img: 'img/en-mapa-cidade.svg', p: 'Use o mapa. Você está na estrela, olhando para cima. “Go straight to Main Street. Turn right. It\'s on your left, at the end.”', say: 'Go straight to Main Street. Turn right. It\'s on your left, at the end.', o: ['Library', 'Cinema', 'Park', 'Post office'], h: 'Virando à direita, você olha para o lado do Cinema. Sua esquerda fica para cima no mapa.', r: ['Turn right na Main Street → sua esquerda é o lado de cima.', 'No fim, à esquerda: Library.'] },
  { id: 'ci11', t: 'city', img: 'img/en-mapa-cidade.svg', p: 'Use o mapa. O que fica <b>next to</b> (ao lado de) the school?', say: 'What is next to the school?', o: ['Park', 'Cinema', 'Library', 'Post office'], h: 'Procure o prédio grudado na School, do mesmo lado da rua.', r: ['next to = ao lado de', 'The park is next to the school.'] },
  // likes — preferences
  { id: 'li1', t: 'likes', p: 'Complete: “I love ___.” (swim)', say: 'I love swimming.', o: ['swimming', 'swim', 'swims', 'to swimming'], h: 'Para falar da atividade de que você gosta, use o verbo com <b>-ing</b>.', r: ['love + atividade com -ing: I love swimming.'] },
  { id: 'li2', t: 'likes', p: '“What do you like doing?” Melhor resposta:', say: 'What do you like doing?', o: ['I like playing football.', 'Yes, I do.', 'I am going to play football.', 'I like.'], e: { 'Yes, I do.': 'wh', 'I am going to play football.': 'plan' }, h: 'A pergunta é sobre o que você GOSTA de fazer.', r: ['What do you like doing? → I like + atividade (-ing).'] },
  { id: 'li3', t: 'likes', p: '“Do you like running?” Resposta curta AFIRMATIVA:', say: 'Do you like running?', o: ['Yes, I do.', 'Yes, I am.', 'Yes, I like.', 'Yes, I running.'], e: { 'Yes, I am.': 'doq' }, h: 'A pergunta começou com <b>Do</b>.', r: ['Do you like…? → Yes, I DO. / No, I DON\'T.'] },
  { id: 'li4', t: 'likes', p: '“Do you like dancing?” Resposta curta NEGATIVA:', say: 'Do you like dancing?', o: ['No, I don\'t.', 'No, I am not.', 'No, I not.', 'No, I doesn\'t.'], e: { 'No, I am not.': 'doq' }, h: 'Pergunta com Do → resposta com do / don\'t.', r: ['No, I don\'t (do not).'] },
  { id: 'li5', t: 'likes', p: 'Complete: “I ___ like getting up early.” (não gosto)', say: 'I don\'t like getting up early.', o: ['don\'t', 'am not', 'not', 'doesn\'t'], h: 'Com I, o “não” de like é don\'t.', r: ['I don\'t like = eu não gosto'] },
  { id: 'li6', t: 'likes', p: '“I like going to the park.” Essa frase…', say: 'I like going to the park.', o: ['Está certa: “going to the park” é a atividade de que eu gosto.', 'Está errada: é futuro com going to.', 'Está errada: like nunca vem com going.', 'Quer dizer que eu vou ao parque amanhã.'], e: { 'Está errada: é futuro com going to.': 'plan', 'Quer dizer que eu vou ao parque amanhã.': 'plan' }, h: 'O verbo principal é <b>like</b>. O que é que eu gosto de fazer?', r: ['Certa! Gosto de IR ao parque. “going to the park” é a atividade.', 'Não é futuro: não tem am/is/are antes de going.'] },
  { id: 'li7', t: 'likes', p: '“I am going to play football.” quer dizer…', say: 'I am going to play football.', o: ['Vou jogar futebol (plano).', 'Eu gosto de jogar futebol.', 'Eu jogo futebol todo dia.', 'Eu odeio futebol.'], e: { 'Eu gosto de jogar futebol.': 'plan' }, h: 'Tem am + going to + verbo?', r: ['am + going to + play = PLANO: vou jogar.'] },
  { id: 'li8', t: 'likes', p: 'Do mais forte para o mais fraco:', o: ['love → like → don\'t like → hate', 'like → love → hate → don\'t like', 'hate → love → like → don\'t like', 'don\'t like → like → hate → love'], r: ['😍 love → 🙂 like → 🙁 don\'t like → 😖 hate'] },
  { id: 'li9', t: 'likes', p: 'Qual frase fala de PREFERÊNCIA (do que a pessoa gosta ou não)?', o: ['I hate losing.', 'I am going to lose.', 'I am not going to play.', 'Are you going to play?'], e: { 'I am going to lose.': 'plan' }, r: ['like / love / hate / don\'t like = preferência.', 'am/is/are + going to = plano.'] },
  // whose — demonstratives, whose, possessive pronouns
  { id: 'wh1', t: 'whose', p: '“___ ball is mine.” (perto de mim, 1 bola)', say: 'This ball is mine.', o: ['This', 'These', 'Those', 'They'], e: { These: 'demo', Those: 'demo' }, h: 'Perto + uma coisa só.', r: ['THIS = isto/este (perto, 1)'] },
  { id: 'wh2', t: 'whose', p: '“Look at ___ birds in the sky!” (longe, vários)', say: 'Look at those birds in the sky!', o: ['those', 'this', 'these', 'that'], e: { this: 'demo', these: 'demo', that: 'demo' }, h: 'Longe + várias coisas.', r: ['THOSE = aqueles (longe, vários)'] },
  { id: 'wh3', t: 'whose', p: '“___ are my new shoes.” (perto, vários)', say: 'These are my new shoes.', o: ['These', 'This', 'That', 'Those'], e: { This: 'demo', That: 'demo', Those: 'demo' }, r: ['THESE = estes (perto, vários)'] },
  { id: 'wh4', t: 'whose', p: '“Whose” pergunta…', say: 'whose', o: ['De quem é?', 'Quem é?', 'Onde está?', 'Qual é?'], e: { 'Quem é?': 'whose' }, r: ['WHOSE = de quem', 'WHO = quem'] },
  { id: 'wh5', t: 'whose', p: '“Whose cap is this?” Melhor resposta:', say: 'Whose cap is this?', o: ['It\'s Pedro\'s.', 'It\'s a cap.', 'Yes, it is.', 'Pedro is.'], h: 'A pergunta quer saber o DONO.', r: ['Whose…? → It\'s Pedro\'s. / It\'s mine.', '\'s mostra o dono: Pedro\'s cap = o boné do Pedro.'] },
  { id: 'wh6', t: 'whose', p: 'Complete: “This T-shirt is ___.” (é minha)', say: 'This T-shirt is mine.', o: ['mine', 'my', 'me', 'I'], e: { my: 'mine' }, h: 'A palavra fica sozinha no fim, sem nome depois.', r: ['sozinho → MINE', 'my vem antes do nome: my T-shirt'] },
  { id: 'wh7', t: 'whose', p: 'Complete: “This is her bag. The bag is ___.”', say: 'This is her bag. The bag is hers.', o: ['hers', 'her', 'she', 'his'], e: { her: 'mine' }, r: ['her bag → the bag is HERS'] },
  { id: 'wh8', t: 'whose', p: 'Complete: “That is our ball. It\'s ___.”', say: 'That is our ball. It\'s ours.', o: ['ours', 'our', 'us', 'theirs'], e: { our: 'mine' }, r: ['our ball → it\'s OURS'] },
  { id: 'wh9', t: 'whose', p: 'Complete: “These boots are Ana and Leo\'s. They are ___.”', say: 'These boots are Ana and Leo\'s. They are theirs.', o: ['theirs', 'their', 'them', 'ours'], e: { their: 'mine' }, h: 'Ana e Leo = eles.', r: ['their boots → they are THEIRS'] },
  { id: 'wh10', t: 'whose', p: 'Complete: “Is this your pen?” “Yes, it\'s ___.”', say: 'Is this your pen? Yes, it\'s mine.', o: ['mine', 'yours', 'my', 'me'], e: { my: 'mine' }, h: 'Quem responde está falando de si mesmo.', r: ['Respondendo sobre mim: it\'s MINE.'] },
];
const QC = { pl1: 'going-to', pl2: 'going-to', pl3: 'going-to', pl4: 'going-neg', pl5: 'going-q', pl6: 'going-q', pl7: 'going-q', pl8: 'going-what', pl9: 'plan-pref', pl10: 'going-to', pl11: 'going-neg',
  sp1: 'sports', sp2: 'sports', sp3: 'inviting', sp4: 'inviting', sp5: 'inviting', sp6: 'adverbs', sp7: 'adverbs', sp8: 'adverbs', sp9: 'adverbs', sp10: 'adverbs',
  ci1: 'places', ci2: 'places', ci3: 'places', ci4: 'things', ci5: 'materials', ci6: 'materials', ci7: 'directions', ci8: 'directions', ci9: 'directions', ci10: 'directions', ci11: 'directions',
  li1: 'like-ing', li2: 'like-what', li3: 'like-do', li4: 'like-do', li5: 'like-ing', li6: 'plan-pref', li7: 'plan-pref', li8: 'like-ing', li9: 'plan-pref',
  wh1: 'demonstratives', wh2: 'demonstratives', wh3: 'demonstratives', wh4: 'whose', wh5: 'whose', wh6: 'possessive', wh7: 'possessive', wh8: 'possessive', wh9: 'possessive', wh10: 'possessive' };
Q.forEach(q => { q.c = QC[q.id]; });

/* conceitos do tutor local (s = curta, d = completa). Tudo autoral; escopo pela lista oficial. */
const CONCEPTS = [
  { id: 'going-to', t: 'plans', n: 'Be going to (planos)', a: ['going to', 'futuro', 'plano', 'planos', 'vou', 'am going', 'is going', 'are going'],
    s: 'Para falar de um plano: am/is/are + going to + verbo. Ex.: I am going to play.', d: 'Be going to expressa planos e intenções: sujeito + am/is/are + going to + verbo na forma base (sem -ing, sem -s).',
    ex: 'I am going to play football on Saturday. She is going to watch the game.', sum: 'Plano = am/is/are + going to + verbo.', vis: { route: 'planos', label: 'Ver a aula de going to' },
    m: [{ k: ['playing', 'ing'], r: 'Depois de going to o verbo fica puro: going to play, não going to playing.' }] },
  { id: 'going-neg', t: 'plans', n: 'Not going to', a: ['not going to', 'negativa', 'nao vou', 'isnt going', 'arent going'],
    s: 'Negativa: coloque not depois de am/is/are. Ex.: He is not going to swim.', d: 'A negativa de be going to é am/is/are + not + going to + verbo. Formas curtas: isn\'t, aren\'t, I\'m not.',
    ex: 'We are not going to play today. It\'s raining.', sum: 'am/is/are + NOT + going to.' },
  { id: 'going-q', t: 'plans', n: 'Are you going to…?', a: ['pergunta', 'are you going', 'is she going', 'yes i am', 'no i am not', 'resposta curta'],
    s: 'Na pergunta, am/is/are vai para o começo: Are you going to run? Resposta: Yes, I am. / No, I am not.', d: 'Perguntas de sim/não com going to invertem am/is/are e sujeito. A resposta curta repete o mesmo verbo: Yes, she is. / No, he is not.',
    ex: 'Is he going to play? — Yes, he is.', sum: 'Are you…? → Yes, I am / No, I am not.' },
  { id: 'going-what', t: 'plans', n: 'What are you going to do?', a: ['what are you going to do', 'what', 'o que voce vai fazer'],
    s: 'What pede uma informação. Responda o plano: I am going to…', d: 'Perguntas com What não se respondem com sim ou não; a resposta traz o plano completo.',
    ex: 'What are you going to do tonight? — I am going to study English.', sum: 'What…? → I\'m going to + verbo.' },
  { id: 'plan-pref', t: 'likes', n: 'Plano × preferência', a: ['like going to', 'diferenca', 'plano ou preferencia', 'like going'],
    s: 'Plano: I am going to play. Preferência: I like playing. “I like going to the park” também está certo: going to the park é a atividade de que você gosta.',
    d: 'Não confunda be going to (plano: am/is/are + going to + verbo) com like/love/hate + atividade (preferência). Em “I like going to the park”, o verbo principal é like e “going to the park” é a atividade; não há am/is/are, então não é futuro.',
    ex: 'I am going to swim. (plano) · I love swimming. (gosto) · I like going to the beach. (gosto de ir à praia)', sum: 'am/is/are + going to = plano · like + atividade = gosto.', vis: { route: 'gostos', label: 'Jogo: plano ou preferência?' },
    m: [{ k: ['errado', 'errada'], r: '“I like going to the park” está certo: o que eu gosto de fazer é ir ao parque.' }] },
  { id: 'like-ing', t: 'likes', n: 'Like / love / hate + -ing', a: ['like', 'love', 'hate', 'dont like', 'gosto', 'odeio', 'adoro'],
    s: 'Para falar do que você gosta de fazer: like / love / hate / don\'t like + verbo com -ing. Ex.: I love swimming.', d: 'Com atividades, o padrão estudado é like/love/hate/don\'t like + verbo com -ing (I like playing). Em inglês também existe like + to + verbo em alguns contextos, mas aqui o foco é a forma com -ing.',
    ex: 'I like playing football. I don\'t like running. I hate getting up early.', sum: 'love > like > don\'t like > hate (+ -ing).' },
  { id: 'like-what', t: 'likes', n: 'What do you like doing?', a: ['what do you like doing', 'o que voce gosta de fazer'],
    s: 'Pergunta o que a pessoa gosta de fazer. Resposta: I like + atividade com -ing.', d: 'What do you like doing? pede uma atividade: I like reading. I love playing video games.', ex: 'What do you like doing? — I like playing football.', sum: 'I like + -ing.' },
  { id: 'like-do', t: 'likes', n: 'Do you like…? Yes, I do / No, I don\'t', a: ['do you like', 'yes i do', 'no i dont'],
    s: 'Pergunta com Do → resposta com do: Yes, I do. / No, I don\'t.', d: 'Perguntas de sim/não com like usam do. A resposta curta repete do: Yes, I do / No, I don\'t. Não se responde com am.',
    ex: 'Do you like dancing? — No, I don\'t.', sum: 'Do…? → Yes, I do / No, I don\'t.' },
  { id: 'sports', t: 'sports', n: 'Activities and sports', a: ['esporte', 'esportes', 'sports', 'atividades'], s: 'Alguns esportes: football (futebol), volleyball (vôlei), basketball (basquete), swimming (natação), running (corrida), cycling (ciclismo).', d: 'Vocabulário autoral de esportes e atividades. A lista exata do livro não foi recebida.', ex: 'Let\'s play volleyball!', sum: 'football · volleyball · swimming · running' },
  { id: 'inviting', t: 'sports', n: 'Inviting people for sports', a: ['convite', 'convidar', 'lets', 'do you want to'], s: 'Convidar: Let\'s play…! / Do you want to play…? Aceitar: Sure! Good idea! Recusar: Sorry, I can\'t.', d: 'Convites com Let\'s + verbo e Do you want to + verbo; respostas para aceitar e recusar com educação.', ex: 'Do you want to play tennis? — Sure! / Sorry, I can\'t.', sum: 'Let\'s… / Do you want to…?' },
  { id: 'adverbs', t: 'sports', n: 'Adverbs of manner', a: ['adverbio', 'adverbios', 'ly', 'quickly', 'slowly', 'well', 'como'], s: 'Advérbio de modo diz COMO: quick → quickly, slow → slowly, careful → carefully. Especial: good → well.', d: 'Adverbs of manner modificam o verbo e respondem “How?”. Em geral: adjetivo + -ly. Irregulares comuns: good → well, fast → fast, hard → hard.', ex: 'He runs quickly. She plays well.', sum: 'adjetivo + ly · good → well.',
    m: [{ k: ['goodly', 'good'], r: 'O advérbio de good é well: She plays well.' }] },
  { id: 'places', t: 'city', n: 'Places in city', a: ['lugares', 'cidade', 'library', 'bakery', 'post office', 'hospital', 'bank'], s: 'library = biblioteca · bakery = padaria · post office = correio · bank = banco · supermarket = supermercado.', d: 'Vocabulário autoral de lugares da cidade. Cuidado com library (biblioteca), que não é livraria (bookstore).', ex: 'I borrow books at the library.', sum: 'library ≠ livraria.' },
  { id: 'things', t: 'city', n: 'Everyday things', a: ['objetos', 'coisas', 'umbrella', 'key', 'wallet', 'watch'], s: 'umbrella = guarda-chuva · key = chave · wallet = carteira · watch = relógio · glasses = óculos.', d: 'Exemplos autorais de objetos do dia a dia; a lista do livro não foi recebida.', ex: 'Take your umbrella. It\'s raining.', sum: 'objetos do dia a dia.' },
  { id: 'materials', t: 'city', n: 'Materials', a: ['materiais', 'made of', 'wood', 'glass', 'metal', 'plastic', 'paper'], s: 'What is it made of? It\'s made of wood (madeira), glass (vidro), metal, plastic (plástico) or paper (papel).', d: 'Materiais com a estrutura “It\'s made of…”.', ex: 'The window is made of glass.', sum: 'made of = feito de.' },
  { id: 'directions', t: 'city', n: 'Giving directions', a: ['direcoes', 'direcao', 'turn left', 'turn right', 'go straight', 'next to', 'cross'], s: 'go straight = siga em frente · turn left = vire à esquerda · turn right = vire à direita · cross = atravesse · next to = ao lado de.', d: 'Instruções de caminho: go straight, turn left/right, cross the street, it\'s on your left/right, next to.', ex: 'Go straight. Turn left. It\'s on your right.', sum: 'straight · left · right · next to', vis: { route: 'cidade', label: 'Ver o mapa' } },
  { id: 'demonstratives', t: 'whose', n: 'Demonstratives', a: ['this', 'that', 'these', 'those', 'demonstrativos', 'isto', 'aquilo'], s: 'Perto: this (1), these (vários). Longe: that (1), those (vários).', d: 'Pronomes demonstrativos indicam distância (perto/longe) e número (singular/plural).', ex: 'This is my ball. Those are your shoes.', sum: 'this/these perto · that/those longe.' },
  { id: 'whose', t: 'whose', n: 'Whose', a: ['whose', 'de quem'], s: 'Whose = de quem? Whose ball is this? — It\'s mine. / It\'s Pedro\'s.', d: 'Whose pergunta pelo dono. Não confunda com who (quem).', ex: 'Whose bag is this? — It\'s Ana\'s.', sum: 'Whose = de quem.',
    m: [{ k: ['who'], r: 'Who = quem. Whose = de quem.' }] },
  { id: 'possessive', t: 'whose', n: 'Possessive pronouns', a: ['mine', 'yours', 'his', 'hers', 'ours', 'theirs', 'pronomes possessivos', 'meu', 'minha'], s: 'my → mine · your → yours · his → his · her → hers · our → ours · their → theirs. Mine fica sozinho: It\'s mine.', d: 'Possessive pronouns substituem “possessivo + nome”: my ball → mine. Os possessivos my/your/her vêm antes do nome; mine/yours/hers ficam sozinhos.', ex: 'This is my cap. It\'s mine.', sum: 'my ball = mine.',
    m: [{ k: ['my'], r: 'my vem antes do nome (my ball). Sozinho, use mine.' }] },
];

/* ---------------- peças de interface (componentes existentes + estilo mínimo com tokens) ---------------- */
const SRC_DOC = `<span class="src-b mat">${EA.icon('file', 14)}Lista oficial de conteúdos</span>`;
const SRC_EXTRA = `<span class="src-b ext">${EA.icon('facet', 14)}Exemplos do EXPLICA AI</span>`;
const STYLE = `<style>.en-hero::before{background:radial-gradient(120% 90% at 85% 10%,color-mix(in srgb,var(--color-brand-accent) 55%,transparent),transparent 60%),linear-gradient(160deg,var(--color-brand-primary),var(--ink-900)) !important;opacity:1 !important;animation:none !important}
.en-ex{display:grid;gap:8px;margin:10px 0}.en-ex li{list-style:none;display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;padding:10px 12px;border-radius:14px;background:var(--color-background-sunken)}
.en-ex b{font-weight:700}.en-ex small{display:block;color:var(--color-text-muted);font-size:13px}
.en-tbl{width:100%;border-collapse:collapse;margin:8px 0;font-size:15px}.en-tbl th,.en-tbl td{padding:8px;border-bottom:1px solid var(--color-border-subtle);text-align:left}.en-tbl th{font-weight:700}
.en-build{border-radius:var(--r-lg);background:var(--color-background-sunken);padding:14px;margin-top:10px}
.en-line{min-height:56px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px;border-radius:14px;border:2px dashed var(--color-border-strong);background:var(--card)}
.en-pool{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.en-chip{min-height:44px;padding:0 14px;border-radius:12px;font:inherit;font-weight:700;font-size:17px;background:var(--card);border:1.5px solid var(--color-border-strong);color:var(--ink)}
.en-chip:focus-visible,.en-date input:focus-visible{outline:3px solid var(--color-brand-primary);outline-offset:2px}
.en-acts{display:flex;gap:8px;flex-wrap:wrap}.en-date{display:grid;gap:6px;margin-top:8px}.en-date input{min-height:44px;padding:8px 12px;border-radius:12px;border:1.5px solid var(--color-border-strong);font:inherit;font-size:16px;max-width:220px}
.en-2{grid-template-columns:repeat(2,1fr) !important}.en-xara p{font-size:15.5px}
@media (prefers-reduced-motion:reduce){.en-chip{transition:none}}</style>`;
const xara = (t) => `<div class="callout en-xara" style="margin:12px 0"><span class="emo" aria-hidden="true">⚽</span><p><b>Xará:</b> ${t}</p></div>`;
const exList = (rows) => `<ul class="en-ex">${rows.map(([e, p]) => `<li><span lang="en"><b>${esc(e)}</b><small lang="pt-BR">${esc(p)}</small></span>${en(e, 'sm')}</li>`).join('')}</ul>`;
const sec = (id, title, src, body) => `<section class="section" id="${id}"><div class="section-h"><h2>${title}</h2></div><div style="margin:-4px 0 10px">${src}</div>${body}</section>`;

/* Montar a frase: toque nas palavras (botões, funciona com teclado) — sem arrastar. */
/* palavras-chave para o "Explica de volta" (variações separadas por |) */
const KW = {
  'going-to': ['am|is|are', 'going to', 'verbo puro|sem ing|sem -ing|base', 'plano|planos|vai fazer|futuro'],
  'going-neg': ['not', 'depois de am|depois do am|depois de is|depois de are|depois do verbo'],
  'going-q': ['começo|comeco|inicio|início|antes', 'am|is|are', 'yes|no'],
  'plan-pref': ['plano|planos', 'going to', 'like|love|hate|gosta|preferencia|preferência', 'ing'],
  'like-ing': ['like|love|hate', 'ing', 'gosta|gostar|preferencia|preferência'],
  'like-do': ['do', 'yes, i do|yes i do', 'no, i don\'t|don\'t|dont'],
  'adverbs': ['como|jeito|modo', 'ly', 'well|good'],
  'directions': ['straight|frente', 'left|esquerda', 'right|direita'],
  'demonstratives': ['this', 'that', 'these', 'those', 'perto', 'longe'],
  'whose': ['de quem', 'whose', 'who|quem'],
  'possessive': ['mine|yours|hers', 'sozinho|sem nome|no fim', 'my|your|her'],
  'places': ['library|biblioteca', 'livraria|bookstore'],
};
const warn = (emo, title, body) => `<div class="warn"><span class="emo" aria-hidden="true">${emo}</span><div><b>${title}</b><p>${body}</p></div></div>`;

/* ---------- Cidade de tocar (lugares, "where is", direções) ---------- */
const PLACES = [
  { id: 'park', en: 'park', pt: 'parque', x: 20, y: 70, w: 190, c: '#BFE3C5', s: '#1F8A5B' },
  { id: 'school', en: 'school', pt: 'escola', x: 230, y: 70, w: 180, c: '#FFE7A8', s: '#B7791F' },
  { id: 'hospital', en: 'hospital', pt: 'hospital', x: 550, y: 70, w: 180, c: '#FAD4D4', s: '#C53030' },
  { id: 'library', en: 'library', pt: 'biblioteca', x: 750, y: 70, w: 190, c: '#D6E4FF', s: '#2B5BD7' },
  { id: 'post', en: 'post office', pt: 'correio', x: 20, y: 380, w: 190, c: '#E9D8FD', s: '#6B46C1' },
  { id: 'bank', en: 'bank', pt: 'banco', x: 230, y: 380, w: 180, c: '#C6F6D5', s: '#2F855A' },
  { id: 'super', en: 'supermarket', pt: 'supermercado', x: 550, y: 380, w: 180, c: '#FEEBC8', s: '#C05621' },
  { id: 'cinema', en: 'cinema', pt: 'cinema', x: 750, y: 380, w: 190, c: '#E2E8F0', s: '#4A5568' },
];
/* Rotas conferidas no mapa: você está na estrela (embaixo, no meio), olhando para cima. */
const ROUTES = {
  bank: 'Go straight. The bank is on your left.',
  super: 'Go straight. The supermarket is on your right.',
  post: 'Go straight. Turn left on Main Street. Walk past the bank. It\'s on your left.',
  cinema: 'Go straight. Turn right on Main Street. Walk past the supermarket. It\'s on your right.',
  school: 'Go straight. Cross Main Street. It\'s on your left.',
  hospital: 'Go straight. Cross Main Street. It\'s on your right.',
  park: 'Go straight. Cross Main Street. Turn left. It\'s next to the school.',
  library: 'Go straight. Cross Main Street. Turn right. It\'s next to the hospital.',
};
const ROUTES_PT = { bank: 'Siga em frente. O banco fica à sua esquerda.', super: 'Siga em frente. O supermercado fica à sua direita.', post: 'Siga em frente, vire à esquerda na Main Street e passe o banco. Fica à esquerda.', cinema: 'Siga em frente, vire à direita na Main Street e passe o supermercado. Fica à direita.', school: 'Siga em frente e atravesse a Main Street. Fica à esquerda.', hospital: 'Siga em frente e atravesse a Main Street. Fica à direita.', park: 'Atravesse a Main Street e vire à esquerda. Fica ao lado da escola.', library: 'Atravesse a Main Street e vire à direita. Fica ao lado do hospital.' };
const citySVG = () => `<svg viewBox="0 0 960 640" role="group" aria-label="Mapa da cidade: toque nos prédios"><rect width="960" height="640" fill="#EEF2F7"/>
  <rect x="0" y="270" width="960" height="80" fill="#9AA4B2"/><rect x="430" y="0" width="100" height="640" fill="#9AA4B2"/>
  <g stroke="#FFFFFF" stroke-width="5" stroke-dasharray="26 22"><line x1="0" y1="310" x2="960" y2="310"/><line x1="480" y1="0" x2="480" y2="640"/></g>
  <text x="40" y="320" font-family="Lexend,Arial" font-size="24" font-weight="700" fill="#0B101B">MAIN STREET</text>
  ${PLACES.map(pl => `<g class="tap" data-p="${pl.id}" tabindex="0" role="button" aria-label="${pl.en}"><rect x="${pl.x}" y="${pl.y}" width="${pl.w}" height="180" rx="18" fill="${pl.c}" stroke="${pl.s}" stroke-width="4"/>
    <text x="${pl.x + pl.w / 2}" y="${pl.y + 100}" text-anchor="middle" font-family="Lexend,Arial" font-size="${pl.en.length > 9 ? 26 : 30}" font-weight="700" fill="#0B101B">${pl.en}</text></g>`).join('')}
  <polygon points="480,560 492,592 526,592 499,612 509,640 480,622 451,640 461,612 434,592 468,592" fill="#E53E3E" stroke="#FFFFFF" stroke-width="3"/>
  <text x="540" y="625" font-family="Lexend,Arial" font-size="20" font-weight="700" fill="#0B101B">You are here</text>
  <path d="M480 548 L480 470" stroke="#E53E3E" stroke-width="6" stroke-linecap="round"/><polygon points="466,476 480,448 494,476" fill="#E53E3E"/></svg>`;
function CityGame(el) {
  let mode = 'tap', target = null, round = [], hits = 0, tries = 0;
  el.innerHTML = `<div class="seg" role="group" aria-label="Escolha o jogo"><button data-m="tap" class="on">Lugares</button><button data-m="find">Where is…?</button><button data-m="dir">Directions</button></div>
    <div class="lab-stage"><p class="lab-q" aria-live="polite"></p><div class="city-host">${citySVG()}</div><div class="lab-fb" aria-live="polite"></div></div>`;
  const q = $('.lab-q', el), fb = $('.lab-fb', el);
  const ask = () => {
    if (!round.length) { fx.done(); const good = hits >= 4; q.textContent = `Fim da rodada: ${hits} de 5 de primeira.`; fb.innerHTML = `<button class="btn btn-dark sm" type="button" data-again>Jogar outra rodada</button>`;
      if (mode === 'dir' && good) EA.act('act_city', '⭐ Você seguiu as direções em inglês!'); $('[data-again]', fb).onclick = () => start(mode); return; }
    target = round.shift(); tries = 0; const pl = PLACES.find(x => x.id === target);
    const line = mode === 'find' ? `Where is the ${pl.en}?` : ROUTES[target];
    q.innerHTML = `${esc(line)} ${en(line, 'sm')}`; fb.innerHTML = mode === 'dir' ? '<p class="muted">Você está na estrela, olhando para cima. Toque no lugar aonde a frase leva.</p>' : '';
    say(line, null, 'en-US');
  };
  const start = (m) => { mode = m; hits = 0; $$('.seg button', el).forEach(b => b.classList.toggle('on', b.dataset.m === m));
    if (m === 'tap') { target = null; q.textContent = 'Toque num prédio para ouvir o nome em inglês.'; fb.innerHTML = ''; return; }
    round = shuffle(PLACES.map(x => x.id)).slice(0, 5); ask(); };
  const tap = (id) => { const pl = PLACES.find(x => x.id === id), g = $(`[data-p="${id}"]`, el);
    if (mode === 'tap') { fx.tap(); say(pl.en, null, 'en-US'); fb.innerHTML = `<p><b lang="en">${pl.en}</b> = ${pl.pt}${id === 'library' ? ' <b>(não é livraria!)</b>' : ''}</p>`; return; }
    if (!target) return;
    if (id === target) { fx.ok(); if (!tries) hits++; g.classList.add('lit'); setTimeout(() => g.classList.remove('lit'), 700);
      fb.innerHTML = `<div class="remind good"><div class="h">✓ ${pl.en}!</div>${mode === 'dir' ? `<p>${ROUTES_PT[target]}</p>` : `<p>${pl.en} = ${pl.pt}</p>`}</div>`; target = null; setTimeout(ask, 1400); }
    else { fx.err(); tries++; const host = $('.city-host', el); host.classList.add('shake'); setTimeout(() => host.classList.remove('shake'), 450);
      fb.innerHTML = `<p>Esse é o <b lang="en">${pl.en}</b> (${pl.pt}). ${tries >= 2 ? `<br>Dica: ${mode === 'dir' ? ROUTES_PT[target] : 'procure ' + PLACES.find(x => x.id === target).pt}` : 'Tente de novo.'}</p>`; }
  };
  $$('.seg button', el).forEach(b => b.onclick = () => start(b.dataset.m));
  $$('[data-p]', el).forEach(g => { g.addEventListener('click', () => tap(g.dataset.p)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(g.dataset.p); } }); });
  start('tap');
}

/* ---------- Cena: this / that / these / those ---------- */
function DemoScene(el) {
  const T = [
    { id: 'this', w: 'this ball', pt: 'esta bola (perto, 1)', x: 70, y: 230, e: '⚽', n: 1, s: 64 },
    { id: 'these', w: 'these apples', pt: 'estas maçãs (perto, várias)', x: 200, y: 230, e: '🍎', n: 3, s: 52 },
    { id: 'that', w: 'that ball', pt: 'aquela bola (longe, 1)', x: 95, y: 70, e: '⚽', n: 1, s: 28 },
    { id: 'those', w: 'those apples', pt: 'aquelas maçãs (longe, várias)', x: 225, y: 70, e: '🍎', n: 3, s: 24 },
  ];
  let order = [], cur = null, miss = 0, done = 0;
  el.innerHTML = `<div class="lab-stage"><p class="lab-q" aria-live="polite"></p>
    <svg viewBox="0 0 360 330" role="group" aria-label="Cena: coisas perto e longe de você">
      <rect width="360" height="150" fill="#E3EEFC"/><rect y="150" width="360" height="180" fill="#E1F4E9"/>
      <text x="12" y="24" font-family="Lexend,Arial" font-size="15" font-weight="700" fill="#2B5BD7">LONGE (far)</text><text x="12" y="172" font-family="Lexend,Arial" font-size="15" font-weight="700" fill="#1F8A5B">PERTO (near)</text>
      <text x="300" y="318" font-size="44" aria-hidden="true">🧒</text>
      ${T.map(o => `<g class="tap" data-d="${o.id}" tabindex="0" role="button" aria-label="${o.n > 1 ? 'várias coisas' : 'uma coisa'} ${o.y < 150 ? 'longe' : 'perto'}"><rect class="tap-hit" x="${o.x - 50}" y="${o.y - o.s - 14}" width="${o.n > 1 ? 150 : 100}" height="${o.s + 34}"/>
        ${Array.from({ length: o.n }, (_, k) => `<text x="${o.x - 30 + k * (o.s * .9)}" y="${o.y}" font-size="${o.s}">${o.e}</text>`).join('')}</g>`).join('')}</svg><div class="lab-fb" aria-live="polite"></div></div>`;
  const q = $('.lab-q', el), fb = $('.lab-fb', el);
  const next = () => { if (!order.length) order = shuffle(T.map(o => o.id)); const id = order.shift(); cur = T.find(o => o.id === id); miss = 0;
    q.innerHTML = `Toque em: <b lang="en">${cur.w}</b> ${en(cur.w, 'sm')}`; };
  const tap = (id) => { const o = T.find(x => x.id === id);
    if (id === cur.id) { fx.ok(); done++; fb.innerHTML = `<div class="remind good"><div class="h">✓ ${cur.w}</div><p>${cur.pt}</p></div>`; say(cur.w, null, 'en-US');
      if (done >= 4) EA.act('act_scene', '⭐ this · that · these · those!'); setTimeout(next, 1200); }
    else { fx.err(); miss++; fb.innerHTML = `<p>Esse é <b lang="en">${o.w}</b> (${o.pt}). ${miss >= 2 ? `Procure: ${cur.pt}.` : 'Pense: perto ou longe? Uma ou várias?'}</p>`; }
  };
  $$('[data-d]', el).forEach(g => { g.addEventListener('click', () => tap(g.dataset.d)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(g.dataset.d); } }); });
  next();
}

function Builder(el, items, actId) {
  let k = 0, wrongTries = 0;
  function draw() {
    const it = items[k], target = it.w;
    let pool = shuffle(target.map((w, i) => ({ w, i }))); let line = [];
    el.innerHTML = `<div class="en-build"><p class="muted" style="font-size:13px">Frase ${k + 1} de ${items.length} · ${esc(it.pt)}</p>
      <div class="en-line" aria-label="Sua frase" aria-live="polite"></div><div class="en-pool" role="group" aria-label="Palavras"></div>
      <div class="en-acts"><button class="btn btn-primary sm" data-a="ok" type="button">Conferir</button><button class="btn btn-ghost sm" data-a="clr" type="button">Limpar</button>${it.hint ? '<button class="btn btn-ghost sm" data-a="hint" type="button">💡 Pista</button>' : ''}</div>
      <div class="feedback" aria-live="polite"></div></div>`;
    const lineEl = $('.en-line', el), poolEl = $('.en-pool', el), fb = $('.feedback', el);
    const paint = () => {
      lineEl.innerHTML = line.length ? line.map((c, j) => `<button class="en-chip" type="button" lang="en" data-j="${j}" aria-label="Tirar ${esc(c.w)}">${esc(c.w)}</button>`).join('') : '<span class="muted">Toque nas palavras abaixo, na ordem.</span>';
      poolEl.innerHTML = pool.map((c, j) => `<button class="en-chip" type="button" lang="en" data-p="${j}">${esc(c.w)}</button>`).join('');
      $$('[data-p]', poolEl).forEach(b => b.onclick = () => { line.push(pool.splice(+b.dataset.p, 1)[0]); fx.tap(); paint(); const nb = $('[data-p]', poolEl); nb ? nb.focus() : $('[data-a="ok"]', el).focus(); });
      $$('[data-j]', lineEl).forEach(b => b.onclick = () => { pool.push(line.splice(+b.dataset.j, 1)[0]); fx.tap(); paint(); });
    };
    paint();
    $('[data-a="clr"]', el).onclick = () => { pool = pool.concat(line); line = []; paint(); };
    const hb = $('[data-a="hint"]', el); if (hb) hb.onclick = () => { fb.className = 'feedback show'; fb.style.background = 'var(--color-feedback-warning-bg)'; fb.style.color = 'var(--ink)'; fb.innerHTML = '💡 ' + it.hint; };
    $('[data-a="ok"]', el).onclick = () => {
      if (pool.length) { fb.className = 'feedback show bad'; fb.style.cssText = 'color:var(--ink)'; fb.textContent = 'Use todas as palavras antes de conferir.'; return; }
      const got = line.map(c => c.w).join(' '), ok = got === target.join(' ');
      fb.style.cssText = 'color:var(--ink)';
      if (ok) {
        fx.ok(); fb.className = 'feedback show good'; fb.innerHTML = `✓ <span lang="en">${esc(got)}</span><br>${esc(it.why)}`; say(got, null, 'en'); wrongTries = 0;
        setTimeout(() => { k++; if (k < items.length) draw(); else { EA.act(actId, '✓ Frases montadas'); el.innerHTML = `<div class="en-build center"><p style="font-size:40px">🏆</p><p><b>Você montou todas as frases.</b></p><button class="btn btn-ghost sm" type="button" style="margin-top:10px">Montar de novo</button></div>`; $('button', el).onclick = () => { k = 0; draw(); }; } }, 1600);
      } else {
        wrongTries++; fx.err(); const first = line.findIndex((c, j) => c.w !== target[j]);
        fb.className = 'feedback show bad';
        fb.innerHTML = `Quase. A palavra nº ${first + 1} não está no lugar certo.${wrongTries >= 2 ? `<br>Resposta: <b lang="en">${esc(target.join(' '))}</b> — ${esc(it.why)} <br><button class="btn btn-ghost sm" type="button" data-a="again" style="margin-top:8px">Tentar esta de novo</button>` : ' Tente mudar a ordem.'}`;
        const ag = $('[data-a="again"]', fb); if (ag) ag.onclick = () => { wrongTries = 0; draw(); };
      }
    };
  }
  draw();
}

/* Plano ou preferência? (2 categorias, toque) */
function PlanOrPref(el) {
  const ITEMS = [
    ['I am going to play tennis.', 'plan', 'am + going to + play = plano.'],
    ['I like playing tennis.', 'pref', 'like + playing = gosto de jogar.'],
    ['She is going to visit her aunt.', 'plan', 'is + going to + visit = plano.'],
    ['I hate running.', 'pref', 'hate + running = odeio correr.'],
    ['We are going to watch a movie.', 'plan', 'are + going to + watch = plano.'],
    ['I love swimming.', 'pref', 'love + swimming = adoro nadar.'],
    ['I don\'t like getting up early.', 'pref', 'don\'t like + getting up = não gosto de acordar cedo.'],
    ['They are not going to come.', 'plan', 'are not going to + come = plano (negativo).'],
    ['I like going to the beach.', 'pref', 'O verbo principal é LIKE. “going to the beach” é a atividade de que eu gosto. Não tem am/is/are: não é plano.'],
    ['Are you going to study?', 'plan', 'Are + you + going to + study = pergunta sobre plano.'],
  ];
  const CAT = { plan: ['🗓️', 'PLANO', 'b-clima'], pref: ['❤️', 'PREFERÊNCIA', 'b-veg'] };
  let queue = shuffle(ITEMS).slice(0, 8); if (!queue.some(x => x[0].startsWith('I like going'))) queue[queue.length - 1] = ITEMS[8];
  let res = [], retried = new Set();
  function draw() {
    if (!queue.length) {
      const ok = res.filter(Boolean).length; fx.done(); EA.act('act_sort', '✓ Plano × preferência');
      el.innerHTML = `<div class="game center"><p style="font-size:44px">${ok >= res.length - 1 ? '🏆' : '💪'}</p><p class="big-key" style="font-size:30px">${ok} de ${res.length}</p><p style="opacity:.8;margin-top:4px">acertos de primeira</p><button class="btn btn-primary" type="button" style="margin-top:16px">Jogar de novo</button></div>`;
      $('button', el).onclick = () => { queue = shuffle(ITEMS).slice(0, 8); res = []; retried.clear(); draw(); }; return;
    }
    const [w, a, why] = queue[0];
    el.innerHTML = `<div class="game"><div class="game-top"><span>${res.length + 1}ª frase</span><span class="dots">${res.map(r => `<i class="${r ? 'ok' : 'no'}"></i>`).join('')}<i class="cur"></i></span></div>
      <div class="item-card pop"><span class="w" lang="en" style="font-size:22px">${esc(w)}</span>${en(w, 'sm')}</div>
      <div class="sort-btns en-2">${Object.entries(CAT).map(([k, c]) => `<button class="${c[2]}" data-k="${k}" type="button"><i>${c[0]}</i>${c[1]}</button>`).join('')}</div>
      <div class="feedback" aria-live="polite"></div></div>`;
    $$('.sort-btns button', el).forEach(b => b.onclick = () => {
      const ok = b.dataset.k === a, fb = $('.feedback', el);
      $$('.sort-btns button', el).forEach(x => x.disabled = true);
      if (!retried.has(w)) res.push(ok);
      if (ok) { fx.ok(); fb.className = 'feedback show good'; fb.textContent = `✓ ${CAT[a][1]}: ${why}`; }
      else { fx.err(); $('.item-card', el).classList.add('shake'); fb.className = 'feedback show bad'; fb.innerHTML = `LEMBRE: é <b>${CAT[a][1]}</b>. ${esc(why)}<br><span style="opacity:.8">Ela volta daqui a pouco.</span>`; retried.add(w); }
      const item = queue.shift(); if (!ok) queue.splice(Math.min(2, queue.length), 0, item);
      setTimeout(draw, ok ? 1300 : 3200);
    });
  }
  draw();
}

/* ---------------- telas ---------------- */
const V = {};
const today = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
function examLine(S) {
  if (!S.exam_date) return 'Digite a data da sua prova. Ela fica só neste aparelho.';
  const [y, mo, d] = S.exam_date.split('-').map(Number), ex = new Date(y, mo - 1, d), n = Math.round((ex - today()) / 864e5);
  const br = `${String(d).padStart(2, '0')}/${String(mo).padStart(2, '0')}`;
  return n > 1 ? `Prova em ${br}: faltam ${n} dias.` : n === 1 ? `Prova em ${br}: é amanhã.` : n === 0 ? `Prova em ${br}: é hoje. Revise seus erros e confie no treino.` : `A prova de ${br} já passou. O caderno continua aqui para revisar.`;
}
V.home = (el) => {
  EA.ctx.reset({ screen: 'home', title: 'Início do caderno de Inglês', concept: null });
  const m = EA.mastery(), S = ST(), errs = Object.entries(S.errtypes || {}).filter(([k]) => ERR[k]).sort((a, b) => b[1] - a[1]);
  el.append(h(`<div>${STYLE}
    <section class="hero en-hero">
      <div class="flag"><span>5º ANO</span><span>INGLÊS</span></div>
      <h1>Missão<em>Camisa 10</em></h1>
      <p class="sub">Inglês · Recuperação final</p>
      <div class="motto"><b>👀 Veja</b><b>👂 Ouça</b><b>🔗 Associe</b><b>🎯 Acerte</b></div>
    </section>
    <div class="mastery"><div class="ring" style="--p:${m.all}"><div>${m.all}%</div></div>
      <p><strong>Domínio firme</strong>Enche de verdade quando você acerta sem pista em dias diferentes. Não é previsão de nota.</p></div>
    ${EA.dailyCard(R)}
    <div class="callout" style="display:block;margin-top:12px"><p class="eyebrow">Sua prova</p><p id="enExam" style="margin-top:4px">${esc(examLine(S))}</p>
      <label class="en-date"><span class="muted" style="font-size:13px">Data da prova (fica só neste aparelho)</span><input type="date" id="enDate" value="${esc(S.exam_date || '')}"></label></div>
    <div class="cta-grid">
      <a class="btn btn-primary" href="${R}missao">${EA.icon('play', 20)} Começar missão</a>
      <div class="btn-row">
        <a class="btn btn-ghost" href="${R}revisao"><i>${EA.icon('review', 24)}</i>Revisão rápida</a>
        <a class="btn btn-ghost" href="${R}simulado"><i>${EA.icon('target', 24)}</i>Simulado</a>
      </div>
      <a class="btn btn-dark" href="${R}cidade?s=c0">${EA.icon('map', 20)} Explorar a cidade</a>
    </div>
    ${errs.length ? `<section class="section"><div class="section-h"><h2>Seus erros mais frequentes</h2></div>
      <div style="display:grid;gap:8px">${errs.slice(0, 3).map(([k, n]) => `<div class="callout" style="display:block;background:var(--color-feedback-error-bg);border-color:var(--color-feedback-error-border)"><p><b>${ERR[k].n}</b> · ${n}×<br>${ERR[k].fix}</p></div>`).join('')}</div></section>` : ''}
    <section class="section"><div class="section-h"><h2>Trilha</h2><span class="muted">5 missões</span></div>
      <div class="trail">${Object.entries(TOPICS).map(([k, t]) => `
        <a href="${R}${t.route}"><span class="ico" style="background:${t.bg}">${t.ico}</span>
          <div><h3>${t.name}</h3><p>${t.sub}</p><div class="bar"><i style="width:${m[k]}%;--c:${t.c}"></i></div></div>
          <span class="go">${EA.icon('chevronRight', 20)}</span></a>`).join('')}</div></section>
    <section class="section"><div class="section-h"><h2>Conquistas</h2></div>
      <div class="badges" tabindex="0" role="region" aria-label="Conquistas">${BADGES.map(b => `<span class="badge ${S.badges[b.id] ? 'on' : ''}">${b.t}</span>`).join('')}</div></section>
    <p class="muted center" style="margin:18px 0 6px;font-size:13px">Os assuntos vêm da lista oficial de conteúdos da escola. Exemplos e exercícios são do EXPLICA AI: não são do livro. Seu progresso fica salvo só neste aparelho.</p>
  </div>`));
  $('#enDate', el).onchange = (e) => { S.exam_date = e.target.value || null; EA.save(); $('#enExam', el).textContent = examLine(S); toast('Data salva neste aparelho'); };
};
V.missao = (el) => EA.dailyScreen(el, { R, title: 'Treino de hoje, camisa 10', visual: {
  plans: { href: R + 'planos', label: 'Montar frases com going to' }, sports: { href: R + 'esportes?s=s3', label: 'Advérbios: como ele joga?' },
  city: { href: R + 'cidade?s=c0', label: 'Cidade: siga as direções' }, likes: { href: R + 'gostos?s=g4', label: 'Jogo: plano ou preferência?' },
  whose: { href: R + 'posse?s=w0', label: 'Cena: this, that, these, those' } } });
V.planos = (el) => {
  EA.ctx.reset({ screen: 'planos', title: 'Going to: planos', concept: 'going-to' });
  el.append(h(`<div>${STYLE}<p class="eyebrow">Missão 1 · 6. Let's play together!</p><h1 class="screen-title">Going to: planos</h1>
    ${sec('e1', 'Entenda', SRC_DOC, `<p class="lead">Para contar um <b>plano</b> (o que você vai fazer):</p>
      <p class="mq-big" style="font-size:20px;font-weight:700;text-align:center;margin:10px 0">sujeito + <b>am / is / are</b> + going to + verbo</p>
      <table class="en-tbl"><thead><tr><th scope="col">Sujeito</th><th scope="col">Verbo</th></tr></thead><tbody><tr><td>I</td><td>am</td></tr><tr><td>he · she · it</td><td>is</td></tr><tr><td>you · we · they</td><td>are</td></tr></tbody></table>`)}
    ${warn('🚫', 'GOING TO + VERBO PURO', 'Depois de going to <b>não</b> vem -ing: <b lang="en">going to play</b>, e não going to playing.')}
    ${sec('e2', 'Veja os exemplos', SRC_EXTRA, exList([
      ['I am going to play football on Saturday.', 'Vou jogar futebol no sábado.'],
      ['She is not going to swim today.', 'Ela não vai nadar hoje. (negativa: not depois de is)'],
      ['Are you going to watch the game?', 'Você vai assistir ao jogo? (pergunta: are vai para o começo)'],
      ['Yes, I am. / No, I am not.', 'Sim, vou. / Não, não vou.'],
      ['What are you going to do tonight?', 'O que você vai fazer hoje à noite?'],
      ['I am going to study English.', 'Vou estudar inglês.'],
    ]))}
    ${xara('Depois de <b>going to</b>, o verbo entra “limpo”: going to <b>play</b>. Nada de playing.')}
    ${sec('e3', 'Faça comigo: monte a frase', SRC_EXTRA, '<div id="b1"></div>')}
    ${sec('e4', 'Sua vez', SRC_EXTRA, '<div id="qz"></div>')}</div>`));
  Builder($('#b1', el), [
    { w: ['I', 'am', 'going', 'to', 'play', 'football'], pt: 'Vou jogar futebol.', why: 'I + am + going to + play.', hint: 'Comece por I. Depois o verbo de I.' },
    { w: ['She', 'is', 'not', 'going', 'to', 'swim'], pt: 'Ela não vai nadar.', why: 'O not vem logo depois de is.', hint: 'is + not, depois going to.' },
    { w: ['Are', 'you', 'going', 'to', 'run', '?'], pt: 'Você vai correr?', why: 'Pergunta: Are vai para o começo.', hint: 'Pergunta começa com Are.' },
    { w: ['What', 'are', 'you', 'going', 'to', 'do', '?'], pt: 'O que você vai fazer?', why: 'What + are + you + going to + do.', hint: 'Comece com What.' },
  ], 'act_b_plans');
  $('#qz', el).replaceWith(EA.quizBlock(['plans'], 6));
};

V.esportes = (el) => {
  EA.ctx.reset({ screen: 'esportes', title: 'Sports, convites e advérbios', concept: 'adverbs' });
  el.append(h(`<div>${STYLE}<p class="eyebrow">Missão 2 · 6. Let's play together!</p><h1 class="screen-title">Sports · convites · advérbios</h1>
    <p class="muted" style="font-size:13px">A lista oficial também cita “Review 3: Our World (Unit 5 and 6)”. Sem as páginas do livro, este caderno treina os assuntos listados, não as atividades do livro.</p>
    ${sec('s1', 'Activities and sports', SRC_DOC, exList([
      ['football', 'futebol'], ['volleyball', 'vôlei'], ['basketball', 'basquete'], ['swimming', 'natação'], ['running', 'corrida'], ['cycling', 'ciclismo'], ['skateboarding', 'skate'],
    ]) + '<p class="muted" style="font-size:13px">Exemplos do EXPLICA AI. A lista exata do livro pode ser diferente.</p>')}
    ${sec('s2', 'Inviting people for sports', SRC_DOC, exList([
      ['Let\'s play volleyball!', 'Vamos jogar vôlei! (convite)'], ['Do you want to play football with me?', 'Você quer jogar futebol comigo?'],
      ['Sure! Good idea!', 'Claro! Boa ideia! (aceitar)'], ['Sorry, I can\'t. I\'m busy.', 'Desculpe, não posso. Estou ocupado. (recusar)'],
    ]))}
    ${warn('⚠️', 'GOOD VIRA WELL', 'Não existe goodly. <b lang="en">He plays well.</b> = Ele joga bem.')}
    ${sec('s3', 'Adverbs of manner', SRC_DOC, `<p class="lead">Advérbio de modo diz <b>COMO</b> a pessoa faz: em geral, palavra + <b>-ly</b>.</p>
      <table class="en-tbl"><thead><tr><th scope="col">Adjetivo</th><th scope="col">Advérbio</th></tr></thead><tbody>
      <tr><td lang="en">quick</td><td lang="en">quickly</td></tr><tr><td lang="en">slow</td><td lang="en">slowly</td></tr><tr><td lang="en">careful</td><td lang="en">carefully</td></tr><tr><td lang="en">good</td><td lang="en"><b>well</b> (especial)</td></tr></tbody></table>
      ${exList([['He runs quickly.', 'Ele corre rápido.'], ['She plays football very well.', 'Ela joga futebol muito bem.']])}`)}
    ${xara('Craque bom (<b>good</b> player) joga <b>well</b>. Nunca “goodly”.')}
    ${sec('s4', 'Sua vez', SRC_EXTRA, '<div id="qz"></div>')}</div>`));
  $('#qz', el).replaceWith(EA.quizBlock(['sports'], 6));
  // a atividade conta quando acerta os advérbios
  const chk = () => { const S = ST(); if (['sp6', 'sp7', 'sp9', 'sp10'].filter(id => S.correct[id]).length >= 3) EA.act('act_adv', '✓ Advérbios de modo'); };
  el.addEventListener('click', () => setTimeout(chk, 50));
};

V.cidade = (el) => {
  EA.ctx.reset({ screen: 'cidade', title: 'Cidade, objetos, materiais e direções', concept: 'directions' });
  el.append(h(`<div>${STYLE}<p class="eyebrow">Missão 3 · 7. Unit Goodbye</p><h1 class="screen-title">City · coisas · materiais</h1>
    ${sec('c0', '🗺️ Explore a cidade: toque nos prédios', SRC_EXTRA, '<div id="cg"></div>')}
    ${warn('📚', 'LIBRARY NÃO É LIVRARIA', '<b lang="en">library</b> = biblioteca (pega livro emprestado). Livraria é <b lang="en">bookstore</b>.')}
    ${sec('c1', 'Places in city', SRC_DOC, exList([
      ['library', 'biblioteca (não é livraria!)'], ['bakery', 'padaria'], ['post office', 'correio'], ['bank', 'banco'], ['supermarket', 'supermercado'], ['hospital', 'hospital'], ['park', 'parque'], ['cinema', 'cinema'],
    ]))}
    ${sec('c2', 'Everyday things', SRC_DOC, exList([['umbrella', 'guarda-chuva'], ['key', 'chave'], ['wallet', 'carteira'], ['watch', 'relógio'], ['glasses', 'óculos'], ['backpack', 'mochila']]) + '<p class="muted" style="font-size:13px">Exemplos do EXPLICA AI. A lista exata do livro pode ser diferente.</p>')}
    ${sec('c3', 'Materials', SRC_DOC, exList([['It\'s made of wood.', 'É feito de madeira.'], ['The window is made of glass.', 'A janela é feita de vidro.'], ['metal · plastic · paper', 'metal · plástico · papel']]))}
    ${sec('c4', 'Giving directions', SRC_DOC, `<img src="img/en-mapa-cidade.svg" alt="Mapa: você está na estrela, embaixo. À esquerda Bank e Post office; à direita Supermarket e Cinema; depois da Main Street, à esquerda School e Park, à direita Hospital e Library." width="960" height="640" style="width:100%;height:auto;border-radius:14px;margin-bottom:8px">
      ${exList([['Go straight.', 'Siga em frente.'], ['Turn left.', 'Vire à esquerda.'], ['Turn right.', 'Vire à direita.'], ['Cross the street.', 'Atravesse a rua.'], ['It\'s on your left.', 'Fica à sua esquerda.'], ['It\'s next to the school.', 'Fica ao lado da escola.']])}`)}
    ${xara('No mapa, imagine que você está na estrela olhando para cima. Esquerda e direita são as <b>suas</b>.')}
    ${sec('c5', 'Sua vez', SRC_EXTRA, '<div id="qz"></div>')}</div>`));
  $('#qz', el).replaceWith(EA.quizBlock(['city'], 6));
  CityGame($('#cg', el));
  const chk = () => { const S = ST(); if (['ci8', 'ci9', 'ci10'].filter(id => S.correct[id]).length >= 2) EA.act('act_dir', '✓ Direções no mapa'); };
  el.addEventListener('click', () => setTimeout(chk, 50));
};

V.gostos = (el) => {
  EA.ctx.reset({ screen: 'gostos', title: 'Like, love, hate', concept: 'plan-pref' });
  el.append(h(`<div>${STYLE}<p class="eyebrow">Missão 4 · 7. Unit Goodbye</p><h1 class="screen-title">Like · love · hate</h1>
    ${sec('g1', 'Entenda', SRC_DOC, `<p class="lead">Para dizer do que você <b>gosta</b> de fazer: <b>like / love / hate / don't like</b> + atividade com <b>-ing</b>.</p>
      ${exList([['I love swimming.', 'Adoro nadar.'], ['I like playing football.', 'Gosto de jogar futebol.'], ['I don\'t like running.', 'Não gosto de correr.'], ['I hate getting up early.', 'Odeio acordar cedo.']])}`)}
    ${sec('g2', 'Perguntas e respostas', SRC_DOC, exList([
      ['What do you like doing?', 'O que você gosta de fazer?'], ['I like reading.', 'Gosto de ler.'], ['Do you like dancing?', 'Você gosta de dançar?'], ['Yes, I do. / No, I don\'t.', 'Sim. / Não. (pergunta com Do → resposta com do)'],
    ]))}
    ${sec('g3', 'Atenção: plano × preferência', SRC_EXTRA, `<div class="callout" style="display:block"><p>A lista oficial traz “I (Like, Love, Hate, Don't like) + going to”. Não confunda:</p>
      <ul style="margin:8px 0 0 18px;display:grid;gap:6px"><li><b>Plano:</b> <span lang="en">I <u>am</u> going to play.</span> → tem am/is/are antes de going to.</li>
      <li><b>Preferência:</b> <span lang="en">I like playing.</span> → like + atividade.</li>
      <li><span lang="en"><b>I like going to the park.</b></span> → está <b>certo</b>: o que eu gosto de fazer é <i>ir ao parque</i>. Não é futuro.</li></ul></div>
      ${exList([['I am going to the park tomorrow.', 'Vou ao parque amanhã. (plano)'], ['I like going to the park.', 'Gosto de ir ao parque. (preferência)']])}`)}
    ${xara('Pergunta-chave: tem <b>am/is/are</b> antes de going? Então é plano. Se o verbo principal é <b>like/love/hate</b>, é gosto.')}
    ${sec('g4', 'Jogo: plano ou preferência?', SRC_EXTRA, '<div id="pp"></div>')}
    ${sec('g5', 'Faça comigo: monte a frase', SRC_EXTRA, '<div id="b2"></div>')}
    ${sec('g6', 'Sua vez', SRC_EXTRA, '<div id="qz"></div>')}</div>`));
  PlanOrPref($('#pp', el));
  Builder($('#b2', el), [
    { w: ['I', 'love', 'playing', 'video', 'games'], pt: 'Adoro jogar videogame.', why: 'love + playing (atividade).', hint: 'I + love + atividade com -ing.' },
    { w: ['Do', 'you', 'like', 'dancing', '?'], pt: 'Você gosta de dançar?', why: 'Pergunta com Do.', hint: 'Comece com Do.' },
    { w: ['I', 'don\'t', 'like', 'running'], pt: 'Não gosto de correr.', why: 'don\'t like + running.', hint: 'I + don\'t + like…' },
    { w: ['I', 'like', 'going', 'to', 'the', 'park'], pt: 'Gosto de ir ao parque.', why: 'like + going to the park (a atividade).', hint: 'O que eu gosto de fazer: going to the park.' },
  ], 'act_b_likes');
  $('#qz', el).replaceWith(EA.quizBlock(['likes'], 6));
};

V.posse = (el) => {
  EA.ctx.reset({ screen: 'posse', title: 'Demonstrativos, whose e pronomes possessivos', concept: 'possessive' });
  el.append(h(`<div>${STYLE}<p class="eyebrow">Missão 5 · 7. Unit Goodbye</p><h1 class="screen-title">This · Whose · Mine</h1>
    ${sec('w0', '👆 Toque na cena: perto ou longe?', SRC_EXTRA, '<div id="ds"></div>')}
    ${sec('w1', 'Demonstratives', SRC_DOC, `<table class="en-tbl"><thead><tr><th scope="col"></th><th scope="col">1 coisa</th><th scope="col">várias</th></tr></thead><tbody>
      <tr><th scope="row">Perto</th><td lang="en">this</td><td lang="en">these</td></tr><tr><th scope="row">Longe</th><td lang="en">that</td><td lang="en">those</td></tr></tbody></table>
      ${exList([['This is my ball.', 'Esta é a minha bola. (perto, 1)'], ['These are my shoes.', 'Estes são meus sapatos. (perto, vários)'], ['That is your house.', 'Aquela é a sua casa. (longe, 1)'], ['Those are birds.', 'Aqueles são pássaros. (longe, vários)']])}`)}
    ${sec('w2', 'Whose', SRC_DOC, exList([['Whose cap is this?', 'De quem é este boné?'], ['It\'s Pedro\'s.', 'É do Pedro.'], ['It\'s mine.', 'É meu.']]) + warn('❓', 'WHOSE ≠ WHO', '<b lang="en">Whose</b> = de quem? (posse) · <b lang="en">Who</b> = quem? (pessoa)'))}
    ${sec('w3', 'Possessive pronouns', SRC_DOC, `<table class="en-tbl"><thead><tr><th scope="col">Antes do nome</th><th scope="col">Sozinho</th></tr></thead><tbody>
      <tr><td lang="en">my ball</td><td lang="en">mine</td></tr><tr><td lang="en">your ball</td><td lang="en">yours</td></tr><tr><td lang="en">his ball</td><td lang="en">his</td></tr><tr><td lang="en">her ball</td><td lang="en">hers</td></tr><tr><td lang="en">our ball</td><td lang="en">ours</td></tr><tr><td lang="en">their ball</td><td lang="en">theirs</td></tr></tbody></table>
      ${exList([['This is my shirt. It\'s mine.', 'Esta é a minha camisa. É minha.'], ['Is this your pen? Yes, it\'s mine.', 'Esta caneta é sua? Sim, é minha.']])}`)}
    ${xara('A camisa 10 é <b>mine</b>! Com nome depois: <b>my</b> shirt. Sozinho no fim: <b>mine</b>.')}
    ${sec('w4', 'Faça comigo: monte a frase', SRC_EXTRA, '<div id="b3"></div>')}
    ${sec('w5', 'Sua vez', SRC_EXTRA, '<div id="qz"></div>')}</div>`));
  Builder($('#b3', el), [
    { w: ['Whose', 'bag', 'is', 'this', '?'], pt: 'De quem é esta mochila?', why: 'Whose + coisa + is this?', hint: 'Comece com Whose.' },
    { w: ['This', 'ball', 'is', 'mine'], pt: 'Esta bola é minha.', why: 'mine fica sozinho no fim.', hint: 'Termina com mine.' },
    { w: ['Those', 'shoes', 'are', 'theirs'], pt: 'Aqueles sapatos são deles.', why: 'Those (longe, vários) + theirs.', hint: 'Longe e vários: Those.' },
  ], 'act_b_whose');
  $('#qz', el).replaceWith(EA.quizBlock(['whose'], 6));
  DemoScene($('#ds', el));
};

V.revisao = (el) => {
  EA.ctx.reset({ screen: 'revisao', title: 'Revisão rápida', concept: null });
  const S = ST(), due = Q.filter(q => S.wrong[q.id]).sort((a, b) => S.wrong[a.id] - S.wrong[b.id]);
  const helped = Q.filter(q => S.helped && S.helped[q.id]);
  const rest = shuffle(Q.filter(q => !S.wrong[q.id] && !S.correct[q.id])).concat(shuffle(Q.filter(q => S.correct[q.id])));
  const qs = [...new Set(due.concat(helped, rest))].slice(0, Math.max(8, Math.min(due.length + helped.length, 12)));
  el.append(h(`<div>${STYLE}<p class="eyebrow">🧠 Revisão</p><h1 class="screen-title">${due.length ? 'Primeiro, o que você errou' : 'Vamos treinar a memória'}</h1>
    <p class="lead">${due.length ? `${due.length} pergunta(s) que você errou voltaram.` : 'Perguntas curtas dos 5 assuntos.'}${helped.length ? ` ${helped.length} que você acertou com pista ou só na segunda tentativa também voltam, agora sem ajuda.` : ''}</p><div class="quiz"></div></div>`));
  EA.Quiz($('.quiz', el), qs, { label: 'Revisão' });
};
V.simulado = (el) => {
  EA.ctx.reset({ screen: 'simulado', title: 'Simulado', concept: null, exam: true });
  const pick = [], byT = Object.keys(TOPICS).map(k => shuffle(Q.filter(q => q.t === k)));
  while (pick.length < 15) for (const l of byT) if (l.length && pick.length < 15) pick.push(l.shift());
  el.append(h(`<div>${STYLE}<p class="eyebrow">🎯 Simulado do EXPLICA AI</p><h1 class="screen-title">15 questões, sem pista</h1>
    <p class="lead">Treino com os 5 assuntos. Não é a prova da escola e a nota daqui não é previsão da nota oficial.</p><div class="quiz"></div></div>`));
  EA.Quiz($('.quiz', el), shuffle(pick), { mode: 'exam' });
};

CONCEPTS.forEach(c => { if (KW[c.id]) c.kw = KW[c.id]; });
const goTo = () => { const s = new URLSearchParams(location.hash.split('?')[1] || '').get('s'); if (s) setTimeout(() => { const x = document.getElementById(s); x && x.scrollIntoView({ block: 'start' }); }, 150); };
Object.keys(V).forEach(k => { const f = V[k]; V[k] = (el) => { f(el); goTo(); }; });
EA.registerPack({
  id: ID, version: 1, status: 'active',
  owner_profile_ids: ['joao'],
  icon: '🔟', subject: 'Inglês', title: 'Recuperação final', subtitle: 'Missão Camisa 10 · Let\'s play together! + Goodbye',
  education_level: '5º ano do Ensino Fundamental', goal: 'Prova escolar', exam_name: 'Prova de Inglês', exam_date: null,
  color: 'var(--color-brand-primary)', cover: 'img/og.jpg',
  sources: [
    { type: 'pdf', name: 'Lista oficial de conteúdos da recuperação final (Língua Inglesa)' },
    { type: 'notes', name: 'Exemplos e exercícios autorais do EXPLICA AI (não são do livro)' },
  ],
  common_mistakes: Object.values(ERR).map(e => e.n), errors: ERR, mastery: 'firm',
  tutor_context: 'Caderno de Inglês (5º ano): be going to para planos (afirmativa, negativa, pergunta, respostas curtas, What are you going to do?), esportes e convites, advérbios de modo, lugares da cidade, objetos, materiais, direções, like/love/hate + -ing (preferências), demonstrativos, whose e pronomes possessivos.',
  topics: TOPICS, badges: BADGES, questions: Q, concepts: CONCEPTS,
  tabs: [['home', 'book', 'Caderno'], ['planos', 'target', 'Going to'], ['esportes', 'trophy', 'Sports'], ['cidade', 'map', 'City'], ['gostos', 'flame', 'Likes'], ['posse', 'user', 'Whose']],
  screens: V,
});
})();
