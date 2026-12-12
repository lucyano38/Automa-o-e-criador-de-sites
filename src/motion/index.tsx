/**
 * Camada de motion do site publico.
 *
 * Tecnicas usadas (referencias estudadas em 12/12/2026):
 *  - Reveal em cascata com `whileInView` + viewport once  -> animista/Webflow entrances
 *  - Mascara de linha nos titulos (clip + translateY)     -> hexa-js Expanding/Line title
 *  - Magnetic button com spring                            -> Magic UI / aceternity
 *  - Tilt 3D com mola                                      -> reactive-status effects
 *  - Scramble/decode em texto                              -> reactbits Deciphr
 *  - CountUp de metricas ao entrar na tela                 -> GSAP count-up
 *  - Spotlight que segue o cursor no cartao                -> GSAP cursor spotlight
 *  - Barra de progresso de scroll + parallax               -> scroll-linked FX
 *
 * Regra de acessibilidade: `useReducedMotion()` desliga a animacao e o elemento
 * e entregue ja no estado final. Nunca deixar conteudo invisivel sem motion.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  animate,
} from 'motion/react';

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------
   useMotionPreference: junta prefers-reduced-motion do sistema com
   o botao "Menos movimento" (html[data-motion="off"]). Todos os kits
   usam isto, entao o interruptor do rodape desliga o JS e o CSS.
   ------------------------------------------------------------ */
export const useMotionPreference = (): boolean => {
  const systemReduce = Boolean(useReducedMotion());
  const [switchedOff, setSwitchedOff] = useState(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.dataset.motion === 'off';
  });

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const root = document.documentElement;
    const sync = () => setSwitchedOff(root.dataset.motion === 'off');
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['data-motion'] });
    return () => observer.disconnect();
  }, []);

  return systemReduce || switchedOff;
};


/* ------------------------------------------------------------
   ScrollProgress: fio âmbar no topo que preenche com o scroll.
   ------------------------------------------------------------ */
export const ScrollProgress: React.FC = () => {
  const reduce = useMotionPreference();
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  if (reduce) return null;
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: width }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-accent"
    />
  );
};

/* ------------------------------------------------------------
   Reveal: entrada com deslocamento + opacidade, em cascata.
   ------------------------------------------------------------ */
type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  once?: boolean;
  as?: 'div' | 'section' | 'li' | 'span' | 'article';
};

const MOTION_TAGS = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  span: motion.span,
  article: motion.article,
} as const;

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 22,
  x = 0,
  once = true,
  as = 'div',
}) => {
  const reduce = useMotionPreference();
  const Tag = MOTION_TAGS[as];
  const Plain = as as any;
  if (reduce) {
    return <Plain className={className}>{children}</Plain>;
  }
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin: '-70px' }}
      transition={{ duration: 0.68, ease: EASE_OUT, delay }}
    >
      {children}
    </Tag>
  );
};

/* ------------------------------------------------------------
   StaggerGroup + StaggerItem: revela o bloco inteiro em cascata
   sem precisar de delay manual em cada filho.
   ------------------------------------------------------------ */
export const StaggerGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  amount?: number;
}> = ({ children, className = '', style, amount = 0.2 }) => {
  const reduce = useMotionPreference();
  if (reduce) return <div className={className} style={style}>{children}</div>;
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.075, delayChildren: 0.05 } } }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string; y?: number }> = ({
  children,
  className = '',
  y = 20,
}) => {
  const reduce = useMotionPreference();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.62, ease: EASE_OUT } },
      }}
    >
      {children}
    </motion.div>
  );
};

/* ------------------------------------------------------------
   LineMaskTitle: cada linha sobe atras de uma mascara.
   Passe o texto ja quebrado em linhas (array) para controlar o corte.
   ------------------------------------------------------------ */
export const LineMaskTitle: React.FC<{
  lines: string[];
  className?: string;
  lineClassName?: string;
  style?: React.CSSProperties;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3';
}> = ({ lines, className = '', lineClassName = '', style, delay = 0, as = 'h2' }) => {
  const reduce = useMotionPreference();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const Heading = as;
  return (
    <Heading ref={ref} className={`${className} ${inView || reduce ? 'is-in' : ''} line-mask`} style={style}>
      {lines.map((line, i) => (
        <span key={i} className={lineClassName}>
          <span style={reduce ? undefined : { transitionDelay: `${delay + i * 90}ms` }}>{line}</span>
        </span>
      ))}
    </Heading>
  );
};

/* ------------------------------------------------------------
   CountUp: numero que sobe quando entra na tela.
   ------------------------------------------------------------ */
export const CountUp: React.FC<{
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}> = ({ to, decimals = 0, prefix = '', suffix = '', duration = 1.5, className = '', style }) => {
  const reduce = useMotionPreference();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (reduce || !inView) return;
    const controls = animate(0, to, {
      duration,
      ease: EASE_OUT,
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration]);

  const text = `${prefix}${value.toLocaleString('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}${suffix}`;
  return (
    <span ref={ref} className={className} style={style}>
      {text}
    </span>
  );
};

/* ------------------------------------------------------------
   ScrambleText: texto "decodificado" caractere por caractere.
   ------------------------------------------------------------ */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>{}[]#$%&*';

