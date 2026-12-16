import { ColumnDef } from '../../../datagrid/types/grid';
import { DOC_STATUS_OPTIONS } from '../../data/docOptionsAndRows';

export function buildDemoColumns(isTR: boolean, customDualThemeCol: boolean): ColumnDef[] {
  return [
    {
      id: 'id',
      title: 'ID',
      type: 'number',
      decimalDigits: 0,
      width: 68,
      pinned: 'left',
      readonly: true,
    },
    {
      id: 'code',
      title: isTR ? 'Hesap Kodu' : 'Account Code',
      type: 'text',
      width: 135,
      pinned: 'left',
    },
    {
      id: 'company',
      title: isTR ? 'Şirket Adı' : 'Company Name',
      type: 'text',
      width: 195,
    },
    {
      id: 'balance',
      title: isTR ? 'Bakiye ($)' : 'Balance ($)',
      type: 'currency',
      width: 155,
      currencySymbol: '$',
      summaryType: 'sum',
      ...(customDualThemeCol
        ? {
            headerColor: { light: 'rgba(13, 148, 136, 0.18)', dark: 'rgba(45, 212, 191, 0.24)' },
            headerTextColor: { light: '#115E59', dark: '#99F6E4' },
            columnColor: { light: 'rgba(13, 148, 136, 0.06)', dark: 'rgba(45, 212, 191, 0.08)' },
            columnTextColor: { light: '#0F766E', dark: '#5EEAD4' },
            style: { headerAccent: { light: '#0D9488', dark: '#2DD4BF' } },
          }
        : {}),
    },
    {
      id: 'yoyGrowth',
      title: isTR ? 'Büyüme (%)' : 'YoY Growth (%)',
      type: 'percent',
      width: 145,
      showVarianceSign: true,
      summaryType: 'avg',
    },
    {
      id: 'quantity',
      title: isTR ? 'Sipariş (Lot)' : 'Order Lots',
      type: 'number',
      width: 130,
      summaryType: 'sum',
    },
    {
      id: 'status',
      title: isTR ? 'Durum' : 'Status',
      type: 'select',
      width: 140,
      options: DOC_STATUS_OPTIONS,
    },
    {
      id: 'date',
      title: isTR ? 'Kayıt Tarihi' : 'Registered Date',
      type: 'date',
      width: 145,
    },
  ];
}

export const BANDED_GROUPS_CODE = `import { SheetGL, ColumnGroupDef, ColumnDef } from 'sheetgl';

const columnGroups: ColumnGroupDef[] = [
  {
    id: 'identity',
    title: 'ACCOUNT IDENTITY',
    columnIds: ['id', 'code', 'company'],
    color: 'indigo',
    inheritColumnColors: true,
  },
  {
    id: 'financials',
    title: 'FINANCIAL METRICS',
    columnIds: ['balance', 'taxRate', 'netBalance'],
    color: 'emerald',
    headerColor: { light: '#DCFCE7', dark: 'rgba(16, 185, 129, 0.24)' },
    columnColor: { light: 'rgba(16, 185, 129, 0.04)', dark: 'rgba(16, 185, 129, 0.06)' },
  },
];

<SheetGL
  dataSource={rows}
  columns={columns}
  columnGroups={columnGroups}
  groupHeaderHeight={30}
  theme={isDark ? 'apple-dark' : 'apple-light'}
/>`;

export const THEME_AWARE_COLORS_CODE = `import { ColumnDef } from 'sheetgl';

const columns: ColumnDef[] = [
  { id: 'code', title: 'Account Code', type: 'text', width: 135, color: 'indigo' },
  { id: 'status', title: 'Status', type: 'select', width: 140, headerColor: 'amber', columnColor: 'slate' },
  {
    id: 'netBalance',
    title: 'Net Balance ($)',
    type: 'currency',
    width: 160,
    headerColor: { light: '#CCFBF1', dark: 'rgba(45, 212, 191, 0.22)' },
    headerTextColor: { light: '#115E59', dark: '#99F6E4' },
    columnColor: { light: 'rgba(13, 148, 136, 0.05)', dark: 'rgba(45, 212, 191, 0.07)' },
    style: { headerAccent: { light: '#0D9488', dark: '#2DD4BF' } },
  },
];`;
