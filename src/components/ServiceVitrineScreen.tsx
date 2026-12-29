import React, { useState } from 'react';
import {
  UploadCloud,
  FileSpreadsheet,
  MessageCircle,
  Mail,
  Check,
  ArrowDown,
  ExternalLink,
} from 'lucide-react';
import { LineMaskTitle, Reveal, ScrambleText, Spotlight, StaggerGroup, StaggerItem } from '../motion';

interface ServiceVitrineScreenProps {
  onOpenWhatsAppWithMessage?: (customMessage?: string) => void;
  onNavigate?: (path: string) => void;
}

const WHATSAPP_DISPLAY = '(11) 99441-1307';
const SUPPORT_EMAIL = 'atendimento@focoemdados.com.br';
const FREE_ROW_LIMIT = 100;
const PRO_PRICE_CENTS = 2990;

const INK = 'var(--color-ink)';
const ACCENT = 'var(--color-accent)';
const PAPER = 'var(--color-paper)';
const RULE = 'var(--color-rule)';
const MUTED = 'var(--color-muted)';

const MONO = { fontFamily: '"Geist Mono", "JetBrains Mono", monospace' };
const DISPLAY = { fontFamily: '"Archivo", "Plus Jakarta Sans", sans-serif' };

const BI_STEPS: Array<{ step: string; spec: string }> = [
  { step: 'Leitura de colunas e tipos', spec: 'Automática no navegador' },
  { step: 'Geração de gráficos e filtros', spec: 'Filtros cruzados e tabelas' },
  { step: 'Exportação e compartilhamento', spec: 'PDF · CSV · Link' },
];

const FRONTS: Array<{ index: string; title: string; meta: string; anchor: string }> = [
  { index: '01', title: 'Motor de BI por Planilha', meta: 'GRÁTIS / PRO / SOB MEDIDA', anchor: '#planos-bi' },
  { index: '02', title: 'MicroSaaS Sob Medida', meta: '15 A 25 DIAS ÚTEIS', anchor: '#vitrine-servicos' },
  { index: '03', title: 'Websites e Lojas Virtuais', meta: '10 A 15 DIAS ÚTEIS', anchor: '#vitrine-servicos' },
  { index: '04', title: 'Prospecção B2B 24/7', meta: '5 A 7 DIAS ÚTEIS', anchor: '#vitrine-servicos' },
];

const PLANS: Array<{
  code: string;
  tag: string;
  price: string;
  period: string;
  summary: string;
  features: string[];
  cta: string;
  message: string;
  highlight?: boolean;
  subscribe?: boolean;
}> = [
  {
    code: 'GRÁTIS',
    tag: 'SEM CARTÃO',
    price: 'R$ 0',
    period: '/ para sempre',
    summary: 'Valide suas planilhas diretamente no navegador antes de contratar qualquer plano.',
    features: [
      `Até ${FREE_ROW_LIMIT} linhas por planilha`,
      'Relatórios e gráficos básicos',
      'Upload .xlsx e .csv sem cartão',
    ],
    cta: 'Testar grátis',
    message:
      'Olá Luciano! Quero testar o motor de BI grátis com uma planilha de até 100 linhas.',
  },
  {
    code: 'PRO',
    tag: 'STRIPE / PIX',
    price: 'R$ 29,90',
    period: '/ mês',
    summary: 'Uso completo para análise diária de vendas, financeiro e estoque sem limite de linhas.',
    features: [
      'Planilhas ilimitadas (.xlsx e .csv)',
      'Filtros cruzados e todos os gráficos',
      'Exportação completa e cobrança recorrente via Stripe em até 12x ou PIX',
    ],
    cta: 'Assinar PRO · R$ 29,90/mês',
    message: 'Olá Luciano! Quero assinar o plano PRO do motor de BI por planilha (R$ 29,90/mês).',
    highlight: true,
    subscribe: true,
  },
  {
    code: 'SOB MEDIDA',
    tag: 'DEDICADO',
    price: 'Sob consulta',
    period: '',
    summary: 'Arquitetura dedicada conectada diretamente ao seu banco de dados, ERP e mensageria.',
    features: [
      'Integração com ERP e planilhas em nuvem',
      'Alertas automáticos no WhatsApp',
      'Painel dedicado e orçamento pelo WhatsApp',
    ],
    cta: 'Orçamento pelo WhatsApp',
    message:
      'Olá Luciano! Preciso de um painel de BI sob medida integrado ao meu ERP/banco de dados.',
  },
];

