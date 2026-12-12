/**
 * Passe 2 do remapeamento: deixa o fundo animado aparecer atras das secoes
 * (bandas solidas -> veu translucido) e ajusta acentos que so faziam sentido
 * no tema papel.
 */
const fs = require('fs');
const path = require('path');

const PUB = fs
  .readdirSync(path.resolve(__dirname, 'src/components'))
  .filter((f) => f.endsWith('.tsx'))
  .map((f) => 'src/components/' + f);
PUB.push('src/App.tsx');

const RULES = [
  // raiz de secao: em vez de pintar papel solido, deixa o fundo respirar
  [/(\{ \.\.\.wire\(\{[^}]*\}\), )backgroundColor: PAPER, color: INK \}\}/g, "$1backgroundColor: 'transparent', color: INK }"],
  [/\bbg-paper relative border-t\b/g, 'band-veil relative border-t'],
  [/\bbg-paper-2 relative border-t\b/g, 'band-veil-alt relative border-t'],
  // foco de campo e marcadores: âmbar no lugar do carmesim
  [/\bfocus:border-crimson\b/g, 'focus:border-accent'],
  [/\bborder-l-crimson\b/g, 'border-l-accent'],
  [/\bbg-crimson\b/g, 'bg-accent'],
  [/\btext-crimson\b/g, 'text-accent'],
  [/\bselection:bg-crimson\/\d+\b/g, 'selection:bg-accent/25'],
  // verde de sucesso precisa de mais brilho no fundo escuro
  [/#15803D/g, 'var(--color-success)'],
];

let total = 0;
for (const rel of PUB) {
  const file = path.resolve(__dirname, rel);
  if (!fs.existsSync(file)) continue;
  const before = fs.readFileSync(file, 'utf8');
  let after = before;
  let hits = 0;
  for (const [re, to] of RULES) {
    after = after.replace(re, (...args) => {
      hits += 1;
      const groups = args.slice(1, args.length - 2);
      return to.replace(/\$(\d)/g, (_, i) => groups[Number(i) - 1] ?? '');
    });
  }
  if (after !== before) {
    fs.writeFileSync(file, after);
    total += hits;
    console.log(String(hits).padStart(4) + '  ' + rel);
  }
}
console.log('total = ' + total);
