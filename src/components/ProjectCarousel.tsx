import React, { useState, useEffect, useRef } from 'react';
import { Project } from '../types';
import { 
  ChevronLeft, 
  ChevronRight, 
  ExternalLink, 
  Code2, 
  ArrowUpRight, 
  Sparkles, 
  CheckCircle2,
  Globe,
  MessageSquare,
  Play,
  Pause
} from 'lucide-react';

interface ProjectCarouselProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onOpenWhatsAppWithMessage: (msg: string) => void;
}

export const ProjectCarousel: React.FC<ProjectCarouselProps> = ({
  projects,
  onSelectProject,
  onOpenWhatsAppWithMessage
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const touchStartX = useRef<number | null>(null);

  const featuredProjects = projects.filter(p => p.featured || true);
  const total = featuredProjects.length;

  // Auto-play timer
  useEffect(() => {
    if (!isAutoplay || total === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoplay, total]);

  if (total === 0) return null;

  const currentProject = featuredProjects[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  // Touch gesture support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <div 
      className="relative bg-card border border-[var(--color-hairline)] p-4 sm:p-6 lg:p-8 my-8 overflow-hidden"
      onMouseEnter={() => setIsAutoplay(false)}
      onMouseLeave={() => setIsAutoplay(true)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Header Bar inside Carousel */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[var(--color-hairline)] relative z-10">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-ink animate-pulse"></span>
          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-muted flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Carrossel de Projetos em Destaque
          </span>
        </div>

        {/* Controls & Slide Counter */}
        <div className="flex items-center gap-3">
          {/* Slide Indicator Text */}
          <span className="text-xs font-mono text-muted bg-paper-2 px-3 py-1 border border-[var(--color-hairline)]">
            <span className="text-accent font-bold">{currentIndex + 1}</span> / {total}
          </span>

          {/* Autoplay Toggle */}
          <button
            onClick={() => setIsAutoplay(!isAutoplay)}
            className="p-2 bg-card hover:bg-paper-2 text-ink border border-[var(--color-hairline)] text-xs flex items-center gap-1 transition-colors cursor-pointer"
            title={isAutoplay ? 'Pausar rotação automática' : 'Ativar rotação automática'}
          >
            {isAutoplay ? <Pause className="w-3.5 h-3.5 text-ink" /> : <Play className="w-3.5 h-3.5 text-muted" />}
          </button>

          {/* Nav Buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={handlePrev}
              className="h-11 w-11 flex items-center justify-center bg-card hover:bg-paper-2 hover:border-ink text-ink border border-[var(--color-hairline)] transition-colors cursor-pointer"
              aria-label="Projeto anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="h-11 w-11 flex items-center justify-center bg-card hover:bg-paper-2 hover:border-ink text-ink border border-[var(--color-hairline)] transition-colors cursor-pointer"
              aria-label="Próximo projeto"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Slide Card Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10 transition-all duration-300">
        
        {/* Left Aspect Image Showcase */}
        <div className="lg:col-span-5 relative group">
          <div className="relative overflow-hidden aspect-[16/10] bg-paper-2 border border-[var(--color-hairline)]">
            <img
              src={currentProject.imageUrl}
              alt={currentProject.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />

            {/* Category / Platform Badge */}
            <span className="absolute top-0 left-0 text-[10px] font-mono font-bold px-3 py-1 uppercase tracking-[0.16em] bg-ink text-paper">
              {currentProject.platform}
            </span>

            {/* Direct Live Link Badge if available */}
            {currentProject.projectUrl && (
              <a
                href={currentProject.projectUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute top-3 right-3 text-[10px] font-mono font-bold px-2.5 py-1 bg-card border border-[var(--color-hairline)] text-ink hover:text-accent hover:border-crimson transition-colors flex items-center gap-1"
              >
                <Globe className="w-3 h-3" />
                <span>Ao Vivo</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}

            <div className="absolute bottom-0 left-0 right-0 p-3 bg-paper border-t border-[var(--color-hairline)]">
              <span className="text-[10px] font-mono text-muted uppercase tracking-[0.16em] block">{currentProject.client}</span>
              <h3 className="text-sm font-bold text-ink truncate font-display">{currentProject.title}</h3>
            </div>
          </div>
        </div>

        {/* Right Details Column */}
        <div className="lg:col-span-7 space-y-4 text-left">
          
          <div>
            <span className="text-[11px] font-mono text-muted font-bold uppercase tracking-[0.16em] block mb-1">
              {currentProject.client}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight leading-tight font-display">
              {currentProject.title}
            </h3>
          </div>

          <p className="text-ink-2 text-sm leading-relaxed">
            {currentProject.description}
          </p>

          {/* Key Metrics Highlight Row */}
          <div className="grid grid-cols-3 gap-2 p-3 bg-paper-2 border border-[var(--color-hairline)] text-center">
            {currentProject.metrics.map((m, idx) => (
              <div key={idx} className="space-y-0.5">
                <div className="text-base font-bold font-mono text-ink">{m.value}</div>
                <div className="text-[10px] text-muted uppercase tracking-[0.1em] truncate">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Explicit Sections required: Tecnologia Usada & Link de Demonstração */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            
            {/* Tecnologia Usada */}
            <div className="p-3 bg-card border border-[var(--color-hairline)] space-y-2">
              <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-muted uppercase tracking-[0.16em]">
                <Code2 className="w-4 h-4" />
                <span>Tecnologia Usada:</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {currentProject.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="px-2 py-0.5 text-[10px] font-mono bg-paper-2 text-muted border border-[var(--color-hairline)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Link de Demonstração */}
            <div className="p-3 bg-card border border-[var(--color-hairline)] space-y-2 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-muted uppercase tracking-[0.16em]">
                <ExternalLink className="w-4 h-4" />
                <span>Link de Demonstração:</span>
              </div>

              {currentProject.projectUrl ? (
                <a
                  href={currentProject.projectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between px-3 py-1.5 bg-paper-2 hover:bg-card border border-[var(--color-hairline)] hover:border-ink text-ink text-xs font-mono font-bold transition-colors group"
                >
                  <span className="truncate">{currentProject.projectUrl.replace('https://', '')}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </a>
              ) : (
                <div className="text-[11px] font-mono text-muted italic py-1">
                  Demonstração disponível mediante solicitação direta.
                </div>
              )}
            </div>

          </div>

          {/* Action Row */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onSelectProject(currentProject)}
              className="btn-ink inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Ver Case Completo</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onOpenWhatsAppWithMessage(`Olá Luciano! Vi o projeto "${currentProject.title}" no seu carrossel e gostaria de um orçamento similar.`)}
              className="btn-hairline inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Solicitar Projeto Similar</span>
            </button>
          </div>

        </div>

      </div>

      {/* Pagination Dots Nav */}
      <div className="flex items-center justify-center gap-2 mt-6 pt-4 border-t border-[var(--color-hairline)]">
        {featuredProjects.map((proj, idx) => (
          <button
            key={proj.id}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2.5 transition-colors cursor-pointer ${
              idx === currentIndex
                ? 'w-8 bg-accent'
                : 'w-2.5 bg-rule hover:bg-muted'
            }`}
            aria-label={`Ir para o slide ${idx + 1}: ${proj.title}`}
          />
        ))}
      </div>

    </div>
  );
};
