// Bom dia do Jarvis: roda quando o Claude Code abre (gancho SessionStart).
// 1) atualiza os dados da dashboard; 2) na PRIMEIRA abertura do dia, pede ao Jarvis o bom dia completo.
const fs = require('fs'), path = require('path'), os = require('os');
try { require('./gerar-dashboard.js'); } catch (e) { /* dashboard é opcional: nunca trava o início */ }
// liga o servidor da Sala/Dashboard (porta 4517) se estiver desligado; se já estiver ligado, o novo sai sozinho (porta ocupada)
try { require('child_process').spawn(process.execPath, ['server.js'], { cwd: __dirname, detached: true, stdio: 'ignore', windowsHide: true }).unref(); } catch {}

const d = new Date();
const hoje = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const pasta = path.join(os.homedir(), '.claude', 'jarvis');
const marca = path.join(pasta, `bom-dia-${hoje}.txt`);
try { fs.mkdirSync(pasta, { recursive: true }); } catch {}

// só na abertura de verdade (não quando a conversa é resumida/compactada ou retomada)
let origem = 'startup';
try { const e = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); if (e.source) origem = e.source; } catch {}

if (origem === 'startup' && !fs.existsSync(marca)) {
  try { fs.writeFileSync(marca, new Date().toISOString()); } catch {}
  const contexto = [
    `BOM DIA DO SENHOR (primeira abertura do Claude Code hoje, ${hoje}).`,
    'Na sua PRIMEIRA resposta desta sessão, antes de tratar o pedido do Senhor:',
    '1. PRIMEIRO, no topo: o bloco "📋 HOJE" da agente sexta-feira (lê JARVIS\\PENDENCIAS.md): ⚠️ ATRASADO, ✅ FAZER HOJE (máx. 3, com o primeiro passo), ⏳ ESPERANDO O SEU OK, 🗓️ AMANHÃ. O Senhor esquece coisas: isto é o mais importante.',
    '2. Depois o resto do bom dia com a skill jarvis-relatorio (hora, clima, agenda, Meta Ads só leitura, pastas, versículo).',
    '3. Termine com o link da dashboard: http://localhost:4517/dashboard.html (ou o arquivo %USERPROFILE%\\Desktop\\JARVIS\\BUILDING\\sala-de-operacoes\\dashboard.html), onde ele marca o que fez.',
    'Depois responda ao que o Senhor pediu. Se ele disser que não quer o bom dia agora, pule.',
  ].join('\n');
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: contexto } }));
}
