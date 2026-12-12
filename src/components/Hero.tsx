import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  MessageSquare,
  Globe,
  Bot,
  Rocket,
  CheckCircle2,
  Activity,
} from 'lucide-react';
import {
  CountUp,
  LineMaskTitle,
  MagneticButton,
  Reveal,
  ScrambleText,
  StaggerGroup,
  StaggerItem,
  TextShimmer,
  Tilt,
  useMotionPreference,
} from '../motion';

interface HeroProps {
  onOpenWhatsApp: () => void;
  onStartNow?: () => void;
  onLogin?: () => void;
  setActiveTab?: (tab: string) => void;
}

const INK = 'var(--color-ink)';
const ACCENT = 'var(--color-accent)';
const RULE = 'var(--color-rule)';
const MUTED = 'var(--color-muted)';
const INK_2 = 'var(--color-ink-2)';
const CYAN = 'var(--color-cyan)';

const MONO = { fontFamily: '"Geist Mono", "JetBrains Mono", monospace' };
const DISPLAY = { fontFamily: '"Archivo", "Plus Jakarta Sans", sans-serif' };

function hairline(style: React.CSSProperties = {}): React.CSSProperties {
  return { borderColor: RULE, borderStyle: 'solid', ...style };
}

const SPEC_ROWS = [
  { label: 'Velocidade Média', value: 1, suffix: 's', prefix: '< ', detail: 'Carregamento instantâneo' },
  { label: 'Atendimento', value: 24, suffix: '/7', detail: 'Robô ativo no WhatsApp' },
  { label: 'Compatibilidade', value: 100, suffix: '%', detail: 'Celular, tablet e PC' },
];

const OFFERS = [
  {
    id: 'web',
    icon: Rocket,
    tag: 'Desenvolvimento Web',
    price: 'A partir de R$ 497',
    title: 'Websites & Landing Pages',
    blurb:
      'Páginas profissionais desenhadas especificamente para gerar vendas e orçamentos, com carregamento em menos de 1 segundo e layout perfeito no celular.',
    bullets: [
      'Carregamento instantâneo (< 1s) para não perder clientes',
      'Botão WhatsApp integrado com mensagem personalizada',
      'Design 100% responsivo para celular, tablet e computador',
    ],
    footnote: 'Entrega rápida em até 7 dias',
    cta: 'Ver Detalhes do Site',
  },
  {
    id: 'bot',
    icon: Bot,
    tag: 'Automação Comercial',
    price: 'Sem Mensalidade Fixa',
    title: 'Automação de Atendimento WhatsApp 24h',
    blurb:
      'Robô inteligente que responde clientes na hora, tira dúvidas, envia tabela de preços ou cardápio e agenda atendimentos no piloto automático.',
    bullets: [
      'Respostas instantâneas em menos de 5 segundos',
      'Envio automático de catálogos, tabelas e orçamentos',
      'Transferência humanizada preservando histórico',
    ],
    footnote: 'Implementação única sem surpresas',
    cta: 'Testar no WhatsApp',
  },
];

