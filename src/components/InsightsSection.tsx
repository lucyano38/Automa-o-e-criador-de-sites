import React, { useState, useEffect } from 'react';
import { InsightItem } from '../types';
import { 
  Lightbulb, 
  Sparkles, 
  Clock, 
  Copy, 
  Check, 
  MessageSquare, 
  ArrowRight, 
  Filter, 
  Share2, 
  ExternalLink,
  BookOpen,
  RefreshCw
} from 'lucide-react';

interface InsightsSectionProps {
  onOpenWhatsAppWithMessage: (msg: string) => void;
}

const INK = 'var(--color-ink)';
const INK_2 = 'var(--color-ink-2)';
const ACCENT = 'var(--color-accent)';
const RULE = 'var(--color-rule)';
const MUTED = 'var(--color-muted)';

const MONO = { fontFamily: '"Geist Mono", "JetBrains Mono", monospace' };
const DISPLAY = { fontFamily: '"Archivo", "Plus Jakarta Sans", sans-serif' };

export const InsightsSection: React.FC<InsightsSectionProps> = ({ onOpenWhatsAppWithMessage }) => {
  const [insights, setInsights] = useState<InsightItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeInsightModal, setActiveInsightModal] = useState<InsightItem | null>(null);

  const categories = [
    { id: 'all', label: 'Todos os Insights' },
    { id: 'automacao', label: 'Automação WhatsApp & Telegram' },
    { id: 'conversao', label: 'Websites & Performance' },
    { id: 'instagram', label: 'Estratégia para Instagram' },
    { id: 'projeto', label: 'Projetos & Portais' },
    { id: 'dados', label: 'Análise de Dados & BI' },
  ];

  const fetchInsights = async (category: string) => {
    setLoading(true);
    try {
      const url = category === 'all' ? '/api/insights' : `/api/insights?category=${category}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setInsights(data.insights || []);
      } else {
        throw new Error('Falha ao carregar insights');
      }
    } catch (err) {
      console.error('Erro ao carregar insights:', err);
      // Fallback local insights if server issue
      setInsights([
        {
          id: '1',
          category: 'automacao',
          categoryLabel: 'Automação WhatsApp & Telegram',
          title: 'Como responder leads em menos de 10 segundos no WhatsApp',
          summary: 'Integrando formulários web diretamente com Webhooks da API do WhatsApp, reduzimos o tempo de resposta a zero e aumentamos a taxa de agendamento em até 40%.',
          readTime: '2 min de leitura',
          date: 'Recente',
          author: 'Luciano Tavares Silva',
          tags: ['WhatsApp Bot', 'Webhooks', 'Automação'],
          keyTakeaway: 'Leads atendidos nos primeiros 5 minutos possuem 9x mais chances de converter do que os atendidos após 30 minutos.',
          linkUrl: '#automacoes'
        },
        {
          id: '2',
          category: 'conversao',
          categoryLabel: 'Websites & Performance',
          title: 'O impacto de uma Landing Page com carregamento < 1s nas vendas',
          summary: 'Sites lentos em conexões móveis perdem até 30% do tráfego antes mesmo da página abrir. Arquiteturas com React e Vite entregam carregamento instantâneo.',
          readTime: '3 min de leitura',
          date: 'Recente',
          author: 'Luciano Tavares Silva',
          tags: ['React', 'Performance', 'SEO'],
          keyTakeaway: 'Performance técnica é uma estratégia direta de vendas, não apenas um capricho técnico.',
          linkUrl: '#servicos'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights(selectedCategory);
  }, [selectedCategory]);

  const handleCopyInsight = (item: InsightItem) => {
    const textToCopy = `💡 Insight de Luciano Tavares Silva:\n"${item.title}"\n\n${item.summary}\n\n👉 Sacada Chave: ${item.keyTakeaway}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleDiscussInsight = (item: InsightItem) => {
    const msg = `Olá Luciano! Li o seu insight sobre *"${item.title}"* no seu site.\n\n"${item.keyTakeaway}"\n\nGostaria de entender como podemos aplicar essa mesma ideia de ${item.categoryLabel} no meu negócio!`;
    onOpenWhatsAppWithMessage(msg);
  };

  const getCategoryBadgeStyle = (category: string) => {
    switch (category) {
      case 'automacao':
        return 'bg-paper-2 text-ink-2 border-[var(--color-hairline)]';
      case 'conversao':
        return 'bg-paper-2 text-ink-2 border-[var(--color-hairline)]';
      case 'instagram':
        return 'bg-paper-2 text-ink-2 border-[var(--color-hairline)]';
      case 'projeto':
        return 'bg-paper-2 text-ink-2 border-[var(--color-hairline)]';
      case 'dados':
        return 'bg-paper-2 text-ink-2 border-[var(--color-hairline)]';
      default:
        return 'bg-card text-muted border-[var(--color-hairline)]';
    }
  };

  return (
    <section id="insights" className="py-16 sm:py-20 band-veil relative border-t border-[var(--color-hairline)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em]" style={{ ...MONO, color: ACCENT }}>
            FIG. 02 · Insights
          </p>
          <p className="mt-2 text-[11px] uppercase tracking-[0.18em]" style={{ ...MONO, color: MUTED }}>
            Dicas & Atualizações por Luciano Tavares Silva
          </p>

          <h2 className="mt-6 text-[28px] leading-[1.1] font-bold text-ink sm:text-[36px]" style={DISPLAY}>
            Insights Práticos de Tecnologia & Conversão
          </h2>
          <p className="mt-4 max-w-[68ch] text-[14px] leading-[1.65]" style={{ color: INK_2 }}>
            Conhecimento aplicado sobre automações de WhatsApp/Telegram, otimização de websites, estratégias para Instagram e gestão dos portais soscuidadores.com e focoemdados.com.br.
          </p>
        </div>

        {/* Category Pills Filter */}
        <div className="flex flex-wrap items-center gap-2 mb-10 border-t border-[var(--color-hairline)] pt-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 rounded-none text-[11px] font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer border ${
                selectedCategory === cat.id
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-card text-muted border-[var(--color-hairline)] hover:text-ink hover:border-[var(--color-accent)]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Loading Skeleton or Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="rounded-none p-6 space-y-4 bg-card paper-hairline animate-pulse">
                <div className="h-3 bg-paper-2 w-1/3"></div>
                <div className="h-5 bg-paper-2 w-3/4"></div>
                <div className="h-16 bg-paper-2"></div>
                <div className="h-10 bg-paper-2"></div>
              </div>
            ))}
          </div>
        ) : insights.length === 0 ? (
          <div className="text-center py-12 rounded-none bg-card paper-hairline max-w-lg mx-auto">
            <p className="text-[13px]" style={{ color: MUTED }}>Nenhum insight encontrado para esta categoria.</p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="mt-3 text-[11px] uppercase tracking-[0.16em] underline font-mono cursor-pointer"
              style={{ color: ACCENT }}
            >
              Ver todos os insights
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {insights.map((item) => (
              <div
                key={item.id}
                className="rounded-none p-6 flex flex-col justify-between space-y-5 bg-card border border-[var(--color-hairline)] hover:border-[var(--color-accent)] transition-colors relative group"
              >
                <div className="space-y-3">
                  {/* Category Badge & Meta */}
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--color-hairline)] pb-3">
                    <span className={`text-[10px] font-mono px-2.5 py-1 rounded-none border uppercase tracking-[0.14em] ${getCategoryBadgeStyle(item.category)}`}>
                      {item.categoryLabel}
                    </span>
                    <span className="text-[10px] font-mono flex items-center gap-1" style={{ color: MUTED }}>
                      <Clock className="w-3 h-3" />
                      {item.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-[15px] sm:text-base font-bold group-hover:text-accent transition-colors leading-snug text-ink" style={DISPLAY}>
                    {item.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-[13px] leading-[1.65]" style={{ color: INK_2 }}>
                    {item.summary}
                  </p>

                  {/* Key Takeaway Box */}
                  <div className="p-4 rounded-none bg-paper-2 border-l-2 border-[var(--color-accent)] text-xs leading-[1.65] space-y-1">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: MUTED }}>
                      <Sparkles className="w-3 h-3" />
                      <span>Sacada Prática:</span>
                    </div>
                    <p className="italic text-[12px] font-medium" style={{ color: INK }}>
                      "{item.keyTakeaway}"
                    </p>
                  </div>
                </div>

                {/* Bottom Actions Row */}
                <div className="pt-3 border-t border-[var(--color-hairline)] space-y-3">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-[9px] font-mono px-2 py-1 rounded-none bg-card text-muted border border-[var(--color-hairline)]">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    {/* Copy Button */}
                    <button
                      onClick={() => handleCopyInsight(item)}
                      className="p-2.5 rounded-none bg-card hover:bg-paper-2 border border-[var(--color-hairline)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
                      style={{ color: MUTED }}
                      title="Copiar resumo e sacada"
                    >
                      {copiedId === item.id ? (
                        <Check className="w-4 h-4" style={{ color: ACCENT }} />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>

                    {/* Discuss on WhatsApp Button */}
                    <button
                      onClick={() => handleDiscussInsight(item)}
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 rounded-none text-[11px] font-mono uppercase tracking-[0.16em] bg-ink text-paper hover:bg-accent transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Aplicar no Meu Negócio</span>
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Footer Callout */}
        <div className="mt-12 p-6 rounded-none bg-card paper-hairline flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-ink flex items-center justify-center sm:justify-start gap-2" style={DISPLAY}>
              <BookOpen className="w-4 h-4" style={{ color: MUTED }} />
              <span>Precisa de uma solução sob medida para seu projeto?</span>
            </h4>
            <p className="text-[13px] leading-[1.65]" style={{ color: MUTED }}>
              Converse diretamente com Luciano Tavares Silva para alinhar arquitetura, prazos e orçamento.
            </p>
          </div>
          <button
            onClick={() => onOpenWhatsAppWithMessage('Olá Luciano! Gostaria de uma consultoria rápida para implementar automações e melhorar meu website.')}
            className="btn-ink min-h-[44px] inline-flex items-center gap-2 cursor-pointer shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Chamar no WhatsApp</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
};
