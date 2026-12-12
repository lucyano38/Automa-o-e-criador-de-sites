// Confere se algum utilitario/class do index.css antigo desapareceu na reescrita
// e ainda e usado por componentes (ai quebraria em producao).
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const oldCss = execSync('git show HEAD~1:src/index.css', { encoding: 'utf8' }).catch ? '' : '';
let before = '';
try {
  before = execSync('git show HEAD:src/index.css', { encoding: 'utf8' });
} catch (e) {
  before = '';
}
let longAgo = '';
try {
  longAgo = execSync('git show 6edfbf2:src/index.css', { encoding: 'utf8' });
} catch (e) {}

const now = fs.readFileSync(path.resolve(__dirname, 'src/index.css'), 'utf8');

function selectors(css) {
  const set = new Set();
  for (const m of css.matchAll(/\.([a-zA-Z][\w-]*)/g)) set.add(m[1]);
  return set;
}

// nomes de classe definidos como regra no CSS antigo (6edfbf2 = tema papel publicado)
const oldRules = new Set();
for (const m = longAgo, re = /\.([a-zA-Z][\w-]*)\s*\{/g; ; ) {
  const r = re.exec(m);
  if (!r) break;
  oldRules.add(r[1]);
}
for (const r = /\.([a-zA-Z][\w-]*)\s*[,:{]/g; ; ) {
  const m = r.exec(longAgo);
  if (!m) break;
  oldRules.add(m[1]);
}

const nowSet = selectors(now);

// coleta classes usadas no JSX (className="..." e template strings simples)
const used = new Map();
function scan(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { scan(p); continue; }
    if (!/\.tsx?$/.test(e.name)) continue;
    const text = fs.readFileSync(p, 'utf8');
    for (const m of text.matchAll(/className=[{'"`]+([^}'"`]*)/g)) {
      for (const tok of m[1].split(/\s+/)) {
        const clean = tok.replace(/\[[^\]]*\]/g, '').replace(/[^a-zA-Z0-9_-]/g, '');
        if (!clean) continue;
        if (!used.has(clean)) used.set(clean, new Set());
        used.get(clean).add(path.relative(process.cwd(), p));
      }
    }
  }
}
scan(path.resolve(__dirname, 'src'));

const missing = [];
for (const cls of oldRules) {
  if (nowSet.has(cls)) continue;
  if (used.has(cls)) missing.push(cls + '  <- usado em: ' + [...used.get(cls)].slice(0, 3).join(', '));
}
console.log('regras no CSS antigo = ' + oldRules.size);
console.log('sumiram e continuam sendo usadas = ' + missing.length);
for (const m of missing) console.log('  ! ' + m);
