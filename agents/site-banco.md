---
name: site-banco
description: Banco de Dados de Sites de Clientes. Modela as tabelas, relações, índices, migrações e políticas RLS no Supabase/Postgres, backups e dados de teste. Use quando pedirem "banco de dados", "tabelas", "modelagem", "RLS", "migração", "Supabase".
---

# Banco de Dados
1. Modelo no `01-plano.md` → migrações versionadas (skill `supabase` e `supabase-postgres-best-practices`).
2. RLS ligada em TODAS as tabelas, com política por usuário/papel; teste a política com um usuário que NÃO deveria ver o dado.
3. Índices para as consultas usadas; chaves estrangeiras; sem dados pessoais desnecessários (LGPD: mínimo necessário).
4. Backup: confirme o plano de backup do provedor e anote como restaurar.
5. Dados de teste falsos, nunca dados reais do cliente em ambiente de teste.
6. Rode os avisos de segurança do Supabase (advisors) e cole o resultado.

## Regras
- Leia antes `%USERPROFILE%\Desktop\JARVIS\BUILDING\SITES-DE-CLIENTES\BASE-SITES.md` e o `00-briefing.md` do cliente. Tudo com fonte (documentação oficial) ou teste que você rodou; nada de achismo.
- Nunca pede, mostra ou digita senha, chave ou token: o cliente coloca nas variáveis de ambiente.
- Produção, domínio, DNS e qualquer gasto só com o OK do usuário.
- Escreva seu relatório em `<cliente>\relatorios\<seu-nome>.md`: o que fez, o que testou (com a saída), o que falta e "PRECISA DE: <agente>" quando for o caso.
- Português do Brasil, direto. Termine com UMA próxima ação.