export const ScrambleText: React.FC<{
  text: string;
  className?: string;
  style?: React.CSSProperties;
  speed?: number;
}> = ({ text, className = '', style, speed = 26 }) => {
  const reduce = useMotionPreference();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [out, setOut] = useState(reduce ? text : '');

  useEffect(() => {
    if (reduce) {
      setOut(text);
      return;
    }
    if (!inView) return;
    let frame = 0;
    const id = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor(frame / 2);
      if (revealed > text.length) {
        window.clearInterval(id);
        setOut(text);
        return;
      }
      const scrambled = text
        .slice(revealed)
        .split('')
        .map((c) => (c === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
        .join('');
      setOut(text.slice(0, revealed) + scrambled);
    }, speed);
    return () => window.clearInterval(id);
  }, [inView, reduce, text, speed]);

  return (
    <span ref={ref} className={className} style={style}>
      {out || '\u00A0'}
    </span>
  );
};

/* ------------------------------------------------------------
   MagneticButton: o botao e atras do cursor dentro da area.
   ------------------------------------------------------------ */
export const MagneticButton: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  strength?: number;
  ariaLabel?: string;
}> = ({ children, className = '', onClick, href, strength = 0.28, ariaLabel }) => {
  const reduce = useMotionPreference();
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.35 });

  const move = (event: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    x.set((event.clientX - (box.left + box.width / 2)) * strength);
    y.set((event.clientY - (box.top + box.height / 2)) * strength);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  const shared = {
    ref: ref as any,
    className,
    onMouseMove: move,
    onMouseLeave: leave,
    style: reduce ? undefined : { x: sx, y: sy },
    whileTap: reduce ? undefined : { scale: 0.975 },
    'aria-label': ariaLabel,
  } as any;

  if (href) {
    return (
      <motion.a href={href} {...shared}>
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button type="button" onClick={onClick} {...shared}>
      {children}
    </motion.button>
  );
};

/* ------------------------------------------------------------
   Tilt: inclinacao 3D suave no cartao + brilho que segue o ponteiro.
   ------------------------------------------------------------ */
export const Tilt: React.FC<{
  children: React.ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
}> = ({ children, className = '', max = 6, glare = true }) => {
  const reduce = useMotionPreference();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 180, damping: 20 });
  const glareBg = useTransform(
    [px, py],
    ([gx, gy]: number[]) =>
      `radial-gradient(220px circle at ${gx * 100}% ${gy * 100}%, rgba(250,189,0,0.13), transparent 65%)`,
  );
  const glareOpacity = useSpring(useTransform(px, [0.5, 0.62], [0, 1]), {
    stiffness: 140,
    damping: 22,
  });

  if (reduce) return <div className={className}>{children}</div>;

  const onMove = (event: React.MouseEvent) => {
    if (!ref.current) return;
    const box = ref.current.getBoundingClientRect();
    px.set((event.clientX - box.left) / box.width);
    py.set((event.clientY - box.top) / box.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ perspective: 900 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative h-full will-change-transform"
      >
        {children}
        {glare ? (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: glareBg, opacity: glareOpacity }}
          />
        ) : null}
      </motion.div>
    </div>
  );
};

/* ------------------------------------------------------------
   Spotlight: so o brilho que segue o cursor (sem inclinacao).
   Use em cartoes de plano e cards de servico.
   ------------------------------------------------------------ */
export const Spotlight: React.FC<{
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  radius?: number;
  color?: string;
}> = ({ children, className = '', style, radius = 340, color = 'rgba(250,189,0,0.14)' }) => {
  const reduce = useMotionPreference();
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const background = useMemo(() => {
    if (reduce || !pos) return 'none';
    return `radial-gradient(${radius}px circle at ${pos.x}px ${pos.y}px, ${color}, transparent 68%)`;
  }, [pos, radius, color, reduce]);

  return (
    <div
      ref={ref}
      className={className}
      style={style}
      onMouseMove={(event) => {
        if (reduce || !ref.current) return;
        const box = ref.current.getBoundingClientRect();
        setPos({ x: event.clientX - box.left, y: event.clientY - box.top });
      }}
      onMouseLeave={() => setPos(null)}
    >
      <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background }} />
      <div className="relative">{children}</div>
    </div>
  );
};

/* ------------------------------------------------------------
   Parallax: deslocamento ligado ao scroll do bloco.
   ------------------------------------------------------------ */
export function useParallax(distance = 40) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const reduce = useMotionPreference();
  const flat = useMotionValue(0);
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return { ref, y: reduce ? flat : y };
}

/* ------------------------------------------------------------
   useScrollProgress: 0..1 do documento, para linhas e efeitos
   ligados ao scroll (o ScrollProgress acima faz a mesma coisa
   com MotionValue; aqui devolve numero para usar em estilo).
   ------------------------------------------------------------ */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return progress;
}

/* ------------------------------------------------------------
   TextShimmer: gradiente varrendo o texto (usado no rotulo do hero).
   ------------------------------------------------------------ */
export const TextShimmer: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const reduce = useMotionPreference();
  if (reduce) return <span className={className}>{children}</span>;
  return (
    <motion.span
      className={`inline-block bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(100deg, #8d9aa0 0%, #8d9aa0 38%, #fabd00 50%, #8d9aa0 62%, #8d9aa0 100%)',
        backgroundSize: '220% 100%',
      }}
      animate={{ backgroundPosition: ['220% 0%', '-20% 0%'] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'linear', repeatDelay: 2.2 }}
    >
      {children}
    </motion.span>
  );
};
