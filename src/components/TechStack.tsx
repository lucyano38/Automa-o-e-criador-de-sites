import React from 'react';
import { Cpu, Code2, Server, Globe, MessageSquare, BarChart3, Instagram } from 'lucide-react';

const INK = '#060605';
const INK_2 = '#2A2823';
const ACCENT = '#B62419';
const RULE = '#C7C7BF';
const MUTED = '#5E615A';

const MONO = { fontFamily: '"Geist Mono", "JetBrains Mono", monospace' };
const DISPLAY = { fontFamily: '"Archivo", "Plus Jakarta Sans", sans-serif' };

export const TechStack: React.FC = () => {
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
    <section className="py-16 sm:py-20 bg-paper-2 relative border-t border-[#E4E0D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-14">
          <p className="text-[11px] uppercase tracking-[0.22em]" style={{ ...MONO, color: ACCENT }}>
            FIG. 04 · Ferramentas & Tecnologias
          </p>
          <h2 className="mt-6 text-[28px] leading-[1.1] font-bold text-ink sm:text-[36px]" style={DISPLAY}>
            Tecnologias Utilizadas por Luciano
          </h2>
          <p className="mt-4 max-w-[68ch] text-[14px] leading-[1.65]" style={{ color: INK_2 }}>
            Ferramentas modernas para entregar sites rápidos, automações eficientes e artes visuais impactantes.
          </p>
        </div>

        {/* Stack Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stackCategories.map((cat, idx) => (
            <div key={idx} className="rounded-none p-6 bg-card border border-[#E4E0D5] hover:border-[#B62419] transition-colors">
              <div className="flex items-center gap-3 border-b pb-5" style={{ borderColor: RULE }}>
                <div className="p-2.5 rounded-none bg-paper border" style={{ borderColor: RULE, color: INK }}>
                  {cat.icon}
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.16em]" style={{ color: MUTED }}>
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-1 text-[15px] font-bold text-ink" style={DISPLAY}>
                    {cat.category}
                  </h3>
                </div>
              </div>

              <div>
                <div
                  className="grid grid-cols-2 py-3 text-[10px] uppercase tracking-[0.16em] border-b"
                  style={{ ...MONO, color: MUTED, borderColor: RULE }}
                >
                  <span>Tecnologia</span>
                  <span className="text-right">Aplicação</span>
                </div>
                {cat.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="py-3 text-[12px] flex items-center justify-between gap-3 border-b last:border-b-0"
                    style={{ borderColor: RULE }}
                  >
                    <span className="font-medium" style={{ color: INK }}>{skill.name}</span>
                    <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-right" style={{ color: MUTED }}>
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
