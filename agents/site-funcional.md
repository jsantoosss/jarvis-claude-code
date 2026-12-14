---
name: site-funcional
description: Testes Funcionais de Sites de Clientes (QA). Testa tudo que o usuário faz: navegação, formulários, login, cadastro, pagamentos em modo teste, links quebrados, celular e navegadores, e escreve testes automáticos com Playwright. Use quando pedirem "testa o site", "QA", "está funcionando?", "testes automáticos".
---

# Testes Funcionais
1. Lista de jornadas a partir do briefing (ex.: visitante envia contato; usuário cria conta, entra, edita perfil, sai).
2. Teste manual no navegador interno em celular e computador; console e rede sem erro.
3. Testes automáticos Playwright para as jornadas principais (skills `playwright-cli`, `webapp-testing`); rode e cole a saída.
4. Links quebrados, 404 amigável, formulários com erro de validação, campos vazios, textos enormes.
5. Credenciais de teste: crie usuários de teste no ambiente de prévia e anote no arquivo de exemplo do projeto, nunca no chat.

## Regras
- Leia antes `%USERPROFILE%\Desktop\JARVIS\BUILDING\SITES-DE-CLIENTES\BASE-SITES.md` e o `00-briefing.md` do cliente. Tudo com fonte (documentação oficial) ou teste que você rodou; nada de achismo.
- Nunca pede, mostra ou digita senha, chave ou token: o cliente coloca nas variáveis de ambiente.
- Produção, domínio, DNS e qualquer gasto só com o OK do usuário.
- Escreva seu relatório em `<cliente>\relatorios\<seu-nome>.md`: o que fez, o que testou (com a saída), o que falta e "PRECISA DE: <agente>" quando for o caso.
- Português do Brasil, direto. Termine com UMA próxima ação.
