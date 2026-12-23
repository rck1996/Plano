import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const PLANO = fileURLToPath(new URL('../dist/plano.mjs', import.meta.url));
const ES = 'Esta es la app que usan las personas para pedir, con una base de datos en la nube.';
const EN = 'This is the shop that people use to order, and it is backed by a database in the cloud.';

function repo(archivos, carpeta = 'demo') {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'plano-'));
  const dir = path.join(base, carpeta);
  for (const [f, t] of Object.entries(archivos)) {
    fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
    fs.writeFileSync(path.join(dir, f), t);
  }
  const git = (...a) => spawnSync('git', a, { cwd: dir, encoding: 'utf8' });
  git('init', '-q', '-b', 'main'); git('config', 'user.email', 'a@b.c'); git('config', 'user.name', 'x');
  const plano = (...a) => spawnSync(process.execPath, [PLANO, ...a], { cwd: dir, encoding: 'utf8' });
  return { dir, git, plano, lee: f => fs.readFileSync(path.join(dir, f), 'utf8'), pon: (f, t) => fs.writeFileSync(path.join(dir, f), t), hay: f => fs.existsSync(path.join(dir, f)), fin: () => fs.rmSync(base, { recursive: true, force: true }) };
}
const tienda = readme => ({
  'README.md': readme,
  'docker-compose.yml': 'services:\n  api:\n    build: ./api\n    depends_on:\n      - db\n  db:\n    image: postgres:16\n',
  'api/main.py': 'from fastapi import FastAPI\nimport psycopg2\nfrom orders import list_orders\napp = FastAPI()\n\n@app.get("/api/orders")\ndef orders():\n    return list_orders()\n',
  'api/orders.py': 'def list_orders():\n    return []\n',
  'front/package.json': '{"name":"front","devDependencies":{"vite":"1"}}',
  'front/index.html': '<title>Shop</title><script src="./a.js"></script>',
  'front/a.js': 'fetch("/api/orders");\nlocalStorage.setItem("a", 1);\n',
});

test('detecta servicios y sus conexiones', () => {
  const r = repo(tienda(EN));
  assert.equal(r.plano('generate').status, 0);
  const d = r.lee('ARCHITECTURE.md');
  assert.match(d, /step s-shop "Shop"/); assert.match(d, /data s-db "db"/);
  assert.match(d, /s-shop -> s-api : HTTPS/); assert.match(d, /s-api -> s-db : /);
  assert.match(r.lee('.plano/blueprint.svg'), /^<svg [\s\S]*<\/svg>\s*$/);
  r.fin();
});

test('une lo declarado en Terraform con el código de la Lambda', () => {
  const r = repo({
    'README.md': ES,
    'main.tf': 'resource "aws_sqs_queue" "cola" {\n  name = "cola"\n}\nresource "aws_lambda_function" "ingesta" {\n  function_name = "ingesta"\n}\nresource "aws_lambda_event_source_mapping" "m" {\n  event_source_arn = aws_sqs_queue.cola.arn\n  function_name = aws_lambda_function.ingesta.arn\n}\n',
    'lambdas/ingesta/lambda_function.py': '"""Lee la cola y guarda en Snowflake."""\nimport snowflake.connector\ndef lambda_handler(event, context):\n    pass\n',
  });
  r.plano('generar'); const d = r.lee('ARQUITECTURA.md');
  assert.equal(d.match(/"ingesta"/g).length, 1);
  assert.match(d, /s-cola -> s-ingesta : activa/); assert.match(d, /s-ingesta -> s-snowflake : guarda/);
  r.fin();
});

test('conserva lo que escribe una persona', () => {
  const r = repo(tienda(ES)); r.plano('generar');
  r.pon('ARQUITECTURA.md', r.lee('ARQUITECTURA.md').replace('dato s-db "db"', 'dato s-db "Pedidos"\ninfo s-db : Guarda los pedidos').replace(/.*s-datos-del-navegador.*\n/g, ''));
  r.plano('generar'); const d = r.lee('ARQUITECTURA.md');
  assert.match(d, /dato s-db "Pedidos"\ninfo s-db : Guarda los pedidos/);
  assert.match(r.lee('.plano/ia.md'), /Pedidos \[PostgreSQL\].* = Guarda los pedidos/);
  r.fin();
});

