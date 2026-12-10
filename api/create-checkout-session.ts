import { getStripeAsync, safeDbSave } from './_lib';

/**
 * Checkout da vitrine publica e dos blocos de servicos.
 * mode: 'payment' (padrao, servico pontual) | 'subscription' (plano mensal do Motor de BI).
 * A mesma logica vive em server.ts para o rodario local; na Vercel quem atende e esta funcao.
 */
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Metodo nao permitido' });
  }

  const {
    serviceId,
    title,
    priceInCents,
    customerEmail,
    customerName,
    customerPhone,
    customerCpfCnpj
  } = req.body || {};

  const billingMode = req.body?.mode === 'subscription' ? 'subscription' : 'payment';
  const billingInterval = ['day', 'week', 'month', 'year'].includes(req.body?.interval)
    ? req.body.interval
    : 'month';
  const amount = Number(priceInCents) > 0 ? Number(priceInCents) : 49700;
  const origin = req.headers?.origin || process.env.APP_URL || 'https://focoemdados.com.br';
  const returnPath = billingMode === 'subscription' ? '/vitrine' : '/';

  const stripe = await getStripeAsync();

  if (!stripe) {
    return res.status(200).json({
      mode: 'gateway_ready',
      isStripeConfigured: false,
      serviceId,
      title,
      priceInCents: amount,
      priceFormatted: (amount / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
      message: 'Configure STRIPE_SECRET_KEY para receber pagamentos online. Use o WhatsApp para fechar agora.'
    });
  }

  // Preço recorrente já criado no Stripe (evita duplicar o plano de R$ 29,90 já em produção).
  const existingPriceId = req.body?.priceId
    || (serviceId === 'bi-pro-mensal' ? process.env.STRIPE_BI_PRO_PRICE_ID : null)
    || (serviceId === 'editor-pro' ? process.env.STRIPE_EDITOR_PRO_PRICE_ID : null);

  const lineItem = existingPriceId
    ? { price: existingPriceId, quantity: 1 }
    : {
        price_data: {
          currency: 'brl',
          product_data: {
            name: title || 'Servico Foco em Dados',
            description: 'Contratacao com valor promocional de entrada - Foco em Dados (focoemdados.com.br)'
          },
          unit_amount: amount,
          ...(billingMode === 'subscription' ? { recurring: { interval: billingInterval } } : {})
        },
        quantity: 1
      };

  try {
    const session = await stripe.checkout.sessions.create({
      line_items: [lineItem],
      mode: billingMode,
      success_url: `${origin}${returnPath}?checkout_status=success&session_id={CHECKOUT_SESSION_ID}&service=${encodeURIComponent(serviceId || '')}`,
      cancel_url: `${origin}${returnPath}?checkout_status=cancelled&service=${encodeURIComponent(serviceId || '')}`,
      customer_email: customerEmail || undefined,
      client_reference_id: req.body?.userId || 'guest',
      metadata: {
        serviceId: serviceId || '',
        serviceTitle: title || '',
        billingMode,
        customerEmail: customerEmail || '',
        customerName: customerName || '',
        customerPhone: customerPhone || '',
        customerCpfCnpj: customerCpfCnpj || ''
      }
    });

    await safeDbSave('orders', session.id, {
      orderId: `STRIPE-ORD-${session.id.slice(-8).toUpperCase()}`,
      stripeSessionId: session.id,
      customerEmail: customerEmail || '',
      customerName: customerName || '',
      customerPhone: customerPhone || '',
      customerCpfCnpj: customerCpfCnpj || '',
      serviceId: serviceId || '',
      serviceTitle: title || '',
      billingMode,
      amountTotal: amount / 100,
      currency: 'brl',
      status: 'pending',
      paymentStatus: 'pending',
      createdAt: new Date().toISOString()
    });

    return res.status(200).json({ id: session.id, url: session.url, mode: 'live_stripe' });
  } catch (err: any) {
    console.error('[Checkout] Erro ao criar sessao Stripe:', err);
    return res.status(500).json({ error: 'Erro ao processar checkout Stripe: ' + (err?.message || err) });
  }
}
