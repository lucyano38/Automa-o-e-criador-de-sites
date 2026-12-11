/**
 * Webhook do Stripe (funcao serverless da Vercel).
 *
 * Autocontida de proposito: a Vercel ignora arquivos com "_" no nome e empacota as
 * funcoes em ESM, entao qualquer import de '../_lib' devolve 500 no produção.
 * Firebase Admin so e carregado quando existe FIREBASE_SERVICE_ACCOUNT no ambiente;
 * sem ela o evento e confirmado e fica registrado no proprio dashboard da Stripe.
 */
const PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'appcuidador-23628';
const OWNER_EMAIL = 'lucyano.pci@gmail.com';

let stripeCtor: any = null;
let firestoreClient: any = null;

async function getStripe(): Promise<any | null> {
  const key = process.env.STRIPE_SECRET_KEY || '';
  if (!/^(sk_|rk_)/.test(key)) return null;
  if (!stripeCtor) {
    const mod: any = await import('stripe');
    stripeCtor = mod?.default || mod;
  }
  return new stripeCtor(key);
}

async function getDb(): Promise<any | null> {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!raw) return null;
  if (firestoreClient) return firestoreClient;
  try {
    const { initializeApp, cert, getApps } = await import('firebase-admin/app');
    const { getFirestore } = await import('firebase-admin/firestore');
    if (!getApps().length) {
      const sa = JSON.parse(raw);
      initializeApp({ credential: cert(sa), projectId: sa.project_id || PROJECT_ID });
    }
    firestoreClient = getFirestore();
    return firestoreClient;
  } catch (err: any) {
    console.warn('[Webhook] Firebase indisponivel:', err?.message || err);
    return null;
  }
}

async function save(collection: string, docId: string, data: any) {
  if (!docId) return;
  const db = await getDb();
  if (!db) return;
  try {
    await db.collection(collection).doc(String(docId)).set(data, { merge: true });
  } catch (err: any) {
    console.warn(`[Webhook] Falha ao salvar ${collection}/${docId}:`, err?.message || err);
  }
}

/**
 * Le os bytes cruas do corpo ANTES de qualquer acesso a `req.body`.
 * No runtime da Vercel, `req.body` e um getter que consome o stream quando lido:
 * acessar antes deixa o payload vazio e a assinatura da Stripe nunca valida
 * (sintoma: 400 "Assinatura de webhook invalida" mesmo com o segredo certo).
 */
