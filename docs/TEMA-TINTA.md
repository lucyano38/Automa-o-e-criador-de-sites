# TEMA TINTA — sistema de tema e motion do site publico

Vigorando desde 12/12/2026. Substitui o tema papel (`docs/TEMA-PAPEL.md`, que fica
no repositorio so como referencia historica).

## Por que a virada

O tema papel (papel `#FBF9F4`, tinta `#060605`, carmesim `#B62419`) deixou o site
claro demais e perdeu a identidade tecnologica que o dominio tinha antes. O dono
pediu o background e a paleta do site anterior de volta, com uma camada de
animacao de verdade.

## Tokens (fonte unica de verdade)

Tudo sai de `@theme` em [src/index.css](../src/index.css). Os componentes importam
de [src/theme/palette.ts](../src/theme/palette.ts) ou usam as classes Tailwind
(`bg-paper`, `text-ink`, `border-rule`).

| Token | Hex | Uso |
|---|---|---|
| `--color-paper` | `#0D1011` | fundo de pagina e de secao |
| `--color-paper-2` | `#12171A` | faixas alternadas, chips |
| `--color-card` | `#171D21` | superficie de cartao |
| `--color-card-2` | `#1D242A` | estado hover de superficie |
| `--color-ink` | `#F2EFE6` | texto forte **e** preenchimento do botao primario |
| `--color-ink-2` | `#CFCABF` | texto de apoio |
| `--color-muted` | `#8D9AA0` | rotulos e legendas |
| `--color-rule` | `#29323A` | fios e bordas |
| `--color-hairline` | `rgba(242,239,230,0.10)` | fio de 1px sobre superficie |
| `--color-accent` | `#FABD00` | âmbar: CTA, regra ativa, hover, metrica |
| `--color-accent-soft` | `rgba(250,189,0,0.12)` | fundo de icone e chip de acento |
| `--color-on-accent` | `#14120A` | texto sobre âmbar |
| `--color-crimson` | `#FF5F4D` | alerta pontual (nunca CTA) |
| `--color-success` | `#3DDC97` | pago / confirmado |
| `--color-cyan` | `#45E0D2` | dados, nodes, bullets tecnicos |
| `--color-violet` | `#A974FF` | glow secundario do fundo |

Regra de contraste: `INK` e ao mesmo tempo a cor do texto e o preenchimento do
botao primario. Como o tema e escuro, `INK` ficou claro: `bg-ink` = botao claro
com texto `var(--color-paper)` (escuro). Bloco `background: INK` + `color: PAPER`
se inverte sozinho e continua legivel.

## Background

[src/components/TechBackground.tsx](../src/components/TechBackground.tsx) monta uma
camada fixa atras de todo o site publico (e da `/vitrine`):

1. glow radial âmbar + violeta + ciano (no `body`)
2. grelha blueprint com deriva lenta (`.bg-grid-pattern` + `.anim-grid-drift`)
3. rede de nos e fios em canvas 2D (sem WebGL, DPR limitado a 2, pausa com a aba oculta)
4. varredura vertical lenta + vinheta

As secoes usam `.band-veil` / `.band-veil-alt` (veu translucido) em vez de pintar
`#FBF9F4` solido, que era o que abafava o fundo antes.

## Camada de motion

Primitivos reutilizaveis em [src/motion/index.tsx](../src/motion/index.tsx), todos
com `useReducedMotion()` entregando o estado final:

| Primitivo | Uso |
|---|---|
| `ScrollProgress` | fio âmbar de progresso no topo |
| `Reveal` | entrada com deslocamento ao entrar na viewport |
| `StaggerGroup` / `StaggerItem` | cascata automatica (planos, ficha tecnica) |
| `LineMaskTitle` | titulo subendo atras de mascara, linha a linha (`as="h1"` quando e o titulo principal) |
| `ScrambleText` | rotulo "decodificado" caractere a caractere |
| `CountUp` | metricas contando ao aparecer |
| `MagneticButton` | botao que segue o cursor |
| `Tilt` | inclinacao 3D + brilho no cartao |
| `Spotlight` | brilho que segue o cursor dentro do cartao |
| `TextShimmer` | gradiente varrendo o rotulo |
| `useParallax`, `useScrollProgress` | deslocamento e progresso ligados ao scroll |

Utilitarios de CSS: `.anim-ring`, `.anim-blink`, `.anim-scan`, `.anim-float`,
`.anim-spin-slow`, `.anim-grid-drift`, `.tech-marquee`, `.sheen-host`, `.rim-hover`,
`.reveal`, `.line-mask`, `.rule-fill`.

`html[data-motion="off"]` desliga tudo. O botao **"Menos movimento"** no rodape
(`Footer.tsx`) grava `localStorage['fd-motion']` e marca o atributo; um script inline
em [index.html](../index.html) reaplica a preferencia antes da primeira pintura e
`useMotionPreference()` (em `src/motion/index.tsx`) junta a preferencia do sistema
(`prefers-reduced-motion`) com o botao — entao o interruptor derruba tanto o CSS
quanto os kits de JS, inclusive o canvas do fundo (que vira quadro estatico).

## Cartao de compartilhamento e SEO

- `public/og.jpg` (1200x630, ~110 kB): regerar com `powershell scripts/gera-og.ps1`.
  Ele desenha a mesma paleta (grafite + glow âmbar/violeta/ciano + rede de nos), entao
  mexer nos tokens exige rodar o script de novo.
- `index.html` traz `og:image`, `og:url`, `og:locale`, `canonical` e `twitter:image`
  (e-mail/WhatsApp mostram o cartao grande).
- `public/robots.txt` libera as paginas publicas e bloqueia area logada + `api/`;
  `public/sitemap.xml` lista `/` e `/vitrine`.

## Como nao quebrar

- **Nunca escreva hex solto** em componente publico: use os tokens. Hex solto e o
  motivo de a virada de tema ter custado ~400 substituicoes.
- Scripts de remapeamento usados na virada ficaram no repositorio
  (`remap-theme.cjs`, `remap-pass2.cjs`, `audit-contrast.cjs`, `audit-css.cjs`) para
  o proximo ajuste de paleta. `audit-css.cjs` compara o CSS com a versao publicada e
  avisa se algum utilitario ainda usado desapareceu.
- Antes de publicar: `npx tsc --noEmit` e `npx vite build`.
- Depois de publicar, rodar o Lighthouse (pegou bugs reais de tema/contraste e de formulario):

  ```powershell
  $env:CHROME_PATH = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
  npx --yes lighthouse https://focoemdados.com.br --only-categories=accessibility,seo --output-path=lh.json
  ```

  Meta: acessibilidade 100. O primeiro passe deu 87 por label sem `htmlFor`, `select` sem nome,
  `dt`/`dd` fora de `dl`, salto de `h2` para `h4` e `input type=range` sem `aria-label`.
  Sem leitura de imagem disponivel, a conferencia visual e feita assim: `vite preview` +
  Edge headless `--dump-dom` (conta classes: `line-mask`, `band-veil`, `anim-pop`) e
  `--screenshot` com medicao de luminancia por regiao em PowerShell (System.Drawing).
- Area privada nao herda o tema: as rotas `/dashboard`, `/prospecting`, `/crm`,
  `/content`, `/data-analysis`, `/site-builder`, `/produtividade`, `/editor-pro` e
  `/login` mantem `bg-[#0d0f10]` + classes Tailwind proprias. `ExecutionDashboard`
  e `AnimatedTechBackground` (controles do radar) ficaram de fora do remapeamento.
