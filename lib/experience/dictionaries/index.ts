import { useRouter } from 'next/router';

import { en, type ExperienceDictionary } from './en';
import { es } from './es';
import { pt } from './pt';
import type { Locale } from '../../i18n';

/**
 * HAESSLER WORLD namespace.
 *
 * The experience ships in EN + ES + PT, the same three locales as the legacy
 * site. Every visible string comes from here; unknown locales still fall back
 * to English rather than rendering a blank page.
 */
export type { ExperienceDictionary } from './en';

export const experienceLocales: Locale[] = ['en', 'es', 'pt'];

const dictionaries: Partial<Record<Locale, ExperienceDictionary>> = {
  en,
  es,
  pt,
};

export const getExperienceDictionary = (
  locale?: string | null
): ExperienceDictionary =>
  dictionaries[(locale ?? 'en') as Locale] ?? en;

/** Client hook. Safe on first render: falls back to English. */
export const useExperienceTranslation = (): ExperienceDictionary => {
  const router = useRouter();
  return getExperienceDictionary(router.locale);
};
