import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  Globe, 
  MessageSquare, 
  ArrowRight, 
  Linkedin, 
  BarChart3, 
  ExternalLink, 
  Zap,
  Code2,
  Terminal,
  Cpu
} from 'lucide-react';
import { LineMaskTitle, ScrambleText } from '../motion';

const INK = 'var(--color-ink)';
const INK_2 = 'var(--color-ink-2)';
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

const cardStyle: React.CSSProperties = {
  border: `1px solid ${HAIR}`,
  borderRadius: 0,
  backgroundColor: CARD,
};

interface AboutOwnerSectionProps {
  onOpenWhatsAppWithMessage: (message: string) => void;
}

export const AboutOwnerSection: React.FC<AboutOwnerSectionProps> = ({ onOpenWhatsAppWithMessage }) => {
  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.0, ease: 'easeOut' }}
      id="sobre" 
      className="relative py-16 sm:py-20 md:py-24"
      style={{ ...wire({ borderWidth: 0, borderTopWidth: 1 }), backgroundColor: 'transparent', color: INK }}
    >
      <div className="relative z-10 mx-auto max-w-[1280px] space-y-12 px-6">
        
        {/* Cabeçalho editorial */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10"
          style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
        >
          <div className="pb-8 lg:col-span-7 lg:pb-0">
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em]" style={{ ...MONO, color: ACCENT }}>
              <Sparkles className="h-3.5 w-3.5" />
              <ScrambleText text="ENGENHARIA & PROPÓSITO · FOCO EM DADOS" />
            </p>
            <LineMaskTitle
              className="mt-5 text-[30px] leading-[1.06] font-bold sm:text-[42px]"
              style={{ ...DISPLAY, letterSpacing: '-0.02em' }}
              lines={['DISCIPLINA, ENGENHARIA', '& ALTA PERFORMANCE']}
            />
          </div>
          <p className="max-w-[54ch] pb-8 text-[13px] leading-[1.7] lg:col-span-5 lg:pb-0" style={{ ...DISPLAY, color: MUTED }}>
            Inteligência de dados, automações de atendimento 24/7 e arquiteturas digitais desenhadas para escala e conversão comercial contínua.
          </p>
        </motion.div>

        {/* Ficha de autoridade (sem foto, sem gradiente) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="relative overflow-hidden"
          style={{ ...cardStyle, backgroundColor: PAPER }}
        >
          {/* Citação de princípio */}
          <div
            className="px-6 py-8 sm:px-10 sm:py-10"
            style={{ ...wire({ borderWidth: 0, borderBottomWidth: 1, borderLeftWidth: 2, borderColor: ACCENT }) }}
          >
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
              <Terminal className="h-3.5 w-3.5" />
              <span>Princípio de Trabalho & Determinação</span>
            </div>
            <p className="mt-4 max-w-[46ch] text-[19px] leading-[1.4] font-bold sm:text-[26px]" style={{ ...DISPLAY, letterSpacing: '-0.02em', color: INK }}>
              "Não existem limites quando há foco, disciplina inabalável e a tecnologia certa."
            </p>
          </div>

          {/* Parágrafos de narrativa */}
          <div
            className="grid grid-cols-1 gap-6 px-6 py-8 sm:px-10 md:grid-cols-2 md:gap-10"
            style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
          >
            <p className="text-[14px] leading-[1.7]" style={{ ...DISPLAY, color: INK_2 }}>
              O ecossistema <strong style={{ color: INK }}>Foco em Dados (focoemdados.com.br)</strong> é fruto de uma disciplina extrema, atenção cirúrgica aos detalhes e uma dedicação profunda à engenharia de software e análise de dados para o crescimento de negócios.
            </p>
            <p className="text-[14px] leading-[1.7]" style={{ ...DISPLAY, color: INK_2 }}>
              Desenvolvemos websites de alta velocidade, robôs de atendimento automático 24h para WhatsApp e Telegram, gestão estratégica de conteúdo e sistemas de inteligência comercial. Tudo é conduzido com transparência total, comunicação ágil e foco absoluto em gerar retorno mensurável para cada cliente.
            </p>
          </div>

          {/* Tabela de portais oficiais */}
          <div
            className="px-6 py-8 sm:px-10"
            style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
          >
            <div className="flex flex-col gap-2 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Portais Oficiais do Ecossistema:</span>
              </div>
              <div className="text-[11px]" style={{ ...MONO, color: MUTED }}>
                Contato Oficial: <span style={{ color: INK }}>atendimento@focoemdados.com.br</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2">
              <a 
                href="https://focoemdados.com.br" 
                target="_blank" 
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 border-b border-[var(--color-rule)] py-4 transition-colors hover:bg-[var(--color-card-2)] sm:border-r sm:pr-6"
                style={{ borderRadius: 0 }}
              >
                <div className="flex items-center gap-3">
                  <BarChart3 className="h-4 w-4 shrink-0" style={{ color: INK }} />
                  <div>
                    <div className="text-[12px]" style={{ ...MONO, color: INK }}>focoemdados.com.br</div>
                    <div className="mt-1 text-[11px] leading-snug" style={{ ...DISPLAY, color: MUTED }}>
                      Inteligência de Dados, Prospecção & Automação B2B
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" style={{ color: MUTED }} />
              </a>

              <a 
                href="https://soscuidadores.com" 
                target="_blank" 
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-[var(--color-card-2)] sm:pl-6"
                style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
              >
                <div className="flex items-center gap-3">
                  <Globe className="h-4 w-4 shrink-0" style={{ color: INK }} />
                  <div>
                    <div className="text-[12px]" style={{ ...MONO, color: INK }}>soscuidadores.com</div>
                    <div className="mt-1 text-[11px] leading-snug" style={{ ...DISPLAY, color: MUTED }}>
                      Portal Nacional de Cuidadores & Saúde
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" style={{ color: MUTED }} />
              </a>
            </div>
          </div>

          {/* Checklist de compromissos */}
          <div className="px-6 py-8 sm:px-10">
            <h4 className="text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
              Nossos Compromissos de Engenharia & Entrega:
            </h4>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2">
              {[
                {
                  icon: CheckCircle2,
                  title: 'Comunicação e Atendimento Direto:',
                  body: 'Sem intermediários ou atendentes genéricos. Você fala diretamente com quem programa e implementa.',
                },
                {
                  icon: Zap,
                  title: 'Velocidade & Performance Extrema:',
                  body: 'Websites com tempo de abertura inferior a 1 segundo e carregamento instantâneo.',
                },
                {
                  icon: MessageSquare,
                  title: 'Automações que Vendem 24h:',
                  body: 'Robôs de WhatsApp que qualificam leads e enviam propostas no piloto automático enquanto você dorme.',
                },
                {
                  icon: Code2,
                  title: 'Transparência e Suporte Contínuo:',
                  body: 'Código limpo, seguro, entrega no prazo combinado e acompanhamento próximo.',
                },
              ].map((item, idx) => (
                <div
                  key={item.title}
                  className={`flex items-start gap-3 border-b border-[var(--color-rule)] py-5 ${idx % 2 === 0 ? 'sm:pr-8 sm:border-r' : 'sm:pl-8'}`}
                  style={{ borderRadius: 0 }}
                >
                  <item.icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: INK }} />
                  <div>
                    <strong className="block text-[13px] font-bold" style={{ ...DISPLAY, color: INK }}>
                      {item.title}
                    </strong>
                    <span className="mt-1 block text-[12px] leading-[1.65]" style={{ ...DISPLAY, color: MUTED }}>
                      {item.body}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ações */}
          <div
            className="flex flex-col items-stretch justify-between gap-4 px-6 py-6 sm:flex-row sm:items-center sm:px-10"
            style={{ ...wire({ borderWidth: 0, borderTopWidth: 1 }), backgroundColor: PAPER_2 }}
          >
            <a
              href="https://www.linkedin.com/in/luciano-tavares41"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 px-5 py-3 text-[10px] uppercase tracking-[0.16em]"
              style={{ ...MONO, ...wire({ borderWidth: 1 }), backgroundColor: 'transparent', color: INK, borderRadius: 0 }}
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn Oficial</span>
            </a>

            <button
              onClick={() => onOpenWhatsAppWithMessage('Olá! Conheci a plataforma Foco em Dados e gostaria de solicitar um orçamento para meu projeto.')}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 px-6 py-3.5 text-[10px] uppercase tracking-[0.16em] sm:w-auto"
              style={{ ...MONO, backgroundColor: INK, color: PAPER, borderRadius: 0 }}
            >
              <MessageSquare className="h-4 w-4" />
              <span>Solicitar Orçamento no WhatsApp</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

        </motion.div>

      </div>
    </motion.section>
  );
};
