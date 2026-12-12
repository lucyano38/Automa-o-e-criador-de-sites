import React from 'react';
import { motion } from 'motion/react';
import { Monitor, Layout, Zap, Target } from 'lucide-react';
import { LineMaskTitle, ScrambleText } from '../motion';
import exampleTech from '../assets/images/exemplo_landing_tech_1792676479800.jpg';

const INK = 'var(--color-ink)';
const ACCENT = 'var(--color-accent)';
const PAPER = 'var(--color-paper)';
const PAPER_2 = 'var(--color-paper-2)';
const CARD = 'var(--color-card)';
const RULE = 'var(--color-rule)';
const HAIR = 'var(--color-hairline)';
const MUTED = 'var(--color-muted)';

const MONO = { fontFamily: '"Geist Mono", "JetBrains Mono", monospace' };
const DISPLAY = { fontFamily: '"Archivo", "Plus Jakarta Sans", sans-serif' };

function wire(style: React.CSSProperties = {}): React.CSSProperties {
  return { borderColor: RULE, borderStyle: 'solid', ...style };
}

interface MockupShowcaseProps {
  onOpenWhatsAppWithMessage: (msg: string) => void;
}

export const MockupShowcase: React.FC<MockupShowcaseProps> = ({ onOpenWhatsAppWithMessage }) => {
  return (
    <section
      className="relative overflow-hidden py-16 sm:py-20"
      style={{ ...wire({ borderWidth: 0, borderTopWidth: 1, borderBottomWidth: 1 }), backgroundColor: PAPER_2, color: INK }}
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end lg:gap-10"
          style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.16em]" style={{ ...MONO, color: ACCENT }}>
              <ScrambleText text="Portfólio" />
            </p>
            <LineMaskTitle
              className="mt-5 text-[30px] leading-[1.08] font-bold sm:text-[40px]"
              style={{ ...DISPLAY, letterSpacing: '-0.02em' }}
              lines={['Padrão de excelência', 'digital']}
            />
          </div>
          <p className="max-w-[54ch] text-[13px] leading-[1.65] lg:col-span-5" style={{ ...DISPLAY, color: MUTED }}>
            Veja um exemplo concreto do que entregamos: sites de alta conversão, responsivos e otimizados para velocidade, prontos para converter visitantes em clientes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-10 pt-10 lg:grid-cols-12 lg:gap-12">
          {/* Janela de navegação em papel */}
          <div className="relative lg:col-span-7">
            <div
              className="relative z-10"
              style={{ border: `1px solid ${HAIR}`, borderRadius: 0, backgroundColor: CARD }}
            >
              <div
                className="flex items-center gap-2 px-4 py-3"
                style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
              >
                <span className="h-1.5 w-1.5" style={{ backgroundColor: RULE }} />
                <span className="h-1.5 w-1.5" style={{ backgroundColor: RULE }} />
                <span className="h-1.5 w-1.5" style={{ backgroundColor: ACCENT }} />
                <span className="ml-3 text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                  Exemplo de Site Profissional
                </span>
              </div>
              <img
                src={exampleTech}
                alt="Exemplo de Site Profissional"
                referrerPolicy="no-referrer"
                className="block h-auto w-full"
                style={{ borderRadius: 0 }}
              />
            </div>
            {/* Decoração mobile — bloco chato, sem sombra */}
            <div
              className="absolute -bottom-8 -right-8 z-0 hidden w-40 p-2 lg:block"
              style={{ border: `1px solid ${HAIR}`, borderRadius: 0, backgroundColor: CARD }}
            >
              <div className="h-56 w-full" style={{ borderRadius: 0, backgroundColor: PAPER_2 }} />
            </div>
          </div>

          {/* Especificações da entrega */}
          <div className="lg:col-span-5">
            <div>
              {[
                { icon: Layout, title: 'Design Responsivo', desc: 'Layout perfeito em desktops, tablets e celulares.' },
                { icon: Zap, title: 'Alta Performance', desc: 'Carregamento instantâneo para não perder leads.' },
                { icon: Target, title: 'Foco em Conversão', desc: 'CTAs estratégicos posicionados para gerar vendas.' }
              ].map((feat, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 py-5"
                  style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
                >
                  <span className="pt-0.5 text-[10px] tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <feat.icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: INK }} />
                  <div>
                    <h3 className="text-[14px] font-bold" style={{ ...DISPLAY, letterSpacing: '-0.01em' }}>
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-[12px] leading-[1.65]" style={{ ...DISPLAY, color: MUTED }}>
                      {feat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onOpenWhatsAppWithMessage('Olá! Gostei do exemplo de site profissional que vi no seu portfólio. Gostaria de saber como ter um projeto assim para o meu negócio.')}
              className="mt-8 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 px-6 py-4 text-[11px] uppercase tracking-[0.16em]"
              style={{ ...MONO, backgroundColor: INK, color: PAPER, borderRadius: 0 }}
            >
              <Monitor className="h-4 w-4" />
              Quero um site profissional para mim
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
