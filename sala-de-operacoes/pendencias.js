// Lê e altera o PENDENCIAS.md do Senhor. Usado pelo server.js (dashboard e chat do Jarvis) e pelo gerar-dashboard.js.
// Formato da linha: - [ ] AAAA-MM-DD | PASTA | prioridade | tarefa | espera OK? | nota (opcional)
//   [ ] aberta · [x] feita (seção ## Feitas) · [-] não vou fazer (seção ## Não vou fazer)
//   nota: "adiada em 14/12 (era 2026-12-15): motivo" · "lembrete" · "não vou fazer (14/12): motivo"
const fs = require('fs'), path = require('path'), os = require('os');
const ARQ = process.env.JARVIS_PENDENCIAS || path.join(os.homedir(), 'Desktop', 'JARVIS', 'PENDENCIAS.md');
const RE = /^- \[( |x|X|-)\]\s*/;
const SEC = { aberta: 'Abertas', feita: 'Feitas', descartada: 'Não vou fazer' };
const PRIOS = ['alta', 'média', 'baixa'];

const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const hoje = () => iso(new Date());
const ddmm = s => String(s).split('-').reverse().slice(0, 2).join('/');
const limpa = (s, max) => String(s == null ? '' : s).replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max || 300);
const semAcento = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const dataValida = s => { if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s || ''))) return false; const [a, m, d] = s.split('-').map(Number); const x = new Date(a, m - 1, d); return x.getFullYear() === a && x.getMonth() === m - 1 && x.getDate() === d; };
const tiraFeito = s => String(s || '').replace(/\s*\(feito em [^)]*\)\s*$/, '').trim();

function parse(l) {
  const m = RE.exec(l); if (!m) return null;
  const partes = l.slice(m[0].length).split('|').map(s => s.trim());
  const [data = '', pasta = '', prio = '', tarefa = '', ok = '', ...resto] = partes;
  const nota = resto.join(' | ').trim();
  const status = m[1] === ' ' ? 'aberta' : m[1] === '-' ? 'descartada' : 'feita';
  const fe = /\(feito em (\d{4}-\d{2}-\d{2})\)/.exec(l);
  return {
    status, feito: status === 'feita', descartada: status === 'descartada',
    data: data || 'sem data', pasta: pasta || 'GERAL', prio: prio || 'média', tarefa, ok, nota,
    feitoEm: fe ? fe[1] : '', lembrete: /^lembrete/i.test(nota), adiada: /adiada em/i.test(nota),
  };
}
function montar(p) {
  const marca = { aberta: ' ', feita: 'x', descartada: '-' }[p.status] || ' ';
  const cols = [p.data || 'sem data', p.pasta || 'GERAL', p.prio || 'média', p.tarefa, p.ok || 'não'];
  if (p.nota) cols.push(p.nota);
  return `- [${marca}] ` + cols.join(' | ');
}
function lerLinhas() { return fs.readFileSync(ARQ, 'utf8').replace(/\r/g, '').split('\n'); }
function gravar(linhas) { fs.writeFileSync(ARQ, linhas.join('\n').replace(/\n*$/, '\n'), 'utf8'); }
function listar() { try { return lerLinhas().map(parse).filter(Boolean); } catch { return []; } }

