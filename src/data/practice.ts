import { getCollection, type CollectionEntry } from 'astro:content';
import { ui, type Locale } from '../i18n/ui';
import { normalizeRefId, pickList, pickText } from '../i18n/utils';

export type PracticeEntry = CollectionEntry<'practice'>;
export type PracticeKind = PracticeEntry['data']['kind'];
export type PracticeIcon = PracticeEntry['data']['icon'];

export interface LocalizedPractice {
  id: string;
  order: number;
  icon: PracticeIcon;
  kind: PracticeKind;
  featured: boolean;
  title: string;
  summary: string;
  lede: string;
  overview: string;
  matters: string[];
  contacts: string[];
  related: string[];
  faqs: { q: string; a: string }[];
  cta?: { heading?: string; text?: string };
}

/** All practice areas in display order, resolved for the requested locale. */
export async function getPracticeAreas(locale: Locale): Promise<LocalizedPractice[]> {
  const entries = await getCollection('practice');
  return entries
    .sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title))
    .map((entry) => {
      const d = entry.data;
      const ctaHeading = pickText(locale, d.cta?.heading, d.tc?.cta?.heading, d.sc?.cta?.heading);
      const ctaText = pickText(locale, d.cta?.text, d.tc?.cta?.text, d.sc?.cta?.text);

      return {
        id: entry.id,
        order: d.order,
        icon: d.icon,
        kind: d.kind,
        featured: d.featured,
        title: pickText(locale, d.title, d.tc?.title, d.sc?.title),
        summary: pickText(locale, d.summary, d.tc?.summary, d.sc?.summary),
        lede: pickText(locale, d.lede, d.tc?.lede, d.sc?.lede),
        overview: pickText(locale, d.overview, d.tc?.overview, d.sc?.overview),
        matters: pickList(locale, d.matters, d.tc?.matters, d.sc?.matters),
        contacts: d.contacts,
        related: d.related,
        faqs: pickList(locale, d.faqs, d.tc?.faqs, d.sc?.faqs),
        cta: ctaHeading || ctaText ? { heading: ctaHeading || undefined, text: ctaText || undefined } : undefined,
      };
    });
}

/** Safely resolve related practice area references — never throws if a slug was removed. */
export function resolveRelatedPractice(refs: string[], allAreas: LocalizedPractice[]): LocalizedPractice[] {
  const byId = new Map(allAreas.map((a) => [a.id, a]));
  const result: LocalizedPractice[] = [];
  for (const ref of refs) {
    const id = normalizeRefId(ref);
    const match = byId.get(id);
    if (match && !result.some((a) => a.id === match.id)) {
      result.push(match);
    }
  }
  return result;
}

export function getApproachSteps(kind: PracticeKind, locale: Locale) {
  return ui[locale].approach[kind];
}
