import React, { useState } from 'react';
import { Search, Loader2, Building2, Phone, Mail, MapPin, User, Globe, ClipboardCopy } from 'lucide-react';

type Empresa = {
  cnpj: string;
  razao_social?: string;
  nome_fantasia?: string;
  situacao_cadastral?: string;
  cnae_fiscal_descricao?: string;
  logradouro?: string;
  numero?: string;
  bairro?: string;
  municipio?: string;
  uf?: string;
  cep?: string;
  ddd_telefone_1?: string;
  telefone_1?: string;
  ddd_telefone_2?: string;
  telefone_2?: string;
  email?: string;
  capital_social?: number;
  data_abertura?: string;
  quadro_societario?: { nome: string; qualificacao_socio: string }[];
  website?: string;
  erro?: string;
};

const CNAES_COMPRADORES_PALLET = [
  { code: '4639699', label: 'Comércio atacadista de embalagens' },
  { code: '1623340', label: 'Fabricação de embalagens de madeira (pallets)' },
  { code: '4940000', label: 'Transporte rodoviário de cargas' },
  { code: '5212500', label: 'Armazenagem e logística' },
  { code: '6221100', label: 'Serviços de armazenamento em galpões' },
];

export const ProspectingRealData: React.FC = () => {
  const [uf, setUf] = useState('SP');
  const [cidade, setCidade] = useState('Itupeva');
  const [cnae, setCnae] = useState('');
  const [somenteComTelefone, setSomenteComTelefone] = useState(true);
  const [buscando, setBuscando] = useState(false);
  const [erro, setErro] = useState('');
  const [total, setTotal] = useState(0);
  const [empresas, setEmpresas] = useState<Empresa[]>([]);
  const [detalhando, setDetalhando] = useState<string | null>(null);
  const [copiado, setCopiado] = useState<string | null>(null);

  async function buscar(pagina = 1) {
    setBuscando(true); setErro('');
    try {
      const r = await fetch('/api/prospecting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'search', uf, municipio: cidade, cnae: cnae || undefined,
          com_telefone: somenteComTelefone, pagina,
        }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || `HTTP ${r.status}`);
      setTotal(data.total || 0);
      setEmpresas(data.empresas || []);
    } catch (e: any) {
      setErro(String(e?.message || e));
    } finally {
      setBuscando(false);
    }
  }

  async function detalhar(cnpj: string) {
    setDetalhando(cnpj); setErro('');
    try {
      const r = await fetch('/api/prospecting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'detail', cnpj }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || `HTTP ${r.status}`);
      setEmpresas((prev) => prev.map((e) => e.cnpj === cnpj ? { ...e, ...data } : e));
    } catch (e: any) {
      setErro(String(e?.message || e));
    } finally {
      setDetalhando(null);
    }
  }

  function copiar(empresa: Empresa) {
    const telefone = [empresa.ddd_telefone_1, empresa.telefone_1].filter(Boolean).join(' ');
    const responsavel = empresa.quadro_societario?.[0];
    const texto = [
      `${empresa.nome_fantasia || empresa.razao_social || ''}`,
      `CNPJ: ${empresa.cnpj}`,
      `Atividade: ${empresa.cnae_fiscal_descricao || ''}`,
      `Endereço: ${[empresa.logradouro, empresa.numero, empresa.bairro, empresa.municipio, empresa.uf, empresa.cep].filter(Boolean).join(', ')}`,
      `Telefone: ${telefone || 'não informado'}`,
      `E-mail: ${empresa.email || 'não informado'}`,
      `Responsável: ${responsavel?.nome || 'não informado'} (${responsavel?.qualificacao_socio || ''})`,
    ].join('\n');
    navigator.clipboard.writeText(texto);
    setCopiado(empresa.cnpj);
    setTimeout(() => setCopiado(null), 2000);
  }

  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-cyan-500/20 bg-[#0b1116] p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-cyan-400" />
          <div>
            <h3 className="text-white font-bold text-sm">Prospecção com dados reais da web</h3>
            <p className="text-slate-400 text-xs">Busca na base pública de CNPJs. Ficha completa com telefone, e-mail, endereço e sócios.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <label className="text-xs text-slate-300 space-y-1">
            <span>Estado (UF)</span>
            <input value={uf} onChange={(e) => setUf(e.target.value.toUpperCase().slice(0, 2))}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" placeholder="SP" />
          </label>
          <label className="text-xs text-slate-300 space-y-1">
            <span>Cidade</span>
            <input value={cidade} onChange={(e) => setCidade(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" placeholder="Itupeva" />
          </label>
          <label className="text-xs text-slate-300 space-y-1 col-span-2">
            <span>CNAE (opcional)</span>
            <select value={cnae} onChange={(e) => setCnae(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm">
              <option value="">Todos os nichos</option>
              {CNAES_COMPRADORES_PALLET.map((c) => (
                <option key={c.code} value={c.code}>{c.label}</option>
              ))}
            </select>
          </label>
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={somenteComTelefone}
            onChange={(e) => setSomenteComTelefone(e.target.checked)}
            className="accent-cyan-400" />
          Somente empresas com telefone divulgado
        </label>

        <div className="flex items-center gap-3">
          <button onClick={() => buscar()}
            disabled={buscando || !uf.trim()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs disabled:opacity-50">
            {buscando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            Buscar empresas reais
          </button>
          {total > 0 && <span className="text-xs text-cyan-300">{total.toLocaleString('pt-BR')} empresas encontradas</span>}
        </div>

        {erro && <p className="text-xs text-red-400">{erro}</p>}
      </div>

      <div className="space-y-3">
        {empresas.map((e) => (
          <article key={e.cnpj} className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="text-white font-bold text-sm">{e.nome_fantasia || e.razao_social || e.cnpj}</h4>
                <p className="text-slate-400 text-xs">{e.razao_social}</p>
              </div>
              <span className="text-[10px] font-mono px-2 py-1 rounded bg-cyan-500/10 text-cyan-300">{e.cnpj}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              {e.cnae_fiscal_descricao && <p className="flex gap-2"><Building2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />{e.cnae_fiscal_descricao}</p>}
              {(e.logradouro || e.municipio) && <p className="flex gap-2"><MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />{[e.logradouro, e.numero, e.bairro, e.municipio, e.uf, e.cep].filter(Boolean).join(', ')}</p>}
              {e.telefone_1 && <p className="flex gap-2"><Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />({e.ddd_telefone_1}) {e.telefone_1}</p>}
              {e.email && <p className="flex gap-2"><Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />{e.email}</p>}
              {e.quadro_societario?.[0] && <p className="flex gap-2"><User className="w-3.5 h-3.5 text-cyan-400 shrink-0" />{e.quadro_societario[0].nome} — {e.quadro_societario[0].qualificacao_socio}</p>}
              {e.capital_social != null && <p className="flex gap-2"><Globe className="w-3.5 h-3.5 text-cyan-400 shrink-0" />Capital social: R$ {Number(e.capital_social).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>}
            </div>

            <div className="flex flex-wrap gap-2">
              <button onClick={() => detalhar(e.cnpj)} disabled={detalhando === e.cnpj}
                className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-bold disabled:opacity-50">
                {detalhando === e.cnpj ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Ver ficha completa'}
              </button>
              <button onClick={() => copiar(e)}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-300 text-xs font-bold">
                <ClipboardCopy className="w-3.5 h-3.5" />
                {copiado === e.cnpj ? 'Copiado!' : 'Copiar dados do lead'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
