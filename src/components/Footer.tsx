import React, { useState } from 'react';
import { 
  ArrowUp, 
  Linkedin, 
  Instagram, 
  Youtube, 
  Github, 
  Scale, 
  Lock, 
  Mail, 
  ExternalLink,
  X
} from 'lucide-react';

interface FooterProps {
  onOpenAuthModal?: () => void;
  onNavigate?: (path: string) => void;
  isOwner?: boolean;
}

const INK = 'var(--color-ink)';
const PAPER = 'var(--color-paper)';
const PAPER_2 = 'var(--color-paper-2)';
const ACCENT = 'var(--color-accent)';
const RULE = 'var(--color-rule)';
const HAIRLINE = 'var(--color-hairline)';
const MUTED = 'var(--color-muted)';

const MONO: React.CSSProperties = {
  fontFamily: '"Geist Mono", "JetBrains Mono", monospace',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
};

const DISPLAY: React.CSSProperties = { fontFamily: '"Archivo", "Plus Jakarta Sans", sans-serif' };

export const Footer: React.FC<FooterProps> = ({ onOpenAuthModal, onNavigate, isOwner }) => {
  const [activeModal, setActiveModal] = useState<'termos' | 'privacidade' | null>(null);
  // Kill-switch de animacao: grava a preferencia e marca <html data-motion="off">.
  const [motionOff, setMotionOff] = useState(
    () => typeof document !== 'undefined' && document.documentElement.dataset.motion === 'off',
  );
  const toggleMotion = () => {
    const next = !motionOff;
    setMotionOff(next);
    if (typeof document !== 'undefined') {
      if (next) document.documentElement.dataset.motion = 'off';
      else delete document.documentElement.dataset.motion;
      try {
        window.localStorage.setItem('fd-motion', next ? 'off' : 'on');
      } catch {
        /* preferencia nao sobrevive ao recarregar, ok */
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavLink = (target: string) => {
    if (target === 'home') {
      if (onNavigate) {
        onNavigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    if (target === 'dashboard') {
      if (onNavigate) {
        onNavigate('/dashboard');
      } else if (onOpenAuthModal) {
        onOpenAuthModal();
      }
      return;
    }
    if (target === 'crm') {
      if (onNavigate) {
        onNavigate('/crm');
      } else if (onOpenAuthModal) {
        onOpenAuthModal();
      }
      return;
    }
    if (target === 'vitrine') {
      if (onNavigate) {
        onNavigate('/vitrine');
      } else {
        window.location.href = '/vitrine';
      }
      return;
    }
    if (target === 'growth') {
      if (onNavigate) {
        onNavigate('/prospecting');
      } else if (onOpenAuthModal) {
        onOpenAuthModal();
      }
      return;
    }
    if (target === 'planos') {
      if (window.location.pathname !== '/' && onNavigate) {
        onNavigate('/');
        setTimeout(() => {
          const el = document.getElementById('servicos-precos');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else {
        const el = document.getElementById('servicos-precos');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
  };

  const linkStyle: React.CSSProperties = {
    ...MONO,
    fontSize: 11,
    color: MUTED,
    background: 'none',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
  };

  return (
    <footer
      className="relative border-t text-[11px]"
      style={{ backgroundColor: PAPER, borderColor: RULE, color: INK }}
    >
      {/* Filete de acento no topo (1px de carmesim em 1/4 da largura) */}
      <div className="flex h-[3px] w-full items-center">
        <span className="h-full" style={{ width: '25%', backgroundColor: ACCENT }} />
        <span className="h-full flex-1" style={{ backgroundColor: INK }} />
      </div>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">

        {/* Grade institucional */}
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:grid-cols-12">

          {/* Coluna 1: marca + institucional + contato */}
          <div className="space-y-6 lg:col-span-5">
            <div className="flex items-start gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center text-[14px] font-black"
                style={{ backgroundColor: INK, color: PAPER, borderRadius: 0 }}
              >
                FD
              </span>
              <div>
                <h3 className="text-[19px] font-bold uppercase leading-none tracking-[-0.02em]" style={{ ...DISPLAY, color: INK }}>
                  Foco em Dados
                </h3>
                <p className="mt-2 text-[10px] font-semibold" style={{ ...MONO, color: MUTED }}>
                  Sites · Dados · Automação B2B
                </p>
              </div>
            </div>

            <p className="max-w-sm text-[13px] leading-[1.65]" style={{ color: 'var(--color-ink-2)' }}>
              Presença digital, planilhas que viram decisão e automação comercial para empresas que
              querem vender com método. Projeto por projeto, com escopo e prazo definidos antes de começar.
            </p>

            <div className="space-y-1.5 pt-1">
              <div className="text-[10px] font-bold" style={{ ...MONO, color: MUTED }}>
                Contato / suporte
              </div>
              <a
                href="mailto:atendimento@focoemdados.com.br"
                className="block text-[13px] font-bold underline-offset-4 hover:underline"
                style={{ ...MONO, color: INK }}
              >
                atendimento@focoemdados.com.br
              </a>
              <div className="flex items-center gap-2 text-[11px]" style={{ ...MONO, color: MUTED }}>
                <Mail className="h-3.5 w-3.5" style={{ color: ACCENT }} />
                <span>Segunda a sábado, 8h às 20h</span>
              </div>
              <div className="flex items-center gap-2 text-[11px]" style={{ ...MONO, color: MUTED }}>
                <ExternalLink className="h-3.5 w-3.5" style={{ color: ACCENT }} />
                <a href="https://focoemdados.com.br" style={{ color: INK }} className="hover:underline">
                  focoemdados.com.br
                </a>
              </div>
            </div>
          </div>

          {/* Coluna 2: navegacao */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="pb-2 text-[10px] font-bold" style={{ ...MONO, color: INK, borderBottom: `1px solid ${RULE}` }}>
              Navegação
            </h4>
            <ul className="space-y-3">
              <li>
                <button onClick={() => handleNavLink('home')} className="cursor-pointer hover:text-[var(--color-accent)]" style={linkStyle}>
                  Início
                </button>
              </li>
              <li>
                <button onClick={() => handleNavLink('planos')} className="cursor-pointer hover:text-[var(--color-accent)]" style={linkStyle}>
                  Serviços &amp; planos
                </button>
              </li>
              <li>
                <button onClick={() => handleNavLink('vitrine')} className="flex cursor-pointer items-center gap-2 hover:text-[var(--color-accent)]" style={linkStyle}>
                  <span>Vitrine de serviços</span>
                  <span className="px-1.5 py-0.5 text-[9px]" style={{ ...MONO, color: INK, border: `1px solid ${RULE}`, fontSize: 9, letterSpacing: '0.1em' }}>
                    Público
                  </span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNavLink('dashboard')} className="flex cursor-pointer items-center gap-2 hover:text-[var(--color-accent)]" style={linkStyle}>
                  <span>Painel do titular</span>
                  <span className="px-1.5 py-0.5 text-[9px]" style={{ ...MONO, color: ACCENT, border: `1px solid ${HAIRLINE}`, fontSize: 9, letterSpacing: '0.1em' }}>
                    Acesso
                  </span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNavLink('growth')} className="cursor-pointer hover:text-[var(--color-accent)]" style={linkStyle}>
                  Prospecção B2B
                </button>
              </li>
            </ul>
          </div>

          {/* Coluna 3: legal */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="pb-2 text-[10px] font-bold" style={{ ...MONO, color: INK, borderBottom: `1px solid ${RULE}` }}>
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <button onClick={() => setActiveModal('termos')} className="cursor-pointer hover:text-[var(--color-accent)]" style={linkStyle}>
                  Termos de serviço
                </button>
              </li>
              <li>
                <button onClick={() => setActiveModal('privacidade')} className="cursor-pointer hover:text-[var(--color-accent)]" style={linkStyle}>
                  Política de privacidade
                </button>
              </li>
            </ul>
          </div>

          {/* Coluna 4: redes */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="pb-2 text-[10px] font-bold" style={{ ...MONO, color: INK, borderBottom: `1px solid ${RULE}` }}>
              Redes
            </h4>
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { href: 'https://www.linkedin.com/in/luciano-tavares41', icon: Linkedin, title: 'LinkedIn Luciano Tavares Silva' },
                { href: 'https://instagram.com', icon: Instagram, title: 'Instagram Foco em Dados' },
                { href: 'https://youtube.com', icon: Youtube, title: 'YouTube Foco em Dados' },
                { href: 'https://github.com', icon: Github, title: 'GitHub' },
              ].map(({ href, icon: Icon, title }) => (
                <a
                  key={title}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  title={title}
                  className="flex h-10 w-10 items-center justify-center transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  style={{ border: `1px solid ${RULE}`, color: MUTED, borderRadius: 0, backgroundColor: 'var(--color-card)' }}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Aviso legal */}
        <div className="p-6 sm:p-7" style={{ backgroundColor: 'var(--color-card)', border: `1px solid ${HAIRLINE}`, borderRadius: 0 }}>
          <div className="flex flex-col items-start gap-4 sm:flex-row">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center"
              style={{ backgroundColor: INK, color: PAPER, borderRadius: 0 }}
            >
              <Scale className="h-5 w-5" />
            </div>
            <div className="space-y-2">
              <h5 className="text-[11px] font-bold" style={{ ...MONO, color: INK }}>
                Aviso legal e natureza da plataforma
              </h5>
              <p className="text-[12.5px] leading-[1.65]" style={{ color: 'var(--color-ink-2)' }}>
                O <strong style={{ color: INK }}>Foco em Dados</strong> é um estúdio de sites, dados e automação que
                trabalha com fontes públicas e ferramentas tecnológicas. <strong style={{ color: INK }}>Não garantimos
                resultados comerciais específicos de terceiros.</strong> Toda abordagem, negociação e fechamento são de
                responsabilidade independente de cada cliente.
              </p>
            </div>
          </div>
        </div>

        {/* Linha final */}
        <div
          className="flex flex-col items-center justify-between gap-4 pt-5 md:flex-row"
          style={{ borderTop: `1px solid ${RULE}`, ...MONO, color: MUTED, fontSize: 11, letterSpacing: '0.06em' }}
        >
          <div className="space-y-1 text-center md:text-left">
            <div>
              © {new Date().getFullYear()} <strong style={{ color: INK }}>Foco em Dados</strong> · focoemdados.com.br — todos os direitos reservados.
            </div>
            <div className="text-[10px]" style={{ color: MUTED, fontSize: 10 }}>
              Sites, motor de BI, prospecção e automação de WhatsApp 24/7.
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 md:justify-end">
            <button
              onClick={toggleMotion}
              className="flex min-h-[38px] cursor-pointer items-center gap-2 px-3.5 py-2 transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              style={{ ...MONO, fontSize: 10, color: MUTED, border: `1px solid ${RULE}`, borderRadius: 0, backgroundColor: PAPER_2 }}
              title="Liga ou desliga as animações do site"
              aria-pressed={motionOff}
            >
              <span style={{ color: motionOff ? MUTED : ACCENT }}>{motionOff ? '○' : '●'}</span>
              <span>{motionOff ? 'Movimento desligado' : 'Menos movimento'}</span>
            </button>

            {onOpenAuthModal && (
              <button
                onClick={onOpenAuthModal}
                className="flex min-h-[38px] cursor-pointer items-center gap-2 px-3.5 py-2 transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                style={{ ...MONO, fontSize: 10, color: MUTED, border: `1px solid ${RULE}`, borderRadius: 0, backgroundColor: PAPER_2 }}
                title="Acesso exclusivo do titular"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>{isOwner ? 'Ecossistema ativo' : 'Área do titular'}</span>
              </button>
            )}

            <button
              onClick={scrollToTop}
              className="flex h-[38px] w-[38px] cursor-pointer items-center justify-center transition-colors"
              style={{ backgroundColor: INK, color: PAPER, borderRadius: 0 }}
              title="Voltar ao topo"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Modal de Termos / Privacidade */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex animate-fade-in items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.55)' }}
        >
          <div
            className="relative w-full max-w-2xl space-y-4 p-6 sm:p-8"
            style={{ backgroundColor: PAPER, border: `1px solid ${INK}`, borderRadius: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3" style={{ borderBottom: `1px solid ${RULE}` }}>
              <h3 className="text-[15px] font-bold uppercase tracking-[-0.01em]" style={{ ...MONO, color: INK, letterSpacing: '0.1em', textTransform: 'none' }}>
                {activeModal === 'termos' ? 'Termos de Serviço · Foco em Dados' : 'Política de Privacidade · Foco em Dados'}
              </h3>
              <button
                onClick={() => setActiveModal(null)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center transition-colors hover:text-[var(--color-accent)]"
                style={{ border: `1px solid ${RULE}`, color: MUTED, borderRadius: 0 }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] space-y-3 overflow-y-auto pr-2 text-[13px] leading-[1.7]" style={{ color: 'var(--color-ink-2)' }}>
              {activeModal === 'termos' ? (
                <>
                  <p><strong style={{ color: INK }}>1. Objeto:</strong> O Foco em Dados fornece serviços de desenvolvimento de websites, automações de mensagens e ferramentas de inteligência analítica de negócios.</p>
                  <p><strong style={{ color: INK }}>2. Uso da Plataforma:</strong> O contratante compromete-se a utilizar as ferramentas tecnológicas em estrita conformidade com a legislação brasileira e a Lei Geral de Proteção de Dados (LGPD).</p>
                  <p><strong style={{ color: INK }}>3. Limitação de Responsabilidade:</strong> O Foco em Dados não atua como representante comercial ou corretor, não respondendo pelo fechamento final de vendas ou faturamento do cliente.</p>
                  <p><strong style={{ color: INK }}>4. Propriedade Intelectual:</strong> Todos os códigos, automações e arquiteturas desenvolvidas são entregues conforme o escopo acordado entre as partes.</p>
                </>
              ) : (
                <>
                  <p><strong style={{ color: INK }}>1. Coleta de Dados:</strong> Coletamos apenas as informações estritamente necessárias para prestação de serviços (nome, e-mail comercial, telefone/WhatsApp de contato).</p>
                  <p><strong style={{ color: INK }}>2. Finalidade:</strong> Os dados são utilizados exclusivamente para contato técnico, envio de propostas comerciais e operação das automações autorizadas.</p>
                  <p><strong style={{ color: INK }}>3. Segurança e Sigilo:</strong> Aplicamos padrões modernos de criptografia e proteção de dados. Não comercializamos nem compartilhamos seus dados com terceiros para fins publicitários não autorizados.</p>
                  <p><strong style={{ color: INK }}>4. Direitos do Titular (LGPD):</strong> O titular dos dados pode a qualquer momento solicitar confirmação, correção ou exclusão de suas informações pelo e-mail <strong style={{ color: INK }}>atendimento@focoemdados.com.br</strong>.</p>
                </>
              )}
            </div>

            <div className="flex justify-end pt-3" style={{ borderTop: `1px solid ${RULE}` }}>
              <button
                onClick={() => setActiveModal(null)}
                className="cursor-pointer px-5 py-3 transition-opacity hover:opacity-85"
                style={{ ...MONO, fontSize: 11, color: PAPER, backgroundColor: INK, borderRadius: 0 }}
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

    </footer>
  );
};
