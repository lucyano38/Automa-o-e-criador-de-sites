/**
 * Remapeia os literais de cor do "tema papel" para os tokens do tema TINTA.
 * Roda uma vez, entao se apaga. Ordem importa: os casos especificos de
 * texto-sobre-fundo-escuro vao antes do mapa generico de hex.
 */
const fs = require('fs');
const path = require('path');

const FILES = [
  'src/App.tsx',
  'src/components/Header.tsx',
  'src/components/Hero.tsx',
  'src/components/ServicePricingBlocks.tsx',
  'src/components/ContactSection.tsx',
  'src/components/FaqSection.tsx',
  'src/components/Footer.tsx',
  'src/components/AboutOwnerSection.tsx',
  'src/components/AiDiagnostic.tsx',
  'src/components/BackToTop.tsx',
  'src/components/ExecutionDashboard.tsx',
  'src/components/FloatingWhatsApp.tsx',
  'src/components/InsightsSection.tsx',
  'src/components/IntegratedSiteChatbot.tsx',
  'src/components/MockupShowcase.tsx',
  'src/components/PortfolioSection.tsx',
  'src/components/ProjectCarousel.tsx',
  'src/components/ProjectModal.tsx',
  'src/components/RoiCalculator.tsx',
  'src/components/ServiceVitrineScreen.tsx',
  'src/components/ShowcaseExamplesSection.tsx',
  'src/components/TestimonialsSection.tsx',
  'src/components/TechStack.tsx',
];

// Regras aplicadas em ordem.
const RULES = [
  // chip que inverte no hover: tinta sobre papel -> âmbar sobre escuro
  [/hover:bg-\[#060605\]\s+hover:text-\[#FBF9F4\]/g, 'hover:bg-[var(--color-accent)] hover:text-[var(--color-on-accent)]'],
  [/hover:bg-\[#060605\]/g, 'hover:bg-[var(--color-card-2)]'],
  // hover de link/borda de acento
  [/hover:text-\[#060605\]/g, 'hover:text-[var(--color-accent)]'],
  [/hover:border-\[#060605\]/g, 'hover:border-[var(--color-accent)]'],
  [/hover:text-\[#B62419\]/g, 'hover:text-[var(--color-accent)]'],
  [/hover:border-\[#B62419\]/g, 'hover:border-[var(--color-accent)]'],
  [/hover:border-\[#C7C7BF\]/g, 'hover:border-[var(--color-accent)]'],
  [/hover:bg-\[#F3F0E8\]/g, 'hover:bg-[var(--color-card-2)]'],
  [/hover:bg-\[#FBF9F4\]/g, 'hover:bg-[var(--color-card-2)]'],
  // texto branco sempre esteve sobre bloco de tinta/acento -> agora escuro
  [/\btext-white\b/g, 'text-[var(--color-paper)]'],
  [/\bbg-white\b/g, 'bg-[var(--color-card)]'],
  [/\bbg-black\b/g, 'bg-[var(--color-card)]'],
  // cor de texto branca literal sobre fundo de acento
  [/color:\s*'#FFFFFF'/g, "color: 'var(--color-paper)'"],
  [/color:\s*'#ffffff'/g, "color: 'var(--color-paper)'"],
  [/"#FFFFFF"/g, '"var(--color-card)"'],
  // sombra/velame de tinta -> neutra escura
  [/rgba\(6,\s*6,\s*5,\s*([\d.]+)\)/g, 'rgba(0,0,0,$1)'],
  [/rgba\(251,\s*249,\s*244,\s*([\d.]+)\)/g, 'rgba(13,16,17,$1)'],
  // mapa geral de hex -> token
  [/#FBF9F4\b/g, 'var(--color-paper)'],
  [/#f5f2ea\b/g, 'var(--color-paper-2)'],
  [/#F0EEE9\b/g, 'var(--color-paper-2)'],
  [/#F3F0E8\b/g, 'var(--color-paper-2)'],
  [/#FFFFFF\b/g, 'var(--color-card)'],
  [/#ffffff\b/g, 'var(--color-card)'],
  [/#060605\b/g, 'var(--color-ink)'],
  [/#2A2823\b/g, 'var(--color-ink-2)'],
  [/#5E615A\b/g, 'var(--color-muted)'],
  [/#8B8880\b/g, 'var(--color-muted)'],
  [/#C7C7BF\b/g, 'var(--color-rule)'],
  [/#E4E0D5\b/g, 'var(--color-hairline)'],
  [/#B62419\b/g, 'var(--color-accent)'],
];

let grandTotal = 0;
for (const rel of FILES) {
  const file = path.resolve(__dirname, rel);
  if (!fs.existsSync(file)) continue;
  const before = fs.readFileSync(file, 'utf8');
  let after = before;
  let hits = 0;
  for (const [re, to] of RULES) {
    after = after.replace(re, (m, ...rest) => {
      hits += 1;
      const args = rest.slice(0, rest.length - 2);
      return typeof to === 'string' && to.includes('$')
        ? to.replace(/\$(\d)/g, (_, i) => args[Number(i) - 1] ?? '')
        : to;
    });
  }
  if (after !== before) {
    fs.writeFileSync(file, after);
    grandTotal += hits;
    console.log(String(hits).padStart(4) + '  ' + rel);
  }
}
console.log('total = ' + grandTotal);