const SERVICES: Array<{
  index: string;
  code: string;
  deadline: string;
  title: string;
  description: string;
  specs: Array<{ label: string; value: string }>;
  message: string;
  checkout?: { serviceId: string; priceInCents: number; cta: string };
}> = [
  {
    index: '01',
    code: 'MICROSAAS',
    deadline: '15 A 25 DIAS ÚTEIS',
    title: 'MicroSaaS sob medida',
    description:
      'Sistemas web multi-usuário com login seguro, painel administrativo, cobrança recorrente via Stripe ou PIX e relatórios integrados.',
    specs: [
      { label: 'Autenticação e planos', value: 'Incluso' },
      { label: 'Checkout Stripe 12x / PIX', value: 'Incluso' },
      { label: 'Prazo de entrega', value: '15 a 25 dias úteis' },
    ],
    message:
      'Olá Luciano! Quero um orçamento de MicroSaaS sob medida (sistema web multi-usuário com assinaturas).',
  },
  {
    index: '02',
    code: 'COMPRAS & ESTOQUE',
    deadline: 'PRONTO PARA IMPLANTAR',
    title: 'Sistema de Compras e Controle de Estoque',
    description:
      'Sistema pronto para pequeno empresário controlar compras e estoque pelo celular ou computador, com login próprio de cada usuário, curva ABC (quais produtos concentram o dinheiro) e sugestão de reposição agrupada por fornecedor, já descontando pedidos em aberto e avisando o pedido mínimo. Teste por 30 dias por R$ 9,90.',
    specs: [
      { label: 'Teste de 30 dias', value: 'R$ 9,90' },
      { label: 'Curva ABC e alertas de estoque', value: 'Incluso' },
      { label: 'Reposição por fornecedor', value: 'Incluso' },
      { label: 'Login próprio (admin e operador)', value: 'Incluso' },
    ],
    message:
      'Olá Luciano! Quero testar o Sistema de Compras e Controle de Estoque por 30 dias por R$ 9,90 na minha empresa.',
    checkout: {
      serviceId: 'compras-estoque-teste',
      priceInCents: 990,
      cta: 'Testar 30 dias por R$ 9,90',
    },
  },
  {
    index: '03',
    code: 'WEBSITES & LOJAS',
    deadline: '10 A 15 DIAS ÚTEIS',
    title: 'Websites e Lojas Virtuais',
    description:
      'Sites institucionais, landing pages rápidas (< 1s) e lojas virtuais completas com catálogo responsivo, frete e checkout PIX/Stripe.',
    specs: [
      { label: 'SEO técnico e velocidade', value: '< 1 segundo' },
      { label: 'Checkout PIX e cartão', value: 'Stripe / PIX' },
      { label: 'Prazo de entrega', value: '10 a 15 dias úteis' },
    ],
    message:
      'Olá Luciano! Quero um orçamento de website ou loja virtual com checkout PIX/Stripe.',
  },
  {
    index: '04',
    code: 'PROSPECÇÃO B2B',
    deadline: '5 A 7 DIAS ÚTEIS',
    title: 'Prospecção B2B 24/7',
    description:
      'Extração segmentada de contatos empresariais com atendimento automático no WhatsApp em menos de 5 segundos e alertas no Telegram.',
    specs: [
      { label: 'Tempo de resposta do bot', value: '< 5 segundos' },
      { label: 'Alertas em tempo real', value: 'WhatsApp / Telegram' },
      { label: 'Prazo de entrega', value: '5 a 7 dias úteis' },
    ],
    message:
      'Olá Luciano! Quero ativar a prospecção B2B 24/7 com bot de WhatsApp e alertas no Telegram.',
  },
];

