import React, { useState } from 'react';
import { GridSummaryConfig, ToolbarButtonDisplayMode } from '../../datagrid/types/grid';
import { DocThemeColors } from '../types';
import { ALL_COLUMNS_DEMO_DATA, DOC_STATUS_OPTIONS } from '../data/docOptionsAndRows';
import { LiveDemoBox } from '../components/LiveDemoBox';
import { CodeBlock } from '../components/CodeBlock';
import { ToolbarSummaryControls } from './toolbarSummary/ToolbarSummaryControls';
import {
  MATERIAL_ICON_CODE,
  SUMMARY_ROW_CONFIG_CODE,
  TOOLBAR_CONFIG_CODE,
} from './toolbarSummary/toolbarSummarySnippets';

export interface ToolbarSummarySectionProps {
  isDark: boolean;
  isTR: boolean;
  colors: DocThemeColors;
}

export const ToolbarSummarySection: React.FC<ToolbarSummarySectionProps> = ({
  isDark,
  isTR,
  colors,
}) => {
  const [toolbarModeDemo, setToolbarModeDemo] = useState<ToolbarButtonDisplayMode>('icon-text');
  const [summaryDemoConfig, setSummaryDemoConfig] = useState<GridSummaryConfig>({
    visible: true,
    showTotalCount: true,
    showSelectionStats: true,
    showColumnSummaries: true,
    allowConfiguration: true,
  });

  return (
    <div>
      <ToolbarSummaryControls
        isTR={isTR}
        colors={colors}
        toolbarMode={toolbarModeDemo}
        summaryConfig={summaryDemoConfig}
        onToolbarModeChange={setToolbarModeDemo}
        onSummaryConfigChange={setSummaryDemoConfig}
      />

      <LiveDemoBox
        title={
          isTR
            ? `Canlı Toolbar (${toolbarModeDemo.toUpperCase()}) & Summary Row Örneği`
            : `Live Toolbar (${toolbarModeDemo.toUpperCase()}) & Summary Row Playground`
        }
        subtitle={
          isTR
            ? 'Yukarıdaki butonlardan veya doğrudan tablo Toolbar’ı üzerindeki İkon / İkon+Metin / Metin seçicisinden ve Ayarlar menüsünden görünümü canlı değiştirin.'
            : 'Switch between Icon, Icon+Text, and Text modes using the buttons above or directly inside the grid Toolbar and Configure menu.'
        }
        hints={
          isTR
            ? [
                'Toolbar üzerindeki [İkon | İkon+Metin | Metin] butonlarıyla görünüm modunu değiştirin',
                'Alt barda "Özet Satırı Ayarları" butonuna tıklayarak SUM / AVG / MIN / MAX / COUNT hesaplamalarını yapılandırın',
              ]
            : [
                'Click [Icon | Icon+Text | Text] in the toolbar to switch button display mode on the fly',
                'Click "Summary Settings" in the bottom footer to configure SUM / AVG / MIN / MAX / COUNT aggregations',
              ]
        }
        height={310}
        isDark={isDark}
        isTR={isTR}
        colors={colors}
        toolbar={{
          visible: true,
          buttonDisplayMode: toolbarModeDemo,
          allowDisplayModeSwitch: true,
          showBrand: false,
          showGroupBy: false,
          showPermissionsSwitch: false,
          showLocaleSwitch: false,
          showThemeSwitch: false,
          customItems: [
            {
              id: 'sync-erp',
              label: isTR ? 'ERP Yenile' : 'Sync ERP',
              icon: 'sync',
              position: 'left',
              variant: 'primary',
              onClick: () =>
                alert(isTR ? 'ERP verileri senkronize edildi!' : 'ERP dataset synchronized!'),
            },
          ],
        }}
        summaryRow={{
          ...summaryDemoConfig,
          items: [
            {
              columnId: 'balance',
              summaryType: 'sum',
              label: isTR ? 'Toplam Bakiye' : 'Total Balance',
            },
            {
              columnId: 'yoyGrowth',
              summaryType: 'avg',
              label: isTR ? 'Ort. Büyüme' : 'Avg Growth',
              suffix: '%',
            },
            {
              columnId: 'quantity',
              summaryType: 'sum',
              label: isTR ? 'Toplam Lot' : 'Total Qty',
            },
          ],
        }}
        data={ALL_COLUMNS_DEMO_DATA}
        columns={[
          { id: 'id', title: 'ID', type: 'number', decimalDigits: 0, width: 65, readonly: true },
          { id: 'code', title: isTR ? 'Hesap Kodu' : 'Account Code', type: 'text', width: 135 },
          { id: 'company', title: isTR ? 'Şirket Adı' : 'Company Name', type: 'text', width: 190 },
          { id: 'quantity', title: isTR ? 'Sipariş (Lot)' : 'Order Qty', type: 'number', width: 135, summaryType: 'sum' },
          { id: 'balance', title: isTR ? 'Bakiye ($)' : 'Balance ($)', type: 'currency', width: 155, currencySymbol: '$', summaryType: 'sum' },
          { id: 'yoyGrowth', title: isTR ? 'YoY Büyüme (%)' : 'YoY Growth (%)', type: 'percent', width: 150, showVarianceSign: true, summaryType: 'avg' },
          { id: 'status', title: isTR ? 'Durum' : 'Status', type: 'select', width: 135, options: DOC_STATUS_OPTIONS },
        ]}
      />

      <h3 id="tb-modes" style={{ fontSize: 20, fontWeight: 800, margin: '28px 0 8px' }}>
        {isTR
          ? 'Toolbar Yapılandırması & Buton Görünüm Modları (icon | icon-text | text)'
          : 'Toolbar Configuration & Button Display Modes (icon | icon-text | text)'}
      </h3>
      <CodeBlock
        id="tb-config-code"
        title="GridToolbarConfig — icon, icon-text, text & Custom Items"
        langBadge="TSX"
        isDark={isDark}
        isTR={isTR}
        colors={colors}
        code={TOOLBAR_CONFIG_CODE}
      />

      <h3 id="tb-summary" style={{ fontSize: 20, fontWeight: 800, margin: '28px 0 8px' }}>
        {isTR
          ? 'Summary Row (Alt Özet Satırı) Yapılandırması'
          : 'Summary Row Configuration (GridSummaryConfig)'}
      </h3>
      <CodeBlock
        id="sum-config-code"
        title="GridSummaryConfig — Summary Footer & Column Aggregations"
        langBadge="TSX"
        isDark={isDark}
        isTR={isTR}
        colors={colors}
        code={SUMMARY_ROW_CONFIG_CODE}
      />

      <h3 id="tb-icons" style={{ fontSize: 20, fontWeight: 800, margin: '28px 0 8px' }}>
        {isTR
          ? 'Google Fonts Material Symbols (<MaterialIcon />) Kullanımı'
          : 'Using Google Fonts Material Symbols (<MaterialIcon />)'}
      </h3>
      <CodeBlock
        id="mat-icon-code"
        title="MaterialIcon Component (https://fonts.google.com/icons)"
        langBadge="TSX"
        isDark={isDark}
        isTR={isTR}
        colors={colors}
        code={MATERIAL_ICON_CODE}
      />
    </div>
  );
};
