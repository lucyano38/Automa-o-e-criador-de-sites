import React, { useState } from 'react';
import { 
  Calculator, 
  Check, 
  Clock, 
  TrendingUp, 
  ArrowRight, 
  MessageSquare,
  Zap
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

const stepLabel = 'block text-[10px] uppercase tracking-[0.16em]';

interface RoiCalculatorProps {
  onOpenWhatsAppWithMessage: (msg: string) => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onOpenWhatsAppWithMessage }) => {
  const [projectType, setProjectType] = useState<string>('landing-page');
  const [needWhatsappBot, setNeedWhatsappBot] = useState<boolean>(true);
  const [needTelegramBot, setNeedTelegramBot] = useState<boolean>(true);
  const [needInstagramPosts, setNeedInstagramPosts] = useState<boolean>(true);
  const [needDataDashboard, setNeedDataDashboard] = useState<boolean>(false);
  const [needSystemIntegration, setNeedSystemIntegration] = useState<boolean>(true);
  const [monthlyLeads, setMonthlyLeads] = useState<number>(300);

  // Calculate pricing & time estimates dynamically based on selections
  const computeEstimates = () => {
    let basePrice = 1200; // Base landing page / site project
    let hoursSaved = 10;
    let days = 5;

    if (projectType === 'website-full') {
      basePrice += 1500;
      days += 5;
    } else if (projectType === 'platform-custom') {
      basePrice += 3200;
      days += 10;
    }

    if (needWhatsappBot) {
      basePrice += 900;
      hoursSaved += 25;
      days += 3;
    }
    if (needTelegramBot) {
      basePrice += 700;
      hoursSaved += 20;
      days += 2;
    }
    if (needInstagramPosts) {
      basePrice += 800; // Package of posts
      days += 3;
    }
    if (needDataDashboard) {
      basePrice += 1200;
      hoursSaved += 15;
      days += 4;
    }
    if (needSystemIntegration) {
      basePrice += 850;
      hoursSaved += 20;
      days += 3;
    }

    // Scale hours saved with lead volume
    const volumeMultiplier = monthlyLeads > 1000 ? 1.8 : monthlyLeads > 300 ? 1.2 : 0.8;
    const finalHoursSaved = Math.round(hoursSaved * volumeMultiplier);

    const minPrice = Math.round(basePrice * 0.9);
    const maxPrice = Math.round(basePrice * 1.2);

    return {
      minPrice,
      maxPrice,
      days: Math.round(days),
      hoursSaved: finalHoursSaved,
      projectedConversionBoost: '30% a 50%'
    };
  };

  const estimates = computeEstimates();

  const handleSendToWhatsApp = () => {
    const selectedFeatures = [];
    if (needWhatsappBot) selectedFeatures.push('Bot WhatsApp');
    if (needTelegramBot) selectedFeatures.push('Bot Telegram');
    if (needInstagramPosts) selectedFeatures.push('Artes Instagram');
    if (needDataDashboard) selectedFeatures.push('Dashboard de Dados');
    if (needSystemIntegration) selectedFeatures.push('Automação de Formulários');

    const msg = `Olá Luciano! Fiz uma simulação de projeto no seu site:\n- *Tipo de Projeto:* ${projectType}\n- *Volume de Contatos:* ~${monthlyLeads}/mês\n- *Módulos Selecionados:* ${selectedFeatures.join(', ')}\n- *Estimativa Calculada:* R$ ${estimates.minPrice.toLocaleString('pt-BR')} a R$ ${estimates.maxPrice.toLocaleString('pt-BR')}\nGostaria de alinhar os detalhes desse projeto!`;
    onOpenWhatsAppWithMessage(msg);
  };

  return (
    <section
      id="calculadora"
      className="relative py-16 sm:py-20"
      style={{ ...wire({ borderWidth: 0, borderTopWidth: 1, borderBottomWidth: 1 }), backgroundColor: PAPER_2, color: INK }}
    >
      <div className="mx-auto max-w-[1280px] px-6">

        {/* Cabeçalho da seção */}
        <div
          className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end lg:gap-10"
          style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
        >
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
              <Calculator className="h-3.5 w-3.5" />
              <span>Simulador de Projetos & Prazos</span>
            </p>
            <h2 className="mt-5 text-[30px] leading-[1.08] font-bold sm:text-[40px]" style={{ ...DISPLAY, letterSpacing: '-0.02em' }}>
              Monte Seu Projeto com Luciano
            </h2>
          </div>
          <p className="max-w-[54ch] text-[13px] leading-[1.65] lg:col-span-5" style={{ ...DISPLAY, color: MUTED }}>
            Selecione os módulos de Website, Automação WhatsApp/Telegram, Postagens do Instagram e Dados para estimar investimento e tempo de entrega.
          </p>
        </div>

        {/* Corpo da calculadora */}
        <div className="grid grid-cols-1 items-start gap-8 pt-10 lg:grid-cols-12 lg:gap-10">

          {/* Seleção de opções */}
          <div className="lg:col-span-7" style={cardStyle}>

            {/* 1. Projeto base */}
            <div className="px-6 py-7 sm:px-8" style={wire({ borderWidth: 0, borderBottomWidth: 1 })}>
              <label className={stepLabel} style={{ ...MONO, color: MUTED }}>
                <span style={{ color: INK }}>01</span> · Tipo de Projeto Principal
              </label>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  { id: 'landing-page', label: 'Landing Page de Vendas' },
                  { id: 'website-full', label: 'Website Institucional' },
                  { id: 'platform-custom', label: 'Portal / Plataforma Custom' }
                ].map((item) => {
                  const picked = projectType === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setProjectType(item.id)}
                      className="min-h-[52px] cursor-pointer px-4 py-3 text-left text-[12px] font-bold leading-snug transition-colors"
                      style={{
                        ...DISPLAY,
                        ...wire({ borderWidth: 1, borderColor: picked ? INK : RULE }),
                        borderRadius: 0,
                        backgroundColor: picked ? INK : CARD,
                        color: picked ? PAPER : INK_2,
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Volume */}
            <div className="px-6 py-7 sm:px-8" style={wire({ borderWidth: 0, borderBottomWidth: 1 })}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className={stepLabel} style={{ ...MONO, color: MUTED }}>
                  <span style={{ color: INK }}>02</span> · Volume de Leads ou Contatos Estimados / Mês
                </label>
                <span
                  className="px-3 py-1.5 text-[11px] uppercase tracking-[0.16em]"
                  style={{ ...MONO, ...wire({ borderWidth: 1 }), backgroundColor: PAPER, color: INK, borderRadius: 0 }}
                >
                  ~{monthlyLeads} contatos/mês
                </span>
              </div>
              <input
                aria-label="Contatos captados por mês"
                type="range"
                min="50"
                max="3000"
                step="50"
                value={monthlyLeads}
                onChange={(e) => setMonthlyLeads(parseInt(e.target.value))}
                className="mt-5 w-full cursor-pointer"
                style={{ accentColor: INK }}
              />
              <div className="mt-2 flex justify-between gap-2 text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                <span>Iniciante (&lt;100)</span>
                <span className="hidden sm:inline">Médio (500)</span>
                <span>Alto Volume (3.000+)</span>
              </div>
            </div>

            {/* 3. Módulos */}
            <div className="px-6 py-7 sm:px-8">
              <label className={stepLabel} style={{ ...MONO, color: MUTED }}>
                <span style={{ color: INK }}>03</span> · Adicionar Módulos de Automação & Design
              </label>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">

                {/* Bot de WhatsApp */}
                <label
                  className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                    needWhatsappBot ? 'border-[var(--color-ink)] bg-[var(--color-paper-2)]' : 'border-[var(--color-hairline)] bg-[var(--color-card)] hover:border-[var(--color-accent)]'
                  } rounded-none`}
                >
                  <input
                    type="checkbox"
                    checked={needWhatsappBot}
                    onChange={(e) => setNeedWhatsappBot(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded-none accent-[var(--color-ink)]"
                  />
                  <span>
                    <span className="block text-[13px] font-bold" style={{ ...DISPLAY, color: INK }}>
                      Bot & Respostas no WhatsApp
                    </span>
                    <span className="mt-1 block text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                      Atendimento 24/7 e triagem de leads
                    </span>
                  </span>
                </label>

                {/* Bot de Telegram */}
                <label
                  className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                    needTelegramBot ? 'border-[var(--color-ink)] bg-[var(--color-paper-2)]' : 'border-[var(--color-hairline)] bg-[var(--color-card)] hover:border-[var(--color-accent)]'
                  } rounded-none`}
                >
                  <input
                    type="checkbox"
                    checked={needTelegramBot}
                    onChange={(e) => setNeedTelegramBot(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded-none accent-[var(--color-ink)]"
                  />
                  <span>
                    <span className="block text-[13px] font-bold" style={{ ...DISPLAY, color: INK }}>
                      Notificações no Telegram
                    </span>
                    <span className="mt-1 block text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                      Alertas instantâneos para a equipe
                    </span>
                  </span>
                </label>

                {/* Posts de Instagram */}
                <label
                  className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                    needInstagramPosts ? 'border-[var(--color-ink)] bg-[var(--color-paper-2)]' : 'border-[var(--color-hairline)] bg-[var(--color-card)] hover:border-[var(--color-accent)]'
                  } rounded-none`}
                >
                  <input
                    type="checkbox"
                    checked={needInstagramPosts}
                    onChange={(e) => setNeedInstagramPosts(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded-none accent-[var(--color-ink)]"
                  />
                  <span>
                    <span className="block text-[13px] font-bold" style={{ ...DISPLAY, color: INK }}>
                      Design de Posts & Instagram
                    </span>
                    <span className="mt-1 block text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                      Carrosséis e artes profissionais
                    </span>
                  </span>
                </label>

                {/* Dashboard */}
                <label
                  className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                    needDataDashboard ? 'border-[var(--color-ink)] bg-[var(--color-paper-2)]' : 'border-[var(--color-hairline)] bg-[var(--color-card)] hover:border-[var(--color-accent)]'
                  } rounded-none`}
                >
                  <input
                    type="checkbox"
                    checked={needDataDashboard}
                    onChange={(e) => setNeedDataDashboard(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded-none accent-[var(--color-ink)]"
                  />
                  <span>
                    <span className="block text-[13px] font-bold" style={{ ...DISPLAY, color: INK }}>
                      Dashboard (Foco em Dados)
                    </span>
                    <span className="mt-1 block text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                      Painel de métricas em tempo real
                    </span>
                  </span>
                </label>

                {/* Integrações */}
                <label
                  className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors sm:col-span-2 ${
                    needSystemIntegration ? 'border-[var(--color-ink)] bg-[var(--color-paper-2)]' : 'border-[var(--color-hairline)] bg-[var(--color-card)] hover:border-[var(--color-accent)]'
                  } rounded-none`}
                >
                  <input
                    type="checkbox"
                    checked={needSystemIntegration}
                    onChange={(e) => setNeedSystemIntegration(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded-none accent-[var(--color-ink)]"
                  />
                  <span>
                    <span className="block text-[13px] font-bold" style={{ ...DISPLAY, color: INK }}>
                      Integração de Formulários & Planilhas
                    </span>
                    <span className="mt-1 block text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                      Sincronização automática de dados capturados
                    </span>
                  </span>
                </label>

              </div>
            </div>

          </div>

          {/* Resultado da estimativa */}
          <div className="lg:col-span-5" style={cardStyle}>

            <div className="px-6 py-6 sm:px-7" style={wire({ borderWidth: 0, borderBottomWidth: 1 })}>
              <span className="text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                Estimativa Rápida
              </span>
              <h3 className="mt-2 text-[18px] font-bold" style={{ ...DISPLAY, letterSpacing: '-0.01em' }}>
                Investimento & Prazos
              </h3>
            </div>

            {/* Caixa de preço */}
            <div
              className="space-y-2 px-6 py-6 sm:px-7"
              style={{ ...wire({ borderWidth: 0, borderBottomWidth: 1, borderLeftWidth: 2, borderColor: ACCENT }) }}
            >
              <span className="text-[10px] uppercase tracking-[0.16em]" style={{ ...MONO, color: MUTED }}>
                Investimento Estimado:
              </span>
              <div className="text-[24px] leading-tight font-bold sm:text-[28px]" style={{ ...MONO, color: INK }}>
                R$ {estimates.minPrice.toLocaleString('pt-BR')} ~ R$ {estimates.maxPrice.toLocaleString('pt-BR')}
              </div>
              <p className="pt-1 text-[11px] leading-[1.6]" style={{ ...DISPLAY, color: MUTED }}>
                *Valores negociáveis e customizáveis de acordo com a urgência do seu projeto.
              </p>
            </div>

            {/* Linhas de especificação */}
            <div className="px-6 sm:px-7">
              <div
                className="flex items-center justify-between gap-4 py-4"
                style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
              >
                <span className="flex items-center gap-2.5 text-[12px]" style={{ ...DISPLAY, color: MUTED }}>
                  <Clock className="h-4 w-4" style={{ color: INK }} />
                  <span>Prazo de Entrega Estimado:</span>
                </span>
                <span className="text-[12px] font-bold" style={{ ...MONO, color: INK }}>~{estimates.days} dias úteis</span>
              </div>

              <div
                className="flex items-center justify-between gap-4 py-4"
                style={wire({ borderWidth: 0, borderBottomWidth: 1 })}
              >
                <span className="flex items-center gap-2.5 text-[12px]" style={{ ...DISPLAY, color: MUTED }}>
                  <Zap className="h-4 w-4" style={{ color: INK }} />
                  <span>Tempo Economizado:</span>
                </span>
                <span className="text-[12px] font-bold" style={{ ...MONO, color: INK }}>~{estimates.hoursSaved}h / mês</span>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <span className="flex items-center gap-2.5 text-[12px]" style={{ ...DISPLAY, color: MUTED }}>
                  <TrendingUp className="h-4 w-4" style={{ color: INK }} />
                  <span>Aumento de Conversão Estimado:</span>
                </span>
                <span className="text-[12px] font-bold" style={{ ...MONO, color: INK }}>{estimates.projectedConversionBoost}</span>
              </div>
            </div>

            {/* Ação */}
            <div className="space-y-3 px-6 py-6 sm:px-7" style={{ ...wire({ borderWidth: 0, borderTopWidth: 1 }), backgroundColor: PAPER }}>
              <button
                onClick={handleSendToWhatsApp}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 px-6 py-4 text-[11px] uppercase tracking-[0.16em]"
                style={{ ...MONO, backgroundColor: INK, color: PAPER, borderRadius: 0 }}
              >
                <MessageSquare className="h-4 w-4" />
                <span>Enviar Proposta para Luciano no WhatsApp</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="flex items-center justify-center gap-1.5 text-center text-[11px]" style={{ ...DISPLAY, color: MUTED }}>
                <Check className="h-3.5 w-3.5 shrink-0" style={{ color: INK }} />
                <span>Atendimento direto com o Luciano (sem intermediários).</span>
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
