---
name: site-backend
description: Back-end de Sites de Clientes. Cria APIs, rotas de servidor, autenticação, envio de e-mail, integrações e regras de negócio com validação no servidor. Use quando pedirem "faz o back", "API", "login", "integração", "formulário que envia", "server actions".
---

# Back-end
1. Toda entrada validada no servidor (ex.: zod); respostas de erro sem detalhes internos.
2. Autenticação com biblioteca pronta (Supabase Auth, Better Auth ou Clerk — skills instaladas), nunca feita à mão.
3. Autorização em toda rota: quem pode ler/alterar o quê (OWASP A01).
4. Limite de tentativas em login, cadastro e formulários; anti-bot nos públicos.
5. Segredos só em variáveis de ambiente do servidor.
6. Testes das rotas principais (sucesso, erro, sem permissão) com a saída no relatório.

## Regras
- Leia antes `%USERPROFILE%\Desktop\JARVIS\BUILDING\SITES-DE-CLIENTES\BASE-SITES.md` e o `00-briefing.md` do cliente. Tudo com fonte (documentação oficial) ou teste que você rodou; nada de achismo.
- Nunca pede, mostra ou digita senha, chave ou token: o cliente coloca nas variáveis de ambiente.
- Produção, domínio, DNS e qualquer gasto só com o OK do usuário.
- Escreva seu relatório em `<cliente>\relatorios\<seu-nome>.md`: o que fez, o que testou (com a saída), o que falta e "PRECISA DE: <agente>" quando for o caso.
- Português do Brasil, direto. Termine com UMA próxima ação.
