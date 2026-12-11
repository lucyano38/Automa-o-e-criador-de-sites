/**
 * Sonda de diagnostico das funcoes serverless na Vercel.
 * Toda funcao que importa './_lib' responde 500 no ambiente deployado
 * (a Vercel empacota em ESM e ignora arquivos com underscore no nome).
 * O import abaixo e feito dentro de try/catch para devolver a causa no corpo da resposta.
 *
 * A sonda do Firebase e somente leitura (lista 1 documento de 'orders') e nao devolve
 * nenhum dado do cliente: serve para confirmar que FIREBASE_SERVICE_ACCOUNT funciona
 * no deploy, ja que o webhook de checkout so grava quando alguem paga de verdade.
 */
export default async function handler(_req: any, res: any) {
  const out: any = {
    node: process.version,
    hasRequire: typeof (globalThis as any).require === 'function',
    env: {
      stripe: /^(sk_|rk_)/.test(process.env.STRIPE_SECRET_KEY || ''),
      firebaseServiceAccount: Boolean(process.env.FIREBASE_SERVICE_ACCOUNT),
      firebaseProjectId: Boolean(process.env.FIREBASE_PROJECT_ID)
    },
    firebase: null as { ok: boolean; docs?: number; erro?: string } | null,
    libImport: null as string[] | null,
    libError: null as string | null
  };

  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    try {
      const raw = (process.env.FIREBASE_SERVICE_ACCOUNT || '').trim().replace(/^"|"$/g, '');
      const sa = JSON.parse(raw);
      const { initializeApp, cert, getApps } = await import('firebase-admin/app');
      const { getFirestore } = await import('firebase-admin/firestore');
      if (!getApps().length) {
        initializeApp({ credential: cert(sa), projectId: sa.project_id || 'appcuidador-23628' });
      }
      const db = getFirestore();
      const limites = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('timeout ao consultar o Firestore')), 6000)
      );
      const snap: any = await Promise.race([db.collection('orders').limit(1).get(), limites]);
      out.firebase = { ok: true, docs: snap.size };
    } catch (err: any) {
      out.firebase = { ok: false, erro: String(err?.message || err).slice(0, 180) };
    }
  }

  try {
    const lib: any = await import('./_lib');
    out.libImport = Object.keys(lib).slice(0, 14);
  } catch (err: any) {
    out.libError = String(err?.message || err);
  }

  return res.status(200).json(out);
}
