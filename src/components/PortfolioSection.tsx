import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROJECTS_DATA } from '../data/portfolio';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { ProjectCarousel } from './ProjectCarousel';
import { FolderGit2, ArrowUpRight, Sparkles, ExternalLink, LayoutGrid, SlidersHorizontal } from 'lucide-react';
import { Skeleton } from './Skeleton';

interface PortfolioSectionProps {
  onOpenWhatsAppWithMessage: (msg: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onOpenWhatsAppWithMessage }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [viewMode, setViewMode] = useState<'both' | 'carousel' | 'grid'>('both');
  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    { id: 'all', label: 'Todos os Projetos' },
    { id: 'platform', label: 'Portais Sob Meu Comando' },
    { id: 'website', label: 'Websites & Landing Pages' },
    { id: 'automation', label: 'Automações WhatsApp / Telegram' },
    { id: 'social', label: 'Posts & Instagram' },
    { id: 'data', label: 'Análise de Dados & BI' },
  ];

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === activeCategory);

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.0, ease: 'easeOut' }}
      id="portfolio" 
      className="py-16 md:py-24 band-veil relative border-t border-[var(--color-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto space-y-3 mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-paper-2 border border-[var(--color-hairline)] text-muted text-[10px] font-mono uppercase tracking-[0.16em]">
            <FolderGit2 className="w-3.5 h-3.5 text-muted" />
            <span>Portfólio & Portais Oficiais</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight font-display">
            Casos Reais de Sucesso &{' '}
            <span className="text-accent">
              Resultados Práticos
            </span>
          </h2>
          <p className="text-ink-2 text-sm sm:text-base leading-relaxed">
            Navegue pelos principais trabalhos desenvolvidos por Luciano, com detalhes de tecnologia usada, métricas de resultado e link de demonstração ao vivo.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b border-[var(--color-hairline)]"
        >
          
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 text-[11px] font-bold transition-colors cursor-pointer font-mono uppercase tracking-[0.12em] border ${
                  activeCategory === cat.id
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-card text-muted border-[var(--color-hairline)] hover:bg-paper-2 hover:text-ink'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 bg-paper-2 p-1 border border-[var(--color-hairline)] shrink-0">
            <button
              onClick={() => setViewMode('both')}
              className={`px-3 py-2 text-[10px] font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer uppercase tracking-[0.1em] ${
                viewMode === 'both' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Destaques + Grade</span>
            </button>
            <button
              onClick={() => setViewMode('carousel')}
              className={`px-3 py-2 text-[10px] font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer uppercase tracking-[0.1em] ${
                viewMode === 'carousel' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Apenas Carrossel</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-2 text-[10px] font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer uppercase tracking-[0.1em] ${
                viewMode === 'grid' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Apenas Grade</span>
            </button>
          </div>
        </motion.div>

        {(viewMode === 'both' || viewMode === 'carousel') && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
          >
            <ProjectCarousel
              projects={filteredProjects}
              onSelectProject={(project) => setSelectedProject(project)}
              onOpenWhatsAppWithMessage={onOpenWhatsAppWithMessage}
            />
          </motion.div>
        )}

        {(viewMode === 'both' || viewMode === 'grid') && (
          <div className="space-y-6 pt-4">
            {viewMode === 'both' && (
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-ink font-display flex items-center gap-2">
                  <LayoutGrid className="w-4 h-4 text-muted" />
                  <span>Todos os Projetos na Categoria</span>
                </h3>
                <span className="text-xs font-mono text-muted uppercase tracking-[0.14em]">{filteredProjects.length} projeto(s)</span>
              </div>
            )}

            <div key={activeCategory} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="overflow-hidden bg-card border border-[var(--color-hairline)] h-[400px]">
                    <Skeleton className="h-48 w-full" />
                    <div className="p-5 space-y-4">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  </div>
                ))
              ) : (
                filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
                    className="sheen-host rim-hover overflow-hidden flex flex-col justify-between group bg-card border border-[var(--color-hairline)] hover:border-ink transition-colors"
                  >
                    <div className="relative h-48 w-full bg-paper-2 overflow-hidden">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />

                      <span className="absolute top-0 right-0 text-[10px] font-mono font-bold px-2.5 py-1 uppercase tracking-[0.16em] bg-ink text-paper">
                        {project.platform}
                      </span>

                      <div className="absolute bottom-0 left-0 right-0 bg-paper border-t border-[var(--color-hairline)] px-4 py-2.5">
                        <span className="text-[10px] font-mono text-muted uppercase tracking-[0.16em] block">{project.client}</span>
                        <h3 className="text-sm font-bold text-ink leading-snug font-display group-hover:text-accent transition-colors">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                      <p className="text-xs text-ink-2 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="grid grid-cols-3 gap-2 py-2 px-3 bg-paper-2 border border-[var(--color-hairline)] text-center">
                        {project.metrics.map((m, idx) => (
                          <div key={idx}>
                            <div className="text-xs font-bold font-mono text-ink">{m.value}</div>
                            <div className="text-[9px] text-muted uppercase tracking-[0.1em] truncate">{m.label}</div>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-1 pt-1">
                        <span className="text-[10px] font-mono text-muted uppercase tracking-[0.16em] font-semibold block">
                          Tecnologia Usada:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {project.tags.map((t) => (
                            <span key={t} className="px-2 py-0.5 text-[10px] font-mono bg-card text-muted border border-[var(--color-hairline)]">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-[var(--color-hairline)] space-y-2">
                        {project.projectUrl ? (
                          <div className="flex items-center justify-between text-[11px] font-mono">
                            <span className="text-muted uppercase tracking-[0.12em]">Link de Demonstração:</span>
                            <a
                              href={project.projectUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-ink hover:text-accent font-bold flex items-center gap-1 hover:underline"
                            >
                              <span>Demonstração Ao Vivo</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        ) : (
                          <div className="text-[10px] font-mono text-muted italic">
                            Link de demonstração sob consulta
                          </div>
                        )}

                        <div className="pt-1 flex items-center gap-2">
                          {project.projectUrl && (
                            <a
                              href={project.projectUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center justify-center p-3 bg-card text-ink border border-[var(--color-hairline)] hover:bg-paper-2 hover:border-ink transition-colors cursor-pointer"
                              title="Acessar demonstração ao vivo"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                          <button
                            onClick={() => setSelectedProject(project)}
                            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold font-mono uppercase tracking-[0.14em] bg-ink text-paper hover:bg-accent transition-colors cursor-pointer"
                          >
                            <span>Ver Case & Detalhes</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        )}

      </div>
      
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenWhatsAppWithMessage={onOpenWhatsAppWithMessage}
      />
    </motion.section>
  );
};
