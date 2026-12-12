import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MessageSquare, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  Globe,
  Sparkles,
  Linkedin,
  Phone
} from 'lucide-react';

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

/** Fio de 1px var(--color-rule) para separar linhas. */
function wire(style: React.CSSProperties = {}): React.CSSProperties {
  return { borderColor: RULE, borderStyle: 'solid', ...style };
}

/** Borda de cartão: 1px var(--color-hairline), canto 0, sem sombra. */
const cardStyle: React.CSSProperties = {
  border: `1px solid ${HAIR}`,
  borderRadius: 0,
  backgroundColor: CARD,
};

const fieldClass =
  'w-full rounded-none border border-[var(--color-hairline)] bg-[var(--color-card)] px-4 py-3 text-[13px] text-[var(--color-ink)] placeholder-[var(--color-muted)] focus:border-[var(--color-accent)] focus:outline-none';

const labelClass = 'block text-[10px] uppercase tracking-[0.16em]';

interface ContactSectionProps {
  onOpenWhatsAppWithMessage: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenWhatsAppWithMessage }) => {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    projectType: 'Website / Landing Page',
    budget: 'R$ 1.000 ~ R$ 3.000',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Olá Luciano! Meu nome é *${formData.name}* (${formData.contact}).\n\nInteresse: *${formData.projectType}*\nOrçamento Estimado: *${formData.budget}*\n\nDetalhes do Projeto:\n"${formData.message}"`;
    onOpenWhatsAppWithMessage(msg);
    setSubmitted(true);
  };

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.0, ease: 'easeOut' }}
      id="contato" 
      className="relative py-16 sm:py-20"
      style={{ ...wire({ borderWidth: 0, borderTopWidth: 1 }), backgroundColor: 'transparent', color: INK }}
    >
      <div className="mx-auto max-w-[1280px] px-6">

        {/* Cabeçalho editorial da seção */}
        <div
          className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end lg:gap-10"
          style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
        >
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em]" style={{ ...MONO, color: ACCENT }}>
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Atendimento Direto com Luciano</span>
            </p>
            <h2 className="mt-5 text-[30px] leading-[1.08] font-bold sm:text-[40px]" style={{ ...DISPLAY, letterSpacing: '-0.02em' }}>
              Vamos Tirar Seu Projeto do Papel?
            </h2>
          </div>
          <p className="max-w-[52ch] text-[13px] leading-[1.65] lg:col-span-4" style={{ ...DISPLAY, color: MUTED }}>
            Entre em contato para desenvolver um novo website, criar automações de WhatsApp/Telegram ou produzir posts profissionais para o Instagram do seu negócio.
          </p>
        </div>

        {/* Contato direto (esquerda) + formulário (direita) */}
        <div className="grid grid-cols-1 gap-10 pt-10 lg:grid-cols-12 lg:gap-12">

          {/* Ficha de canais — cartão branco com fios internos */}
          <div className="lg:col-span-5">
            <div style={cardStyle}>
              <div
                className="flex items-center justify-between gap-4 px-6 py-5"
                style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
              >
                <h3 className="text-[15px] font-bold" style={{ ...DISPLAY, letterSpacing: '-0.01em' }}>
                  Disponível para Novos Projetos
                </h3>
                <span className="h-1.5 w-1.5 shrink-0" style={{ backgroundColor: ACCENT }} />
              </div>

              <p className="px-6 py-5 text-[13px] leading-[1.65]" style={{ ...DISPLAY, color: MUTED }}>
                Converse diretamente com <strong style={{ color: INK }}>Luciano Tavares Silva</strong>. Atendimento personalizado para entender e implementar seu projeto com agilidade.
              </p>

              <div>
                {/* WhatsApp Direto */}
                <button
                  onClick={() => onOpenWhatsAppWithMessage('Olá Luciano! Vi seu site e gostaria de conversar sobre um projeto.')}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[var(--color-card-2)]"
                  style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
                >
                  <span className="flex items-center gap-3">
                    <MessageSquare className="h-4 w-4 shrink-0" style={{ color: INK }} />
                    <span>
                      <span className="block text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                        WhatsApp Direto
                      </span>
                      <span className="mt-0.5 block text-[13px] font-bold" style={{ ...MONO, color: INK }}>
                        (11) 99441-1307
                      </span>
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" style={{ color: MUTED }} />
                </button>

                {/* LinkedIn Profile */}
                <a
                  href="https://www.linkedin.com/in/luciano-tavares41"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-[var(--color-card-2)]"
                  style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
                >
                  <span className="flex items-center gap-3">
                    <Linkedin className="h-4 w-4 shrink-0" style={{ color: INK }} />
                    <span>
                      <span className="block text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                        LinkedIn Profissional
                      </span>
                      <span className="mt-0.5 block text-[13px]" style={{ ...MONO, color: INK }}>
                        /in/luciano-tavares41
                      </span>
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" style={{ color: MUTED }} />
                </a>

                {/* E-mail profissional */}
                <a
                  href="mailto:atendimento@focoemdados.com.br"
                  className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-[var(--color-card-2)]"
                  style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0" style={{ color: INK }} />
                    <span>
                      <span className="block text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                        E-mail Profissional
                      </span>
                      <span className="mt-0.5 block text-[13px]" style={{ ...MONO, color: INK }}>
                        atendimento@focoemdados.com.br
                      </span>
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" style={{ color: MUTED }} />
                </a>

                {/* E-mail de suporte */}
                <a
                  href="mailto:lucyano.pci@gmail.com"
                  className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-[var(--color-card-2)]"
                  style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0" style={{ color: INK }} />
                    <span>
                      <span className="block text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                        E-mail de Suporte
                      </span>
                      <span className="mt-0.5 block text-[13px]" style={{ ...MONO, color: INK }}>
                        lucyano.pci@gmail.com
                      </span>
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" style={{ color: MUTED }} />
                </a>

                {/* Telefone adicional */}
                <div
                  className="flex items-center justify-between gap-4 px-6 py-4"
                  style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
                >
                  <span className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0" style={{ color: INK }} />
                    <span>
                      <span className="block text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                        Telefone de Contato
                      </span>
                      <span className="mt-0.5 block text-[13px]" style={{ ...MONO, color: INK }}>
                        (11) 97061-0078
                      </span>
                    </span>
                  </span>
                </div>

                {/* Localização */}
                <div
                  className="flex items-center gap-3 px-6 py-4"
                  style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
                >
                  <MapPin className="h-4 w-4 shrink-0" style={{ color: INK }} />
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                      Atendimento Nacional
                    </span>
                    <span className="mt-0.5 block text-[13px]" style={{ ...DISPLAY, color: INK_2 }}>
                      Brasil (Projetos Remotos)
                    </span>
                  </span>
                </div>

                {/* Portais do ecossistema */}
                <div className="px-6 py-5">
                  <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                    <Globe className="h-3.5 w-3.5" />
                    <span>Portais Oficiais:</span>
                  </p>
                  <div className="mt-3">
                    <div
                      className="flex items-center justify-between gap-4 py-2 text-[12px]"
                      style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
                    >
                      <span style={{ ...MONO, color: INK }}>focoemdados.com.br</span>
                      <a
                        href="https://focoemdados.com.br"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[10px] uppercase tracking-[0.16em] underline hover:no-underline"
                        style={{ ...MONO, color: INK }}
                      >
                        Principal
                      </a>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-2 text-[12px]">
                      <span style={{ ...MONO, color: INK }}>soscuidadores.com</span>
                      <a
                        href="https://soscuidadores.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[10px] uppercase tracking-[0.16em] underline hover:no-underline"
                        style={{ ...MONO, color: INK }}
                      >
                        Visitar
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Formulário */}
          <div className="lg:col-span-7">
            <div style={cardStyle} className="p-6 sm:p-8">
              <div
                className="flex flex-wrap items-baseline justify-between gap-3 pb-6"
                style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
              >
                <h3 className="text-[17px] font-bold" style={{ ...DISPLAY, letterSpacing: '-0.01em' }}>
                  Enviar Detalhes da Sua Demanda
                </h3>
                <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                  <Sparkles className="h-3 w-3" />
                  <span>Resposta no mesmo dia</span>
                </span>
              </div>

              {submitted ? (
                <div
                  className="mt-6 p-6"
                  style={{ ...wire({ borderWidth: 0, borderLeftWidth: 2, borderColor: ACCENT }), backgroundColor: PAPER_2 }}
                >
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em]" style={{ ...MONO, color: ACCENT }}>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Enviado</span>
                  </div>
                  <h4 className="mt-3 text-[17px] font-bold" style={{ ...DISPLAY, letterSpacing: '-0.01em' }}>
                    Mensagem Enviada via WhatsApp!
                  </h4>
                  <p className="mt-2 text-[13px] leading-[1.65]" style={{ ...DISPLAY, color: MUTED }}>
                    Seu aplicativo de WhatsApp foi aberto com os dados preenchidos. O Luciano responderá em instantes.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 cursor-pointer text-[10px] uppercase tracking-[0.16em] underline hover:no-underline"
                    style={{ ...MONO, color: INK }}
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Nome */}
                    <div className="space-y-2">
                      <label htmlFor="fd-nome" className={labelClass} style={{ ...MONO, color: MUTED }}>
                        Seu Nome <span style={{ color: ACCENT }}>*</span>
                      </label>
                      <input
                        id="fd-nome"
                        type="text"
                        required
                        placeholder="Ex: Carlos Silva"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={fieldClass}
                      />
                    </div>

                    {/* Contato */}
                    <div className="space-y-2">
                      <label htmlFor="fd-contato" className={labelClass} style={{ ...MONO, color: MUTED }}>
                        WhatsApp ou E-mail <span style={{ color: ACCENT }}>*</span>
                      </label>
                      <input
                        id="fd-contato"
                        type="text"
                        required
                        placeholder="Ex: (11) 99876-5432"
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Tipo de serviço */}
                    <div className="space-y-2">
                      <label htmlFor="fd-servico" className={labelClass} style={{ ...MONO, color: MUTED }}>
                        Tipo de Serviço
                      </label>
                      <select
                        id="fd-servico"
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className={fieldClass}
                      >
                        <option value="Website / Landing Page">Website / Landing Page</option>
                        <option value="Website ou Loja Virtual">Website ou Loja Virtual</option>
                        <option value="MicroSaaS sob medida">MicroSaaS sob medida</option>
                        <option value="Prospecção B2B 24/7">Prospecção B2B 24/7</option>
                        <option value="Motor de BI por Planilha">Motor de BI por Planilha</option>
                        <option value="Automação de WhatsApp">Automação de WhatsApp</option>
                        <option value="Postagens & Gestão Instagram e Facebook">Postagens &amp; Gestão Instagram e Facebook</option>
                        <option value="Projeto Completo (Web + Redes + Automação)">Projeto Completo (Web + Redes + Automação)</option>
                      </select>
                    </div>

                    {/* Orçamento */}
                    <div className="space-y-2">
                      <label htmlFor="fd-orcamento" className={labelClass} style={{ ...MONO, color: MUTED }}>
                        Orçamento Estimado
                      </label>
                      <select
                        id="fd-orcamento"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className={fieldClass}
                      >
                        <option value="Abaixo de R$ 1.500">Abaixo de R$ 1.500</option>
                        <option value="R$ 1.500 ~ R$ 3.500">R$ 1.500 ~ R$ 3.500</option>
                        <option value="R$ 3.500 ~ R$ 7.000">R$ 3.500 ~ R$ 7.000</option>
                        <option value="Acima de R$ 7.000">Acima de R$ 7.000</option>
                      </select>
                    </div>
                  </div>

                  {/* Mensagem */}
                  <div className="space-y-2">
                    <label htmlFor="fd-mensagem" className={labelClass} style={{ ...MONO, color: MUTED }}>
                      Resumo do Projeto
                    </label>
                    <textarea
                      id="fd-mensagem"
                      rows={3}
                      placeholder="Conte brevemente o que precisa..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={fieldClass}
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full min-h-[48px] cursor-pointer items-center justify-center gap-2.5 px-6 py-4 text-[11px] uppercase tracking-[0.16em] transition-opacity hover:opacity-90"
                    style={{ ...MONO, backgroundColor: ACCENT, color: 'var(--color-paper)', borderRadius: 0 }}
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Enviar para Luciano no WhatsApp</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </motion.section>
  );
};
