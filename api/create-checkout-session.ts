/**
 * Checkout da vitrine publica e dos blocos de servicos (funcao serverless da Vercel).
 * mode: 'payment' (padrao, servico pontual) | 'subscription' (plano mensal do Motor de BI).
 *
 * IMPORTANTE: nao importa './_lib'. A Vercel ignora arquivos com "_" no nome e as
 * funcoes sao empacotadas em ESM (sem require), entao o import comum devolve 500.
 * Toda a logica de gateway fica aqui, com import dinamico do Stripe.
 */
type Body = {
  serviceId?: string;
  title?: string;
  priceInCents?: number;
  mode?: string;
  interval?: string;
  priceId?: string;
  userId?: string;
  customerEmail?: string;
  customerName?: string;
  customerPhone?: string;
  customerCpfCnpj?: string;
};

const FALLBACK_PRICE_ID: Record<string, string> = {
  'bi-pro-mensal': 'STRIPE_BI_PRO_PRICE_ID',
  'editor-pro': 'STRIPE_EDITOR_PRO_PRICE_ID'
};

// Catalogo com preco fixo no servidor: o navegador nao consegue alterar o valor.
const FIXED_PRICE_CATALOG: Record<string, { amount: number; title: string }> = {
  'compras-estoque-teste': {
    amount: 990,
    title: 'Sistema de Compras e Controle de Estoque — teste de 30 dias'
  }
};

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Metodo nao permitido' });
  }

  const body: Body = req.body || {};
  const fixedPrice = FIXED_PRICE_CATALOG[body.serviceId || ''];
  const billingMode = fixedPrice ? 'payment' : body.mode === 'subscription' ? 'subscription' : 'payment';
  const billingInterval = ['day', 'week', 'month', 'year'].includes(String(body.interval))
    ? String(body.interval)
    : 'month';
  const amount = fixedPrice ? fixedPrice.amount : Number(body.priceInCents) > 0 ? Number(body.priceInCents) : 49700;
  const origin = req.headers?.origin || process.env.APP_URL || 'https://focoemdados.com.br';
  const returnPath = billingMode === 'subscription' || fixedPrice ? '/vitrine' : '/';
  const secretKey = process.env.STRIPE_SECRET_KEY || '';

  const envPriceVar = FALLBACK_PRICE_ID[body.serviceId || ''];
  const existingPriceId = body.priceId || (envPriceVar ? process.env[envPriceVar] : '') || '';

  // Aceita chave padrao (sk_) e chave restrita (rk_), que e a recomendada pela Stripe.
  if (!/^(sk_|rk_)/.test(secretKey)) {
    return res.status(200).json({
      mode: 'gateway_ready',
      isStripeConfigured: false,
      serviceId: body.serviceId,
      title: body.title,
      priceInCents: amount,
      priceFormatted: (amount / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
      message: 'Configure STRIPE_SECRET_KEY para receber pagamentos online. Use o WhatsApp para fechar agora.'
    });
  }

  try {
    const mod: any = await import('stripe');
    const StripeCtor = mod?.default || mod;
    const stripe = new StripeCtor(secretKey);

    const lineItem: any = existingPriceId
      ? { price: existingPriceId, quantity: 1 }
      : {
          price_data: {
            currency: 'brl',
            product_data: {
              name: fixedPrice ? fixedPrice.title : body.title || 'Servico Foco em Dados',
              description: 'Contratacao com valor promocional de entrada - Foco em Dados (focoemdados.com.br)'
            },
            unit_amount: amount,
            ...(billingMode === 'subscription' ? { recurring: { interval: billingInterval } } : {})
          },
          quantity: 1
        };

    const session = await stripe.checkout.sessions.create({
      line_items: [lineItem],
      mode: billingMode,
      success_url: `${origin}${returnPath}?checkout_status=success&session_id={CHECKOUT_SESSION_ID}&service=${encodeURIComponent(body.serviceId || '')}`,
      cancel_url: `${origin}${returnPath}?checkout_status=cancelled&service=${encodeURIComponent(body.serviceId || '')}`,
      customer_email: body.customerEmail || undefined,
      client_reference_id: body.userId || 'guest',
      metadata: {
        serviceId: body.serviceId || '',
        serviceTitle: body.title || '',
        billingMode,
        customerEmail: body.customerEmail || '',
        customerName: body.customerName || '',
        customerPhone: body.customerPhone || '',
        customerCpfCnpj: body.customerCpfCnpj || ''
      }
    });

    return res.status(200).json({ id: session.id, url: session.url, mode: 'live_stripe' });
  } catch (err: any) {
    console.error('[Checkout] Erro ao criar sessao Stripe:', err);
    return res.status(500).json({ error: 'Erro ao processar checkout Stripe: ' + (err?.message || err) });
  }
}
