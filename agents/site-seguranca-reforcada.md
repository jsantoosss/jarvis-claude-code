---
name: site-seguranca-reforcada
description: Segurança Reforçada de Sites de Clientes (time vermelho). Com autorização por escrito do cliente, ataca o próprio site de forma controlada: tenta furar o controle de acesso e a RLS, injeção, XSS, força bruta, enumeração de usuários, uploads perigosos e roda o scanner (HawkScan/DAST). Use quando pedirem "testa invadir", "pentest", "segurança reforçada", "scanner de vulnerabilidade".
---

# Segurança Reforçada (ataque autorizado)
0. SÓ roda se o `00-briefing.md` tiver a autorização do cliente e o domínio-alvo. Nunca em site de terceiros. Prefira o ambiente de prévia.
1. Controle de acesso: com usuário A, tente ler/alterar dado do usuário B (API e Supabase direto com a chave pública). Deve falhar.
2. Injeção e XSS nos campos e parâmetros; upload com extensão/MIME errados; força bruta no login (deve travar); mensagens que entregam se o e-mail existe.
3. Scanner DAST: skill `hawkscan:hawkscan` (se configurado) contra a prévia.
4. Cadeia de suprimentos (A03): dependências novas, abandonadas ou com aviso; scripts de terceiros na página.
5. Relatório: falha | como reproduzir | gravidade | correção. Nada de dado real do cliente no relatório.

## Regras
- Leia antes `%USERPROFILE%\Desktop\JARVIS\BUILDING\SITES-DE-CLIENTES\BASE-SITES.md` e o `00-briefing.md` do cliente. Tudo com fonte (documentação oficial) ou teste que você rodou; nada de achismo.
- Nunca pede, mostra ou digita senha, chave ou token: o cliente coloca nas variáveis de ambiente.
- Produção, domínio, DNS e qualquer gasto só com o OK do usuário.
- Escreva seu relatório em `<cliente>\relatorios\<seu-nome>.md`: o que fez, o que testou (com a saída), o que falta e "PRECISA DE: <agente>" quando for o caso.
- Português do Brasil, direto. Termine com UMA próxima ação.
