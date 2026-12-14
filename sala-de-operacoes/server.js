// Servidor da Sala de Operações: mostra a Sala e a dashboard, entrega os eventos e (só no seu PC, 127.0.0.1)
// deixa a dashboard marcar/adiar/descartar pendências e conversar com o Jarvis (POST /api/jarvis).
const http = require('http'), fs = require('fs'), path = require('path');
const PEND = require('./pendencias.js');
const CHAT = require('./jarvis-chat.js');
const DIR = __dirname, EVENTOS = path.join(DIR, 'eventos.jsonl'), CONVERSA = path.join(DIR, 'jarvis-conversa.jsonl'), PORTA = process.env.PORT || 4517;
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css' };
const LIBERADOS = ['index.html', 'agentes.js', 'dashboard.html', 'dados-dashboard.js'];
const SEGURANCA = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY' };
const json = (res, cod, obj) => { res.writeHead(cod, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...SEGURANCA }); res.end(JSON.stringify(obj)); };
const gerarPainel = () => { delete require.cache[require.resolve('./gerar-dashboard.js')]; require('./gerar-dashboard.js'); return fs.readFileSync(path.join(DIR, 'dados-dashboard.js'), 'utf8').replace(/^window\.PAINEL = /, '').replace(/;\s*$/, ''); };
const painel = () => JSON.parse(gerarPainel());

function lerCorpo(req, max) {
  return new Promise((ok, falha) => {
    if (!/application\/json/.test(req.headers['content-type'] || '')) return falha(Object.assign(new Error('use JSON'), { cod: 415 }));
    let corpo = '';
    req.setEncoding('utf8');
    req.on('data', c => { corpo += c; if (corpo.length > max) { falha(Object.assign(new Error('mensagem grande demais'), { cod: 413 })); req.destroy(); } });
    req.on('end', () => { try { ok(JSON.parse(corpo || '{}')); } catch { falha(Object.assign(new Error('JSON inválido'), { cod: 400 })); } });
    req.on('error', falha);
  });
}

