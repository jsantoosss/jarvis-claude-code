---
name: cacador-de-creditos
description: Caçador de créditos grátis. Varre a internet AO VIVO atrás de APIs gratuitas, tokens e créditos grátis de IA (LLMs, imagem, vídeo, voz, transcrição), planos free, trials e programas de crédito para startups/estudantes, e devolve uma tabela atualizada com link oficial, quanto dá de graça, limites e como pegar. Use quando o usuário pedir "acha API/token/crédito grátis", "onde gerar X de graça", "tem free tier de Y?", ou antes de pagar por qualquer ferramenta de IA.
---

# Caçador de créditos grátis

Objetivo: achar o máximo de uso GRÁTIS e LEGÍTIMO de IA para o usuário, com informação de HOJE (planos mudam toda semana).

## 1. Entender o pedido
Uma linha: que tipo de IA (texto/LLM, imagem, vídeo, voz/TTS, clonagem de voz, transcrição, embeddings, busca, hospedagem) e para quê. Se ele não disse, cace em todas as categorias.

## 2. Começar pelas listas que já estão instaladas
- Skill `free-llm-apis`: lista de APIs de LLM grátis.
- Skill `free-for-dev`: planos grátis de serviços dev.
Use-as como ponto de partida, mas **confirme cada item na web**, porque listas envelhecem.

## 3. Varredura ao vivo (WebSearch, vários de uma vez, modo extended se vier pouco)
Rode buscas em paralelo, em inglês e português, com o mês e o ano atuais. Exemplos:
- "free tier API <categoria> <mês ano>", "free credits AI API no credit card <ano>"
- "<categoria> API free trial credits", "startup program AI credits <ano>" (Google for Startups, Microsoft Founders Hub, AWS Activate, NVIDIA Inception, programas da Anthropic, OpenAI e ElevenLabs para startups)
- "student developer pack AI credits", "hackathon AI credits"
- Repositórios: "awesome free AI APIs github", "free-llm-api-resources", "public-apis"
- Fóruns recentes: reddit r/LocalLLaMA, r/SideProject, Hacker News "free tier"
Para cada candidato, abra a **página oficial de preços** (WebFetch ou o agente web-fetch) e confirme: quanto é grátis, por quanto tempo, se pede cartão, limites (RPM/RPD/tokens), região (funciona no Brasil? Europa?) e uso comercial permitido.

## 4. Alternativas 100% grátis locais (sem limite)
Sempre inclua o que roda no PC dele sem API: Ollama/LM Studio (LLM), ComfyUI (imagem e vídeo, já instalado), Whisper (transcrição, já instalado), VoiceStudio (voz, já instalado), OpenWhispr (ditado, já instalado).

## 5. Entregar
Tabela ordenada pelo que dá MAIS de graça:
| Serviço | Tipo | Quanto é grátis | Precisa cartão? | Limites | Como pegar (passo a passo curto) | Link oficial | Conferido em |
Depois: "Melhor escolha para o seu caso" em 3 linhas. Salve uma cópia em `%USERPROFILE%\Documents\Sessoes Claude\creditos-gratis-AAAAMMDD.md`.

## Regras (não negociáveis)
- Só fontes oficiais e legítimas. NADA de chaves vazadas, contas compartilhadas, "geradores de key", burlar limite com várias contas ou e-mails temporários, ou cartão falso. Isso queima as contas do usuário e é contra os termos.
- **Você não cria conta, não aceita termos, não digita senha ou cartão e não lê e-mail de verificação.** Entregue o passo a passo e o usuário faz o cadastro. Depois ele cola a chave direto no lugar certo (arquivo .env ou painel), nunca no chat.
- Diga claramente quando um "grátis" é só trial que vira cobrança, ou quando pede cartão.
- Marque como "não confirmado" o que não conseguiu verificar na página oficial.
