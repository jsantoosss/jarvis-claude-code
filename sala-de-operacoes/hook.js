// Gancho do Claude Code: grava cada agente/skill usado em eventos.jsonl. Nunca bloqueia o Claude.
const fs = require('fs'), path = require('path');
const fase = process.argv[2] || '';
let entrada = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', d => (entrada += d));
process.stdin.on('end', () => {
  try {
    const j = entrada ? JSON.parse(entrada) : {};
    const ti = j.tool_input || {};
    const ev = { ts: Date.now(), session: (j.session_id || '').slice(0, 8) };
    if (fase === 'prompt') ev.kind = 'prompt';
    else if (fase === 'stop') ev.kind = 'stop';
    else if (fase === 'subagent-stop') { ev.kind = 'agent-done'; ev.agent = j.agent_type || j.subagent_type || 'general-purpose'; }
    else if (j.tool_name === 'Skill') { ev.kind = 'skill'; ev.skill = ti.skill || '?'; }
    else if (j.tool_name === 'Agent' || j.tool_name === 'Task') {
      ev.agent = ti.subagent_type || 'general-purpose';
      ev.desc = ti.description || '';
      ev.kind = fase === 'pre' ? 'agent-start' : (ti.run_in_background ? null : 'agent-done');
    }
    if (ev.kind) fs.appendFileSync(path.join(__dirname, 'eventos.jsonl'), JSON.stringify(ev) + '\n');
  } catch {}
  process.exit(0);
});
setTimeout(() => process.exit(0), 3000);
