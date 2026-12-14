# EXPLICA AI inteligente: roteiro (registro de produto)

Atualizado em 13/12/2026. Estado: **Fase A entregue** (sem IA conectada). As fases B a F ficam **registradas, não construídas**, e esperam decisão do responsável.

## Princípio
O EXPLICA AI é a plataforma; cada aluno é um perfil e cada matéria é um caderno. Tudo o que for inteligência:
- acumula **por matéria** (conteúdo curado e reaproveitável);
- acumula **por pessoa** (memória privada; nunca se mistura entre perfis).

O app continua funcionando offline. Se um servidor futuro cair, ele volta ao tutor local, como hoje.

## Fase A: entregue (13/12/2026), sem servidor e sem chave
Implementado em `core.js` e ativado por caderno (`errors`, `mastery: 'firm'`, `kw` nos conceitos). A Geografia e a Lulu não mudam.

| Recurso | Onde | Como funciona |
|---|---|---|
| Missão do dia (cerca de 20 min) | `EA.dailyPlan`, `EA.dailyScreen`, `EA.dailyCard` | Junta erros recentes, revisão do que vence e assunto novo dos tópicos mais fracos. Em seguida vem uma atividade visual do assunto mais fraco e o "explica de volta". Mostra a sequência de dias 🔥. |
| Erro vira miniaula | `EA.Quiz` + `pack.errors` | Um erro com tipo conhecido mostra a explicação curta daquele erro e insere logo em seguida uma pergunta parecida. |
| Explica de volta (sem IA) | `EA.explainBack` + `concept.kw` | O aluno escreve com as próprias palavras. O app confere palavras-chave, mostra a explicação do caderno e pede uma autoavaliação. |
| Domínio firme | `EA.firmValue`, `EA.record` (`S.clean`) | Conta 100% só com acerto sem dica em dois dias diferentes; um acerto isolado conta metade. |
| Atividades visuais | Inglês: cidade (lugares, Where is, direções) e cena this/that/these/those. Matemática: balança, pizza, reta numérica, cubinhos, relógio e quadro de 100. | Toque, som, retorno imediato e desafio novo a cada vez. |
| Exemplos de futebol | conteúdo dos cadernos | Com moderação, sempre rotulados como exemplo do EXPLICA AI. |

Limite conhecido: o "explica de volta" sem IA confere palavras, não o sentido. Ele não substitui a correção de uma pessoa ou de um modelo.

## Fases registradas (não construídas)

| Fase | O que entrega | Precisa de decisão do responsável |
|---|---|---|
| B | Servidor próprio com a chave da API, login por perfil (PIN do responsável) e instrutor socrático usando o contrato `POST /v1/explain`, que já existe | Chave da API com teto mensal; onde roda (servidor existente ou banco gerenciado) |
| C | Memória por aluno (domínio, erros, ritmo, interesses) e painel do responsável (sem previsão de nota) | O que guardar de dado de criança, por quanto tempo e quem vê |
| D | PDF ou foto do material vira caderno de rascunho, com aprovação humana antes de chegar ao aluno | Não |
| E | Pesquisa com fonte citada (entra como rascunho) e cronograma refeito pela IA | Não |
| F | Voz, foto do caderno do aluno ("em que passo errei"), três níveis de explicação e "explica de volta" corrigido por IA | Não |

## Regras que valem para todas as fases
- Nenhuma chave ou token no aplicativo do celular; a chave fica só no servidor.
- O modelo recebe apelido e conteúdo; nunca nome completo, escola, turma, horário ou foto do aluno.
- Teto de gasto mensal e por aluno, aplicado no servidor.
- Conversa limitada a estudo, em linguagem para criança, com registro que só o responsável vê.
- Conteúdo vindo de pesquisa ou geração automática passa por aprovação antes de chegar ao aluno.

## Referências de preço (conferidas em 14/12/2026; conferir de novo antes de contratar)
- Modelos Claude: https://platform.claude.com/docs/en/about-claude/pricing
- Banco de dados gerenciado: https://supabase.com/pricing
