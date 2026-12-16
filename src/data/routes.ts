import { copy } from './content';

export const languages = ['eu', 'fr'] as const;
export type Lang = typeof languages[number];
export type Page = keyof typeof copy.eu.urls;
export interface Route { lang: Lang; page: Page }

export const routes = languages.flatMap(lang =>
  (Object.keys(copy[lang].urls) as Page[]).map(page => ({lang, page}))
);

export function pathFor(lang: Lang, page: Page) {
  const slug = copy[lang].urls[page];
  return '/' + lang + '/' + (slug ? slug + '/' : '');
}

export function descriptionFor({ lang, page }: Route) {
  const t = copy[lang];
  return {
    home: t.intro, school: t.schoolIntro, daily: t.dailyIntro, hours: t.hourIntro,
    meals: t.mealIntro, association: t.assocIntro, contact: t.contactIntro
  }[page];
}
