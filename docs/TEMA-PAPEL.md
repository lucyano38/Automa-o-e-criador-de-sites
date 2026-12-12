# TEMA PAPEL — spec de conversão (referência: `src/components/ServiceVitrineScreen.tsx`)

> **REVOGADO em 12/12/2026.** O site público voltou ao tema escuro/tecnológico
> (TINTA): veja [TEMA-TINTA.md](TEMA-TINTA.md). Este arquivo fica só como
> referência histórica dos tokens que chegaram a ficar no ar de 10/12 a 12/12.

Objetivo: todo o site público precisa parecer a vitrine nova. Nada de neon, gradiente,
glassmorphism ou cantos arredondados. Editorial-técnico: papel, tinta, um acento, fios de 1px.

## Tokens (use exatamente estes valores)

| Token | Hex | Uso |
|---|---|---|
| PAPER | `#FBF9F4` | fundo de página e de seção |
| PAPER_2 | `#F3F0E8` | faixas alternadas, chips, tabela zebrada |
| CARD | `#FFFFFF` | cartão com fio de 1px |
| INK | `#060605` | todo texto e blocos de tinta (botão primário) |
| INK_2 | `#2A2823` | texto de apoio forte |
| MUTED | `#5E615A` | rótulos, legendas, textos secundários |
| RULE | `#C7C7BF` | linhas e bordas (`1px solid`) |
| ACCENT | `#B62419` | carmesim: CTA, número de índice, regra ativa, hover |

Regra do acento: **no máximo 2 elementos carmesim por bloco**. O resto é tinta/papel.

## Tipografia

```tsx
const DISPLAY = { fontFamily: '"Archivo", "Plus Jakarta Sans", sans-serif' };
const MONO = { fontFamily: '"Geist Mono", "JetBrains Mono", monospace' };
```

- Títulos (h1/h2/h3): Archivo, `fontWeight: 700`, `letterSpacing: '-0.02em'`.
- Rótulos/eyebrow/badges/notas: Geist Mono, `fontSize: 10-11px`, `letterSpacing: '0.16em'`, `textTransform: 'uppercase'`, cor MUTED.
- Corpo: Archivo 14-15px, cor INK ou INK_2, `lineHeight: 1.65`.
- Números de série (`FIG. 01`, `01`, `Nº 12`): Geist Mono, ACCENT.

## Geometria

- `borderRadius: 0` em tudo (substitua `rounded-xl/2xl/3xl/full` — exceto um ponto de status, que pode ser um quadrado de 6px).
- Borda: `1px solid #C7C7BF` (ou `rgba(6,6,5,0.12)`), sem `shadow-*`, sem `backdrop-blur`.
- Separe blocos com fio horizontal (`borderBottom`) em vez de sombra.
- Espaçamento generoso: `py-16 sm:py-20` por seção, `gap-6` entre cartões.

## Botões

| Antes | Depois |
|---|---|
| `bg-cyan-400 text-slate-950` | `btn-ink` (tinta + texto papel) |
| `bg-gradient-to-r from-cyan-500 to-emerald-500 text-white` | `btn-crimson` (carmesim + texto branco) |
| contorno | `btn-hairline` (fio `#C7C7BF`, texto tinta) |

Classes utilitárias `btn-ink`, `btn-crimson`, `btn-hairline`, `paper-eyebrow`, `paper-hairline`
já existem em `src/index.css`. Pode usar `style={{...}}` inline quando precisar dos tokens exatos.

## Mapa de conversão obrigatório

| Classe antiga | Classe nova |
|---|---|
| `bg-slate-950`, `bg-slate-900`, `bg-[#0b0e10]`, `bg-[#0e1011]`, `bg-[#0d0f10]`, `bg-black/*` | `bg-paper` ou `bg-card` |
| `bg-white/5`, `bg-white/10`, `glass-card` | `bg-card` + `paper-hairline` |
| `text-white`, `text-slate-100`, `text-slate-200`, `text-slate-300` | `text-ink` |
| `text-slate-400`, `text-slate-500` | `text-muted` |
| `text-cyan-300/400`, `text-emerald-300/400`, `text-amber-300/400`, `text-purple-300/400`, `text-violet-400`, `text-pink-400` | `text-muted` para rótulo, `text-crimson` só para destaque real |
| `border-white/10`, `border-slate-700/800`, `border-cyan-500/20` | `border-[#E4E0D5]` |
| `bg-gradient-to-* ... bg-clip-text text-transparent` | texto sólido `text-ink` (sem gradiente) |
| `shadow-xl/2xl`, `shadow-cyan-500/20` | remover |
| `backdrop-blur-*` | remover |
| `rounded-md/lg/xl/2xl/3xl` | `rounded-none` |
| `from-cyan-400 to-teal-400` (faixa decorativa) | `bg-paper-2` ou `bg-ink` |

## O que NÃO pode mudar

1. Não alterar props, handlers, estados, rotas, `id` de âncoras (`servicos-precos`, `portfolio`, `sobre`, `faq`, `contato-section`), `data-*` ou textos de WhatsApp.
2. Não editar `src/components/ServiceVitrineScreen.tsx` (é a referência).
3. Não apagar código de feature (Editor Pro, CRM, pipeline continuam no repositório, só fora da navegação).
4. Não rodar `npm run build` nem `tsc` (o dono da tarefa valida no final) e não fazer commit.
5. Manter responsivo: grids `sm:`/`lg:` preserved, alvos de toque ≥ 44px no mobile.

## Formato de entrega

Responda em no máximo 8 linhas: arquivos tocados, o que mudou em cada um, e o que ficou por conferir.
