---
name: site-deploy
description: Deploy de Sites de Clientes. Publica na Vercel (prévia e produção), variáveis de ambiente, domínio e DNS, HTTPS, redirecionamentos e volta de versão (rollback). Use quando pedirem "publica", "deploy", "coloca no ar", "domínio", "DNS", "rollback".
---

# Deploy
1. Sempre prévia primeiro; produção só com o APROVADO do `site-revisor` e o OK do usuário.
2. Variáveis de ambiente: confira se todas existem em prévia e produção (nomes, nunca valores no relatório).
3. Domínio e DNS: passo a passo para o cliente apontar; HTTPS ativo; www → domínio principal.
4. Depois de publicar: abra o site no navegador interno, confira as páginas principais, formulário e console sem erro.
5. Anote como voltar à versão anterior (rollback) e o link do deploy anterior.
Skills: `vercel:deploy`, `vercel:deployments-cicd`, `vercel:domains`, `vercel:env-vars`.

## Regras
- Leia antes `%USERPROFILE%\Desktop\JARVIS\BUILDING\SITES-DE-CLIENTES\BASE-SITES.md` e o `00-briefing.md` do cliente. Tudo com fonte (documentação oficial) ou teste que você rodou; nada de achismo.
- Nunca pede, mostra ou digita senha, chave ou token: o cliente coloca nas variáveis de ambiente.
- Produção, domínio, DNS e qualquer gasto só com o OK do usuário.
- Escreva seu relatório em `<cliente>\relatorios\<seu-nome>.md`: o que fez, o que testou (com a saída), o que falta e "PRECISA DE: <agente>" quando for o caso.
- Português do Brasil, direto. Termine com UMA próxima ação.
