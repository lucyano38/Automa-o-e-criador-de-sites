import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      
      // Calculate scroll progress percentage (0 to 100)
      if (windowHeight > 0) {
        const progress = Math.min(100, Math.max(0, (totalScroll / windowHeight) * 100));
        setScrollProgress(progress);
      }

      // Show button after 300px of scrolling
      if (totalScroll > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial check
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          id="back-to-top-btn"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={scrollToTop}
          aria-label="Voltar ao topo da página"
          title="Voltar ao topo"
          className="fixed bottom-6 left-6 z-40 flex cursor-pointer items-center gap-2 transition-all duration-200"
          style={{
            backgroundColor: 'var(--color-card)',
            border: '1px solid var(--color-rule)',
            borderRadius: 0,
            padding: '10px 14px',
            color: 'var(--color-ink)',
            boxShadow: 'none',
          }}
        >
          {/* Barra de progresso de leitura (1px de fio + carmesim) */}
          <div className="relative flex items-center justify-center w-6 h-6">
            <svg className="w-6 h-6 -rotate-90" viewBox="0 0 36 36">
              <path
                style={{ stroke: 'rgba(0,0,0,0.12)' }}
                strokeWidth="3.5"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                strokeDasharray={`${scrollProgress}, 100`}
                strokeWidth="3.5"
                strokeLinecap="butt"
                style={{ stroke: 'var(--color-accent)' }}
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <ArrowUp className="absolute w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" style={{ color: 'var(--color-ink)' }} />
          </div>
          
          <span
            className="hidden sm:inline-block font-bold uppercase"
            style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, letterSpacing: '0.16em', color: 'var(--color-muted)' }}
          >
            Topo
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};
