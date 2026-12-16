export interface ParsedDocSubPath {
  columnType: string | null;
  subId: string;
  expandSubId?: string;
}

export function parseDocSubPath(
  sectionId: string,
  subPath?: string
): ParsedDocSubPath {
  if (!subPath) {
    return {
      columnType: null,
      subId: sectionId === 'columns' ? 'col-playground' : '',
    };
  }
  if (sectionId === 'columns') {
    if (subPath === 'playground') {
      return { columnType: null, subId: 'col-playground' };
    }
    const [colType, tab] = subPath.split('/');
    if (colType) {
      const normalizedTab = tab === 'formatting' ? 'formatting' : 'overview';
      return {
        columnType: colType,
        subId: `col-type-${colType}-${normalizedTab}`,
        expandSubId: `col-type-${colType}`,
      };
    }
  }
  return { columnType: null, subId: subPath };
}

export function serializeDocSubPath(
  sectionId: string,
  subId: string
): string | undefined {
  if (!subId) return undefined;
  if (sectionId === 'columns') {
    if (subId === 'col-playground') return undefined;
    if (subId.startsWith('col-type-')) {
      const rest = subId.slice('col-type-'.length);
      if (rest.endsWith('-overview')) {
        return `${rest.slice(0, -'-overview'.length)}/overview`;
      }
      if (rest.endsWith('-formatting')) {
        return `${rest.slice(0, -'-formatting'.length)}/formatting`;
      }
      return rest;
    }
  }
  return subId;
}