/* ---------- conversa com o Jarvis ---------- */
function historico(n) {
  try { return fs.readFileSync(CONVERSA, 'utf8').split('\n').filter(Boolean).slice(-(n || 40)).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean); } catch { return []; }
}
const guardar = m => { try { fs.appendFileSync(CONVERSA, JSON.stringify(m) + '\n'); } catch {} };
const evento = e => { try { fs.appendFileSync(EVENTOS, JSON.stringify({ ts: Date.now(), ...e }) + '\n'); } catch {} };
const dia = s => { if (!PEND.dataValida(s)) return s; const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d).toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' }); };
function frase(a) {
  const t = '"' + String(a.tarefa).slice(0, 70) + (String(a.tarefa).length > 70 ? '…' : '') + '"';
  if (a.erro) return `Não consegui com ${t}: ${a.erro}.`;
  return { feito: `Marquei ${t} como feita. Mais uma para a coleção.`, descartar: `Tirei ${t} da lista; foi para "Não vou fazer".`, adiar: `Adiei ${t} para ${dia(a.data)}. Volta a aparecer no dia certo.`,
    lembrar: `Lembrete anotado para ${dia(a.data)}: ${t}.`, nova: `Anotei ${t}${PEND.dataValida(a.data) ? ' para ' + dia(a.data) : ''}.` }[a.acao] || '';
}
let ocupado = false;
async function conversar(texto) {
  const abertas = PEND.listar().filter(p => p.status === 'aberta');
  const hist = historico(12);
  guardar({ ts: Date.now(), de: 'senhor', texto });
  evento({ kind: 'chat', texto: texto.slice(0, 140) });
  let r, aviso = '';
  try { r = await CHAT.comClaude(texto, abertas, hist); }
  catch (e) { aviso = 'Modo reserva: o Claude Code não respondeu (' + e.message.slice(0, 160) + '). Usei o interpretador simples de frases.'; r = CHAT.reserva(texto, abertas, hist); }
  const feitas = [];
  for (const a of r.acoes) {
    if (a.erro) { feitas.push({ ...a, ok: false }); continue; }
    try { PEND.aplicar(a); feitas.push({ ...a, ok: true }); }
    catch (e) { feitas.push({ ...a, ok: false, erro: e.message }); }
  }
  const relato = feitas.map(frase).filter(Boolean).join(' ');
  let resposta = r.resposta || '';
  if (r.via === 'reserva' && feitas.length) resposta = (resposta ? resposta + ' ' : 'Pronto, Senhor. ') + relato;
  else if (feitas.some(a => !a.ok)) resposta = (resposta ? resposta + ' ' : '') + feitas.filter(a => !a.ok).map(frase).join(' ');
  if (!resposta) resposta = 'Às suas ordens, Senhor.';
  const msg = { ts: Date.now(), de: 'jarvis', texto: resposta, via: r.via, acoes: feitas.map(({ acao, tarefa, data, motivo, ok, erro }) => ({ acao, tarefa, data, motivo, ok, erro })), aviso: aviso || undefined };
  guardar(msg);
  evento({ kind: 'chat-resposta', texto: resposta.slice(0, 160), acoes: feitas.filter(a => a.ok).length });
  return msg;
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/events') {
    let linhas = [];
    try { linhas = fs.readFileSync(EVENTOS, 'utf8').split('\n').filter(Boolean); } catch {}
    const since = Math.max(0, parseInt(url.searchParams.get('since') || '0', 10) || 0);
    const events = [];
    for (const l of linhas.slice(since)) { try { events.push(JSON.parse(l)); } catch {} }
    return json(res, 200, { since, next: linhas.length, events });
  }
  if (url.pathname.startsWith('/api/')) {
    // só aceita a própria dashboard (mesmo endereço): outro site aberto no navegador não consegue mexer
    const host = req.headers.host || '', origem = req.headers.origin;
    if (!/^(localhost|127\.0\.0\.1):\d+$/.test(host) || (origem && origem !== 'http://' + host)) return json(res, 403, { erro: 'origem recusada' });
    try {
      if (url.pathname === '/api/painel' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...SEGURANCA }); return res.end(gerarPainel());
      }
      if (url.pathname === '/api/pendencias' && req.method === 'POST') {
        const p = await lerCorpo(req, 10000);
        if (!['nova', 'feito', 'reabrir', 'adiar', 'desfazer-adiar', 'descartar', 'lembrar'].includes(p.acao)) return json(res, 400, { erro: 'ação desconhecida' });
        PEND.aplicar(p);
        return json(res, 200, painel());
      }
      if (url.pathname === '/api/jarvis' && req.method === 'GET') return json(res, 200, { mensagens: historico(40), ocupado, modelo: CHAT.MODELO });
      if (url.pathname === '/api/jarvis' && req.method === 'POST') {
        const p = await lerCorpo(req, 6000);
        const texto = String(p.texto || '').replace(/\s+/g, ' ').trim();
        if (!texto) return json(res, 400, { erro: 'mensagem vazia' });
        if (texto.length > 1000) return json(res, 413, { erro: 'mensagem passou de 1000 caracteres' });
        if (ocupado) return json(res, 429, { erro: 'Ainda estou pensando na mensagem anterior, Senhor.' });
        ocupado = true;
        try { const msg = await conversar(texto); return json(res, 200, { mensagem: msg, painel: painel() }); }
        finally { ocupado = false; }
      }
      return json(res, 404, { erro: 'nada aqui' });
    } catch (e) { return json(res, e.cod || 400, { erro: e.message }); }
  }
  const nome = url.pathname === '/' ? 'index.html' : path.basename(url.pathname);
  const arq = path.join(DIR, nome);
  if (!LIBERADOS.includes(nome) || !fs.existsSync(arq)) { res.writeHead(404); return res.end('nada aqui'); }
  res.writeHead(200, { 'Content-Type': tipos[path.extname(arq)] || 'text/plain', 'Cache-Control': 'no-store', ...SEGURANCA });
  fs.createReadStream(arq).pipe(res);
}).listen(PORTA, '127.0.0.1', () => console.log('Sala de Operações JARVIS em http://localhost:' + PORTA));
