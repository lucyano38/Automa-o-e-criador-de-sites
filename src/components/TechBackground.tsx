import React, { useEffect, useRef } from 'react';
import { useMotionPreference } from '../motion';
import InteractiveVideoBackground from './InteractiveVideoBackground';


/**
 * Fundo tecnologico do site publico (volta do tema anterior, 12/12/2026).
 *
 * Tres camadas, da mais funda para a mais perto do conteudo:
 *  1. Glow radial ambar/violeta (no body, via index.css)
 *  2. Grelha blueprint com deriva lenta
 *  3. Rede de nos + pulsos de dado em canvas 2D (leve, sem WebGL)
 *
 * Cuidados: limita o DPR, reduz o numero de nos em telas pequenas, pausa
 * quando a aba fica oculta e entrega um unico quadro estatico quando o usuario
 * pede menos movimento.
 */

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
};

const LINK_DIST = 148;
const AMBER = '250, 189, 0';
const CYAN = '69, 224, 210';

const TechBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduce = useMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let raf = 0;
    let running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const build = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.round(Math.min(72, Math.max(22, (width * height) / 26000)));
      nodes = Array.from({ length: target }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.5 + 0.7,
      }));
    };

    const paint = () => {
      ctx.clearRect(0, 0, width, height);

      // fios entre nos proximos
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > LINK_DIST) continue;
          const alpha = (1 - dist / LINK_DIST) * 0.24;
          ctx.strokeStyle = `rgba(${AMBER}, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // nos
      for (const n of nodes) {
        ctx.fillStyle = `rgba(${CYAN}, 0.5)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      if (!running) return;
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }
      paint();
      raf = window.requestAnimationFrame(step);
    };

    const onResize = () => {
      build();
      if (reduce) paint();
    };

    build();
    if (reduce) {
      paint();
    } else {
      raf = window.requestAnimationFrame(step);
    }

    const onVisibility = () => {
      if (reduce) return;
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = window.requestAnimationFrame(step);
      }
    };

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduce]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* video interativo de fundo (parallax suave, sem capturar cliques) */}
      <InteractiveVideoBackground />
      {/* grelha blueprint com deriva */}
      <div className="anim-grid-drift absolute inset-0 bg-grid-pattern opacity-70" />
      {/* nos e fios */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-[0.55]" />
      {/* varredura lenta */}
      {!reduce ? (
        <div
          className="anim-scan absolute inset-x-0 top-0 h-[42vh]"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(250,189,0,0.045) 45%, rgba(69,224,210,0.06) 60%, transparent 100%)',
            animationDuration: '17s',
          }}
        />
      ) : null}
      {/* vinheta para dar profundidade sem lavar o texto */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 78% at 50% 0%, transparent 40%, rgba(6, 8, 9, 0.55) 100%)',
        }}
      />
    </div>
  );
};

export default TechBackground;
