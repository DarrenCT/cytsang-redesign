import { getCollection } from 'astro:content';
import type { Locale } from '../i18n/ui';
import { computeInitial, normalizeRefId, pickList, pickText, url } from '../i18n/utils';

export interface LocalizedPerson {
  id: string;
  name: string;
  secondaryName: string;
  secondaryLang: string;
  role: string;
  group: 'leadership' | 'team';
  order: number;
  featuredOnHome: boolean;
  photo: string | null;
  initial: string;
  summary: string;
  practice: string;
  academic: string[];
  admissions: string[];
  qualifications: string[];
}

/** Load all active people in display order, resolved for the requested locale. */
export async function getPeople(locale: Locale): Promise<LocalizedPerson[]> {
  const entries = await getCollection('people');
  return entries
    .filter((entry) => entry.data.active !== false)
    .sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name))
    .map((entry) => {
      const d = entry.data;
      const photoPath = d.photo && d.photo.trim() ? url(d.photo.trim()) : null;
      const name = pickText(locale, d.name, d.tc?.name, d.sc?.name);
      const secondaryName =
        locale === 'en' ? pickText('tc', d.name, d.tc?.name, d.sc?.name) : d.name;
      const secondaryLang = locale === 'en' ? 'zh-Hant' : 'en';

      return {
        id: entry.id,
        name,
        secondaryName: secondaryName !== name ? secondaryName : '',
        secondaryLang,
        role: pickText(locale, d.role, d.tc?.role, d.sc?.role),
        group: d.group,
        order: d.order,
        featuredOnHome: d.featuredOnHome,
        photo: photoPath,
        initial: computeInitial(d.name, d.initial),
        summary: pickText(locale, d.summary, d.tc?.summary, d.sc?.summary),
        practice: pickText(locale, d.practice, d.tc?.practice, d.sc?.practice),
        academic: pickList(locale, d.academic, d.tc?.academic, d.sc?.academic),
        admissions: pickList(locale, d.admissions, d.tc?.admissions, d.sc?.admissions),
        qualifications: pickList(locale, d.qualifications, d.tc?.qualifications, d.sc?.qualifications),
      };
    });
}

export async function getFeaturedPeople(locale: Locale): Promise<LocalizedPerson[]> {
  const all = await getPeople(locale);
  const flagged = all.filter((p) => p.featuredOnHome);
  return flagged.length > 0 ? flagged : all.slice(0, 2);
}

/** Safely resolve Pages CMS contact references — never throws if a lawyer was deactivated or removed. */
export function resolvePeopleRefs(refs: string[], activePeople: LocalizedPerson[]): LocalizedPerson[] {
  const byId = new Map(activePeople.map((p) => [p.id, p]));
  const result: LocalizedPerson[] = [];
  for (const ref of refs) {
    const id = normalizeRefId(ref);
    const match = byId.get(id);
    if (match && !result.some((p) => p.id === match.id)) {
      result.push(match);
    }
  }
  return result;
}
