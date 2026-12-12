import React, { useState } from 'react';
import { DiagnosticResult } from '../types';
import { 
  Bot, 
  Loader2, 
  AlertTriangle, 
  Check, 
  ArrowRight, 
  Zap, 
  MessageSquare 
} from 'lucide-react';

const INK = 'var(--color-ink)';
const INK_2 = 'var(--color-ink-2)';
const ACCENT = 'var(--color-accent)';
const PAPER = 'var(--color-paper)';
const PAPER_2 = 'var(--color-paper-2)';
const CARD = 'var(--color-card)';
const RULE = 'var(--color-rule)';
const HAIR = 'var(--color-hairline)';
const MUTED = 'var(--color-muted)';

const MONO = { fontFamily: '"Geist Mono", "JetBrains Mono", monospace' };
const DISPLAY = { fontFamily: '"Archivo", "Plus Jakarta Sans", sans-serif' };

function wire(style: React.CSSProperties = {}): React.CSSProperties {
  return { borderColor: RULE, borderStyle: 'solid', ...style };
}

const cardStyle: React.CSSProperties = {
  border: `1px solid ${HAIR}`,
  borderRadius: 0,
  backgroundColor: CARD,
};

const fieldClass =
  'w-full rounded-none border border-[var(--color-hairline)] bg-[var(--color-card)] px-4 py-3 text-[13px] text-[var(--color-ink)] placeholder-[var(--color-muted)] focus:border-[var(--color-accent)] focus:outline-none';

const labelClass = 'block text-[10px] uppercase tracking-[0.16em]';

interface AiDiagnosticProps {
  onOpenWhatsAppWithMessage: (msg: string) => void;
}

