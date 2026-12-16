import { DocTranslationSchema } from './types';

export const docsEn: DocTranslationSchema = {
  portal: {
    brandSubtitle: 'Documentation',
    searchPlaceholder: 'Search docs...',
    noResults: 'No matching documentation sections found.',
    openStudio: 'Live Studio',
    backToHome: 'Home',
    toggleTheme: 'Toggle dark/light theme',
    toggleLang: 'Switch language to Turkish',
    previousSection: 'Previous',
    nextSection: 'Next',
    copyCode: 'Copy',
    copiedCode: 'Copied!',
    liveDemoTitle: 'Interactive Live Demo',
  },
  categories: {
    all: 'All (25)',
    text: 'Text & Contact',
    numeric: 'Numeric & Finance',
    choice: 'Choice & Relations',
    structured: 'Date & Time',
    visual: 'Visual & Actions',
  },
  seo: {
    quickstart: {
      title: 'Quick Start & Installation — SheetGL Docs',
      description: 'Install SheetGL and render 100,000+ rows at 60 FPS in React 18 & 19 with zero dependencies.',
    },
    columns: {
      title: '25 Built-in Column Types — SheetGL Docs',
      description: 'Explore SheetGL built-in column painters and editors: currency, date, time, lookup, multiselect, sparkline, PDF, and RFI.',
    },
    validation: {
      title: 'Sync & Async Validation — SheetGL Docs',
      description: 'Validate cells synchronously or asynchronously with custom rules and error tooltips in SheetGL.',
    },
    permissions: {
      title: '3-Tier Permissions (RBAC) — SheetGL Docs',
      description: 'Configure grid-level, column-level, and conditional row-level edit permissions in SheetGL.',
    },
    events: {
      title: 'Lifecycle Events & Async Cascade — SheetGL Docs',
      description: 'Handle onEditingStart, onCellValueChanged, onSaving, and async setCellValue backend cascades.',
    },
    filtering: {
      title: 'Filtering & Multi-Level Row Grouping — SheetGL Docs',
      description: 'Filter, sort, and group large datasets with live Canvas group aggregation bands.',
    },
    'excel-ux': {
      title: 'Excel UX & Keyboard Shortcuts — SheetGL Docs',
      description: 'Use Fill Handle, TSV clipboard copy/paste, Ctrl+D/R fill, 100-step Undo/Redo, and Formula Bar.',
    },
    'batch-store': {
      title: 'Batch CRUD & Server-Side Row Model (SSRM) — SheetGL Docs',
      description: 'Track dirty cells atomically and stream million-row datasets using ServerSideRowStore block caching.',
    },
    'toolbar-summary': {
      title: 'Toolbar & Summary Footer — SheetGL Docs',
      description: 'Customize toolbar actions, CSV/Excel exports, and live sum/avg/min/max/count footer summaries.',
    },
    'theming-i18n': {
      title: 'Theming & Localization (TR / EN) — SheetGL Docs',
      description: 'Switch between Apple and Google dark/light themes and localize SheetGL in English or Turkish.',
    },
    'column-groups-colors': {
      title: 'Banded Column Groups & Semantic Colors — SheetGL Docs',
      description: 'Organize columns under banded group headers with 13 theme-aware semantic color presets.',
    },
  },
};
