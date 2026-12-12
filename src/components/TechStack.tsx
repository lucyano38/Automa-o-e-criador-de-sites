import React from 'react';
import { useReducedMotion } from 'motion/react';
import { Cpu, Code2, Server, Globe, MessageSquare, BarChart3, Instagram } from 'lucide-react';
import { LineMaskTitle, Reveal, ScrambleText, StaggerGroup, StaggerItem } from '../motion';

const INK = 'var(--color-ink)';
const INK_2 = 'var(--color-ink-2)';
const ACCENT = 'var(--color-accent)';
const RULE = 'var(--color-rule)';
const MUTED = 'var(--color-muted)';

const MONO = { fontFamily: '"Geist Mono", "JetBrains Mono", monospace' };
const DISPLAY = { fontFamily: '"Archivo", "Plus Jakarta Sans", sans-serif' };

/** Faixa rolante: a lista e repetida duas vezes para o laco ficar continuo. */
const MARQUEE = [
  'React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express',
  'Stripe', 'Firebase', 'Google Sheets API', 'WhatsApp API', 'Telegram Bot API',
  'n8n', 'Webhooks', 'SEO Técnico', 'Core Web Vitals', 'Automação de Dados',
];

export const TechStack: React.FC = () => {
  const reduce = useReducedMotion();
  const stackCategories = [
    {
      category: 'Websites & Landing Pages',
      icon: <Globe className="w-5 h-5" />,
      skills: [
        { name: 'React 19 & Vite', level: 'Interface Ultrarrápida' },
        { name: 'TypeScript & JavaScript', level: 'Código Limpo e Seguro' },
        { name: 'Tailwind CSS', level: 'Design Responsivo' },
        { name: 'SEO & Performance', level: 'Otimizado para Google' },
      ]
    },
    {
      category: 'Automação & Mensageria',
      icon: <MessageSquare className="w-5 h-5" />,
      skills: [
        { name: 'WhatsApp API & Bots', level: 'Disparos e Atendimento' },
        { name: 'Telegram Bot API', level: 'Notificações e Alertas' },
        { name: 'n8n & Webhooks', level: 'Fluxos Automáticos' },
        { name: 'Integrações de Formulários', level: 'Captação de Leads' },
      ]
    },
    {
      category: 'Design, Dados & Mídia',
      icon: <BarChart3 className="w-5 h-5" />,
      skills: [
        { name: 'Design para Instagram', level: 'Posts e Carrosséis' },
        { name: 'Análise de Dados & BI', level: 'Foco em Dados' },
        { name: 'Google Sheets / Database', level: 'Sincronização em Nuvem' },
        { name: 'Node.js Backend', level: 'APIs e Servidores' },
      ]
    }
  ];

  return (
    <section className="band-veil-alt relative border-t py-16 sm:py-20" style={{ borderColor: RULE }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Cabecalho */}
        <div className="mx-auto mb-14 max-w-3xl">
          <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em]" style={{ ...MONO, color: ACCENT }}>
            <Cpu className="h-3.5 w-3.5" />
            <ScrambleText text="FIG. 04 · Ferramentas & Tecnologias" />
          </p>
          <LineMaskTitle
            className="mt-6 text-[28px] leading-[1.1] font-bold text-ink sm:text-[36px]"
            style={DISPLAY}
            lines={['Tecnologias utilizadas', 'por Luciano']}
          />
          <Reveal delay={0.1} y={12}>
            <p className="mt-4 max-w-[68ch] text-[14px] leading-[1.65]" style={{ color: INK_2 }}>
              Ferramentas modernas para entregar sites rápidos, automações eficientes e artes
              visuais impactantes.
            </p>
          </Reveal>
        </div>

        {/* Stack Grid */}
        <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-3" amount={0.15}>
          {stackCategories.map((cat, idx) => (
            <StaggerItem key={idx} className="h-full">
              <div className="sheen-host paper-card h-full rounded-none p-6">
                <div className="flex items-center gap-3 border-b pb-5" style={{ borderColor: RULE }}>
                  <div
                    className="rounded-none border p-2.5"
                    style={{ borderColor: RULE, color: ACCENT, background: 'var(--color-accent-soft)' }}
                  >
                    {cat.icon}
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: MUTED }}>
                      {String(idx + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-1 text-[15px] font-bold text-ink" style={DISPLAY}>
                      {cat.category}
                    </h3>
                  </div>
                </div>

                <div>
                  <div
                    className="grid grid-cols-2 border-b py-3 text-[10px] uppercase tracking-[0.16em]"
                    style={{ ...MONO, color: MUTED, borderColor: RULE }}
                  >
                    <span>Tecnologia</span>
                    <span className="text-right">Aplicação</span>
                  </div>
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center justify-between gap-3 border-b py-3 text-[12px] last:border-b-0"
                      style={{ borderColor: RULE }}
                    >
                      <span className="font-medium" style={{ color: INK }}>{skill.name}</span>
                      <span
                        className="text-right font-mono text-[10px] uppercase tracking-[0.14em]"
                        style={{ color: MUTED }}
                      >
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Faixa rolante de tecnologias */}
        <Reveal delay={0.05} className="mt-10 overflow-hidden border-y py-4" y={14}>
          <div className={`tech-marquee ${reduce ? '' : ''}`}>
            <div className="tech-marquee-track items-center gap-8 pr-8">
              {[...MARQUEE, ...MARQUEE].map((item, i) => (
                <span
                  key={i}
                  className="flex shrink-0 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]"
                  style={{ color: i < MARQUEE.length ? MUTED : MUTED }}
                >
                  <span className="h-1 w-1" style={{ background: ACCENT }} />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};
