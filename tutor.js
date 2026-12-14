/* EXPLICA AI — Tutor contextual (motor local, sem IA generativa externa)
   Recebe: perfil ativo → persona adaptativa · caderno ativo → conceitos e fontes · tela → conceito visível
           erros recentes → pontos fracos · histórico → não repetir a mesma explicação.
   A interface de provedor (EA.Tutor.provider) permite trocar este motor por um LLM real no futuro. */
(() => {
'use strict';
const { norm, esc } = EA;
const EMO = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u200d\uFE0F]/gu;

const INTENTS = [
  ['mediaEmotion', /\b(triste|feliz|nervoso|ansioso|com medo|chateado)\b.*\b(video|foto|post)\b|\b(video|foto|post)\b.*\b(triste|feliz|nervoso|ansioso|medo|chateado)\b/],
  ['aboutMe', /\b(o que (voce|vc) (sabe|lembra|conhece)( me dizer)? (sobre|de) mim|o que (voce|vc) sabe de mim|me conhece|fala (sobre|de) mim)\b/],
  ['nav',     /\b(volta|voltar|abre|abrir|ir) (pra|para|pro|ao|a|o)\b.*\b(geografia|historia|matematica|ciencias|portugues|ingles|caderno)\b/],
  ['private', /\b(qual|que)\b.*\b(meu time|minha geracao|minha nota|minhas notas|materia (favorita|preferida)|meu clube)\b|\b(proxima prova|minha prova|ja caiu numa prova|boletim)\b|\b(clube|time)\b.*\b(jogava|joguei|jogo)\b/],
  ['noFootball', /\bsem futebol\b|\bnao (use|usa|quero) futebol\b/],
  ['reviewWrong', /\b(revisar|revisao|refazer|treinar|rever)\b.*\b(errei|erros|errado|errados|erradas)\b/],
  ['harder', /\b(um|uma|outro|outra|agora|quero|me da)\b.*\bmais (dificil|desafiador)\b|\b(exercicio|questao|nivel) (mais )?dificil\b/],
  ['meta',    /\b(qual (e a |e o )?(materia|assunto|caderno|conteudo)|que (materia|assunto|caderno)|o que (eu )?(estou|to|tou) estudando|estou estudando o que)\b/],
  ['whoami',  /\b(quem (sou|e) eu|meu perfil|pra quem voce)\b/],
  ['speak',   /\b(fala|fale|falar|le pra mim|leia|ler|ouvir|em voz alta|narra|narre)\b/],
  ['test',    /\b(me test|teste|testa|quiz|me pergunt|pergunta pra mim|me faz uma pergunta)/],
  ['exer',    /\b(exercicio|exercicios|atividade|atividades|treinar|treino)\b/],
  ['easier',  /\b(mais facil|mais simples|nao entendi|nao entendo|complicado|dificil|explica melhor|simplifica)/],
  ['other',   /\b(outra forma|outro jeito|de outra maneira|outra maneira|explica diferente)\b/],
  ['example', /\b(exemplo|exemplos)\b/],
  ['compare', /\b(compar|diferenca|diferente de|versus|vs)\b/],
  ['visual',  /\b(mostr|visual|visualmente|imagem|foto|figura|mapa|desenho|ver|grafico)\b/],
  ['summary', /\b(resum|resumo|em poucas palavras)/],
  ['why',     /\b(por que|porque|pq|por qual motivo|como acontece|qual a causa)\b/],
];
const PRONOUN = /\b(isso|isto|aquilo|ele|ela|esse|essa|este|esta|dele|dela|disso)\b/;
const LABEL = { easier: 'Explique mais fácil', other: 'Explique de outra forma', example: 'Dê um exemplo', compare: 'Faça uma comparação', visual: 'Mostre visualmente', summary: 'Resuma', test: 'Me teste', exer: 'Crie exercícios' };
EA.TUTOR_CHIPS = Object.entries(LABEL);

/* Modo local (offline) — limitação TÉCNICA do modo, nunca fronteira da inteligência do EXPLICA AI.
   O Caderno é contexto, não limite: pergunta de outro assunto recebe aviso honesto de modo local (Cognitive Core §30). */
const OFFLINE_KIND = [
  ['sport', /\b(futebol|futsal|campeonato|gol|gols|jogador|jogadores|time|clube|libertadores|brasileirao|copa|champions|partida|escalacao)\b/],
  ['fresh', /\b(hoje|ontem|agora|placar|noticia|resultado|ultim[oa]s?|tabela|classificacao)\b/],
  ['game', /\b(game|games|fifa|minecraft|fortnite|roblox|videogame)\b/],
];
const OFFLINE_TEXT = {
  personal: 'Neste modo, a sua memória pessoal não está disponível, então não vou chutar nada sobre você. Quando você entrar com a sua conta, eu consigo lembrar do que já foi registrado.',
  sport: 'Adoro esse assunto, mas agora estou no modo local e não consigo conversar sobre futebol com segurança. Quando a conexão voltar, a gente conversa.',
  fresh: 'Isso precisa de informação atualizada, e no modo local eu não consigo checar notícias ou resultados. Quando a conexão voltar, eu confiro para você.',
  game: 'Agora estou no modo local e não consigo conversar sobre games com segurança. Quando a conexão voltar, a gente conversa.',
  general: 'Agora estou no modo local, sem a parte da minha inteligência que responde sobre qualquer assunto. Assim que a conexão voltar, eu te respondo isso direitinho.',
};
function offlineAnswer(t, pack) {
  const kind = (OFFLINE_KIND.find(([, re]) => re.test(t)) || ['general'])[0];
  const sug = pack ? pack.concepts.filter(x => x.src).slice(0, 4).map(x => x.n) : [];
  return { text: OFFLINE_TEXT[kind] + (sug.length ? ` Enquanto isso, posso explicar o seu Caderno ${pack.title}: ${sug.join(', ')}.` : ''), src: 'offline' };
}

function findConcept(pack, text) {
  const t = ' ' + norm(text) + ' ';
  let best = null, len = 0;
  for (const c of pack.concepts) for (const a of [c.n, ...(c.a || [])]) {
    const k = ' ' + norm(a) + ' ';
    if (t.includes(k) && k.length > len) { best = c; len = k.length; }
  }
  return best;
}
const byId = (pack, id) => pack.concepts.find(c => c.id === id);
function sentences(text, max) { const s = String(text).match(/[^.!?]+[.!?]*/g) || [text]; return s.slice(0, max).join(' ').trim(); }
function styleText(text, P) { let t = sentences(text, P.maxSentences); if (!P.emoji) t = t.replace(EMO, '').replace(/\s{2,}/g, ' ').trim(); return t; }
const pick = (a) => a[Math.random() * a.length | 0];

// texto por faixa: campo pode ser string ou {kid, teen, adult}
const lv = (v, band) => (v && typeof v === 'object') ? (v[band] || v.teen || v.kid || v.adult) : v;

function compose(c, mode, P) {
  const b = P.band;
  const def = b === 'kid' ? lv(c.s, b) : (lv(c.d, b) || lv(c.s, b));
  switch (mode) {
    case 'def': return { text: def, src: c.src ? 'material' : 'extra' };
    case 'easier': return { text: lv(c.an, b) || lv(c.s, 'kid'), src: c.an ? 'extra' : 'material' };
    case 'example': return { text: lv(c.ex, b) || def, src: c.exSrc ? 'material' : (c.ex ? 'extra' : 'material') };
    case 'compare': return { text: lv(c.cmp, b) || def, src: 'material' };
    case 'summary': return { text: lv(c.sum, b) || sentences(def, 1), src: 'material' };
    case 'why': return { text: lv(c.why, b) || def, src: c.why ? (c.whySrc || 'extra') : 'material' };
    case 'visual': return { text: lv(c.visTxt, b) || lv(c.sum, b) || def, src: 'material', vis: c.vis };
    default: return { text: def, src: 'material' };
  }
}

/* ---------- Tutor afiado (cadernos com pack.tutorKB): typos, pontuação por conceito, contas, dicionário, escolhas ---------- */
const TYPO = [[/\bn\b(?= (entendi|entendo|sei|consegui))/g, 'nao'], [/\b(naum|nn)\b/g, 'nao'], [/\b(entedi|intendi|entendir|entendii|entendo nada)\b/g, 'entendi'],
  [/\b(exenplo|ezemplo|exemplu|exenplu|exemplos)\b/g, 'exemplo'], [/\b(pq|pk|porq|porqe|purque|porque)\b/g, 'por que'], [/\b(oq|oque|quq)\b/g, 'o que'], [/\bvc\b/g, 'voce'],
  [/\bq\b/g, 'que'], [/\b(explika|esplica|isplica|explca|expica)\b/g, 'explica'], [/\b(tbm|tb)\b/g, 'tambem'], [/\b(mim testa|me testa|testa eu)\b/g, 'me teste'], [/\b(cmo|comu)\b/g, 'como']];
const fixTypos = (t) => TYPO.reduce((s, [re, r]) => s.replace(re, r), t);
const SPECIAL = new Set(['mediaEmotion', 'aboutMe', 'nav', 'private', 'noFootball', 'reviewWrong', 'meta', 'whoami']);
const SH_HOW = /\b(como (e que |que )?(eu )?(faz|faco|fazer|resolve|resolvo|resolver|calcula|calculo|calcular|usa|uso|usar|monta|monto|se faz|se usa|se calcula|funciona|acho|achar|descobre|descobrir|transforma|transformo|converte|converto|responde|respondo)|passo a passo|me ensina|ensina)\b/;
const SH_DEF = /\b(o que e|o que sao|que e isso|o que significa|significa|significado|quer dizer|definicao|o que quer dizer)\b/;
const SH_VOC = /\b(significa|traduz|traducao|traduzir|em ingles|em portugues|como (se )?(diz|fala|escreve)|que palavra|o que e|o que quer dizer)\b/;
const SH_ORDER = ['test', 'harder', 'easier', 'other', 'example', 'compare', 'summary', 'why'];
function sharpIntent(t) {
  for (const [k, re] of INTENTS) if (SPECIAL.has(k) && re.test(t)) return k;
  if (/\bcomo (se )?(diz|fala|escreve)\b/.test(t)) return 'def';
  for (const k of SH_ORDER) { const e = INTENTS.find(x => x[0] === k); if (e && e[1].test(t)) return k; }
  if (SH_HOW.test(t)) return 'how';
  if (SH_DEF.test(t)) return 'def';
  for (const k of ['exer', 'visual']) { const e = INTENTS.find(x => x[0] === k); if (e && e[1].test(t)) return k; }
  const sp = INTENTS.find(x => x[0] === 'speak'); if (sp && sp[1].test(t) && contentToks(t).length === 0) return 'speak';
  return null;
}
const STOP = new Set('o a os as um uma uns umas de do da dos das e que eu voce me te se em no na nos nas pra pro para por com qual quais isso isto esse essa entao tipo sobre tem ter faz fazer fala falar explica explicar explique quero queria sei saber ta to tou mim meu minha como porque quando onde ou mais muito the of and it eh ai la ja nao sim oi ola por favor ajuda ajude duvida tenho tava estou esta'.split(' '));
const IW = new Set('entendi entendo exemplo outro outra jeito forma maneira resolve resolver calcula calcular faco significa teste testa quiz facil simples dificil novo assim manda mostra mostrar resume resumo diferenca ensina passo usar uso usa funciona porque por que diz escreve palavra pergunta perguntas exercicio exercicios treino treinar consigo consegui nada coisa materia ingles portugues matematica'.split(' '));
function lev(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const cur = [i]; let low = i;
    for (let j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (cur[j] < low) low = cur[j]; }
    if (low > max) return max + 1; prev = cur; }
  return prev[b.length];
}
function termsOf(c) {
  if (c._terms) return c._terms;
  return (c._terms = [c.n, ...(c.a || []), ...(c.q || [])].map(x => norm(x)).filter(Boolean));
}
function scoreAll(pack, t) {
  const T = ' ' + t + ' ', toks = t.split(' ').filter(w => w && !STOP.has(w));
  const out = [];
  for (const c of pack.concepts) {
    let best = 0, hits = 0;
    for (const tt of termsOf(c)) {
      let sc = 0;
      if (tt.includes(' ')) { if (T.includes(' ' + tt + ' ')) sc = 2 + tt.split(' ').length; }
      else if (!STOP.has(tt)) for (const w of toks) {
        let s = 0;
        if (w === tt) s = 3;
        else if (tt.length >= 4 && w.length >= 4 && lev(w, tt, tt.length >= 7 ? 2 : 1) <= (tt.length >= 7 ? 2 : 1)) s = 2;
        else if (tt.length >= 6 && w.length >= 6 && (w.startsWith(tt.slice(0, 6)) || tt.startsWith(w.slice(0, 6)))) s = 1.2;
        if (s > sc) sc = s;
      }
      if (sc) { hits++; if (sc > best) best = sc; }
    }
    if (best) out.push({ c, s: best + 0.25 * (hits - 1) });
  }
  return out.sort((a, b) => b.s - a.s);
}
const contentToks = (t) => t.split(' ').filter(w => w.length > 2 && !STOP.has(w) && !IW.has(w));
function vocabHit(pack, t) {
  if (!pack.vocab) return null;
  const T = ' ' + t + ' '; let best = null;
  for (const v of pack.vocab) for (const [w, lang] of [[norm(v.en), 'en'], [norm(String(v.pt).split('/')[0].split('(')[0]), 'pt']]) {
    if (w && T.includes(' ' + w + ' ') && (!best || w.length > best.w.length)) best = { v, w, lang };
  }
  return best;
}
const CHO = (c) => [{ l: 'Me teste', m: 'test' }, { l: 'Explica de outro jeito', m: 'other' }, { l: 'Me dá um exemplo', m: 'example' }];
function sharpNotFound(pack, t, sc, ctx) {
  const off = OFFLINE_KIND.find(([, re]) => re.test(t));
  let cands = (sc || []).filter(x => x.s > 0).slice(0, 3).map(x => x.c);
  if (cands.length < 3) {
    const extra = [ctx.screen.concept, ...ctx.recent_weak_points].map(id => byId(pack, id)).filter(Boolean);
    const perTopic = []; const seen = new Set(); for (const c of pack.concepts) if (!seen.has(c.t)) { seen.add(c.t); perTopic.push(c); }
    for (const c of [...extra, ...perTopic]) { if (cands.length >= 5) break; if (!cands.includes(c)) cands.push(c); }
  }
  const head = off ? OFFLINE_TEXT[off[0]].split('.')[0] + '. ' : 'Hmm, não tenho certeza do que você quis perguntar. ';
  return { text: head + 'É sobre algum destes? Toque para eu explicar.' + (pack.tutorHint ? ' ' + pack.tutorHint : ''), src: 'meta', choices: cands.map(c => ({ l: c.n, ask: c.n })) };
}
function sharpCompose(c, mode, P, hist) {
  const used = hist.filter(m => m.role === 'ai' && m.concept === c.id).map(m => m.mode);
  const b = P.band, base = b === 'kid' ? lv(c.s, b) : (lv(c.d, b) || lv(c.s, b));
  let text, m = mode;
  const order = ['easier', 'other', 'example', 'summary'];
  const pickNew = (pref) => { for (const k of [pref, ...order]) if (!used.includes(k)) return k; return pref; };
  if (mode === 'easier' || mode === 'other') m = pickNew(mode === 'easier' ? 'easier' : 'other');
  if (mode === 'example' && used.includes('example')) m = 'other';
  switch (m) {
    case 'how': text = `${lv(c.s, b)} Exemplo: ${lv(c.ex, b) || ''}`; break;
    case 'easier': text = lv(c.an, b) || base; break;
    case 'other': text = lv(c.ana, b) || lv(c.an, b) || base; break;
    case 'example': text = lv(c.ex, b) || base; break;
    case 'why': text = lv(c.why, b) || base; break;
    case 'compare': text = lv(c.cmp, b) || lv(c.al, b) || base; break;
    case 'summary': text = lv(c.sum, b) || sentences(base, 1); break;
    case 'visual': text = lv(c.sum, b) || base; break;
    default: m = 'def'; text = base;
  }
  return { text, mode: m };
}

