import { marked } from 'marked';
import type { Locale } from './ui';

export type { Locale };

/** Prefix an internal path with the configured Astro base (e.g. /cytsang-redesign on GitHub Pages). */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

/** Build a locale-prefixed internal URL ('/' for EN, '/tc/...' for TC, '/sc/...' for SC). */
export function localePath(path = '/', locale: Locale = 'en'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') return url(normalized);
  return url(`/${locale}${normalized}`);
}

/** Strip base prefix and leading /tc or /sc from an Astro pathname, returning a clean locale-free path. */
export function stripBaseAndLocale(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  let p = pathname;
  if (base && p.startsWith(base)) {
    p = p.slice(base.length) || '/';
  }
  p = p.replace(/^\/(tc|sc)(?=\/|$)/, '') || '/';
  if (!p.startsWith('/')) p = `/${p}`;
  if (!p.endsWith('/')) p = `${p}/`;
  return p;
}

/** Convert the current page pathname into the equivalent URL in another locale. */
export function switchLocaleUrl(currentPathname: string, targetLocale: Locale): string {
  const clean = stripBaseAndLocale(currentPathname);
  if (clean === '/404/' || clean === '/404.html/') {
    return localePath('/', targetLocale);
  }
  return localePath(clean, targetLocale);
}

/** Normalize a Pages CMS reference path (e.g. "src/content/people/tsang.json" or "tsang") into its collection id. */
export function normalizeRefId(ref: string): string {
  const trimmed = ref.trim();
  const base = trimmed.split('/').pop() ?? trimmed;
  return base.replace(/\.(json|md|mdx|ya?ml)$/i, '');
}

/** Pick localized string with graceful fallback: sc -> tc -> en, tc -> en. */
export function pickText(
  locale: Locale,
  en?: string | null,
  tc?: string | null,
  sc?: string | null,
): string {
  const clean = (v?: string | null) => (v && v.trim().length > 0 ? v.trim() : undefined);
  if (locale === 'sc') return clean(sc) ?? clean(tc) ?? clean(en) ?? '';
  if (locale === 'tc') return clean(tc) ?? clean(en) ?? '';
  return clean(en) ?? '';
}

/** Pick localized non-empty array with graceful fallback: sc -> tc -> en, tc -> en. */
export function pickList<T>(
  locale: Locale,
  en?: T[] | null,
  tc?: T[] | null,
  sc?: T[] | null,
): T[] {
  const ok = (v?: T[] | null) => (v && v.length > 0 ? v : undefined);
  if (locale === 'sc') return ok(sc) ?? ok(tc) ?? ok(en) ?? [];
  if (locale === 'tc') return ok(tc) ?? ok(en) ?? [];
  return ok(en) ?? [];
}

/** Compute a clean 1-character monogram initial from an English name when none is explicitly set. */
export function computeInitial(name: string, explicit?: string | null): string {
  if (explicit && explicit.trim()) return explicit.trim().slice(0, 1).toUpperCase();
  const stripped = name.replace(/^(Mr|Ms|Mrs|Miss|Dr)\.?\s+/i, '').trim();
  return (stripped.slice(0, 1) || name.slice(0, 1) || '•').toUpperCase();
}

/** Render Markdown from CMS JSON fields to HTML synchronously. */
export function renderMarkdown(md: string): string {
  return marked.parse(md, { async: false }) as string;
}
