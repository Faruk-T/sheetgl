import { useState, useMemo, useEffect, useCallback } from 'react';
import {
  ColumnCategory,
  DocsPortalProps,
  DocSubItem,
  getDocThemeColors,
} from '../types';
import { buildDocSections } from '../sectionRegistry';
import { parseDocSubPath, serializeDocSubPath } from '../utils/docRouting';

export function useDocsPortal({
  isDark,
  lang,
  initialSection,
  initialSectionId,
  initialSubPath,
  onSectionChange,
}: Pick<
  DocsPortalProps,
  'isDark' | 'lang' | 'initialSection' | 'initialSectionId' | 'initialSubPath' | 'onSectionChange'
>) {
  const isTR = lang === 'tr';
  const resolvedInitialSection = initialSectionId || initialSection || 'quickstart';
  const initialParsed = parseDocSubPath(resolvedInitialSection, initialSubPath);

  const [activeSectionId, setActiveSectionId] = useState<string>(resolvedInitialSection);
  const [activeSubId, setActiveSubId] = useState<string>(initialParsed.subId);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    [resolvedInitialSection]: true,
    columns: true,
    validation: true,
  });
  const [expandedSubItems, setExpandedSubItems] = useState<Record<string, boolean>>(
    initialParsed.expandSubId ? { [initialParsed.expandSubId]: true } : {}
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [colCategoryFilter, setColCategoryFilter] = useState<ColumnCategory>('all');
  const [selectedColumnType, setSelectedColumnType] = useState<string | null>(
    initialParsed.columnType
  );
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 900 : false
  );
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 900;
      setIsMobile(mobile);
      if (!mobile) setMobileSidebarOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const nextSec = initialSectionId || initialSection;
  const [prevRouteKey, setPrevRouteKey] = useState<string>(
    `${nextSec || ''}::${initialSubPath || ''}`
  );
  const currentRouteKey = `${nextSec || ''}::${initialSubPath || ''}`;
  if (nextSec && currentRouteKey !== prevRouteKey) {
    setPrevRouteKey(currentRouteKey);
    const parsed = parseDocSubPath(nextSec, initialSubPath);
    setActiveSectionId(nextSec);
    setSelectedColumnType(parsed.columnType);
    setActiveSubId(parsed.subId);
    setExpandedSections((prev) => ({ ...prev, [nextSec]: true }));
    if (parsed.expandSubId) {
      setExpandedSubItems((prev) => ({ ...prev, [parsed.expandSubId!]: true }));
    }
  }

  useEffect(() => {
    if (!initialSubPath) return;
    const sec = initialSectionId || initialSection || 'quickstart';
    const parsed = parseDocSubPath(sec, initialSubPath);
    if (!parsed.subId) return;
    const timer = setTimeout(() => {
      const targetEl = document.getElementById(parsed.subId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }, 80);
    return () => clearTimeout(timer);
  }, [initialSectionId, initialSection, initialSubPath]);

  const colors = useMemo(() => getDocThemeColors(isDark), [isDark]);

  const handleSelectColumnType = useCallback(
    (colType: string | null, syncUrl: boolean = true) => {
      setSelectedColumnType(colType);
      if (colType) {
        setActiveSubId(`col-type-${colType}-overview`);
        setExpandedSubItems((prev) => ({ ...prev, [`col-type-${colType}`]: true }));
        if (syncUrl) onSectionChange?.('columns', `${colType}/overview`);
      } else {
        setActiveSubId('col-playground');
        if (syncUrl) onSectionChange?.('columns', undefined);
      }
      const mainEl = document.getElementById('docs-main-scroll');
      if (mainEl) mainEl.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [onSectionChange]
  );

  const sections = useMemo(
    () =>
      buildDocSections({
        isDark,
        isTR,
        colors,
        colCategoryFilter,
        onCategoryFilterChange: setColCategoryFilter,
        selectedColumnType,
        onSelectColumnType: handleSelectColumnType,
      }),
    [isDark, isTR, colors, colCategoryFilter, selectedColumnType, handleSelectColumnType]
  );

  const visibleSections = useMemo(() => {
    if (!searchQuery.trim()) return sections;
    const q = searchQuery.toLowerCase();
    return sections.filter(
      (s) =>
        s.titleTr.toLowerCase().includes(q) ||
        s.titleEn.toLowerCase().includes(q) ||
        s.subtitleTr.toLowerCase().includes(q) ||
        s.subtitleEn.toLowerCase().includes(q) ||
        s.subItems.some(
          (sub) =>
            sub.labelTr.toLowerCase().includes(q) ||
            sub.labelEn.toLowerCase().includes(q) ||
            sub.children?.some(
              (child) =>
                child.labelTr.toLowerCase().includes(q) ||
                child.labelEn.toLowerCase().includes(q)
            )
        )
    );
  }, [sections, searchQuery]);

  const activeSection =
    visibleSections.find((s) => s.id === activeSectionId) ||
    visibleSections[0] ||
    sections[0];

  const currentIdx = sections.findIndex((s) => s.id === activeSection.id);
  const prevSection = currentIdx > 0 ? sections[currentIdx - 1] : null;
  const nextSection = currentIdx < sections.length - 1 ? sections[currentIdx + 1] : null;

  const handleSelectSection = (id: string) => {
    setActiveSectionId(id);
    setActiveSubId('');
    if (id === 'columns') setSelectedColumnType(null);
    setExpandedSections((prev) => ({ ...prev, [id]: true }));
    setMobileSidebarOpen(false);
    onSectionChange?.(id);
    const mainEl = document.getElementById('docs-main-scroll');
    if (mainEl) mainEl.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleExpandSection = (id: string) => {
    setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleExpandSubItem = (subId: string) => {
    setExpandedSubItems((prev) => ({ ...prev, [subId]: !prev[subId] }));
  };

  const handleSelectSubItem = (sectionId: string, sub: DocSubItem, parentSubId?: string) => {
    sub.onSelect?.();
    if (activeSectionId !== sectionId) setActiveSectionId(sectionId);
    setActiveSubId(sub.id);
    setExpandedSections((prev) => ({ ...prev, [sectionId]: true }));
    if (parentSubId) setExpandedSubItems((prev) => ({ ...prev, [parentSubId]: true }));
    onSectionChange?.(sectionId, serializeDocSubPath(sectionId, sub.id));
    setMobileSidebarOpen(false);
    setTimeout(() => {
      const targetEl = document.getElementById(sub.id);
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return {
    isTR,
    colors,
    isMobile,
    mobileSidebarOpen,
    setMobileSidebarOpen,
    visibleSections,
    activeSection,
    activeSubId,
    expandedSections,
    expandedSubItems,
    searchQuery,
    setSearchQuery,
    prevSection,
    nextSection,
    handleSelectSection,
    handleToggleExpandSection,
    handleToggleExpandSubItem,
    handleSelectSubItem,
  };
}
