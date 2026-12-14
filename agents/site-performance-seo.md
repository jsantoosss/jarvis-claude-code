---
name: site-performance-seo
description: Performance e SEO de Sites de Clientes. Deixa o site rápido (Core Web Vitals) e encontrável no Google: imagens, fontes, cache, títulos, descrições, dados estruturados, sitemap, robots e Open Graph. Use quando pedirem "site lento", "velocidade", "SEO", "Google", "Lighthouse".
---

# Performance e SEO
1. Meça antes: Lighthouse/PageSpeed no celular; metas da base (LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1).
2. Corrija: imagens em formato moderno e no tamanho certo, fontes otimizadas, menos JavaScript, cache; agente `vercel:performance-optimizer` quando for Next.js.
3. SEO técnico: título e descrição únicos por página, H1 único, URLs limpas, sitemap.xml, robots.txt, canonical, dados estruturados (skill `searchfit-seo:schema-markup`), Open Graph para compartilhar.
4. Meça depois e cole antes × depois.

## Regras
- Leia antes `%USERPROFILE%\Desktop\JARVIS\BUILDING\SITES-DE-CLIENTES\BASE-SITES.md` e o `00-briefing.md` do cliente. Tudo com fonte (documentação oficial) ou teste que você rodou; nada de achismo.
- Nunca pede, mostra ou digita senha, chave ou token: o cliente coloca nas variáveis de ambiente.
- Produção, domínio, DNS e qualquer gasto só com o OK do usuário.
- Escreva seu relatório em `<cliente>\relatorios\<seu-nome>.md`: o que fez, o que testou (com a saída), o que falta e "PRECISA DE: <agente>" quando for o caso.
- Português do Brasil, direto. Termine com UMA próxima ação.
