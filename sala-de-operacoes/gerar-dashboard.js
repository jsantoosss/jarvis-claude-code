// Gera dados-dashboard.js com tudo o que a dashboard mostra. Roda no bom dia, no relatório e quando a Sexta-Feira mandar.
const fs = require('fs'), path = require('path'), os = require('os');
const J = path.join(os.homedir(), 'Desktop', 'JARVIS');
const AQUI = __dirname;
const ler = f => { try { return fs.readFileSync(f, 'utf8'); } catch { return ''; } };

// 1) pendências da Sexta-Feira (abertas, feitas e "não vou fazer"; a data já vem adiada quando o Senhor adiou)
const pend = require('./pendencias.js').listar();

// 2) progresso das pastas (título + primeira tabela/linhas úteis)
const PASTAS = ['DIRECT RESPONSE', 'PLANO B', 'TEMPLO', 'MEXE O DOCE', 'BUILDING'];
const pastas = PASTAS.map(p => {
  const t = ler(path.join(J, p, 'PROGRESSO.md'));
  const linhas = t.split('\n').map(s => s.trim()).filter(s => s && !/^\|?-{3,}/.test(s) && !s.startsWith('|---'));
  return { nome: p, titulo: (linhas.find(l => l.startsWith('# ')) || p).replace(/^#\s*/, ''), resumo: linhas.filter(l => !l.startsWith('#')).slice(0, 6), texto: t.slice(0, 4000) };
});

// 3) último relatório
let relatorio = { nome: '', texto: '' };
try {
  const rs = fs.readdirSync(path.join(J, 'RELATORIOS')).filter(f => /^\d{4}-\d{2}-\d{2}\.md$/.test(f)).sort();
  if (rs.length) { const n = rs[rs.length - 1]; relatorio = { nome: n.replace('.md', ''), texto: ler(path.join(J, 'RELATORIOS', n)).slice(0, 6000) }; }
} catch {}

// 4) agentes instalados e atividade de hoje na Sala
let agentesInstalados = 0;
try { agentesInstalados = fs.readdirSync(path.join(os.homedir(), '.claude', 'agents')).filter(f => f.endsWith('.md')).length; } catch {}
const d = new Date(), dLocal = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`, hoje = dLocal(d);
const usos = {}; let tarefasHoje = 0;
for (const l of ler(path.join(AQUI, 'eventos.jsonl')).split('\n')) {
  try {
    const e = JSON.parse(l); const ts = new Date(e.ts || e.time || 0);
    if (dLocal(ts) !== hoje) continue;
    const quem = e.agente || e.agent || e.subagent_type || e.skill; if (quem) usos[quem] = (usos[quem] || 0) + 1;
    tarefasHoje++;
  } catch {}
}

// 5) alertas do espião
const alertas = ler(path.join(J, 'DIRECT RESPONSE', 'ESPIONAGEM', 'alertas.md')).split('\n').filter(l => l.trim().startsWith('-')).slice(-8);

const dados = {
  geradoEm: d.toISOString(), pendencias: pend, pastas, relatorio, agentesInstalados,
  atividade: { tarefasHoje, usos: Object.entries(usos).sort((a, b) => b[1] - a[1]).slice(0, 10) }, alertas,
};
fs.writeFileSync(path.join(AQUI, 'dados-dashboard.js'), 'window.PAINEL = ' + JSON.stringify(dados, null, 1) + ';\n', 'utf8');
if (require.main === module) console.log('dashboard atualizada: ' + path.join(AQUI, 'dados-dashboard.js'));