// acha a linha da tarefa: texto exato; sem "(feito em…)"; sem acento e maiúsculas
function achar(linhas, alvo, status) {
  const a = limpa(alvo, 400); if (!a) throw new Error('tarefa vazia');
  const ok = p => p && (!status || status.includes(p.status));
  const testes = [p => p.tarefa === a, p => tiraFeito(p.tarefa) === tiraFeito(a), p => semAcento(tiraFeito(p.tarefa)) === semAcento(tiraFeito(a))];
  for (const t of testes) { const i = linhas.findIndex(l => { const p = parse(l); return ok(p) && t(p); }); if (i >= 0) return i; }
  throw new Error('tarefa não encontrada: ' + a.slice(0, 80));
}
// põe a linha na seção certa (cria a seção se faltar). Abertas: no fim; Feitas e Não vou fazer: no topo.
function inserir(linhas, secao, linha) {
  let h = linhas.findIndex(l => l.trim() === '## ' + secao);
  if (h < 0) {
    if (secao === 'Abertas') { linhas.splice(Math.min(linhas.length, 3), 0, '## Abertas', ''); h = linhas.findIndex(l => l.trim() === '## Abertas'); }
    else {
      const f = secao === 'Não vou fazer' ? linhas.findIndex(l => l.trim() === '## Feitas') : -1;
      let pos = f >= 0 ? f : linhas.length; while (pos > 0 && !linhas[pos - 1].trim()) pos--;
      linhas.splice(pos, 0, '', '## ' + secao); h = pos + 1;
    }
  }
  if (secao === 'Abertas') {
    let fim = h + 1; while (fim < linhas.length && !/^## /.test(linhas[fim])) fim++;
    let j = fim; while (j > h + 1 && !linhas[j - 1].trim()) j--;
    linhas.splice(j, 0, linha);
  } else linhas.splice(h + 1, 0, linha);
}

// aplica UMA ação e devolve a tarefa como ficou. Lança erro com mensagem clara se não der.
function aplicar(a) {
  const linhas = lerLinhas();
  const acao = String(a.acao || '');
  let resultado;
  if (acao === 'nova' || acao === 'lembrar') {
    const tarefa = limpa(a.tarefa, 280); if (!tarefa) throw new Error('tarefa vazia');
    let data = limpa(a.data, 20) || 'sem data';
    if (data !== 'sem data' && !dataValida(data)) throw new Error('data inválida: ' + data);
    if (acao === 'lembrar' && data === 'sem data') throw new Error('lembrete precisa de data');
    const p = { status: 'aberta', data, pasta: limpa(a.pasta, 40).toUpperCase() || 'GERAL', prio: PRIOS.includes(a.prio) ? a.prio : 'média', tarefa, ok: a.ok === 'sim' ? 'sim' : 'não', nota: acao === 'lembrar' ? 'lembrete' : '' };
    inserir(linhas, 'Abertas', montar(p)); resultado = p;
  } else {
    const status = { feito: ['aberta'], reabrir: ['feita', 'descartada'], adiar: ['aberta'], 'desfazer-adiar': ['aberta'], descartar: ['aberta'] }[acao];
    if (!status) throw new Error('ação desconhecida: ' + acao);
    const i = achar(linhas, a.tarefa, status);
    const [linha] = linhas.splice(i, 1);
    const p = parse(linha);
    if (acao === 'feito') {
      const feita = linha.replace(/^- \[ \]/, '- [x]').replace(/\s*\(feito em [^)]*\)$/, '') + ` (feito em ${hoje()})`;
      inserir(linhas, 'Feitas', feita); resultado = parse(feita);
    } else if (acao === 'reabrir') {
      const q = { ...p, status: 'aberta', tarefa: tiraFeito(p.tarefa), nota: p.descartada ? '' : p.nota };
      if (p.feito) { q.ok = tiraFeito(q.ok) || 'não'; q.nota = tiraFeito(q.nota); }
      inserir(linhas, 'Abertas', montar(q)); resultado = q;
    } else if (acao === 'adiar') {
      const data = limpa(a.data, 20);
      if (!dataValida(data)) throw new Error('data inválida para adiar: ' + (data || 'vazia'));
      if (data < hoje()) throw new Error('não dá para adiar para o passado (' + ddmm(data) + ')');
      const motivo = limpa(a.motivo, 160);
      const base = p.lembrete ? 'lembrete · ' : '';
      const nota = `${base}adiada em ${ddmm(hoje())} (era ${p.data})` + (motivo ? ': ' + motivo : '');
      const q = { ...p, data, nota };
      linhas.splice(i, 0, montar(q)); resultado = q;
    } else if (acao === 'desfazer-adiar') {
      const data = limpa(a.data, 20) || 'sem data';
      if (data !== 'sem data' && !dataValida(data)) throw new Error('data inválida');
      const q = { ...p, data, nota: limpa(a.nota, 300) };
      linhas.splice(i, 0, montar(q)); resultado = q;
    } else if (acao === 'descartar') {
      const motivo = limpa(a.motivo, 160);
      const q = { ...p, status: 'descartada', nota: `não vou fazer (${ddmm(hoje())})` + (motivo ? ': ' + motivo : '') };
      inserir(linhas, 'Não vou fazer', montar(q)); resultado = q;
    }
  }
  gravar(linhas);
  return resultado;
}

module.exports = { ARQ, listar, aplicar, parse, montar, hoje, iso, ddmm, limpa, semAcento, dataValida, tiraFeito, PRIOS, SEC };
