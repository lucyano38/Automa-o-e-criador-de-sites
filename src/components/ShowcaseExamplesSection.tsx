import React from 'react';
import { motion } from 'motion/react';
import { LayoutGrid, ArrowRight, Target } from 'lucide-react';
import { LineMaskTitle, ScrambleText } from '../motion';
import exampleHealth from '../assets/images/exemplo_landing_servico_1792676479718.jpg';
import exampleTech from '../assets/images/exemplo_landing_tech_1792676479800.jpg';

const INK = 'var(--color-ink)';
const ACCENT = 'var(--color-accent)';
const PAPER = 'var(--color-paper)';
const CARD = 'var(--color-card)';
const RULE = 'var(--color-rule)';
const HAIR = 'var(--color-hairline)';
const MUTED = 'var(--color-muted)';

const MONO = { fontFamily: '"Geist Mono", "JetBrains Mono", monospace' };
const DISPLAY = { fontFamily: '"Archivo", "Plus Jakarta Sans", sans-serif' };

function wire(style: React.CSSProperties = {}): React.CSSProperties {
  return { borderColor: RULE, borderStyle: 'solid', ...style };
}

const cardStyle: React.CSSProperties = {
  border: `1px solid ${HAIR}`,
  borderRadius: 0,
  backgroundColor: CARD,
};

interface ShowcaseExamplesSectionProps {
  onOpenWhatsAppWithMessage: (msg: string) => void;
}

export const ShowcaseExamplesSection: React.FC<ShowcaseExamplesSectionProps> = ({ onOpenWhatsAppWithMessage }) => {
  const examples = [
    {
      title: 'Exemplo: Clínica de Saúde Avançada',
      description: 'Landing page focada em conversão para serviços de saúde, com destaque para agendamentos rápidos e credibilidade.',
      image: exampleHealth
    },
    {
      title: 'Exemplo: Consultoria B2B Tech',
      description: 'Landing page focada em B2B para consultorias de transformação digital, com foco em dados e estratégias de crescimento.',
      image: exampleTech
    }
  ];

  return (
    <section
      className="relative py-16 sm:py-20"
      style={{ ...wire({ borderWidth: 0, borderTopWidth: 1 }), backgroundColor: 'transparent', color: INK }}
    >
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end lg:gap-10"
          style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
        >
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
              <LayoutGrid className="h-3.5 w-3.5" />
              <ScrambleText text="Exemplos de Excelência Digital" />
            </p>
            <LineMaskTitle
              className="mt-5 text-[30px] leading-[1.08] font-bold sm:text-[40px]"
              style={{ ...DISPLAY, letterSpacing: '-0.02em' }}
              lines={['Elevando o padrão', 'do seu negócio digital']}
            />
          </div>
          <p className="max-w-[54ch] text-[13px] leading-[1.65] lg:col-span-5" style={{ ...DISPLAY, color: MUTED }}>
            Não tem um site ainda? Veja o padrão de qualidade que entregamos. Transformamos ideias em máquinas de faturamento visualmente impactantes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 pt-10 md:grid-cols-2 lg:gap-12">
          {examples.map((example, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group sheen-host rim-hover flex flex-col overflow-hidden"
              style={cardStyle}
            >
              {/* Ficha do exemplo */}
              <div
                className="flex items-center justify-between gap-4 px-6 py-3.5"
                style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
              >
                <span className="text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: ACCENT }}>
                  FIG. {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                  Foco em Dados
                </span>
              </div>

              {/* Imagem sem máscara de gradiente */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={example.image}
                  alt={example.title}
                  referrerPolicy="no-referrer"
                  className="img-zoom h-full w-full object-cover"
                  style={{ borderRadius: 0 }}
                />
              </div>

              <div
                className="flex flex-1 flex-col px-6 py-7"
                style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
              >
                <h3 className="text-[17px] leading-snug font-bold" style={{ ...DISPLAY, letterSpacing: '-0.01em' }}>
                  {example.title}
                </h3>
                <p className="mt-3 text-[13px] leading-[1.7]" style={{ ...DISPLAY, color: MUTED }}>
                  {example.description}
                </p>
              </div>

              <div className="mt-auto p-6">
                <button
                  onClick={() => onOpenWhatsAppWithMessage(`Olá! Gostei dos exemplos de site que vi no seu portfólio. Gostaria de um projeto com esse nível de qualidade para o meu negócio: ${example.title}`)}
                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 px-5 py-3.5 text-[11px] uppercase tracking-[0.16em] transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-on-accent)]"
                  style={{ ...MONO, ...wire({ borderWidth: 1 }), borderRadius: 0, backgroundColor: 'transparent', color: INK }}
                >
                  <Target className="h-4 w-4" />
                  <span>Quero um projeto assim</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
