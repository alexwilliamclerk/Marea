// Smoke-test the /agent contract lines in tools/_agent_test.jsonl against a running skill service.
// Usage: node tools/agent_smoke.mjs [baseUrl]
import { readFileSync } from 'node:fs';

const base = process.argv[2] ?? 'http://127.0.0.1:8100';
const lines = readFileSync(new URL('./_agent_test.jsonl', import.meta.url), 'utf8')
  .split('\n').filter((l) => l.trim());

let pass = 0;
let fail = 0;
for (const line of lines) {
  const body = JSON.parse(line);
  const res = await fetch(base + '/agent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Internal-Token': 'dev-internal-token' },
    body: line,
  });
  const data = await res.json();
  const isChat = body.type === 'chat';
  const okShape = isChat
    ? typeof data.answer === 'string' && data.answer.length > 50 && Array.isArray(data.sources)
    : data.status === 'succeeded' && Array.isArray(data.result?.sections) && data.result.sections.length >= 2
      && typeof data.result.summary === 'string';
  const tag = isChat ? `chat ${body.region.code}` : `${body.task_type}`;
  if (okShape) { pass += 1; console.log(`ok    ${tag}  →  ${String(isChat ? data.answer : data.result.summary).slice(0, 60).replaceAll('\n', ' ')}…`); }
  else { fail += 1; console.log(`FAIL  ${tag}  →  ${JSON.stringify(data).slice(0, 200)}`); }
}

// bad token must be rejected
const bad = await fetch(base + '/agent', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"type":"chat","message":"hi"}' });
if (bad.status === 401) { pass += 1; console.log('ok    bad token → 401'); } else { fail += 1; console.log(`FAIL  bad token → ${bad.status}`); }

console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;
