import { describe, it, expect } from 'vitest';
import {
  docsEn,
  docsTr,
  getDocTranslations,
  getDocSectionSeo,
} from '../../src/docs/i18n';
import enUsageRaw from '../../docs/en/USAGE.md?raw';
import trUsageRaw from '../../docs/tr/USAGE.md?raw';
import i18nTypesRaw from '../../src/docs/i18n/types.ts?raw';
import i18nEnRaw from '../../src/docs/i18n/en.ts?raw';
import i18nTrRaw from '../../src/docs/i18n/tr.ts?raw';
import i18nIndexRaw from '../../src/docs/i18n/index.ts?raw';

describe('Docs i18n Architecture & TR/EN Usage Guides', () => {
  it('should have exact 1:1 key parity between EN and TR portal, category, and SEO dictionaries', () => {
    expect(Object.keys(docsTr.portal).sort()).toEqual(Object.keys(docsEn.portal).sort());
    expect(Object.keys(docsTr.categories).sort()).toEqual(Object.keys(docsEn.categories).sort());
    expect(Object.keys(docsTr.seo).sort()).toEqual(Object.keys(docsEn.seo).sort());

    Object.values(docsEn.portal).forEach((v) => expect(v.trim().length).toBeGreaterThan(0));
    Object.values(docsTr.portal).forEach((v) => expect(v.trim().length).toBeGreaterThan(0));
    Object.values(docsEn.seo).forEach((s) => {
      expect(s.title.trim().length).toBeGreaterThan(0);
      expect(s.description.trim().length).toBeGreaterThan(0);
    });
    Object.values(docsTr.seo).forEach((s) => {
      expect(s.title.trim().length).toBeGreaterThan(0);
      expect(s.description.trim().length).toBeGreaterThan(0);
    });
  });

  it('should resolve TR, EN, and fallback languages via getDocTranslations and getDocSectionSeo', () => {
    expect(getDocTranslations('tr').portal.brandSubtitle).toBe('Dokümantasyon');
    expect(getDocTranslations('en').portal.brandSubtitle).toBe('Documentation');
    expect(getDocTranslations('de').portal.brandSubtitle).toBe('Documentation');

    expect(getDocSectionSeo('tr', 'columns').title).toContain('Sütun');
    expect(getDocSectionSeo('en', 'columns').title).toContain('Column');
    expect(getDocSectionSeo('en', 'non-existent')).toEqual(docsEn.seo.quickstart);
  });

  it('should keep TR and EN USAGE markdown guides concise (under 300 lines) and cross-linked', () => {
    expect(enUsageRaw.split('\n').length).toBeLessThanOrEqual(300);
    expect(trUsageRaw.split('\n').length).toBeLessThanOrEqual(300);
    expect(enUsageRaw).toContain('../tr/USAGE.md');
    expect(trUsageRaw).toContain('../en/USAGE.md');
  });

  it('should keep all src/docs/i18n modules strictly under 300 lines', () => {
    const modules = [i18nTypesRaw, i18nEnRaw, i18nTrRaw, i18nIndexRaw];
    modules.forEach((raw) => {
      expect(raw.split('\n').length).toBeLessThanOrEqual(300);
    });
  });
});
