export type DocLang = 'tr' | 'en';

export interface DocSectionSeoMeta {
  title: string;
  description: string;
}

export interface DocTranslationSchema {
  portal: {
    brandSubtitle: string;
    searchPlaceholder: string;
    noResults: string;
    openStudio: string;
    backToHome: string;
    toggleTheme: string;
    toggleLang: string;
    previousSection: string;
    nextSection: string;
    copyCode: string;
    copiedCode: string;
    liveDemoTitle: string;
  };
  categories: {
    all: string;
    text: string;
    numeric: string;
    choice: string;
    structured: string;
    visual: string;
  };
  seo: Record<string, DocSectionSeoMeta>;
}
