/**
 * Paleta unica do site publico (tema "TINTA", grafite + ambar).
 *
 * Os componentes devem importar dai e NUNCA escrever hex solto: assim a virada
 * de tema acontece em um lugar so. Os valores apontam para as variaveis CSS de
 * `src/index.css` (@theme), entao Tailwind (`bg-ink`, `text-muted`) e estilo
 * inline (`style={{ color: INK }}`) ficam sempre sincronizados.
 *
 * Referencia historica: o site anterior usava #121414 com glow ambar (#fabd00)
 * e roxo neon (#5203d5). O tema papel (#FBF9F4) durou de 10/12/2026 a 12/12/2026.
 */
export const PAPER = 'var(--color-paper)';
export const PAPER_2 = 'var(--color-paper-2)';
export const CARD = 'var(--color-card)';
export const INK = 'var(--color-ink)';
export const INK_2 = 'var(--color-ink-2)';
export const MUTED = 'var(--color-muted)';
export const RULE = 'var(--color-rule)';
export const HAIRLINE = 'var(--color-hairline)';
export const ACCENT = 'var(--color-accent)';
export const ACCENT_SOFT = 'var(--color-accent-soft)';
export const ON_ACCENT = 'var(--color-on-accent)';
/** Crimson mantido apenas como sinalizacao pontual (alerta, risco de preco). */
export const CRIMSON = 'var(--color-crimson)';
export const CYAN = 'var(--color-cyan)';
export const VIOLET = 'var(--color-violet)';

export const MONO = { fontFamily: '"Geist Mono", "JetBrains Mono", monospace' };
export const DISPLAY = { fontFamily: '"Archivo", "Plus Jakarta Sans", sans-serif' };

/** Fio de 1px padrao do tema. */
export function hairline(style: Record<string, unknown> = {}): Record<string, unknown> {
  return { borderColor: RULE, borderStyle: 'solid', ...style };
}
