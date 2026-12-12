import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import {
  Reveal,
  useMotionPreference,
} from '../motion';

const INK = 'var(--color-ink)';
const INK_2 = 'var(--color-ink-2)';
const ACCENT = 'var(--color-accent)';
const PAPER = 'var(--color-paper)';
const RULE = 'var(--color-rule)';
const MUTED = 'var(--color-muted)';

const MONO = { fontFamily: '"Geist Mono", "JetBrains Mono", monospace' };
const DISPLAY = { fontFamily: '"Archivo", "Plus Jakarta Sans", sans-serif' };

/** Fio de 1px var(--color-rule) — separa linhas em vez de sombra. */
function wire(style: React.CSSProperties = {}): React.CSSProperties {
  return { borderColor: RULE, borderStyle: 'solid', ...style };
}

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useMotionPreference();

  const faqs = [
    {
      q: 'Quais tipos de projetos o Luciano desenvolve?',
      a: 'Luciano desenvolve websites e landing pages de alta conversão, automações inteligentes para WhatsApp e Telegram, estratégias/criação de posts para Instagram, além de portais robustos como o soscuidadores.com e o focoemdados.com.br.'
    },
    {
      q: 'Como funcionam as automações para WhatsApp e Telegram?',
      a: 'Elas conectam seu site ou formulário diretamente ao WhatsApp/Telegram para responder clientes instantaneamente, enviar confirmações, alertas para a sua equipe e direcionar leads qualificados sem intervenção manual.'
    },
    {
      q: 'Como é feito o trabalho de criação de posts para Instagram?',
      a: 'São produzidas artes visuais profissionais, carrosséis educativos e layouts alinhados com a identidade da sua marca, prontos para engajar seu público e atrair clientes direto para o seu WhatsApp.'
    },
    {
      q: 'Quanto tempo leva para entregar um website ou landing page?',
      a: 'Landing pages e automações simples são entregues em média entre 3 e 7 dias úteis. Projetos de sites completos ou plataformas personalizadas levam de 10 a 20 dias úteis.'
    },
    {
      q: 'Como funciona o suporte pós-entrega com Luciano?',
      a: 'Todos os projetos incluem garantia e suporte técnico ilimitado via WhatsApp após a entrega para que tudo funcione perfeitamente.'
    },
    {
      q: 'Quais são as formas de pagamento aceitas?',
      a: 'Trabalhamos com entrada + parcela na entrega via Pix, Boleto ou Cartão de Crédito.'
    }
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.a
      }
    }))
  };

  return (
    <section
      id="faq"
      className="relative py-16 sm:py-20"
      style={{ ...wire({ borderWidth: 0, borderTopWidth: 1, borderBottomWidth: 1 }), backgroundColor: 'transparent', color: INK }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:gap-0">

        {/* Coluna de título (estilo ficha editorial) */}
        <div
          className="pb-8 lg:col-span-4 lg:border-r-0 lg:pb-0 lg:pr-12 xl:pr-16"
          style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
        >
          <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em]" style={{ ...MONO, color: ACCENT }}>
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Perguntas Frequentes</span>
          </p>
          <h2 className="mt-5 text-[28px] leading-[1.1] font-bold sm:text-[34px]" style={{ ...DISPLAY, letterSpacing: '-0.02em' }}>
            Tire Suas Dúvidas Frequentes
          </h2>
          <p className="mt-4 max-w-[46ch] text-[13px] leading-[1.65]" style={{ ...DISPLAY, color: MUTED }}>
            Respostas para as principais perguntas sobre os serviços do Luciano.
          </p>
          <p className="mt-6 text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
            Nº {String(faqs.length).padStart(2, '0')} itens · resposta direta
          </p>
        </div>

        {/* Lista de acordeões separada por fios */}
        <div className="lg:col-span-8 lg:pl-12 xl:pl-16">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={idx} delay={idx * 0.04} y={14}>
              <div
                style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="group flex w-full min-h-[52px] cursor-pointer items-center justify-between gap-5 py-4 text-left transition-colors"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="text-[11px] tracking-[0.16em]" style={{ ...MONO, color: isOpen ? ACCENT : MUTED }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="text-[14px] leading-snug font-bold transition-colors group-hover:text-accent sm:text-[15px]"
                      style={{ ...DISPLAY, color: isOpen ? INK : INK_2, letterSpacing: '-0.01em' }}
                    >
                      {faq.q}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    style={{ color: isOpen ? ACCENT : MUTED }}
                  />
                </button>

                {/* abertura com altura animada (nao pula a pagina) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div
                        className="pb-5 pl-0 text-[13px] leading-[1.75] sm:pl-[44px]"
                        style={{ ...DISPLAY, color: MUTED }}
                      >
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
