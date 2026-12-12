import React from 'react';
import { Testimonial } from '../types';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { LineMaskTitle, Reveal, ScrambleText, Spotlight, StaggerGroup, StaggerItem } from '../motion';

const INK = 'var(--color-ink)';
const INK_2 = 'var(--color-ink-2)';
const ACCENT = 'var(--color-accent)';
const RULE = 'var(--color-rule)';
const MUTED = 'var(--color-muted)';

const MONO = { fontFamily: '"Geist Mono", "JetBrains Mono", monospace' };
const DISPLAY = { fontFamily: '"Archivo", "Plus Jakarta Sans", sans-serif' };

export const TestimonialsSection: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Dr. Roberto Mendes',
      role: 'Diretor Clínico',
      company: 'Rede de Apoio à Saúde',
      storeUrl: 'soscuidadores.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
      rating: 5,
      text: 'O Luciano desenvolveu nosso portal com um nível de sensibilidade e atenção aos detalhes impressionante. A integração automática com o Telegram para alertas de novos cadastros otimizou todo o nosso tempo de atendimento!',
      highlightMetric: '+10.000 Famílias Acolhidas'
    },
    {
      id: '2',
      name: 'Mariana Duarte',
      role: 'Consultora de BI & Marketing',
      company: 'Empresa Parceira - Foco em Dados',
      storeUrl: 'focoemdados.com.br',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop',
      rating: 5,
      text: 'O Luciano tem uma visão completa de negócios, dados e tecnologia. As automações de WhatsApp e os dashboards que ele estruturou no Foco em Dados nos permitiram tomar decisões muito mais rápidas sem perder tempo em planilhas.',
      highlightMetric: '40h/mês economizadas em relatórios'
    },
    {
      id: '3',
      name: 'Eduardo Fontes',
      role: 'Gestor de Vendas & Mídia',
      company: 'Consultoria de Serviços',
      storeUrl: 'instagram.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      rating: 5,
      text: 'A landing page ultrarrápida combinada com os carrosséis do Instagram criados pelo Luciano quadruplicou a quantidade de mensagens que recebemos no WhatsApp de clientes prontos para fechar negócio.',
      highlightMetric: '4x Mais Mensagens no WhatsApp'
    }
  ];

  return (
    <section className="py-16 sm:py-20 band-veil relative border-t border-[var(--color-hairline)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-14">
          <p className="text-[11px] uppercase tracking-[0.22em]" style={{ ...MONO, color: ACCENT }}>
            <ScrambleText text="FIG. 03 · Depoimentos & Recomendação" />
          </p>
          <LineMaskTitle
            className="mt-6 text-[28px] leading-[1.1] font-bold text-ink sm:text-[36px]"
            style={DISPLAY}
            lines={['O Que Dizem Parceiros', '& Clientes']}
          />
          <Reveal delay={0.1} y={12}>
            <p className="mt-4 max-w-[68ch] text-[14px] leading-[1.65]" style={{ color: INK_2 }}>
              Histórias de quem confia no trabalho do Luciano em desenvolvimento web, automações de mensagens e estratégia visual.
            </p>
          </Reveal>
        </div>

        {/* Testimonials Grid */}
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6" amount={0.15}>
          {testimonials.map((item, idx) => (
            <StaggerItem key={item.id} className="h-full">
            <Spotlight
              className="sheen-host rim-hover rounded-none p-6 flex flex-col justify-between space-y-6 relative bg-card border border-[var(--color-hairline)] hover:border-[var(--color-accent)] transition-colors h-full"
            >
              <div className="space-y-4">
                {/* Rating & Highlight */}
                <div className="flex items-center justify-between gap-3 border-b border-[var(--color-hairline)] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em]" style={{ color: ACCENT }}>
                      Nº {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-1" style={{ color: INK }}>
                      {[...Array(item.rating)].map((_, i) => (
                        <span
                          key={i}
                          className="anim-pop inline-block"
                          style={{ animationDelay: `${idx * 90 + i * 70}ms` }}
                        >
                          <Star className="w-3.5 h-3.5" style={{ fill: INK }} />
                        </span>
                      ))}
                    </div>
                  </div>
                  <Quote className="w-4 h-4 shrink-0" style={{ color: RULE }} />
                </div>

                <span className="inline-block text-[10px] font-mono uppercase tracking-[0.14em] px-2.5 py-1 rounded-none bg-paper-2 border" style={{ color: ACCENT, borderColor: RULE }}>
                  {item.highlightMetric}
                </span>

                {/* Quote Text */}
                <p className="text-[13px] sm:text-sm leading-[1.65]" style={{ color: INK_2 }}>
                  "{item.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-[var(--color-hairline)]">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-10 h-10 rounded-none object-cover border"
                  style={{ borderColor: RULE }}
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="text-xs font-bold text-ink flex items-center gap-1.5">
                    <span>{item.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5" style={{ color: MUTED }} />
                  </div>
                  <div className="text-[11px]" style={{ color: MUTED }}>
                    {item.role} · <span style={{ color: INK_2 }}>{item.company}</span>
                  </div>
                </div>
              </div>

            </Spotlight>
            </StaggerItem>
          ))}
        </StaggerGroup>

      </div>
    </section>
  );
};
