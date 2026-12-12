// Auditoria de contraste: fundo e texto resolvendo para a mesma cor do tema.
const fs = require('fs');
const path = require('path');

const dir = path.resolve(__dirname, 'src');
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.tsx?$/.test(e.name)) files.push(p);
  }
})(dir);

// tokens -> valor resolveudo no tema TINTA
const TOKEN = {
  ink: '#f2efe6 (claro)',
  'ink-2': '#cfcabf',
  paper: '#0d1011 (escuro)',
  'paper-2': '#12171a',
  card: '#171d21',
  muted: '#8d9aa0',
  rule: '#29323a',
  hairline: 'rgba(242,239,230,0.10)',
  accent: '#fabd00',
  crimson: '#ff5f4d',
};

const risky = [];
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  const lines = text.split(/\r?\n/);
  lines.forEach((line, i) => {
    // mesmo token nos dois lados do mesmo objeto de estilo
    const bg = /background(?:Color)?:\s*(?:'|\")?var\(--color-([a-z0-9-]+)\)/.exec(line);
    const fg = /(?:^|[\s,{])color:\s*(?:'|\")?var\(--color-([a-z0-9-]+)\)/.exec(line);
    if (bg && fg && bg[1] === fg[1]) {
      risky.push([f, i + 1, 'fundo = texto = ' + bg[1], line.trim().slice(0, 120)]);
    }
    // texto muito escuro sobre fundo escuro (token claro usado como fundo com texto escuro)
    if (bg && fg && ['ink', 'ink-2'].includes(bg[1]) && ['paper', 'card', 'paper-2'].includes(fg[1])) {
      risky.push([f, i + 1, 'fundo claro + texto escuro (ok, conferir)', line.trim().slice(0, 120)]);
    }
    if (bg && fg && ['paper', 'card', 'paper-2', 'rule'].includes(bg[1]) && ['paper', 'card', 'rule', 'hairline'].includes(fg[1])) {
      risky.push([f, i + 1, 'fundo escuro + texto escuro/fio = INVISIVEL', line.trim().slice(0, 120)]);
    }
    // classes Tailwind em conflito
    if (/\bbg-ink\b(?=[^"'<>]*\btext-(ink|paper)\b)/.test(line) && /text-ink/.test(line)) {
      risky.push([f, i + 1, 'classe: bg-ink + text-ink', line.trim().slice(0, 120)]);
    }
  });
}

const uniq = [...new Set(risky.map((r) => r[0] + ':' + r[1] + ' ' + r[2]))];
console.log('achados = ' + uniq.length);
for (const r of risky) {
  console.log(path.relative(process.cwd(), r[0]) + ':' + r[1] + '  [' + r[2] + ']  ' + r[3]);
}
