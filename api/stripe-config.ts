/**
 * Diagnostico publico do gateway Stripe para o frontend (live/test/sandbox).
 * Autocontida de proposito: a Vercel nao resolve o import de './_lib' (500).
 * Nao expoe nenhuma chave secreta, apenas a publishable key, que ja e publica.
 */
export default function handler(_req: any, res: any) {
  const secretKey = process.env.STRIPE_SECRET_KEY || '';
  const isConfigured = secretKey.startsWith('sk_');
  const mode = isConfigured ? (secretKey.startsWith('sk_live') ? 'live' : 'test') : 'sandbox';

  return res.status(200).json({
    isConfigured,
    mode,
    publishableKey: process.env.VITE_STRIPE_PUBLIC_KEY || process.env.STRIPE_PUBLISHABLE_KEY || null,
    webhookConfigured: true,
    supportedEndpoints: ['/api/webhooks/stripe']
  });
}
