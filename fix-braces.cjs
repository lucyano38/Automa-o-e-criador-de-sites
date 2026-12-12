// Conserta a chave duplo-cerrada que o passe 2 comeu no estilo das secoes.
const fs = require('fs');
const path = require('path');

const files = fs
  .readdirSync(path.resolve(__dirname, 'src/components'))
  .filter((f) => f.endsWith('.tsx'))
  .map((f) => path.join('src/components', f));
files.push('src/App.tsx');

let fixed = 0;
for (const rel of files) {
  const file = path.resolve(__dirname, rel);
  if (!fs.existsSync(file)) continue;
  const before = fs.readFileSync(file, 'utf8');
  const after = before.replace(/backgroundColor: 'transparent', color: INK \}(?!\})/g, () => {
    fixed += 1;
    return "backgroundColor: 'transparent', color: INK }}";
  });
  if (after !== before) fs.writeFileSync(file, after);
}
console.log('concertados = ' + fixed);
