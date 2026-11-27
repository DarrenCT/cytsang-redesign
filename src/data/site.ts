// Firm settings & CMS-editable static pages.
// Managed via Pages CMS at src/content/settings/firm.json & pages.json.

import firmRaw from '../content/settings/firm.json';
import pagesRaw from '../content/settings/pages.json';
import { ui, type Locale } from '../i18n/ui';
import { pickText, url } from '../i18n/utils';

export { url };

export const firm = firmRaw;
export const cmsPages = pagesRaw;

export const isDemo = import.meta.env.PUBLIC_IS_DEMO !== 'false';

export const site = {
  name: firm.name,
  shortName: firm.shortName,
  nameZh: firm.nameTc,
  founded: firm.founded,
  tel: firm.tel,
  telHref: firm.telHref,
  fax: firm.fax,
  email: firm.email,
  address: {
    lines: firm.address.linesEn,
    oneLine: firm.address.oneLineEn,
    note: firm.address.noteEn,
    mapQuery: firm.address.mapQuery,
  },
};

export function getNav(locale: Locale) {
  const t = ui[locale].nav;
  return [
    { label: t.about.label, short: t.about.short, path: '/about/' },
    { label: t.practice.label, short: t.practice.short, path: '/practice/' },
    { label: t.people.label, short: t.people.short, path: '/people/' },
    { label: t.contact.label, short: t.contact.short, path: '/contact/' },
  ];
}

export function getFirmName(locale: Locale): string {
  if (locale === 'tc') return firm.nameTc;
  if (locale === 'sc') return firm.nameSc;
  return firm.name;
}

export function getFirmSubName(locale: Locale): string {
  if (locale === 'sc') return firm.nameSc;
  return firm.nameTc;
}

export function getAddress(locale: Locale) {
  if (locale === 'tc') {
    return {
      lines: firm.address.linesTc,
      oneLine: firm.address.oneLineTc,
      note: firm.address.noteTc,
    };
  }
  if (locale === 'sc') {
    return {
      lines: firm.address.linesSc,
      oneLine: firm.address.oneLineSc,
      note: firm.address.noteSc,
    };
  }
  return {
    lines: firm.address.linesEn,
    oneLine: firm.address.oneLineEn,
    note: firm.address.noteEn,
  };
}

export function getOfficeHours(locale: Locale): string {
  return pickText(locale, firm.officeHours.en, firm.officeHours.tc, firm.officeHours.sc);
}

export function getAnnouncement(locale: Locale): string | null {
  if (!firm.announcement?.enabled) return null;
  const text = pickText(locale, firm.announcement.en, firm.announcement.tc, firm.announcement.sc);
  return text || null;
}

export function getUsefulLinks(locale: Locale) {
  return firm.links.map((item) => ({
    label: pickText(locale, item.en, item.tc, item.sc),
    url: item.url,
  }));
}

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(firm.address.mapQuery)}`;
export const appleMapsLink = `https://maps.apple.com/?q=${encodeURIComponent(firm.address.mapQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(firm.address.mapQuery)}&z=17&output=embed`;
