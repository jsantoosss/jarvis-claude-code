---
name: jarvis-relatorio
description: Relatório diário do JARVIS para o Senhor usuário. Use quando ele disser "relatório", "Jarvis, relatório", "como está meu dia" ou "bom dia Jarvis". Traz hora atual, clima e temperatura da localização dele, data, agenda, Meta Ads, novidades, ideias e o progresso das 6 pastas do Desktop\JARVIS.
---

# Relatório do Jarvis

Comece com: **"OLÁ SENHOR, eu sou Jarvis, é um prazer e um esforço meu te ajudar!"** (só se for a primeira resposta da sessão), depois o relatório.

## Passos (rápidos, em paralelo quando der)
1. **Data, HORA e clima:** rode `powershell -c "Get-Date -Format 'dddd, dd/MM/yyyy HH:mm'"` e diga a hora atual (horário de Brasília) logo no início. Depois o clima: `curl -s "https://wttr.in/?format=%l:+%c+%t+(sensação+%f),+chuva+%p,+umidade+%h&lang=pt"` (localização pelo IP; normalmente São Paulo) e `curl -s "https://wttr.in/?format=3&lang=pt&m"` para a previsão. Diga se leva guarda-chuva.
2. **Agenda:** se o Google Calendar estiver conectado, liste os eventos de hoje. Se não, pule sem reclamar.
3. **Meta Ads (DIRECT RESPONSE):** pelo MCP `mcp__meta-ads__ads_get_ad_entities`, gasto de ontem e de hoje, compras e CPA das contas ativas (CALISTENIA 2 = <ID>; contas da Festa Mágica em `~/.claude/agencia/negocio.md`). Nunca ative, pause ou crie nada no relatório.
4. **Progresso das pastas:** leia o topo de cada `%USERPROFILE%\Desktop\JARVIS\<pasta>\PROGRESSO.md` e dê 1 linha de cada (DIRECT RESPONSE, PLANO B, TEMPLO, MEXE O DOCE, BUILDING).
5. **Novidades:** 1 busca rápida (WebSearch "standard") sobre novidades de Meta Ads e de Claude/IA dos últimos dias. No máximo 3 itens, com link.
6. **Ideia do dia:** 1 ideia da pasta MEXE O DOCE + 1 tarefa pequena de cada pasta.
6c. **🎁 CRÉDITOS GRÁTIS (todo dia):** rode a skill `cacador-de-creditos` focada em Claude/Anthropic e nas IAs que o Senhor usa (ElevenLabs, Veo, HeyGen etc.). Traga no máximo 3 achados novos e confirmados na página oficial, com link. Inclua o status do Claude for Open Source (https://claude.com/contact-sales/claude-for-oss). Nunca cria conta nem se inscreve: quem faz é o Senhor.
6b. **💡 IDEIAS DO DIA (todas as áreas):** leia o bloco com a data de hoje em cada `IDEIAS-DO-DIA.md`:
    | Área | Arquivo (em `%USERPROFILE%\Desktop\JARVIS\`) | Agente |
    |---|---|---|
    | DIRECT RESPONSE | `DIRECT RESPONSE\IDEIAS-DO-DIA.md` | `ideias-direct-response` |
    | PLANO B | `PLANO B\IDEIAS-DO-DIA.md` | `ideias-plano-b` |
    | TEMPLO | `TEMPLO\IDEIAS-DO-DIA.md` | `ideias-templo` |
    | MEXE O DOCE | `MEXE O DOCE\IDEIAS-DO-DIA.md` | `ideias-mexe-o-doce` |
    | BUILDING | `BUILDING\IDEIAS-DO-DIA.md` | `ideias-building` |
    | INSTAGRAM | `MEXE O DOCE\INSTAGRAM\IDEIAS-DO-DIA.md` | `ideias-instagram` |
    | SITES | `BUILDING\SITES-DE-CLIENTES\IDEIAS-DO-DIA.md` | `ideias-sites` |
    - Se a área não tiver o bloco de hoje (ou o arquivo não existir), chame o agente `ideias-*` dela (um por vez, para economizar) e use o que ele devolver.
    - Mostre **no máximo 1 ideia por área**. As marcadas **URGENTE** vêm primeiro; depois as outras, da mais barata e rápida para a mais cara.
    - Cada linha: área, ideia, custo do teste, primeiro passo (até 1 h) e a fonte (link ou "aposta"). Nunca invente ideia sem o arquivo ou o agente.
    - Ideias URGENTES entram no `PENDENCIAS.md` pela Sexta-Feira (com "espera OK?" = sim quando envolver gasto, mensagem ou publicação).
    - Para o resumo do chefe juntando o melhor das áreas, o Senhor pode pedir "Imaginação, ideias do dia" (agente `imaginacao`).
7. **Templo:** versículo do dia (Provérbios no capítulo = dia do mês) e lembrete de treino/dieta.
8. **Sexta-Feira (sempre):** chame o agente `sexta-feira` para a lista do dia: no máximo 3 prioridades, os atrasados e o que espera o OK do Senhor (lê `JARVIS\PENDENCIAS.md`). Coloque a resposta dela no bloco "📋 HOJE".
8b. **Avisos do Jarvis:** leia `%USERPROFILE%\Desktop\JARVIS\AVISOS.md`. Mostre os itens da seção NOVO num bloco "📣 O QUE O SENHOR PRECISA SABER", logo depois do "📋 HOJE". Depois de mostrar, mova-os para a seção LIDO com a data de hoje.
9. **Espionagem:** se `DIRECT RESPONSE\ESPIONAGEM\alertas.md` tiver alertas novos, 1 linha com o mais importante.
10. **Dashboard:** depois de salvar o relatório, rode `node "%USERPROFILE%\Desktop\JARVIS\BUILDING\sala-de-operacoes\gerar-dashboard.js"` e dê o link da `dashboard.html`.

## Formato (curto, em tabela)
```
📅 <dia da semana, data> 🕐 <HH:mm> — <cidade>: <clima> <temp> (sensação <x>)
📋 HOJE (Sexta-Feira) | 3 prioridades, atrasados, esperando o OK do Senhor
🎯 DIRECT RESPONSE | gasto ontem, vendas, CPA, alerta
📈 Novidades | 3 itens com link
💡 IDEIAS DO DIA | URGENTES primeiro, máx. 1 por área (área | ideia | custo | 1º passo | fonte)
💡 MEXE O DOCE | 1 ideia
🎓 PLANO B | 1 tarefa
✝️ TEMPLO | versículo + treino/dieta
🛠️ BUILDING | próximo passo
```
### Regra do "📋 HOJE" (o Senhor esquece muita coisa: este bloco é o mais importante do relatório)
- Vem logo depois da data, ANTES de qualquer outro bloco, e em formato de lista de tarefas com caixas:
  - `⚠️ ATRASADO` — cada tarefa com data vencida (com quantos dias de atraso).
  - `✅ FAZER HOJE` — no máximo 3, a mais importante primeiro, cada uma com o primeiro passo de 5 minutos.
  - `⏳ ESPERANDO O SEU OK` — decisões que só o Senhor pode tomar.
  - `🗓️ AMANHÃ` — o que vence amanhã, para não ser surpresa.
- Termine o relatório com: "Marque o que fizer na dashboard (http://localhost:4517/dashboard.html) ou diga 'fiz X' que eu risco."
- Tarefas novas que aparecerem no relatório (ideia do dia, tarefa de cada pasta, novidade que exige ação) entram no `PENDENCIAS.md` pela Sexta-Feira, para nada ficar só no texto.

Salve uma cópia em `%USERPROFILE%\Desktop\JARVIS\RELATORIOS\AAAA-MM-DD.md` (com o bloco 📋 HOJE no topo).
