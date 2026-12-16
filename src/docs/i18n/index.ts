import { DocLang, DocSectionSeoMeta, DocTranslationSchema } from './types';
import { docsEn } from './en';
import { docsTr } from './tr';

export type { DocLang, DocSectionSeoMeta, DocTranslationSchema } from './types';
export { docsEn } from './en';
export { docsTr } from './tr';

const DOC_DICTIONARIES: Record<DocLang, DocTranslationSchema> = {
  en: docsEn,
  tr: docsTr,
};

export function getDocTranslations(lang: DocLang | string): DocTranslationSchema {
  return lang === 'tr' ? DOC_DICTIONARIES.tr : DOC_DICTIONARIES.en;
}

export function getDocSectionSeo(
  lang: DocLang | string,
  sectionId: string
): DocSectionSeoMeta {
  const dict = getDocTranslations(lang);
  return dict.seo[sectionId] ?? dict.seo.quickstart;
}
