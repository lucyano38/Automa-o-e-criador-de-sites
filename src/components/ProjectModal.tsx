import React from 'react';
import { Project } from '../types';
import { X, CheckCircle2, ArrowRight, ExternalLink, MessageSquare, Sparkles } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenWhatsAppWithMessage: (msg: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenWhatsAppWithMessage }) => {
  if (!project) return null;

  const handleRequestSimilar = () => {
    const msg = `Olá Luciano! Vi o case de sucesso *"${project.title}"* (${project.client}) no seu portfólio. Gostaria de um orçamento para um projeto com escopo semelhante no meu negócio!`;
    onOpenWhatsAppWithMessage(msg);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(0,0,0,0.55)] animate-fade-in overflow-y-auto">
      <div 
        className="relative w-full max-w-3xl my-8 bg-card border border-[var(--color-hairline)] overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image Banner */}
        <div className="relative h-56 sm:h-64 w-full bg-paper-2 overflow-hidden">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
          />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-card text-muted hover:text-ink border border-[var(--color-hairline)] hover:border-ink transition-colors cursor-pointer"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-0 left-0 right-0 bg-paper border-t border-[var(--color-hairline)] px-6 py-3 space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 uppercase tracking-[0.16em] bg-ink text-paper">
                {project.platform}
              </span>
              <span className="text-[11px] font-mono text-muted uppercase tracking-[0.16em]">Cliente: {project.client}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight font-display">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Key Metrics Banner */}
          <div className="grid grid-cols-3 gap-3 p-4 bg-paper-2 border border-[var(--color-hairline)] text-center">
            {project.metrics.map((m, idx) => (
              <div key={idx}>
                <div className="text-lg sm:text-xl font-bold font-mono text-ink">{m.value}</div>
                <div className="text-[10px] text-muted uppercase tracking-[0.12em]">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Challenge & Solution Breakdown */}
          <div className="space-y-4">
            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted font-bold mb-1">
                O Desafio Inicial:
              </h4>
              <p className="text-sm text-ink-2 leading-relaxed">
                {project.fullCaseStudy.challenge}
              </p>
            </div>

            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted font-bold mb-1">
                A Solução Desenvolvida:
              </h4>
              <p className="text-sm text-ink-2 leading-relaxed">
                {project.fullCaseStudy.solution}
              </p>
            </div>

            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted font-bold mb-2">
                Resultados Medidos:
              </h4>
              <div className="space-y-2">
                {project.fullCaseStudy.results.map((res, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-ink-2">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                    <span>{res}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stack Tags */}
          <div>
            <span className="text-[11px] font-mono text-muted uppercase tracking-[0.16em] block mb-2">Tecnologias Utilizadas:</span>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span key={t} className="px-2.5 py-1 text-xs font-mono bg-paper-2 border border-[var(--color-hairline)] text-muted">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Footer */}
          <div className="pt-4 border-t border-[var(--color-hairline)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-muted">
              Quer resultados semelhantes na sua operação?
            </span>
            <button
              onClick={handleRequestSimilar}
              className="btn-crimson w-full sm:w-auto inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Solicitar Projeto Semelhante</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