const PACKAGES: Array<{ solution: string; scope: string; deadline: string; price: string }> = [
  {
    solution: 'Motor de Prospecção B2B',
    scope: 'Extração segmentada + Bot WhatsApp 24h + Alertas Telegram',
    deadline: '5 a 7 dias úteis',
    price: 'R$ 590,00',
  },
  {
    solution: 'Loja Virtual Completa',
    scope: 'Catálogo responsivo + Checkout PIX/Stripe + Painel BI de pedidos',
    deadline: '10 a 15 dias úteis',
    price: 'Sob consulta',
  },
  {
    solution: 'MicroSaaS MVP',
    scope: 'Auth multi-tenant + Assinaturas Stripe + Dashboard e API',
    deadline: '15 a 25 dias úteis',
    price: 'Sob consulta',
  },
  {
    solution: 'Compras & Estoque',
    scope: 'Curva ABC + Reposição por fornecedor + Login próprio da equipe',
    deadline: 'Teste de 30 dias',
    price: 'R$ 9,90',
  },
  {
    solution: 'Combo Ecossistema',
    scope: 'Landing Page + Painel BI de Planilhas + Bot Prospecção WhatsApp',
    deadline: '10 dias úteis',
    price: 'R$ 1.190,00',
  },
];

const NAV_LINKS: Array<{ label: string; anchor: string }> = [
  { label: 'BI Planilhas', anchor: '#motor-de-bi' },
  { label: 'Planos', anchor: '#planos-bi' },
  { label: 'MicroSaaS', anchor: '#vitrine-servicos' },
  { label: 'Websites', anchor: '#vitrine-servicos' },
  { label: 'Prospecção', anchor: '#pacotes' },
  { label: 'Contato', anchor: '#contato' },
];

function hairline(style: React.CSSProperties = {}): React.CSSProperties {
  return { borderColor: RULE, borderStyle: 'solid', ...style };
}