EA.Tutor = {
  provider: 'local-rules-v1',
  context() {
    const profile = EA.profiles.active(), pack = EA.pack(), S = EA.state();
    return {
      active_profile: profile ? { id: profile.id, display_name: profile.display_name, age: profile.age, education_level: profile.education_level, grade: profile.grade, goal: profile.goal } : null,
      persona: EA.persona(profile),
      active_content_pack: pack ? { id: pack.id, subject: pack.subject, title: pack.title, subtitle: pack.subtitle } : null,
      screen: EA.ctx.get(),
      recent_weak_points: pack && S ? EA.weakConcepts(pack, S) : [],
      preferred_modes: S ? Object.entries(S.modes).sort((a, b) => b[1] - a[1]).map(([k]) => k) : [],
    };
  },
  answer(input, forcedMode) {
    const ctx = this.context(), P = ctx.persona, pack = EA.pack(), S = EA.state();
    const sharp = !!(pack && pack.tutorKB);
    const t = sharp ? fixTypos(norm(input)) : norm(input);
    const hist = S ? S.tutor : [];
    const last = [...hist].reverse().find(m => m.role === 'ai' && m.concept);
    let intent = forcedMode || (sharp ? sharpIntent(t) : (INTENTS.find(([, re]) => re.test(t)) || [null])[0]);

    if (intent === 'mediaEmotion') return { text: 'Eu não consigo saber como alguém estava se sentindo olhando um vídeo ou uma foto. Se quiser, me conta você como foi aquele dia.', src: 'meta' };
    if (intent === 'aboutMe') return { text: OFFLINE_TEXT.personal, src: 'offline' };
    if (intent === 'private') return { text: 'Essa informação fica na memória privada do EXPLICA AI, que não está disponível neste modo. Não vou chutar.', src: 'offline' };
    if (intent === 'noFootball') { if (S) S.noFootball = true; return { text: 'Combinado: sem exemplos de futebol daqui pra frente.', src: 'meta' }; }
    if (intent === 'nav') {
      const want = (t.match(/\b(geografia|historia|matematica|ciencias|portugues|ingles)\b/) || [])[1];
      const pk = EA.packsFor(ctx.active_profile?.id).find(p => !want || norm(p.subject) === want);
      return pk ? { text: `Voltando para o caderno de ${pk.subject}.`, src: 'meta', link: { href: `#/c/${pk.id}/home`, label: `Abrir ${pk.subject} — ${pk.title}` } } : { text: 'Ainda não tem caderno dessa matéria.', src: 'meta' };
    }
    // sem caderno aberto: apenas orientação
    if (!pack) {
      const list = EA.packsFor(ctx.active_profile?.id).map(p => `${p.icon} ${p.subject} — ${p.title}`);
      return { text: list.length ? `Abra um caderno para eu explicar com base no seu material: ${list.join(', ')}.` : 'Você ainda não tem cadernos. Em breve dá para criar um a partir de PDF, foto ou texto.', src: 'meta' };
    }
    if (ctx.screen.exam && intent !== 'meta') return { text: 'Durante o simulado eu não dou dicas. Quando terminar, posso explicar cada erro.', src: 'meta' };
    if (intent === 'meta') {
      const scr = ctx.screen.title ? ` Agora você está em: ${ctx.screen.title}.` : '';
      return { text: `Você está estudando ${pack.subject} — ${pack.title} (${pack.subtitle}).${scr}`, src: 'meta' };
    }
    if (intent === 'whoami') {
      const p = ctx.active_profile; const lvl = [p.grade, p.education_level].filter(Boolean).join(' · ');
      return { text: `Este é o perfil ${p.display_name}${lvl ? ` (${lvl})` : ''}. Eu adapto as explicações para esse perfil.`, src: 'meta' };
    }
    if (intent === 'speak') {
      const lastAi = [...hist].reverse().find(m => m.role === 'ai' && m.speak);
      return { text: lastAi ? 'Ouvindo a última explicação.' : 'Ainda não expliquei nada. Pergunte algo primeiro.', src: 'meta', speakNow: lastAi && lastAi.speak };
    }

    // caderno afiado: conta com passo a passo e dicionário antes de procurar conceito
    let sc = null, alt = null;
    if (sharp && !forcedMode) {
      if (pack.solve && /\d/.test(input)) { const r = pack.solve(input); if (r) { if (r.concept) this.recent = r.concept;
        return { text: r.text, steps: r.steps, src: 'extra', concept: r.concept || undefined, mode: 'solve', choices: r.concept ? [{ l: 'Explica a regra', ask: (byId(pack, r.concept) || {}).n || 'Explica' }, { l: 'Me teste', m: 'test' }] : null }; } }
      if ((pack.tutorNeg || []).some(re => re.test(t))) return sharpNotFound(pack, t, null, ctx);
      sc = scoreAll(pack, t);
      const top = sc[0];
      const off = OFFLINE_KIND.some(([, re]) => re.test(t));
      if (off && (!top || top.s < 3.5)) return sharpNotFound(pack, t, null, ctx);
      const vh = vocabHit(pack, t);
      const strongV = /\b(significa|traduz|traducao|traduzir|como (se )?(diz|fala|escreve)|o que e|o que quer dizer|que palavra)\b/.test(t);
      const vOk = vh && (strongV || !top || top.s < 2 || top.c.id === vh.v.c || (/\bem (ingles|portugues)\b/.test(t) && top.s < 4) || (contentToks(t).length <= 1 && top.s < 4));
      if (vOk && (vh.lang === 'en' || /\bcomo (se )?(diz|fala|escreve)\b/.test(t) || (/\bingles\b/.test(t) && contentToks(t).length <= 2))) {
        const vc = byId(pack, vh.v.c); if (vc) this.recent = vc.id;
        return { text: `${vh.v.en} = ${vh.v.pt}.${vh.v.note ? ' Atenção: ' + vh.v.note + '.' : ''}${vc && !norm(lv(vc.s, P.band)).includes(norm(vh.v.en) + ' ') ? ' ' + sentences(lv(vc.s, P.band), 2) : ''}`, src: 'extra', concept: vc ? vc.id : undefined, mode: 'vocab', speakEn: vh.v.en, choices: vc ? CHO(vc) : null };
      }
    }
    // resolve o conceito: texto → pronome/intenção → tela → última conversa
    let c = sharp ? null : findConcept(pack, input);
    if (sharp && !forcedMode) { sc = sc || scoreAll(pack, t); if (sc[0] && sc[0].s >= 2) { c = sc[0].c; if (sc[1] && sc[1].s >= sc[0].s - 0.5) alt = sc[1].c; } }
    const recent = this.recent && byId(pack, this.recent);
    if (intent === 'reviewWrong') {
      const wq = S ? pack.questions.filter(q => S.wrong[q.id]).sort((a, b) => S.wrong[a.id] - S.wrong[b.id]) : [];
      if (!wq.length) return { text: 'Você ainda não errou nenhuma questão deste caderno. Quer um teste rápido para começar?', src: 'meta' };
      this.recent = wq[0].c || this.recent;
      return { text: `Separei ${Math.min(wq.length, 6)} ${wq.length > 1 ? 'questões que você errou' : 'questão que você errou'}. Vamos refazer.`, src: 'material', concept: wq[0].c, quiz: wq.slice(0, 6) };
    }
    const ctxOk = !sharp || forcedMode || PRONOUN.test(t) || contentToks(t).length === 0;
    if (!c && (PRONOUN.test(t) || intent) && ctxOk) c = recent || byId(pack, ctx.screen.concept) || (last && byId(pack, last.concept)) || (pack.focus && byId(pack, pack.focus));
    if (!c) return sharp ? sharpNotFound(pack, t, sc, ctx) : offlineAnswer(t, pack);

    if (intent === 'test' || intent === 'exer' || intent === 'harder') {
      const qs = pack.questions.filter(q => q.c === c.id || (c.rel || []).includes(q.c));
      let pool = qs.length ? qs : pack.questions.filter(q => q.t === c.t);
      // nível opcional (q.lv 1–3): "fácil" → 1 · "mais difícil" → 3 (só quando o caderno define níveis)
      const want = intent === 'harder' || /\bdificil|desafiador\b/.test(t) ? 3 : /\b(facil|simples|basico)\b/.test(t) ? 1 : 0;
      if (want && pool.some(q => q.lv)) { const lvl = pool.filter(q => q.lv === want); const near = pool.filter(q => want === 3 ? q.lv >= 2 : q.lv <= 1); pool = lvl.length ? lvl : near.length ? near : pool; }
      this.recent = c.id;
      const lbl = want === 3 ? 'mais difíceis' : want === 1 ? 'fáceis' : '';
      return { text: intent === 'test' ? `Vamos ver se ficou: ${c.n}.` : `Separei exercícios ${lbl ? lbl + ' ' : ''}sobre ${c.n}.`, src: 'material', concept: c.id, quiz: EA.shuffle(pool).slice(0, intent === 'test' ? 2 : 3) };
    }

    // correção de erro comum ("Pantanal fica na Amazônia?")
    if (!intent || intent === 'why') {
      const mis = (c.m || []).find(m => m.k.every(k => t.includes(norm(k))));
      if (mis) { this.recent = c.id; } if (mis) return { text: styleText(lv(mis.r, P.band), { ...P, maxSentences: 4 }), src: 'material', concept: c.id, mode: 'fix', warn: true };
    }

    if (sharp) {
      this.recent = c.id;
      const o = sharpCompose(c, intent && !['exer', 'speak'].includes(intent) ? intent : 'def', P, hist);
      let text = o.text.replace(/\s{2,}/g, ' ').trim(); if (!P.emoji) text = text.replace(EMO, '').trim();
      if ((intent === 'easier' || intent === 'other') && P.dont) text = P.dont + ' ' + text;
      const al = ['def', 'how', 'example', 'easier'].includes(o.mode) && c.al ? lv(c.al, P.band) : '';
      const weak = ctx.recent_weak_points.includes(c.id) && c.weakTip ? lv(c.weakTip, P.band) : '';
      const choices = CHO(c); if (alt && alt.id !== c.id) choices.push({ l: 'Era sobre ' + alt.n + '?', ask: alt.n });
      return { text, src: 'extra', concept: c.id, mode: o.mode, vis: c.vis, al, weak, close: c.close || P.close, choices };
    }
    let mode = intent || 'def';
    if (intent === 'easier' || intent === 'other') {
      const used = hist.filter(m => m.role === 'ai' && m.concept === c.id).map(m => m.mode);
      const base = P.band === 'adult' ? ['summary', 'example', 'compare', 'visual', 'easier'] : ['easier', 'example', 'compare', 'visual', 'summary'];
      const st = (S && S.strat) || {}, sc = (m) => st[m] ? (st[m][1] + 1) / (st[m][0] + 2) : 0.5;
      const seq = [...base].sort((a, b) => sc(b) - sc(a));
      mode = seq.find(m => !used.includes(m) && m !== (last && last.mode)) || seq.find(m => m !== (last && last.mode)) || seq[0];
    }
    if (mode === 'def' && P.band === 'kid' && ctx.preferred_modes[0] === 'visual' && c.vis) mode = 'visual';
    this.recent = c.id;
    const out = compose(c, mode, P);
    let text = styleText(out.text, P);
    if (intent === 'easier' || intent === 'other') text = P.dont + ' ' + text;
    else if (mode === 'def' && P.open.length > 1 && P.band === 'kid') text = pick(P.open.slice(0, 1)) + text;
    const weak = ctx.recent_weak_points.includes(c.id) && c.weakTip ? styleText(lv(c.weakTip, P.band), { ...P, maxSentences: 2 }) : '';
    return { text, src: out.src, concept: c.id, mode, vis: out.vis, weak, close: P.close };
  },
};
/* AI_PROVIDER — interface comum (Cognitive Core v3 §10).
   LOCAL_PEDAGOGICAL_PROVIDER: este motor, sempre disponível (offline, sem dados privados).
   REMOTE_LLM_PROVIDER: API privada no VPS (/v1/explain). Só ativa com api_base + sessão autenticada;
   o token vem do login em tempo de execução, nunca do bundle. Falha/timeout → volta ao local. */
