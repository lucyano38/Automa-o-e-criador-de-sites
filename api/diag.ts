/**
 * Sonda de diagnostico das funcoes serverless na Vercel.
 * Motivo: toda funcao que faz import de './_lib' responde 500 no ambiente deployado,
 * enquanto api/health.ts (sem import) responde 200. Esta sonda devolve o erro real
 * em vez de lancar, para conseguir ler a causa sem acesso aos logs do projeto.
 */
export default async function handler(_req: any, res: any) {
  const out: any = {
    node: process.version,
    dirname: typeof __dirname === 'string' ? __dirname : null,
    files: [] as string[],
  };

  try {
    out.files = require('fs').readdirSync(__dirname);
  } catch (err: any) {
    out.filesError = String(err?.message || err);
  }

  try {
    const lib = require('./_lib');
    out.libRequire = Object.keys(lib).slice(0, 14);
  } catch (err: any) {
    out.libRequireError = String(err?.message || err);
  }

  try {
    const stripe = require('stripe');
    out.stripeLoaded = Boolean(stripe || stripe?.default);
  } catch (err: any) {
    out.stripeError = String(err?.message || err);
  }

  try {
    const fb = require('firebase-admin/app');
    out.firebaseLoaded = Boolean(fb?.getApps);
  } catch (err: any) {
    out.firebaseError = String(err?.message || err);
  }

  return res.status(200).json(out);
}