test('una pieza borrada no vuelve a aparecer', () => {
  const r = repo(tienda(ES)); r.plano('generar');
  r.pon('ARQUITECTURA.md', r.lee('ARQUITECTURA.md').split('\n').filter(l => !l.includes('s-db')).join('\n'));
  r.plano('generar'); r.plano('generar');
  assert.doesNotMatch(r.lee('ARQUITECTURA.md'), /s-db/); r.fin();
});

test('generar dos veces no cambia nada, ni en una carpeta con otro nombre', () => {
  const r = repo(tienda(ES)); r.plano('generar');
  const F = ['ARQUITECTURA.md', '.plano/mapa.json', '.plano/ia.md', '.plano/blueprint.svg', '.plano/codigo.svg', '.plano/index.html'], a = F.map(r.lee);
  r.plano('generar'); assert.deepEqual(F.map(r.lee), a);
  const otra = r.dir + '-copia'; fs.renameSync(r.dir, otra);
  spawnSync(process.execPath, [PLANO, 'generar'], { cwd: otra });
  assert.deepEqual(F.map(f => fs.readFileSync(path.join(otra, f), 'utf8')), a); r.fin();
});

test('da lo mismo con finales de línea de Windows', () => {
  const T = tienda(ES), W = Object.fromEntries(Object.entries(T).map(([k, v]) => [k, v.replace(/\n/g, '\r\n')])), a = repo(T), b = repo(W);
  a.plano('generar'); b.plano('generar');
  for (const f of ['ARQUITECTURA.md', '.plano/mapa.json', '.plano/ia.md']) assert.equal(b.lee(f), a.lee(f)); a.fin(); b.fin();
});

test('se actualiza en cada commit y se puede desinstalar', () => {
  const r = repo(tienda(ES)); assert.equal(r.plano('instalar', '--github').status, 0);
  assert.match(r.lee('.github/workflows/plano.yml'), /branches: \[main\]/); assert.match(r.lee('AGENTS.md'), /\.plano\/ia\.md/);
  r.git('add', '-A'); r.git('commit', '-qm', 'a');
  r.pon('api/extra.py', 'import orders\n'); r.git('add', '-A'); r.git('commit', '-qm', 'b');
  assert.match(r.lee('.plano/mapa.json'), /api\/extra\.py/); assert.equal(r.git('status', '--short').stdout, '');
  assert.equal(r.plano('revisar').status, 0);
  r.pon('api/extra.py', 'import orders\nx = 1\n'); assert.equal(r.plano('revisar').status, 1);
  r.plano('desinstalar'); for (const f of ['AGENTS.md', 'CLAUDE.md', '.github/workflows/plano.yml', '.git/hooks/pre-commit']) assert.equal(r.hay(f), false, f);
  assert.ok(r.hay('ARQUITECTURA.md')); r.fin();
});

test('no pisa un ARCHITECTURE.md ajeno', () => {
  const r = repo({ ...tienda(EN), 'ARCHITECTURE.md': '# Mine\n' }); r.plano('generate');
  assert.equal(r.lee('ARCHITECTURE.md'), '# Mine\n'); assert.ok(r.hay('PLANO.md')); r.fin();
});

test('la ficha para IA y sus consultas', () => {
  const r = repo(tienda(EN)); r.plano('generate');
  assert.match(r.plano('ai', 'shop').stdout, /asks: \d+ api \(HTTPS\)/);
  assert.match(r.plano('context', 'how are orders listed').stdout, /api\/orders\.py/);
  assert.match(r.plano('impact', 'api/orders.py').stdout, /main\.py/);
  assert.equal(r.plano('ai', 'zzz').status, 1); r.fin();
});