export const Hero: React.FC<HeroProps> = ({
  onOpenWhatsApp,
  onStartNow,
  onLogin,
  setActiveTab
}) => {
  const reduce = useMotionPreference();

  const scrollTo = (id: string) => {
    if (setActiveTab) {
      setActiveTab('solucoes');
    }
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      }
    }, 50);
  };

  return (
    <section className="relative overflow-hidden border-b bg-transparent" style={hairline({ borderWidth: 0, borderBottomWidth: 1 })}>
      {/* halo do hero: âmbar no topo-esquerda + violeta no canto-direito */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(80% 60% at 12% 0%, rgba(250,189,0,0.13) 0%, transparent 62%), radial-gradient(60% 50% at 96% 18%, rgba(169,116,255,0.14) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Coluna de texto */}
          <div
            className="border-b py-10 lg:col-span-7 lg:border-b-0 lg:border-r lg:py-6 lg:pr-12"
            style={hairline({ borderWidth: 0, borderBottomWidth: 1, borderRightWidth: 1 })}
          >
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em]"
              style={{ ...MONO, color: ACCENT }}
            >
              <span
                className={`inline-block h-1.5 w-1.5 rounded-full ${reduce ? '' : 'anim-blink'}`}
                style={{ background: ACCENT }}
              />
              <ScrambleText text="FIG. 01 · Criação de Sites & Automação WhatsApp 24h" />
            </motion.p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.18em]" style={{ ...MONO, color: MUTED }}>
              <TextShimmer>Sites · Landing Pages · Automação de Vendas</TextShimmer>
            </p>

            {/* titulo com mascara de linha (sobe atras do recorte) */}
            <LineMaskTitle
              as="h1"
              delay={0.12}
              className="mt-6 text-[32px] leading-[1.06] font-bold sm:text-[44px] lg:text-[54px]"
              style={{ ...DISPLAY, letterSpacing: '-0.025em', maxWidth: '21ch', color: INK }}
              lines={['Escale seu faturamento com', 'sites de alta conversão']}
            />
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1 text-[22px] leading-[1.15] font-bold sm:text-[28px] lg:text-[32px]"
              style={{ ...DISPLAY, letterSpacing: '-0.02em', color: ACCENT }}
            >
              & automação inteligente de vendas
            </motion.p>

            <Reveal delay={0.16} y={14}>
              <p className="mt-5 max-w-[62ch] text-[14px] leading-[1.65]" style={{ color: INK_2 }}>
                Desenvolvemos páginas ultrarrápidas que transformam visitantes em clientes reais e
                instalamos robôs no WhatsApp que atendem, tiram dúvidas e qualificam oportunidades
                24 horas por dia no piloto automático.
              </p>
            </Reveal>

            <Reveal delay={0.24} y={14}>
              <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
                <MagneticButton
                  onClick={onOpenWhatsApp}
                  className="btn-crimson inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 px-6 text-[12px] uppercase tracking-[0.14em]"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Solicitar Orçamento no WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </MagneticButton>

                <button
                  onClick={() => scrollTo('servicos-precos')}
                  className="btn-hairline inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 px-5 text-[12px] uppercase tracking-[0.14em]"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Ver Planos & Valores</span>
                </button>
              </div>
            </Reveal>
          </div>

          {/* Ficha tecnica */}
          <div className="py-10 lg:col-span-5 lg:py-6 lg:pl-12">
            <p className="text-[10px] uppercase tracking-[0.18em]" style={{ ...MONO, color: MUTED }}>
              Ficha técnica
            </p>

            <StaggerGroup className="mt-4 grid grid-cols-3" amount={0.4}>
              {[
                { k: 'Web', v: 'R$ 497', pre: 'A partir de ', t: '' },
                { k: 'Automação', v: '0', pre: 'Sem mensalidade · ', t: '/mês' },
                { k: 'Entrega', v: 7, pre: 'até ', t: ' dias' },
              ].map((cell, idx) => (
                <StaggerItem
                  key={cell.k}
                  className="py-6"
                  y={14}
                >
                  <div
                    className="h-full"
                    style={hairline({
                      borderWidth: 0,
                      borderRightWidth: idx < 2 ? 1 : 0,
                      paddingLeft: idx > 0 ? 16 : 0,
                    })}
                  >
                    <dt className="text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                      {cell.k}
                    </dt>
                    <dd className="mt-2 text-[12px] sm:text-[13px]" style={{ color: INK }}>
                      {cell.pre}
                      {typeof cell.v === 'number' ? (
                        <CountUp to={cell.v} className="font-mono font-bold" style={{ color: ACCENT }} suffix="" />
                      ) : (
                        <span className="font-mono font-bold" style={{ color: ACCENT }}>{cell.v}</span>
                      )}
                      {cell.t}
                    </dd>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <div className="mt-8">
              <div
                className="grid grid-cols-3 py-3 text-[10px] uppercase tracking-[0.16em]"
                style={{ ...hairline({ borderWidth: 0, borderBottomWidth: 1 }), ...MONO, color: MUTED }}
              >
                <span>Indicador</span>
                <span>Medição</span>
                <span>Detalhe</span>
              </div>
              <StaggerGroup amount={0.25}>
                {SPEC_ROWS.map((row) => (
                  <StaggerItem key={row.label} y={12}>
                    <div
                      className="grid grid-cols-3 py-3 text-[11px] sm:text-[12px]"
                      style={hairline({ borderWidth: 0, borderBottomWidth: 1 })}
                    >
                      <span style={{ color: INK }}>{row.label}</span>
                      <span style={{ ...MONO, color: ACCENT }}>
                        {row.prefix}
                        <CountUp to={row.value} suffix={row.suffix} />
                      </span>
                      <span style={{ color: MUTED }}>{row.detail}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            <Reveal delay={0.1}>
              <p className="mt-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]" style={{ ...MONO, color: MUTED }}>
                <Activity className="h-3.5 w-3.5" style={{ color: CYAN }} />
                Segurança · 7 dias de garantia incondicional
              </p>
            </Reveal>
          </div>
        </div>

        {/* DUAS OFERTAS COMERCIAIS PRINCIPAIS */}
        <div className="mt-10 w-full max-w-5xl sm:mt-14">
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
            {OFFERS.map((offer, idx) => {
              const Icon = offer.icon;
              const card = (
                <div
                  className={`paper-card sheen-host flex h-full flex-col justify-between p-5 text-left sm:p-6 ${offer.id === 'web' ? '' : ''}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-none border bg-paper-2 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                        style={{ borderColor: RULE }}
                      >
                        {offer.tag}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: ACCENT }}>
                        {offer.price}
                      </span>
                    </div>

                    <div className="mt-5 flex items-start gap-3">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none border"
                        style={{ borderColor: RULE, color: ACCENT, background: 'var(--color-accent-soft)' }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold sm:text-lg" style={{ ...DISPLAY, color: INK }}>
                          {offer.title}
                        </h3>
                        <p className="mt-1 text-[13px] leading-[1.65]" style={{ color: INK_2 }}>
                          {offer.blurb}
                        </p>
                      </div>
                    </div>

                    <div
                      className="mt-5 space-y-2 border-t pt-3 text-[12px] leading-[1.65]"
                      style={{ borderColor: RULE, color: INK_2 }}
                    >
                      {offer.bullets.map((b) => (
                        <div key={b} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: CYAN }} />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className="mt-4 flex items-center justify-between gap-3 border-t pt-4"
                    style={{ borderColor: RULE }}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: MUTED }}>
                      {offer.footnote}
                    </span>
                    <button
                      onClick={offer.id === 'web' ? () => scrollTo('servicos-precos') : onOpenWhatsApp}
                      className={`${offer.id === 'web' ? 'btn-hairline' : 'btn-ink'} inline-flex min-h-[44px] cursor-pointer items-center gap-2 px-4 text-[11px] uppercase tracking-[0.14em]`}
                    >
                      <span>{offer.cta}</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );

              return (
                <Reveal key={offer.id} delay={idx * 0.1} y={26}>
                  {reduce ? card : (
                    <Tilt max={4} className="h-full">
                      {card}
                    </Tilt>
                  )}
                </Reveal>
              );
            })}
          </div>

          {/* Combo Banner Teaser */}
          <Reveal delay={0.08} y={16}>
            <div
              className="mt-4 flex flex-col items-center justify-between gap-3 rounded-none border bg-paper-2 p-4 text-center sm:flex-row sm:p-5 sm:text-left"
              style={{ borderColor: RULE }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-none bg-ink px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-paper`}
                >
                  <span style={{ color: ACCENT }}>★</span> Combo
                </span>
                <span className="text-[13px] leading-[1.65]" style={{ color: INK_2 }}>
                  Quer os dois juntos? <strong style={{ color: INK }}>Site + Robô WhatsApp</strong> com
                  valor especial de lançamento.
                </span>
              </div>
              <button
                onClick={() => scrollTo('servicos-precos')}
                className="cursor-pointer whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] underline"
                style={{ color: ACCENT }}
              >
                Conhecer o Combo Completo →
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
