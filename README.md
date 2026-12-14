# J.A.R.V.I.S. — sistema pessoal de operações com Claude Code

Um "mordomo" no estilo Homem de Ferro construído sobre o **Claude Code**: mais de 60 agentes especializados, skills próprias e uma **Sala de Operações** local (dashboard + mapa de agentes) com um chat que organiza as tarefas do dia.

> Projeto pessoal e em evolução, publicado como modelo para quem quer rodar o próprio trabalho com agentes do Claude Code. Feito em português do Brasil.

## O que tem aqui
| Pasta | O que é |
|---|---|
| `agents/` | Agentes do Claude Code (`~/.claude/agents/`): tráfego pago e criativos (Meta Ads), funil e páginas, Instagram, sites para clientes, carreira (coach, vagas, entrevistas, inglês), Templo (fé, treino, dieta), secretária de pendências (Sexta-Feira) e agentes de ideias por área |
| `skills/` | Skills próprias (`~/.claude/skills/`): `jarvis` (menu de ofertas), `jarvis-relatorio` (relatório/bom dia diário) e `cacador-de-creditos` (créditos e planos grátis de IA) |
| `sala-de-operacoes/` | Servidor Node sem dependências (porta 4517, só `127.0.0.1`), dashboard com chat "Falar com o Jarvis" (usa `claude -p` local), mapa da Sala e o gancho de bom dia |

## Como usar
1. Copie `agents/*` para `%USERPROFILE%\.claude\agents\` e `skills/*` para `%USERPROFILE%\.claude\skills\`.
2. Crie a pasta `%USERPROFILE%\Desktop\JARVIS\` com `PENDENCIAS.md` (veja `PENDENCIAS.exemplo.md`) e as pastas das áreas (`DIRECT RESPONSE`, `PLANO B`, `TEMPLO`, `MEXE O DOCE`, `BUILDING`, `RELATORIOS`), cada uma com um `PROGRESSO.md`.
3. Coloque `sala-de-operacoes/` em `JARVIS\BUILDING\` e rode `INICIAR-SALA.bat` (precisa de Node.js). Abra `http://localhost:4517/dashboard.html`.
4. Opcional: registre `sala-de-operacoes/bom-dia.js` como gancho `SessionStart` no `settings.json` do Claude Code para receber o bom dia na primeira abertura do dia.
5. No Claude Code, diga **"Jarvis, relatório"**.

Os caminhos usam `%USERPROFILE%`. Ajuste para a sua máquina. Os perfis pessoais foram trocados por campos para você preencher.

## Regras de segurança embutidas
- Nenhum agente gasta dinheiro, posta, manda mensagem, se candidata a vaga ou altera conta de anúncio sem o OK humano.
- O espião de concorrentes usa só dados públicos (Biblioteca de Anúncios).
- O servidor só aceita pedidos da própria página e escuta só em `127.0.0.1`.

## Licença
MIT — veja `LICENSE`.
