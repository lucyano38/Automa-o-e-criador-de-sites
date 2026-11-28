const BASE = 'https://todocnpj.com/api/v1';

type SearchBody = {
  uf?: string;
  municipio?: string;
  cnae?: string;
  bairro?: string;
  cep?: string;
  razao_social?: string;
  situacao_cadastral?: string;
  com_telefone?: boolean;
  com_email?: boolean;
  pagina?: number;
};

function getKey(): string | null {
  return process.env.TODOCNPJ_API_KEY || null;
}

function headers(key: string): Record<string, string> {
  return { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };
}

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });

  const key = getKey();
  if (!key) {
    return res.status(503).json({
      error: 'TODOCNPJ_API_KEY não configurada no servidor.',
    });
  }

  const action = (req.body && req.body.action) || 'search';

  try {
    if (action === 'search') {
      const body: SearchBody = {
        uf: req.body.uf || undefined,
        municipio: req.body.municipio || undefined,
        cnae: req.body.cnae || undefined,
        bairro: req.body.bairro || undefined,
        cep: req.body.cep || undefined,
        razao_social: req.body.razao_social || undefined,
        situacao_cadastral: req.body.situacao_cadastral || 'ATIVA',
        com_telefone: req.body.com_telefone !== false,
        pagina: req.body.pagina || 1,
      };
      Object.keys(body).forEach((k) => {
        if ((body as any)[k] === undefined) delete (body as any)[k];
      });
      const r = await fetch(`${BASE}/pesquisa`, {
        method: 'POST',
        headers: headers(key),
        body: JSON.stringify(body),
      });
      const data = await r.json();
      if (!r.ok) return res.status(r.status).json(data);
      return res.status(200).json({
        total: data.total,
        paginas: data.total_paginas,
        empresas: data.empresas || [],
      });
    }

    if (action === 'detail') {
      const cnpj = String(req.body.cnpj || '').replace(/\D/g, '');
      if (cnpj.length !== 14) return res.status(400).json({ error: 'CNPJ inválido' });
      const r = await fetch(`${BASE}/empresa/${cnpj}`, { headers: headers(key) });
      const data = await r.json();
      if (!r.ok) return res.status(r.status).json(data);
      return res.status(200).json(data.empresa || data);
    }

    if (action === 'enrich') {
      const cnpjs: string[] = (req.body.cnpjs || []).map((c: string) => c.replace(/\D/g, ''))
        .filter((c: string) => c.length === 14)
        .slice(0, 50);
      if (!cnpjs.length) return res.status(400).json({ error: 'Nenhum CNPJ válido' });
      const results = await Promise.all(cnpjs.map(async (cnpj) => {
        try {
          const r = await fetch(`${BASE}/empresa/${cnpj}`, { headers: headers(key) });
          if (!r.ok) return { cnpj, error: `HTTP ${r.status}` };
          const data = await r.json();
          return { cnpj, empresa: data.empresa || data };
        } catch (e: any) {
          return { cnpj, error: String(e?.message || e) };
        }
      }));
      return res.status(200).json({ results });
    }

    return res.status(400).json({ error: 'Ação desconhecida' });
  } catch (e: any) {
    return res.status(500).json({ error: String(e?.message || e) });
  }
}