const NOT_UNDERSTOOD = /\b(nao entendi|nao entendo|nao sei|mais facil|explica de novo|como assim|nao consegui|simplifica)\b/;
EA.AI = {
  providers: {
    local: { id: 'LOCAL_PEDAGOGICAL_PROVIDER', available: () => true, generate: (q, m) => EA.Tutor.answer(q, m) },
    remote: {
      id: 'REMOTE_LLM_PROVIDER',
      available: () => !!(EA.settings && EA.settings.api_base && EA.session && EA.session.access_token),
      async generate(q, m) {
        const ac = new AbortController(), to = setTimeout(() => ac.abort(), 12000);
        try {
          const ctx = EA.Tutor.context();
          const r = await fetch(EA.settings.api_base.replace(/\/$/, '') + '/v1/explain', { method: 'POST', signal: ac.signal,
            headers: { 'content-type': 'application/json', authorization: 'Bearer ' + EA.session.access_token },
            body: JSON.stringify({ profile_id: ctx.active_profile && ctx.active_profile.id, question: q, mode: m || null, session_id: EA.session.session_id || null,
              screen: { pack_id: ctx.active_content_pack && ctx.active_content_pack.id, screen: ctx.screen.title || null, concept: ctx.screen.concept || null } }) });
          if (!r.ok) throw new Error('api ' + r.status);
          const j = await r.json(), k = (j.provenance_ui && j.provenance_ui[0] && j.provenance_ui[0].key) || 'general';
          const nav = j.action && j.action.type === 'OPEN_PACK' ? EA.packsFor(ctx.active_profile && ctx.active_profile.id).find(p => !j.action.subject || norm(p.subject) === j.action.subject) : null;
          return { text: j.text, src: k === 'meta' ? 'meta' : k, mode: j.strategy ? j.strategy.toLowerCase() : null, provider: j.provider,
            link: nav ? { href: `#/c/${nav.id}/home`, label: `Abrir ${nav.subject} — ${nav.title}` } : undefined };
        } finally { clearTimeout(to); }
      },
    },
  },
  status() { return this.providers.remote.available() ? 'REMOTE' : 'LOCAL'; },
  async ask(q, m) {
    const S = EA.state();
    // §21: sinal de sucesso/falha da estratégia anterior
    if (S && S.lastStrat) {
      const fail = NOT_UNDERSTOOD.test(norm(q)) || m === 'easier' || m === 'other';
      S.strat = S.strat || {}; const e = S.strat[S.lastStrat] || [0, 0]; S.strat[S.lastStrat] = [e[0] + 1, e[1] + (fail ? 0 : 1)]; S.lastStrat = null;
    }
    let r;
    if (this.providers.remote.available()) { try { r = await this.providers.remote.generate(q, m); } catch (e) { r = null; } }
    if (!r) r = this.providers.local.generate(q, m);
    if (S && r.mode && (NOT_UNDERSTOOD.test(norm(q)) || m === 'easier' || m === 'other')) S.lastStrat = r.mode;
    return r;
  },
};
})();
