import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, MessageSquare, ArrowRight, LogIn } from 'lucide-react';
import {
  MagneticButton,
  useMotionPreference,
  useScrollProgress,
} from '../motion';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenWhatsApp: () => void;
  onNavigate: (path: string) => void;
  isOwner?: boolean;
}

const INK = 'var(--color-ink)';
const PAPER = 'var(--color-paper)';
const ACCENT = 'var(--color-accent)';
const RULE = 'var(--color-rule)';
const MUTED = 'var(--color-muted)';

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenWhatsApp,
  onNavigate,
  isOwner = false
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollProgress = useScrollProgress();
  const reduce = useMotionPreference();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Close drawer when screen resizes to desktop breakpoint (>= 1024px)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileMenuOpen]);

  const navTabs = [
    { id: 'solucoes', label: 'INÍCIO' },
    { id: 'servicos', label: 'SERVIÇOS & PLANOS' },
    { id: 'cases', label: 'PORTFÓLIO' },
    { id: 'sobre', label: 'SOBRE O TITULAR' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contato', label: 'CONTATO' },
    { id: 'vitrine', label: 'VITRINE DE SERVIÇOS' },
  ];

  const handleNavClick = (tabId: string) => {
    // Rota publica da vitrine de servicos. O Editor Pro (edicao de video) saiu da navegacao
    // publica e nao faz mais parte do escopo do site; a rota /editor-pro continua no codigo.
    if (tabId === 'vitrine') {
      onNavigate('/vitrine');
      setMobileMenuOpen(false);
      return;
    }

    // As âncoras abaixo só existem na pagina inicial: vindo de outra rota (/editor-pro, /vitrine),
    // volta para / e adia o scroll ate as secoes estarem montadas.
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      onNavigate('/');
      setMobileMenuOpen(false);
      window.setTimeout(() => {
        const el = document.getElementById(tabId) || document.getElementById('contato');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 420);
      return;
    }

    setActiveTab(tabId);

    if (tabId === 'contato') {
      const contactEl = document.getElementById('contato-section') || document.getElementById('contato');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    if (tabId === 'servicos') {
      setActiveTab('solucoes');
      setTimeout(() => {
        const targetEl = document.getElementById('servicos-precos');
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    if (tabId === 'cases') {
      setActiveTab('solucoes');
      setTimeout(() => {
        const targetEl = document.getElementById('portfolio');
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    if (tabId === 'sobre') {
      setActiveTab('solucoes');
      setTimeout(() => {
        const targetEl = document.getElementById('sobre');
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    if (tabId === 'faq') {
      setActiveTab('solucoes');
      setTimeout(() => {
        const targetEl = document.getElementById('faq');
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const monoLabel: React.CSSProperties = {
    fontFamily: '"Geist Mono", "JetBrains Mono", monospace',
    fontSize: 11,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
  };

  return (
    <header
      id="main-header"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(11, 14, 15, 0.86)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: `1px solid ${scrolled ? RULE : 'rgba(242,239,230,0.05)'}`,
        boxShadow: scrolled ? '0 18px 40px -34px rgba(0,0,0,0.9)' : 'none',
        paddingTop: scrolled ? 8 : 10,
        paddingBottom: scrolled ? 8 : 12,
      }}
    >
      {/* fio de progresso do scroll colado no topo do cabecalho */}
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-[1px] origin-left bg-accent"
        style={{ width: '100%', transform: `scaleX(${scrollProgress})`, transition: 'transform 90ms linear' }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 sm:gap-6">

          {/* Marca: wordmark em Archivo + sublinha mono, sem gradiente e sem cantos */}
          <button
            onClick={() => {
              setActiveTab('solucoes');
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex shrink-0 cursor-pointer items-start gap-3 text-left focus:outline-none"
          >
            <span
              className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center text-[13px] font-black"
              style={{ backgroundColor: INK, color: PAPER, borderRadius: 0 }}
            >
              FD
            </span>
            <span className="flex min-w-0 flex-col">
              <span
                className="text-[15px] font-bold uppercase leading-none tracking-[-0.01em] sm:text-[17px]"
                style={{ color: INK, fontFamily: '"Archivo", sans-serif' }}
              >
                Foco em Dados
              </span>
              <span className="mt-1.5 hidden text-[10px] leading-none xl:inline-block" style={{ ...monoLabel, color: MUTED }}>
                Sites, dados &amp; automação B2B
              </span>
            </span>
          </button>

          {/* Nav desktop: em telas medias some o subtitulo da marca e a nav
              fica mais compacta para o botao do WhatsApp nao sair da tela. */}
          <nav className="hidden items-center gap-3 xl:gap-5 lg:flex">
            {navTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleNavClick(tab.id)}
                  className="group relative cursor-pointer whitespace-nowrap py-1 transition-colors focus:outline-none"
                  style={{ ...monoLabel, fontSize: 10, fontWeight: isActive ? 700 : 500, color: isActive ? INK : MUTED }}
                >
                  <span className="transition-colors group-hover:text-accent">{tab.label}</span>
                  {/* sublinha: aparece da esquerda no hover, vira barra fixa no ativo */}
                  <span
                    aria-hidden
                    className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
                    style={{ transform: isActive ? 'scaleX(1)' : undefined }}
                  />
                </button>
              );
            })}
          </nav>

          {/* Acoes desktop */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            {isOwner ? (
              <button
                onClick={() => onNavigate('/dashboard')}
                className="cursor-pointer px-3 py-2.5 transition-opacity hover:opacity-85 focus:outline-none xl:px-4"
                style={{ ...monoLabel, fontSize: 10, color: PAPER, backgroundColor: INK, borderRadius: 0 }}
                title="Acessar o Painel Executivo Foco em Dados"
              >
                Painel
              </button>
            ) : (
              <button
                onClick={() => onNavigate('/login')}
                className="flex cursor-pointer items-center gap-1.5 px-3 py-2.5 transition-colors focus:outline-none xl:px-4"
                style={{ ...monoLabel, fontSize: 10, color: INK, border: `1px solid ${RULE}`, borderRadius: 0 }}
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Entrar</span>
              </button>
            )}

            <button
              onClick={onOpenWhatsApp}
              className="hidden h-11 w-11 cursor-pointer items-center justify-center transition-opacity hover:opacity-85 focus:outline-none xl:flex xl:h-auto xl:w-auto xl:max-w-none xl:whitespace-nowrap xl:px-4 xl:py-2.5"
              style={{ color: 'var(--color-paper)', backgroundColor: ACCENT, borderRadius: 0 }}
              aria-label="Falar no WhatsApp"
              title="Falar no WhatsApp"
            >
              <MessageSquare className="h-4 w-4 xl:hidden" />
              <span className="hidden text-[11px] font-medium xl:inline" style={{ fontFamily: monoLabel.fontFamily, letterSpacing: monoLabel.letterSpacing }}>
                Falar no WhatsApp
              </span>
            </button>
          </div>

          {/* Controles mobile/tablet */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <button
              onClick={onOpenWhatsApp}
              className="hidden h-11 w-11 cursor-pointer items-center justify-center sm:flex"
              style={{ color: 'var(--color-paper)', backgroundColor: ACCENT, borderRadius: 0 }}
              aria-label="Falar no WhatsApp"
              title="Falar no WhatsApp"
            >
              <MessageSquare className="h-4 w-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center focus:outline-none"
              style={{
                color: mobileMenuOpen ? PAPER : INK,
                backgroundColor: mobileMenuOpen ? INK : 'transparent',
                border: `1px solid ${mobileMenuOpen ? INK : RULE}`,
                borderRadius: 0,
              }}
              aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Drawer mobile/tablet */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-tablet-drawer"
            key="drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden lg:hidden"
            style={{ backgroundColor: 'rgba(11,14,15,0.97)', backdropFilter: 'blur(10px)', borderTop: `1px solid ${RULE}` }}
          >
          <div className="mx-auto max-w-7xl px-4 pb-6 pt-3 sm:px-6">
            <div className="flex flex-col">
              {navTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      handleNavClick(tab.id);
                      setMobileMenuOpen(false);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between border-b text-left focus:outline-none"
                    style={{
                      ...monoLabel,
                      minHeight: 46,
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? ACCENT : INK,
                      borderColor: 'rgba(0,0,0,0.08)',
                      borderLeft: isActive ? `2px solid ${ACCENT}` : '2px solid transparent',
                      paddingLeft: 10,
                    }}
                  >
                    <span>{tab.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" style={{ color: isActive ? ACCENT : MUTED }} />
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  onNavigate(isOwner ? '/dashboard' : '/login');
                  setMobileMenuOpen(false);
                }}
                className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 px-4 py-3 focus:outline-none"
                style={{ ...monoLabel, color: PAPER, backgroundColor: INK, borderRadius: 0 }}
              >
                <span>{isOwner ? 'Acessar painel' : 'Começar agora'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => {
                  onOpenWhatsApp();
                  setMobileMenuOpen(false);
                }}
                className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 px-4 py-3 focus:outline-none"
                style={{ ...monoLabel, color: INK, border: `1px solid ${RULE}`, borderRadius: 0 }}
              >
                <MessageSquare className="h-4 w-4" />
                <span>WhatsApp comercial</span>
              </button>

              <div className="mt-2 flex items-center justify-center gap-2 text-[10px]" style={{ ...monoLabel, color: MUTED, fontSize: 10 }}>
                <span className="h-1.5 w-1.5" style={{ backgroundColor: ACCENT }} />
                <span>focoemdados.com.br</span>
              </div>
            </div>
          </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
};