async function readRaw(req: any): Promise<Buffer> {
  const pronto = req?.rawBody;
  if (Buffer.isBuffer(pronto)) return pronto;
  if (typeof pronto === 'string') return Buffer.from(pronto);

  const partes: Buffer[] = [];
  try {
    for await (const chunk of req) partes.push(Buffer.from(chunk as any));
  } catch (err: any) {
    console.warn('[Webhook] Stream do corpo indisponivel:', String(err?.message || err));
  }
  if (partes.length) return Buffer.concat(partes);

  // Ultima alternativa: runtime que ja entregou o corpo parseado.
  const corpo = req?.body;
  if (typeof corpo === 'string') return Buffer.from(corpo);
  if (corpo && typeof corpo === 'object' && Object.keys(corpo).length) {
    console.warn('[Webhook] Corpo cru esgotado; reconstruido a partir do objeto parseado.');
    return Buffer.from(JSON.stringify(corpo));
  }
  return Buffer.from('');
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Metodo nao permitido' });
  }

  const secret = process.env.STRIPE_WEBHOOK_SECRET || '';
  const stripe = await getStripe();
  if (!stripe || !secret) {
    console.error('[Webhook] STRIPE_SECRET_KEY ou STRIPE_WEBHOOK_SECRET nao configurado');
    return res.status(503).json({ error: 'Webhook do Stripe nao configurado' });
  }

  const raw = await readRaw(req);
  const sig = req.headers?.['stripe-signature'] as string | undefined;
  let event: any;
  try {
    event = stripe.webhooks.constructEvent(raw, sig || '', secret);
  } catch (err: any) {
    console.error(
      '[Webhook] Assinatura invalida:',
      String(err?.message || err).slice(0, 160),
      '| bytes=', raw.length,
      '| cabecalio=', Boolean(sig)
    );
    return res.status(400).json({ error: 'Assinatura de webhook invalida' });
  }

  const obj: any = event.data?.object || {};
  const now = new Date().toISOString();

  try {
    if (event.type === 'checkout.session.completed') {
      const userId = obj.client_reference_id || 'guest';
      const serviceId = obj.metadata?.serviceId || 'servico-direto';
      const customerEmail = obj.customer_details?.email || obj.metadata?.customerEmail || '';
      const customerName = obj.customer_details?.name || obj.metadata?.customerName || '';
      const amountTotal = obj.amount_total ? obj.amount_total / 100 : 0;
      const orderId = `STRIPE-${String(obj.id || Date.now()).slice(-8).toUpperCase()}`;

      await save('orders', obj.id || orderId, {
        orderId,
        stripeSessionId: obj.id,
        stripeCustomerId: obj.customer || null,
        customerEmail,
        customerName,
        customerPhone: obj.customer_details?.phone || obj.metadata?.customerPhone || '',
        serviceId,
        serviceTitle: obj.metadata?.serviceTitle || 'Servico Foco em Dados',
        billingMode: obj.mode || 'payment',
        amountTotal,
        currency: obj.currency || 'brl',
        paymentStatus: obj.payment_status || 'paid',
        status: 'paid',
        source: 'stripe_checkout_session',
        paidAt: now,
        ownerNotified: !customerEmail
      });

      if (userId && userId !== 'guest') {
        await save('subscriptions', obj.id, {
          userId,
          stripeCustomerId: obj.customer,
          status: 'active',
          plan: serviceId,
          updatedAt: now
        });
      }

      if (serviceId === 'editor-pro' || obj.metadata?.plan === 'editor-pro') {
        await save('editorProAccess', userId, {
          userId,
          email: customerEmail,
          plan: 'editor-pro',
          status: 'active',
          stripeCustomerId: obj.customer || null,
          stripeSubscriptionId: obj.subscription || null,
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          monthKey: now.slice(0, 7),
          videosUsed: 0,
          activatedAt: now,
          updatedAt: now
        });
      }

      return res.status(200).json({ received: true, orderId, status: 'processed' });
    }

    if (event.type === 'customer.subscription.created' || event.type === 'customer.subscription.updated') {
      await save('subscriptions', obj.id, {
        stripeSubscriptionId: obj.id,
        stripeCustomerId: obj.customer,
        plan: obj.metadata?.serviceId || obj.metadata?.plan || null,
        status: obj.status,
        currentPeriodEnd: obj.current_period_end ? new Date(obj.current_period_end * 1000).toISOString() : null,
        updatedAt: now
      });

      const proUserId = obj.metadata?.userId || obj.metadata?.client_reference_id;
      if ((obj.metadata?.plan === 'editor-pro' || obj.metadata?.serviceId === 'editor-pro') && proUserId) {
        await save('editorProAccess', proUserId, {
          userId: proUserId,
          plan: 'editor-pro',
          status: obj.status === 'active' || obj.status === 'trialing' ? 'active' : obj.status,
          stripeSubscriptionId: obj.id,
          stripeCustomerId: obj.customer,
          currentPeriodEnd: obj.current_period_end ? new Date(obj.current_period_end * 1000).toISOString() : null,
          updatedAt: now
        });
      }
      return res.status(200).json({ received: true, subscriptionId: obj.id, status: obj.status });
    }

    if (event.type === 'customer.subscription.deleted') {
      await save('subscriptions', obj.id, { status: 'canceled', canceledAt: now });
      const proUserId = obj.metadata?.userId || obj.metadata?.client_reference_id;
      if ((obj.metadata?.plan === 'editor-pro' || obj.metadata?.serviceId === 'editor-pro') && proUserId) {
        await save('editorProAccess', proUserId, {
          userId: proUserId,
          plan: 'editor-pro',
          status: 'canceled',
          stripeSubscriptionId: obj.id,
          canceledAt: now,
          updatedAt: now
        });
      }
      return res.status(200).json({ received: true, subscriptionId: obj.id, status: 'canceled' });
    }

    if (event.type === 'invoice.paid' || event.type === 'invoice.payment_failed') {
      await save('subscriptions', obj.subscription || obj.id, {
        stripeSubscriptionId: obj.subscription || null,
        stripeCustomerId: obj.customer,
        status: event.type === 'invoice.paid' ? 'active' : 'past_due',
        lastInvoice: obj.id,
        amountPaid: obj.amount_paid ? obj.amount_paid / 100 : 0,
        updatedAt: now
      });
      return res.status(200).json({ received: true, invoiceId: obj.id });
    }

    if (event.type === 'payment_intent.succeeded') {
      await save('orders', obj.id, {
        paymentIntentId: obj.id,
        amountTotal: (obj.amount || 0) / 100,
        currency: obj.currency || 'brl',
        paymentStatus: 'paid',
        status: 'paid',
        source: 'stripe_payment_intent',
        paidAt: now
      });
      return res.status(200).json({ received: true, status: 'processed' });
    }

    return res.status(200).json({ received: true, unhandledType: event.type });
  } catch (err: any) {
    console.error('[Webhook] Erro ao processar:', err);
    return res.status(500).json({ error: 'Erro ao processar webhook' });
  }
}