export const AiDiagnostic: React.FC<AiDiagnosticProps> = ({ onOpenWhatsAppWithMessage }) => {
  const [formData, setFormData] = useState({
    storeName: '',
    storePlatform: 'Shopify',
    monthlyOrders: '200 - 500 pedidos/mês',
    currentChallenges: '',
    goals: 'Automatizar tarefas repetitivas e aumentar taxa de conversão'
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.storeName || !formData.currentChallenges) {
      setErrorMsg('Por favor preencha o nome da loja e o principal desafio.');
      return;
    }

    setErrorMsg(null);
    setLoading(true);

    try {
      const response = await fetch('/api/diagnostic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Falha ao processar diagnóstico.');
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg('Erro ao conectar ao serviço de diagnóstico. Tente novamente ou chame no WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  const handleDiscussOnWhatsApp = () => {
    if (!result) return;
    const msg = `Olá Luciano! Gerou o Diagnóstico IA no seu site para a *${formData.storeName}*.\n\n*Resumo:* ${result.executiveSummary}\n*ROI Estimado:* ~${result.estimatedRoi.hoursSavedPerMonth}h economizadas/mês.\n\nGostaria de agendar alguns minutos para apresentarmos a solução exata!`;
    onOpenWhatsAppWithMessage(msg);
  };

  return (
    <section
      id="diagnostico"
      className="relative py-16 sm:py-20"
      style={{ ...wire({ borderWidth: 0, borderTopWidth: 1 }), backgroundColor: 'transparent', color: INK }}
    >
      <div className="mx-auto max-w-[1280px] px-6">

        {/* Cabeçalho editorial */}
        <div
          className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end lg:gap-10"
          style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
        >
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
              <Bot className="h-3.5 w-3.5" />
              <span>Diagnóstico com IA Gemini</span>
            </p>
            <h2 className="mt-5 text-[30px] leading-[1.08] font-bold sm:text-[40px]" style={{ ...DISPLAY, letterSpacing: '-0.02em' }}>
              Análise Rápida de Gargalos & Plano de Ação Técnico
            </h2>
          </div>
          <p className="max-w-[54ch] text-[13px] leading-[1.65] lg:col-span-5" style={{ ...DISPLAY, color: MUTED }}>
            Informe os dados da sua loja para que a inteligência artificial analise seus processos e recomende a arquitetura ideal de automação.
          </p>
        </div>

        {/* Formulário e resultado */}
        <div className="mx-auto max-w-[900px] pt-10">

          {!result ? (
            <div style={cardStyle} className="p-6 sm:p-9">
              <form onSubmit={handleSubmit} className="space-y-6">

                {errorMsg && (
                  <div
                    className="px-4 py-3 text-[12px] leading-[1.6]"
                    style={{ ...wire({ borderWidth: 0, borderLeftWidth: 2, borderColor: ACCENT }), backgroundColor: PAPER_2, color: INK, ...MONO }}
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Nome da loja */}
                  <div className="space-y-2">
                    <label className={labelClass} style={{ ...MONO, color: MUTED }}>
                      Nome da Loja / Empresa <span style={{ color: ACCENT }}>*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: MinhaLoja.com.br"
                      value={formData.storeName}
                      onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                      className={fieldClass}
                    />
                  </div>

                  {/* Plataforma */}
                  <div className="space-y-2">
                    <label className={labelClass} style={{ ...MONO, color: MUTED }}>
                      Plataforma Atual
                    </label>
                    <select
                      value={formData.storePlatform}
                      onChange={(e) => setFormData({ ...formData, storePlatform: e.target.value })}
                      className={fieldClass}
                    >
                      <option value="Shopify">Shopify</option>
                      <option value="Nuvemshop">Nuvemshop</option>
                      <option value="VTEX IO">VTEX IO</option>
                      <option value="WooCommerce">WooCommerce</option>
                      <option value="Outra / Custom">Outra / Loja Custom</option>
                    </select>
                  </div>
                </div>

                {/* Volume mensal */}
                <div className="space-y-2">
                  <label className={labelClass} style={{ ...MONO, color: MUTED }}>
                    Volume Médio de Pedidos Mensais
                  </label>
                  <select
                    value={formData.monthlyOrders}
                    onChange={(e) => setFormData({ ...formData, monthlyOrders: e.target.value })}
                    className={fieldClass}
                  >
                    <option value="Até 100 pedidos/mês">Até 100 pedidos/mês</option>
                    <option value="100 a 500 pedidos/mês">100 a 500 pedidos/mês</option>
                    <option value="500 a 2.000 pedidos/mês">500 a 2.000 pedidos/mês</option>
                    <option value="Mais de 2.000 pedidos/mês">Mais de 2.000 pedidos/mês</option>
                  </select>
                </div>

                {/* Gargalo principal */}
                <div className="space-y-2">
                  <label className={labelClass} style={{ ...MONO, color: MUTED }}>
                    Qual é o seu principal problema / gargalo hoje? <span style={{ color: ACCENT }}>*</span>
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Ex: Perto muito tempo digitando código de rastreio e notas no ERP. Suporte no WhatsApp fica sobrecarregado com perguntas de onde está o pedido."
                    value={formData.currentChallenges}
                    onChange={(e) => setFormData({ ...formData, currentChallenges: e.target.value })}
                    className={fieldClass}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 px-6 py-4 text-[11px] uppercase tracking-[0.16em] disabled:cursor-not-allowed disabled:opacity-45"
                  style={{ ...MONO, backgroundColor: INK, color: PAPER, borderRadius: 0 }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Analisando Arquitetura com IA...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="h-4 w-4" />
                      <span>Gerar Diagnóstico Técnico Gratuitamente</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            /* Ficha do diagnóstico */
            <div style={cardStyle}>

              {/* Cabeçalho do resultado */}
              <div
                className="flex flex-col gap-4 px-6 py-7 sm:flex-row sm:items-start sm:justify-between sm:px-9"
                style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: ACCENT }}>
                    Diagnóstico IA Concluído
                  </span>
                  <h3 className="mt-3 text-[20px] leading-snug font-bold sm:text-[24px]" style={{ ...DISPLAY, letterSpacing: '-0.02em' }}>
                    {result.summary}
                  </h3>
                </div>
                <button
                  onClick={() => setResult(null)}
                  className="cursor-pointer self-start text-[10px] uppercase tracking-[0.16em] underline hover:no-underline"
                  style={{ ...MONO, color: MUTED }}
                >
                  ← Refazer Análise
                </button>
              </div>

              {/* Resumo executivo */}
              <div
                className="px-6 py-7 sm:px-9"
                style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
              >
                <p className="text-[14px] leading-[1.7]" style={{ ...DISPLAY, color: INK_2 }}>
                  {result.executiveSummary}
                </p>
              </div>

              {/* Gargalos mapeados */}
              {result.bottlenecks && result.bottlenecks.length > 0 && (
                <div
                  className="px-6 py-7 sm:px-9"
                  style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
                >
                  <h4 className="text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                    Gargalos Mapeados:
                  </h4>
                  <div className="mt-5 grid grid-cols-1 gap-px md:grid-cols-3" style={{ backgroundColor: RULE }}>
                    {result.bottlenecks.map((bot, idx) => (
                      <div key={idx} className="space-y-2 p-5" style={{ backgroundColor: CARD, borderRadius: 0 }}>
                        <div className="flex items-start gap-2 text-[13px] font-bold" style={{ ...DISPLAY, color: INK }}>
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: INK }} />
                          <span>{bot.title}</span>
                        </div>
                        <p className="text-[12px] leading-[1.65]" style={{ ...DISPLAY, color: MUTED }}>
                          {bot.description}
                        </p>
                        <div className="pt-1 text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: INK_2 }}>
                          Impacto: {bot.impact}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Arquitetura recomendada */}
              <div
                className="px-6 py-7 sm:px-9"
                style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
              >
                <h4 className="text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                  Arquitetura de Solução Recomendada:
                </h4>
                <div className="mt-2">
                  {result.recommendedArchitecture.map((arch, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 py-3.5 text-[13px] leading-[1.65]"
                      style={{ ...DISPLAY, ...wire({ borderWidth: 0, borderBottomWidth: 1 }), color: INK_2 }}
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: INK }} />
                      <span>{arch}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Painel de ROI — tabela de especificação */}
              <div className="grid grid-cols-1 gap-px sm:grid-cols-3" style={{ backgroundColor: RULE }}>
                {[
                  { label: 'Economia Estimada', value: `~${result.estimatedRoi.hoursSavedPerMonth}h / mês` },
                  { label: 'Potencial Aumento Receita', value: result.estimatedRoi.revenueBoostPercentage },
                  { label: 'Retorno do Investimento', value: result.estimatedRoi.paybackTime },
                ].map((cell) => (
                  <div key={cell.label} className="px-6 py-6" style={{ backgroundColor: PAPER_2, borderRadius: 0 }}>
                    <div className="text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                      {cell.label}
                    </div>
                    <div className="mt-2 text-[18px] font-bold sm:text-[20px]" style={{ ...MONO, color: INK }}>
                      {cell.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chamada para ação */}
              <div
                className="flex flex-col items-stretch justify-between gap-4 px-6 py-7 sm:flex-row sm:items-center sm:px-9"
                style={wire({ borderWidth: 0, borderTopWidth: 1 })}
              >
                <span className="max-w-[38ch] text-[12px] leading-[1.6]" style={{ ...DISPLAY, color: MUTED }}>
                  Apresentação completa de 15 minutos via Google Meet ou WhatsApp.
                </span>
                <button
                  onClick={handleDiscussOnWhatsApp}
                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 px-6 py-3.5 text-[11px] uppercase tracking-[0.16em] sm:w-auto"
                  style={{ ...MONO, ...wire({ borderWidth: 1, borderColor: INK }), backgroundColor: INK, color: PAPER, borderRadius: 0 }}
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Discutir Plano no WhatsApp com Luciano</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
