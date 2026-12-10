import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  MessageSquare,
  Globe,
  Bot,
  Rocket,
  CheckCircle2,
} from 'lucide-react';

interface HeroProps {
  onOpenWhatsApp: () => void;
  onStartNow?: () => void;
  onLogin?: () => void;
  setActiveTab?: (tab: string) => void;
}

const INK = '#060605';
const ACCENT = '#B62419';
const RULE = '#C7C7BF';
const MUTED = '#5E615A';
const INK_2 = '#2A2823';

const MONO = { fontFamily: '"Geist Mono", "JetBrains Mono", monospace' };
const DISPLAY = { fontFamily: '"Archivo", "Plus Jakarta Sans", sans-serif' };

function hairline(style: React.CSSProperties = {}): React.CSSProperties {
  return { borderColor: RULE, borderStyle: 'solid', ...style };
}

const SPEC_ROWS = [
  { label: 'Velocidade Média', value: '< 1s', detail: 'Carregamento instantâneo' },
  { label: 'Atendimento', value: '24/7', detail: 'Robô ativo no WhatsApp' },
  { label: 'Compatibilidade', value: '100%', detail: 'Celular, tablet e PC' },
];

export const Hero: React.FC<HeroProps> = ({
  onOpenWhatsApp,
  onStartNow,
  onLogin,
  setActiveTab
}) => {
  const handleScrollToServices = () => {
    if (setActiveTab) {
      setActiveTab('solucoes');
    }
    setTimeout(() => {
      const el = document.getElementById('servicos-precos');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleScrollToPortfolio = () => {
    if (setActiveTab) {
      setActiveTab('solucoes');
    }
    setTimeout(() => {
      const el = document.getElementById('portfolio');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative py-16 sm:py-20 overflow-hidden bg-paper border-b"
      style={hairline({ borderWidth: 0, borderBottomWidth: 1 })}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Hero editorial */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Coluna de texto */}
          <div
            className="border-b py-10 lg:col-span-7 lg:border-b-0 lg:border-r lg:py-4 lg:pr-12"
            style={hairline({ borderWidth: 0, borderBottomWidth: 1, borderRightWidth: 1 })}
          >
            <p className="text-[11px] uppercase tracking-[0.22em]" style={{ ...MONO, color: ACCENT }}>
              FIG. 01 · Criação de Sites & Automação WhatsApp 24h
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.18em]" style={{ ...MONO, color: MUTED }}>
              Sites · Landing Pages · Automação de Vendas
            </p>

            <h1
              className="mt-6 text-[32px] leading-[1.06] font-bold sm:text-[44px] lg:text-[52px] text-ink"
              style={{ ...DISPLAY, letterSpacing: '-0.02em', maxWidth: '20ch', textWrap: 'balance' }}
            >
              Escale seu Faturamento com{' '}
              <span style={{ color: ACCENT }}>Sites de Alta Conversão</span>{' '}
              & Automação Inteligente de Vendas
            </h1>

            <p className="mt-5 max-w-[62ch] text-[14px] leading-[1.65]" style={{ color: INK_2 }}>
              Desenvolvemos páginas ultrarrápidas que transformam visitantes em clientes reais e instalamos robôs no WhatsApp que atendem, tiram dúvidas e qualificam oportunidades 24 horas por dia no piloto automático.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenWhatsApp}
                className="btn-ink min-h-[44px] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Solicitar Orçamento no WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={handleScrollToServices}
                className="btn-hairline min-h-[44px] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Ver Planos & Valores</span>
              </button>
            </div>
          </div>

          {/* Ficha técnica */}
          <div className="lg:col-span-5 lg:pl-12 py-10 lg:py-4">
            <p className="text-[10px] uppercase tracking-[0.18em]" style={{ ...MONO, color: MUTED }}>
              Ficha técnica
            </p>

            <dl className="mt-4 grid grid-cols-3" style={hairline({ borderWidth: 0, borderBottomWidth: 1 })}>
              {[
                { k: 'Web', v: 'A partir de R$ 497' },
                { k: 'Automação', v: 'Sem mensalidade fixa' },
                { k: 'Entrega', v: 'até 7 dias' },
              ].map((cell, idx) => (
                <div
                  key={cell.k}
                  className="py-6"
                  style={hairline({ borderWidth: 0, borderRightWidth: idx < 2 ? 1 : 0, paddingLeft: idx > 0 ? 16 : 0 })}
                >
                  <dt className="text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                    {cell.k}
                  </dt>
                  <dd className="mt-2 text-[12px] sm:text-[13px]" style={{ color: INK }}>
                    {cell.v}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <div
                className="grid grid-cols-3 py-3 text-[10px] uppercase tracking-[0.16em]"
                style={{ ...hairline({ borderWidth: 0, borderBottomWidth: 1 }), ...MONO, color: MUTED }}
              >
                <span>Indicador</span>
                <span>Medição</span>
                <span>Detalhe</span>
              </div>
              {SPEC_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-3 py-3 text-[11px] sm:text-[12px]"
                  style={hairline({ borderWidth: 0, borderBottomWidth: 1 })}
                >
                  <span style={{ color: INK }}>{row.label}</span>
                  <span style={{ ...MONO, color: INK }}>{row.value}</span>
                  <span style={{ color: MUTED }}>{row.detail}</span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-[10px] uppercase tracking-[0.18em]" style={{ ...MONO, color: MUTED }}>
              Segurança · 7 dias de garantia incondicional
            </p>
          </div>
        </motion.div>

        {/* DUAS OFERTAS COMERCIAIS PRINCIPAIS */}
        <div className="w-full max-w-5xl mt-10 sm:mt-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

            {/* Produto 1: Criação & Venda de Sites */}
            <div className="p-5 sm:p-6 rounded-none bg-card border border-[#E4E0D5] flex flex-col justify-between text-left transition-colors duration-300 hover:border-[#B62419]">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-none bg-paper-2 border text-muted text-[10px] font-mono uppercase tracking-[0.16em]" style={{ borderColor: RULE }}>
                    Desenvolvimento Web
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em]" style={{ color: ACCENT }}>
                    A partir de R$ 497
                  </span>
                </div>

                <div className="mt-5 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-none bg-paper border flex items-center justify-center shrink-0" style={{ borderColor: RULE, color: INK }}>
                    <Rocket className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-ink" style={DISPLAY}>
                      Websites & Landing Pages
                    </h3>
                    <p className="text-[13px] leading-[1.65] mt-1" style={{ color: INK_2 }}>
                      Páginas profissionais desenhadas especificamente para gerar vendas e orçamentos, com carregamento em menos de 1 segundo e layout perfeito no celular.
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t space-y-2 text-[12px] leading-[1.65]" style={{ borderColor: RULE, color: INK_2 }}>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: MUTED }} />
                    <span>Carregamento instantâneo (&lt; 1s) para não perder clientes</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: MUTED }} />
                    <span>Botão WhatsApp integrado com mensagem personalizada</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: MUTED }} />
                    <span>Design 100% responsivo para celular, tablet e computador</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t flex items-center justify-between gap-3" style={{ borderColor: RULE }}>
                <span className="text-[10px] font-mono uppercase tracking-[0.14em]" style={{ color: MUTED }}>Entrega rápida em até 7 dias</span>
                <button
                  onClick={handleScrollToServices}
                  className="btn-hairline min-h-[44px] inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Ver Detalhes do Site</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Produto 2: Automação & Atendimento WhatsApp 24h */}
            <div className="p-5 sm:p-6 rounded-none bg-card border border-[#E4E0D5] flex flex-col justify-between text-left transition-colors duration-300 hover:border-[#B62419]">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-none bg-paper-2 border text-muted text-[10px] font-mono uppercase tracking-[0.16em]" style={{ borderColor: RULE }}>
                    Automação Comercial
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em]" style={{ color: MUTED }}>
                    Sem Mensalidade Fixa
                  </span>
                </div>

                <div className="mt-5 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-none bg-paper border flex items-center justify-center shrink-0" style={{ borderColor: RULE, color: INK }}>
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-ink" style={DISPLAY}>
                      Automação de Atendimento WhatsApp 24h
                    </h3>
                    <p className="text-[13px] leading-[1.65] mt-1" style={{ color: INK_2 }}>
                      Robô inteligente que responde clientes na hora, tira dúvidas, envia tabela de preços ou cardápio e agenda atendimentos no piloto automático.
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t space-y-2 text-[12px] leading-[1.65]" style={{ borderColor: RULE, color: INK_2 }}>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: MUTED }} />
                    <span>Respostas instantâneas em menos de 5 segundos</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: MUTED }} />
                    <span>Envio automático de catálogos, tabelas e orçamentos</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: MUTED }} />
                    <span>Transferência humanizada preservando histórico</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t flex items-center justify-between gap-3" style={{ borderColor: RULE }}>
                <span className="text-[10px] font-mono uppercase tracking-[0.14em]" style={{ color: MUTED }}>Implementação única sem surpresas</span>
                <button
                  onClick={onOpenWhatsApp}
                  className="btn-ink min-h-[44px] inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Testar no WhatsApp</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

          </div>

          {/* Combo Banner Teaser */}
          <div className="mt-4 p-4 sm:p-5 rounded-none bg-paper-2 border flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left" style={{ borderColor: RULE }}>
            <div className="flex items-center gap-2.5">
              <span className="px-2 py-1 rounded-none bg-ink text-paper text-[10px] font-mono font-bold uppercase tracking-[0.16em]">
                ★ Combo
              </span>
              <span className="text-[13px] leading-[1.65]" style={{ color: INK_2 }}>
                Quer os dois juntos? <strong style={{ color: INK }}>Site + Robô WhatsApp</strong> com valor especial de lançamento.
              </span>
            </div>
            <button
              onClick={handleScrollToServices}
              className="text-[11px] font-mono uppercase tracking-[0.16em] underline cursor-pointer whitespace-nowrap"
              style={{ color: ACCENT }}
            >
              Conhecer o Combo Completo →
            </button>
          </div>

        </div>
      </div>
    </motion.section>
  );
};
