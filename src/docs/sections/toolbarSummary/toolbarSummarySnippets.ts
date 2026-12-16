export const TOOLBAR_CONFIG_CODE = `import { SheetGL } from 'sheetgl';

<SheetGL
  dataSource={rows}
  columns={columns}
  toolbar={{
    visible: true,
    // 'icon' | 'icon-text' | 'text'
    buttonDisplayMode: 'icon-text',
    allowDisplayModeSwitch: true,
    showAddRow: true,
    showDuplicateRow: true,
    showDeleteRow: true,
    showUndoRedo: true,
    showSearch: true,
    showGroupBy: true,
    showPermissionsSwitch: true,
    showColumnSettings: true,
    showExportCsv: true,
    customItems: [
      {
        id: 'sync-btn',
        label: 'Sync ERP',
        icon: 'sync',
        position: 'left',
        variant: 'primary',
        onClick: () => console.log('Sync triggered'),
      },
      {
        id: 'print-btn',
        label: 'Print',
        icon: 'print',
        position: 'right',
        displayMode: 'icon',
        onClick: () => window.print(),
      },
    ],
  }}
/>`;

export const SUMMARY_ROW_CONFIG_CODE = `<SheetGL
  dataSource={rows}
  columns={columns}
  summaryRow={{
    visible: true,
    showTotalCount: true,
    showSelectionStats: true,
    selectionMetrics: ['count', 'sum', 'avg', 'min', 'max'],
    showColumnSummaries: true,
    allowConfiguration: true,
    items: [
      { columnId: 'balance', summaryType: 'sum', label: 'Total Balance', decimalDigits: 2 },
      { columnId: 'yoyGrowth', summaryType: 'avg', label: 'Avg Growth', suffix: '%' },
      { columnId: 'id', summaryType: 'count', label: 'Record Count' },
    ],
  }}
/>`;

export const MATERIAL_ICON_CODE = `import { MaterialIcon } from 'sheetgl';

// Render any icon from https://fonts.google.com/icons by its ligature name:
<MaterialIcon name="add_circle" size={18} color="#10B981" />
<MaterialIcon name="functions" size={16} color="#38BDF8" />
<MaterialIcon name="filter_alt" size={16} filled={true} />`;
