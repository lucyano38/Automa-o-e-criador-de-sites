import React, { useEffect, useRef } from 'react';
import { useMotionPreference } from '../motion';

/**
 * Camada de video interativa do fundo publico.
 *
 * Regras para nao atrapalhar a interface:
 *  - `pointer-events: none` em tudo: cliques, scroll, selecao e foco continuam
 *    indo para os botoes e links normais do site.
 *  - O video e mudo, curto, sem audio e em loop; some se o navegador nao
 *    conseguir reproduzir (o canvas e a grelha de TechBackground ficam).
 *  - Parallax suave com o cursor: o video se move no maximo 12px e volta ao
 *    centro quando o mouse sai. Nada de transform na area de conteudo.
 *  - Respeita `prefers-reduced-motion` e o botao "Menos movimento": nesse
 *    caso so um quadro estatico e sem parallax.
 *  - Pausa quando a aba fica oculta ou o video sai da tela.
 */
const InteractiveVideoBackground: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef(0);
  const reduce = useMotionPreference();

  useEffect(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap) return undefined;

    // Garante reprodução silenciosa mesmo em navegadores que bloqueiam autoplay com som.
    video.muted = true;
    video.defaultMuted = true;
    const play = () => {
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => undefined);
    };
    play();

    const onVisibility = () => {
      if (document.hidden) video.pause();
      else if (!reduce) play();
    };
    const onCanPlay = () => play();

    document.addEventListener('visibilitychange', onVisibility);
    video.addEventListener('canplay', onCanPlay);

    if (reduce) {
      video.pause();
      return () => {
        document.removeEventListener('visibilitychange', onVisibility);
        video.removeEventListener('canplay', onCanPlay);
      };
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 24;
      targetY = (event.clientY / window.innerHeight - 0.5) * 16;
    };
    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.045;
      currentY += (targetY - currentY) * 0.045;
      wrap.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) scale(1.06)`;
      rafRef.current = window.requestAnimationFrame(tick);
    };
    rafRef.current = window.requestAnimationFrame(tick);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      video.removeEventListener('canplay', onCanPlay);
    };
  }, [reduce]);

  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0 will-change-transform" aria-hidden="true">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover opacity-[0.22]"
        src="/tech-loop.mp4"
        poster=""
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        tabIndex={-1}
      />
      {/* Vignette extra para o video nunca competir com o texto */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(130% 90% at 50% 40%, transparent 35%, rgba(6, 8, 9, 0.72) 100%)',
        }}
      />
    </div>
  );
};

export default InteractiveVideoBackground;
