import { getStripeAsync } from './_lib';

/**
 * Diagnostico publico do gateway Stripe para o frontend (modo live/test/sandbox).
 * Nao expoe chaves: apenas a publishable key, que ja e publica por natureza.
 */
export default async function handler(_req: any, res: any) {
  const stripe = await getStripeAsync();
  const rawKey = process.env.STRIPE_SECRET_KEY || '';
  const isConfigured = Boolean(stripe);
  const mode = isConfigured ? (rawKey.startsWith('sk_live') ? 'live' : 'test') : 'sandbox';

  return res.status(200).json({
    isConfigured,
    mode,
    publishableKey: process.env.VITE_STRIPE_PUBLIC_KEY || process.env.STRIPE_PUBLISHABLE_KEY || null,
    webhookConfigured: true,
    supportedEndpoints: ['/api/webhooks/stripe']
  });
}
