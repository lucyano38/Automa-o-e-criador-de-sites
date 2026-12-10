/**
 * Sonda de diagnostico das funcoes serverless na Vercel.
 * Toda funcao que importa './_lib' responde 500 no ambiente deployado
 * (a Vercel empacota em ESM e ignora arquivos com underscore no nome).
 * O import abaixo e feito dentro de try/catch para devolver a causa no corpo da resposta.
 */
export default async function handler(_req: any, res: any) {
  const out: any = {
    node: process.version,
    hasRequire: typeof (globalThis as any).require === 'function',
    env: {
      stripe: (process.env.STRIPE_SECRET_KEY || '').startsWith('sk_'),
      firebaseServiceAccount: Boolean(process.env.FIREBASE_SERVICE_ACCOUNT),
      firebaseProjectId: Boolean(process.env.FIREBASE_PROJECT_ID)
    },
    libImport: null as string[] | null,
    libError: null as string | null
  };

  try {
    const lib: any = await import('./_lib');
    out.libImport = Object.keys(lib).slice(0, 14);
  } catch (err: any) {
    out.libError = String(err?.message || err);
  }

  return res.status(200).json(out);
}