export function ServiceVitrineScreen({
  onOpenWhatsAppWithMessage,
  onNavigate,
}: ServiceVitrineScreenProps) {
  const [pickedFile, setPickedFile] = useState<{ name: string; rows: number | null } | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [checkoutNote, setCheckoutNote] = useState<string | null>(null);
  const [isSubscribing, setIsSubscribing] = useState<boolean>(false);
  const [checkoutServiceId, setCheckoutServiceId] = useState<string | null>(null);

  const openWhatsApp = (message: string) => {
    if (onOpenWhatsAppWithMessage) {
      onOpenWhatsAppWithMessage(message);
      return;
    }
    window.open(`https://wa.me/5511994411307?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const inspectFile = (file: File) => {
    const name = file.name;
    const isText = /\.(csv|txt|tsv)$/i.test(name);
    setPickedFile({ name, rows: null });
    if (!isText) return;

    const reader = new FileReader();
    reader.onload = () => {
      const raw = typeof reader.result === 'string' ? reader.result : '';
      const rows = raw.split(/\r?\n/).filter((line) => line.trim().length > 0).length;
      setPickedFile({ name, rows: rows > 0 ? rows : null });
    };
    reader.onerror = () => setPickedFile({ name, rows: null });
    reader.readAsText(file);
  };

  const startProSubscription = async () => {
    setIsSubscribing(true);
    setCheckoutNote(null);
    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId: 'bi-pro-mensal',
          title: 'Motor de BI por Planilha — Plano PRO mensal',
          priceInCents: PRO_PRICE_CENTS,
          mode: 'subscription',
          interval: 'month',
        }),
      });
      const data = await res.json();
      if (data && data.url) {
        window.location.href = data.url;
        return;
      }
      setCheckoutNote(
        'Gateway Stripe ainda sem chave configurada neste ambiente. Confirme a assinatura pelo WhatsApp que eu envio o link de pagamento.',
      );
    } catch (err) {
      setCheckoutNote('Não foi possível abrir o checkout agora. Fale comigo pelo WhatsApp para concluir a assinatura.');
    } finally {
      setIsSubscribing(false);
    }
  };

  const startServiceCheckout = async (service: (typeof SERVICES)[number]) => {
    if (!service.checkout) return;
    setCheckoutServiceId(service.checkout.serviceId);
    setCheckoutNote(null);
    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId: service.checkout.serviceId,
          title: service.title,
          priceInCents: service.checkout.priceInCents,
          mode: 'payment',
        }),
      });
      const data = await res.json();
      if (data && data.url) {
        window.location.href = data.url;
        return;
      }
      setCheckoutNote(
        'Pagamento online ainda sem chave configurada neste ambiente. Fale comigo pelo WhatsApp que eu envio o link de pagamento do teste de R$ 9,90.',
      );
    } catch (err) {
      setCheckoutNote('Não foi possível abrir o checkout agora. Fale comigo pelo WhatsApp para ativar o teste de R$ 9,90.');
    } finally {
      setCheckoutServiceId(null);
    }
  };

  const withinFreeLimit = pickedFile && pickedFile.rows !== null && pickedFile.rows <= FREE_ROW_LIMIT;
  const aboveFreeLimit = pickedFile && pickedFile.rows !== null && pickedFile.rows > FREE_ROW_LIMIT;

  return (
    <div
      className="min-h-screen w-full"
      style={{ ...MONO, backgroundColor: 'transparent', color: INK }}
    >
      {/* ---- Barra superior ---- */}
      <header
        className="sticky top-0 z-40"
        style={{
          ...hairline({ borderWidth: 0, borderBottomWidth: 1 }),
          backgroundColor: 'rgba(11,14,15,0.86)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        }}
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-8 gap-y-3 px-6 py-4">
          <div className="flex items-baseline gap-3">
            <span className="text-[15px] font-semibold tracking-[0.18em] uppercase" style={DISPLAY}>
              Foco em Dados
            </span>
            <span className="hidden text-[11px] sm:inline" style={{ color: MUTED }}>
              · focoemdados.com.br
            </span>
          </div>

          <nav className="ml-auto hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label + link.anchor}
                href={link.anchor}
                className="text-[11px] uppercase tracking-[0.14em] hover:underline"
                style={{ color: INK }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => (onNavigate ? onNavigate('/login') : (window.location.href = '/login'))}
              className="hidden text-[11px] uppercase tracking-[0.14em] sm:inline"
              style={{ color: MUTED }}
            >
              Área do cliente
            </button>
            <button
              type="button"
              onClick={() => openWhatsApp('Olá Luciano! Vim pela vitrine de serviços do focoemdados.com.br e quero falar sobre BI, MicroSaaS, sites ou prospecção B2B.')}
              className="flex items-center gap-2 px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-[var(--color-paper)]"
              style={{ ...hairline({ borderWidth: 1, borderColor: ACCENT }), backgroundColor: ACCENT, borderRadius: 0 }}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Falar no WhatsApp
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-6 pb-0">
        {/* ---- Hero: motor de BI ---- */}
        <section id="motor-de-bi" className="grid grid-cols-1 gap-0 lg:grid-cols-12">
          <div
            className="border-r-0 border-b py-12 pr-0 lg:col-span-7 lg:border-b-0 lg:border-r lg:py-16 lg:pr-12"
            style={hairline({ borderWidth: 0, borderBottomWidth: 1, borderRightWidth: 1 })}
          >
            <p className="text-[11px] uppercase tracking-[0.22em]" style={{ color: ACCENT }}>
              <ScrambleText text="FIG. 01 · Motor de BI por Planilha" />
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.18em]" style={{ color: MUTED }}>
              XLSX · CSV · Tempo real
            </p>

            <LineMaskTitle
              as="h1"
              className="mt-6 text-[34px] leading-[1.05] font-semibold sm:text-[46px]"
              style={{ ...DISPLAY, letterSpacing: '-0.02em', maxWidth: '18ch' }}
              lines={['Suba sua planilha.', 'Enxergue seus dados.']}
            />

            <p className="mt-5 max-w-[62ch] text-[13px] leading-[1.7]" style={{ color: MUTED }}>
              Transforme arquivos .xlsx e .csv em relatórios interativos sem licenças caras, e expanda
              sua operação com MicroSaaS sob medida, websites, lojas virtuais e prospecção B2B 24/7.
            </p>

            {/* Dropzone */}
            <label
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setIsDragging(false);
                const file = event.dataTransfer.files?.[0];
                if (file) inspectFile(file);
              }}
              className="mt-8 flex cursor-pointer flex-col items-start gap-3 px-5 py-6"
              style={hairline({
                borderWidth: 1,
                borderStyle: isDragging ? 'dashed' : 'solid',
                borderColor: isDragging ? ACCENT : RULE,
                backgroundColor: 'var(--color-card)',
                borderRadius: 0,
              })}
            >
              <input
                type="file"
                accept=".xlsx,.xls,.csv,.tsv,.txt"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) inspectFile(file);
                }}
              />
              <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em]">
                {pickedFile ? <FileSpreadsheet className="h-4 w-4" /> : <UploadCloud className="h-4 w-4" />}
                Subir planilha (.xlsx ou .csv)
              </span>
              <span className="text-[12px]" style={{ color: MUTED }}>
                {pickedFile
                  ? `${pickedFile.name}${pickedFile.rows !== null ? ` · ${pickedFile.rows.toLocaleString('pt-BR')} linhas` : ''}`
                  : 'Arraste seu arquivo ou clique para testar grátis até 100 linhas.'}
              </span>
              {pickedFile && withinFreeLimit && (
                <span className="text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--color-success)' }}>
                  Dentro do limite do plano grátis
                </span>
              )}
              {pickedFile && aboveFreeLimit && (
                <span className="text-[11px] uppercase tracking-[0.14em]" style={{ color: ACCENT }}>
                  Acima de 100 linhas · necessário o plano PRO
                </span>
              )}
              {pickedFile && pickedFile.rows === null && (
                <span className="text-[11px] uppercase tracking-[0.14em]" style={{ color: MUTED }}>
                  Contagem de linhas feita no servidor ao abrir o painel
                </span>
              )}
              <span className="text-[11px] uppercase tracking-[0.14em] underline">Selecionar arquivo</span>
            </label>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openWhatsApp(PLANS[0].message)}
                className="flex items-center gap-2 px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-[var(--color-paper)]"
                style={{ backgroundColor: INK, borderRadius: 0 }}
              >
                Testar grátis
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <a
                href="#planos-bi"
                className="flex items-center gap-2 px-5 py-3 text-[11px] uppercase tracking-[0.16em]"
                style={hairline({ borderWidth: 1, borderRadius: 0 })}
              >
                Ver planos
              </a>
            </div>
          </div>

          {/* Ficha técnica do motor */}
          <div className="lg:col-span-5 lg:pl-12">
            <dl className="grid grid-cols-3" style={hairline({ borderWidth: 0, borderBottomWidth: 1 })}>
              {[
                { k: 'Formatos', v: '.xlsx · .csv' },
                { k: 'Limite grátis', v: `${FREE_ROW_LIMIT} linhas` },
                { k: 'Cartão', v: 'Não exige' },
              ].map((cell, idx) => (
                <div
                  key={cell.k}
                  className="py-6"
                  style={hairline({ borderWidth: 0, borderRightWidth: idx < 2 ? 1 : 0, paddingLeft: idx > 0 ? 16 : 0 })}
                >
                  <dt className="text-[10px] uppercase tracking-[0.16em]" style={{ color: MUTED }}>
                    {cell.k}
                  </dt>
                  <dd className="mt-2 text-[13px]">{cell.v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <div
                className="grid grid-cols-2 py-3 text-[10px] uppercase tracking-[0.16em]"
                style={hairline({ borderWidth: 0, borderBottomWidth: 1, color: MUTED })}
              >
                <span>Etapa do Motor BI</span>
                <span>Especificação</span>
              </div>
              {BI_STEPS.map((row) => (
                <div
                  key={row.step}
                  className="grid grid-cols-2 py-3 text-[12px]"
                  style={hairline({ borderWidth: 0, borderBottomWidth: 1 })}
                >
                  <span>{row.step}</span>
                  <span style={{ color: MUTED }}>{row.spec}</span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-[10px] uppercase tracking-[0.18em]" style={{ color: ACCENT }}>
              Padrão Power BI · Tableau · Qlik Sense
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em]" style={{ color: MUTED }}>
              Sem instalação local
            </p>

            <ul className="mt-8">
              {FRONTS.map((front) => (
                <li key={front.index}>
                  <a
                    href={front.anchor}
                    className="flex items-baseline justify-between gap-4 py-3 text-[12px] hover:underline"
                    style={hairline({ borderWidth: 0, borderBottomWidth: 1 })}
                  >
                    <span>
                      <span style={{ color: ACCENT }}>{front.index}</span> · {front.title}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.14em]" style={{ color: MUTED }}>
                      {front.meta}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---- Planos do motor de BI ---- */}
        <section id="planos-bi" className="py-16" style={hairline({ borderWidth: 0, borderTopWidth: 1 })}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em]" style={{ color: ACCENT }}>
                Motor de BI por planilha · assinatura ou sob medida
              </p>
              <h2 className="mt-3 text-[28px] leading-tight font-semibold" style={DISPLAY}>
                Planos do motor de BI
              </h2>
            </div>
            <p className="text-[10px] uppercase tracking-[0.16em]" style={{ color: MUTED }}>
              Sem instalação · acesso no navegador
            </p>
          </div>

          <StaggerGroup className="mt-10 grid grid-cols-1 gap-px md:grid-cols-3" style={{ backgroundColor: RULE }} amount={0.15}>
            {PLANS.map((plan) => (
              <StaggerItem key={plan.code} className="flex">
                <Spotlight
                  className={`relative flex h-full w-full flex-col px-6 py-8 md:px-8 ${plan.highlight ? 'rim-hover' : ''}`}
                  style={{
                    backgroundColor: plan.highlight ? 'var(--color-card)' : 'rgba(13,16,17,0.55)',
                    color: INK,
                  }}
                >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] uppercase tracking-[0.2em]">{plan.code}</span>
                  <span className="text-[10px] uppercase tracking-[0.14em]" style={{ color: ACCENT }}>
                    {plan.tag}
                  </span>
                </div>

                <p className="mt-6 text-[30px] leading-none font-semibold" style={DISPLAY}>
                  {plan.price}
                  {plan.period && (
                    <span className="ml-2 text-[12px] font-normal" style={{ color: MUTED }}>
                      {plan.period}
                    </span>
                  )}
                </p>

                <p className="mt-4 text-[12px] leading-[1.7]" style={{ color: MUTED }}>
                  {plan.summary}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-[12px]">
                      <Check className="mt-[2px] h-3.5 w-3.5 shrink-0" style={{ color: ACCENT }} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => (plan.subscribe ? startProSubscription() : openWhatsApp(plan.message))}
                  disabled={plan.subscribe && isSubscribing}
                  className="mt-8 flex items-center justify-center gap-2 px-4 py-3 text-[11px] uppercase tracking-[0.16em]"
                  style={
                    plan.highlight
                      ? { backgroundColor: INK, color: 'var(--color-paper)', borderRadius: 0 }
                      : { ...hairline({ borderWidth: 1, borderRadius: 0 }), backgroundColor: 'transparent', color: INK }
                  }
                >
                  {plan.subscribe && isSubscribing ? 'Abrindo checkout…' : plan.cta}
                </button>
                </Spotlight>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {checkoutNote && (
            <p
              className="mt-6 max-w-[80ch] py-3 pl-4 text-[12px] leading-[1.7]"
              style={{ ...hairline({ borderWidth: 0, borderLeftWidth: 2, borderColor: ACCENT }), color: INK }}
            >
              {checkoutNote}
            </p>
          )}
        </section>

        {/* ---- Vitrine de serviços ---- */}
        <section id="vitrine-servicos" className="py-16" style={hairline({ borderWidth: 0, borderTopWidth: 1 })}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em]" style={{ color: ACCENT }}>
                Engenharia sob medida · entrega direta
              </p>
              <h2 className="mt-3 text-[28px] leading-tight font-semibold" style={DISPLAY}>
                Vitrine de serviços
              </h2>
            </div>
            <p className="text-[10px] uppercase tracking-[0.16em]" style={{ color: MUTED }}>
              MicroSaaS · Websites &amp; Lojas · Prospecção B2B
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px lg:grid-cols-3" style={{ backgroundColor: RULE }}>
            {SERVICES.map((service) => (
              <article
                key={service.index}
                className="flex flex-col p-7"
                style={{ backgroundColor: 'var(--color-card)', color: INK }}
              >
                <div className="flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.16em]">
                  <span>
                    <span style={{ color: ACCENT }}>{service.index}</span> · {service.code}
                  </span>
                  <span style={{ color: MUTED }}>{service.deadline}</span>
                </div>

                <h3 className="mt-5 text-[20px] leading-snug font-semibold" style={DISPLAY}>
                  {service.title}
                </h3>
                <p className="mt-3 text-[12px] leading-[1.7]" style={{ color: MUTED }}>
                  {service.description}
                </p>

                <dl className="mt-6 flex-1">
                  {service.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-baseline justify-between gap-3 py-3 text-[11px]"
                      style={hairline({ borderWidth: 0, borderBottomWidth: 1 })}
                    >
                      <dt style={{ color: MUTED }}>{spec.label}</dt>
                      <dd className="uppercase tracking-[0.1em]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                {service.checkout && (
                  <button
                    type="button"
                    onClick={() => startServiceCheckout(service)}
                    disabled={checkoutServiceId === service.checkout.serviceId}
                    className="mt-6 flex items-center justify-center gap-2 px-4 py-3 text-[11px] uppercase tracking-[0.16em]"
                    style={{ backgroundColor: ACCENT, color: PAPER, borderRadius: 0 }}
                  >
                    {checkoutServiceId === service.checkout.serviceId
                      ? 'Abrindo checkout…'
                      : service.checkout.cta}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => openWhatsApp(service.message)}
                  className={`${service.checkout ? 'mt-3' : 'mt-6'} flex items-center justify-center gap-2 px-4 py-3 text-[11px] uppercase tracking-[0.16em]`}
                  style={hairline({ borderWidth: 1, borderRadius: 0, borderColor: INK })}
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  {service.checkout ? 'Tirar dúvidas no WhatsApp' : 'Solicitar orçamento no WhatsApp'}
                </button>
              </article>
            ))}
          </div>

          {checkoutNote && (
            <p
              className="mt-6 max-w-[80ch] py-3 pl-4 text-[12px] leading-[1.7]"
              style={{ ...hairline({ borderWidth: 0, borderLeftWidth: 2, borderColor: ACCENT }), color: INK }}
            >
              {checkoutNote}
            </p>
          )}
        </section>

        {/* ---- Tabela de pacotes ---- */}
        <section id="pacotes" className="py-16" style={hairline({ borderWidth: 0, borderTopWidth: 1 })}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em]" style={{ color: ACCENT }}>
                Especificação comercial
              </p>
              <h2 className="mt-3 text-[28px] leading-tight font-semibold" style={DISPLAY}>
                Pacotes, prazos e escopo de entrega
              </h2>
            </div>
            <p className="text-[10px] uppercase tracking-[0.16em]" style={{ color: MUTED }}>
              Pagamento via Stripe 12x ou PIX
            </p>
          </div>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[860px] border-collapse text-left text-[12px]">
              <thead>
                <tr style={hairline({ borderWidth: 0, borderTopWidth: 1, borderBottomWidth: 1, color: MUTED })}>
                  <th className="py-3 pr-4 text-[10px] font-normal uppercase tracking-[0.16em]">Solução</th>
                  <th className="py-3 pr-4 text-[10px] font-normal uppercase tracking-[0.16em]">O que está incluso</th>
                  <th className="py-3 pr-4 text-[10px] font-normal uppercase tracking-[0.16em]">Prazo médio</th>
                  <th className="py-3 text-right text-[10px] font-normal uppercase tracking-[0.16em]">Referência</th>
                </tr>
              </thead>
              <tbody>
                {PACKAGES.map((pkg) => (
                  <tr key={pkg.solution} style={hairline({ borderWidth: 0, borderBottomWidth: 1 })}>
                    <td className="py-5 pr-4 align-top">
                      <span style={DISPLAY} className="text-[14px]">
                        {pkg.solution}
                      </span>
                    </td>
                    <td className="py-5 pr-4 align-top" style={{ color: MUTED }}>
                      {pkg.scope}
                    </td>
                    <td className="py-5 pr-4 align-top uppercase tracking-[0.1em]">{pkg.deadline}</td>
                    <td className="py-5 align-top text-right">
                      <span style={{ color: pkg.price.startsWith('R$') ? ACCENT : MUTED }}>{pkg.price}</span>
                      <button
                        type="button"
                        onClick={() =>
                          openWhatsApp(
                            `Olá Luciano! Tenho interesse no pacote ${pkg.solution} (${pkg.price}, ${pkg.deadline}). Pode me passar o escopo detalhado?`,
                          )
                        }
                        className="mt-2 block w-full text-right text-[10px] uppercase tracking-[0.14em] underline"
                      >
                        Solicitar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---- Contato ---- */}
        <section id="contato" className="py-16" style={hairline({ borderWidth: 0, borderTopWidth: 1 })}>
          <p className="text-[11px] uppercase tracking-[0.22em]" style={{ color: ACCENT }}>
            Atendimento direto · Luciano Tavares Silva
          </p>
          <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="max-w-[24ch] text-[30px] leading-tight font-semibold" style={DISPLAY}>
                Quer ativar seu MicroSaaS, Loja ou Prospecção B2B?
              </h2>
              <p className="mt-4 max-w-[70ch] text-[12px] leading-[1.7]" style={{ color: MUTED }}>
                Atendimento nacional remoto · Seg a Sáb, 8h às 20h · WhatsApp {WHATSAPP_DISPLAY} ·{' '}
                {SUPPORT_EMAIL}
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => openWhatsApp('Olá Luciano! Vim pela vitrine do focoemdados.com.br e quero fechar um serviço.')}
                className="flex items-center gap-2 px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-[var(--color-paper)]"
                style={{ backgroundColor: ACCENT, borderRadius: 0 }}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Chamar no WhatsApp
              </button>
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('Orçamento — Foco em Dados')}`}
                className="flex items-center gap-2 px-5 py-3 text-[11px] uppercase tracking-[0.16em]"
                style={hairline({ borderWidth: 1, borderRadius: 0 })}
              >
                <Mail className="h-3.5 w-3.5" />
                Enviar e-mail
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ---- Rodapé ---- */}
      <footer style={hairline({ borderWidth: 0, borderTopWidth: 1, backgroundColor: 'var(--color-paper-2)' })}>
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-0 px-6 md:grid-cols-4">
          <div className="py-10 pr-6" style={hairline({ borderWidth: 0, borderRightWidth: 1 })}>
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em]" style={DISPLAY}>
              Foco em Dados
            </p>
            <p className="mt-4 max-w-[34ch] text-[11px] leading-[1.7]" style={{ color: MUTED }}>
              Inteligência de dados, BI de planilhas, MicroSaaS, websites e lojas virtuais.
            </p>
          </div>

          <div className="py-10 pr-6" style={hairline({ borderWidth: 0, borderRightWidth: 1 })}>
            <p className="text-[10px] uppercase tracking-[0.18em]" style={{ color: MUTED }}>
              Ecossistema
            </p>
            <ul className="mt-4 space-y-2 text-[11px]">
              <li>
                <a href="#motor-de-bi" className="hover:underline">
                  BI &amp; relatórios de planilhas
                </a>
              </li>
              <li>
                <a href="#planos-bi" className="hover:underline">
                  Planos do motor de BI
                </a>
              </li>
              <li>
                <a href="#vitrine-servicos" className="hover:underline">
                  MicroSaaS, websites &amp; lojas
                </a>
              </li>
            </ul>
          </div>

          <div className="py-10 pr-6" style={hairline({ borderWidth: 0, borderRightWidth: 1 })}>
            <p className="text-[10px] uppercase tracking-[0.18em]" style={{ color: MUTED }}>
              Portais oficiais
            </p>
            <ul className="mt-4 space-y-2 text-[11px]">
              <li className="flex items-center gap-2">
                <ExternalLink className="h-3 w-3" style={{ color: MUTED }} />
                <a href="https://focoemdados.com.br" className="hover:underline">
                  focoemdados.com.br
                </a>
              </li>
              <li className="flex items-center gap-2">
                <ExternalLink className="h-3 w-3" style={{ color: MUTED }} />
                <a href="https://soscuidadores.com" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  soscuidadores.com
                </a>
              </li>
              <li>Prospecção B2B 24/7 &amp; WhatsApp</li>
            </ul>
          </div>

          <div className="py-10">
            <p className="text-[10px] uppercase tracking-[0.18em]" style={{ color: MUTED }}>
              Atendimento nacional remoto
            </p>
            <ul className="mt-4 space-y-2 text-[11px]">
              <li>WhatsApp {WHATSAPP_DISPLAY}</li>
              <li>{SUPPORT_EMAIL}</li>
            </ul>
          </div>
        </div>

        <div
          className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-6 py-5 text-[10px] uppercase tracking-[0.16em]"
          style={{ ...hairline({ borderWidth: 0, borderTopWidth: 1 }), color: MUTED }}
        >
          <span>© 2026 Foco em Dados</span>
          <button
            type="button"
            onClick={() => (onNavigate ? onNavigate('/') : (window.location.href = '/'))}
            className="hover:underline"
          >
            Voltar para o início
          </button>
        </div>
      </footer>
    </div>
  );
}

export default ServiceVitrineScreen;
