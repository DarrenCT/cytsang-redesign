import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const iconNames = [
  'scales', 'briefcase', 'family', 'star', 'injury', 'document', 'seal', 'rings',
  'house', 'shield', 'users', 'globe', 'chart', 'lock', 'will',
] as const;

const optStr = z.string().nullish();
const optStrList = z.array(z.string()).nullish().transform((v) => (v ?? []).filter(Boolean));
const faqItem = z.object({ q: z.string(), a: z.string() });
const ctaBlock = z
  .object({
    heading: optStr,
    text: optStr,
  })
  .nullish();

const localizedPersonFields = z
  .object({
    name: optStr,
    role: optStr,
    summary: optStr,
    practice: optStr,
    academic: optStrList,
    admissions: optStrList,
    qualifications: optStrList,
  })
  .nullish();

const people = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/people' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    active: z.boolean().default(true),
    featuredOnHome: z.boolean().default(false),
    group: z.enum(['leadership', 'team']).default('team'),
    order: z.number().default(10),
    photo: optStr,
    initial: optStr,
    summary: optStr,
    practice: optStr,
    academic: optStrList,
    admissions: optStrList,
    qualifications: optStrList,
    tc: localizedPersonFields,
    sc: localizedPersonFields,
  }),
});

const localizedPracticeFields = z
  .object({
    title: optStr,
    summary: optStr,
    lede: optStr,
    overview: optStr,
    matters: optStrList,
    faqs: z.array(faqItem).nullish(),
    cta: ctaBlock,
  })
  .nullish();

const practice = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/practice' }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(10),
    icon: z.enum(iconNames).default('scales'),
    kind: z.enum(['contentious', 'advisory', 'service']).default('contentious'),
    featured: z.boolean().default(false),
    summary: z.string(),
    lede: z.string(),
    overview: z.string(),
    matters: optStrList,
    contacts: optStrList,
    related: optStrList,
    faqs: z.array(faqItem).nullish().transform((v) => v ?? []),
    cta: ctaBlock,
    tc: localizedPracticeFields,
    sc: localizedPracticeFields,
  }),
});

export const collections = { people, practice };
