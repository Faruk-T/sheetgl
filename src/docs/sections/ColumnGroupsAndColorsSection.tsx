import React, { useState, useMemo } from 'react';
import { ColumnColorPreset, ColumnGroupDef } from '../../datagrid/types/grid';
import { DocThemeColors } from '../types';
import { ALL_COLUMNS_DEMO_DATA } from '../data/docOptionsAndRows';
import { LiveDemoBox } from '../components/LiveDemoBox';
import { CodeBlock } from '../components/CodeBlock';
import { ColumnGroupsControls } from './columnGroups/ColumnGroupsControls';
import { ColorPresetsGallery } from './columnGroups/ColorPresetsGallery';
import {
  BANDED_GROUPS_CODE,
  THEME_AWARE_COLORS_CODE,
  buildDemoColumns,
} from './columnGroups/columnGroupsSnippets';

export interface ColumnGroupsAndColorsSectionProps {
  isDark: boolean;
  isTR: boolean;
  colors: DocThemeColors;
}

export const ColumnGroupsAndColorsSection: React.FC<ColumnGroupsAndColorsSectionProps> = ({
  isDark,
  isTR,
  colors,
}) => {
  const [enableGroups, setEnableGroups] = useState<boolean>(true);
  const [inheritColors, setInheritColors] = useState<boolean>(true);
  const [identityColor, setIdentityColor] = useState<ColumnColorPreset>('indigo');
  const [financeColor, setFinanceColor] = useState<ColumnColorPreset>('emerald');
  const [auditColor, setAuditColor] = useState<ColumnColorPreset>('amber');
  const [customDualThemeCol, setCustomDualThemeCol] = useState<boolean>(true);

  const demoGroups = useMemo<ColumnGroupDef[]>(() => {
    if (!enableGroups) return [];
    return [
      {
        id: 'identity',
        title: isTR ? 'KURUMSAL KİMLİK' : 'ACCOUNT IDENTITY',
        columnIds: ['id', 'code', 'company'],
        color: identityColor,
        inheritColumnColors: inheritColors,
      },
      {
        id: 'financials',
        title: isTR ? 'FİNANSAL METRİKLER' : 'FINANCIAL METRICS',
        columnIds: ['balance', 'yoyGrowth', 'quantity'],
        color: financeColor,
        inheritColumnColors: inheritColors,
      },
      {
        id: 'audit',
        title: isTR ? 'DENETİM & DURUM' : 'AUDIT & STATUS',
        columnIds: ['status', 'date'],
        color: auditColor,
        inheritColumnColors: inheritColors,
      },
    ];
  }, [enableGroups, inheritColors, identityColor, financeColor, auditColor, isTR]);

  const demoColumns = useMemo(
    () => buildDemoColumns(isTR, customDualThemeCol),
    [isTR, customDualThemeCol]
  );

  return (
    <div>
      <ColumnGroupsControls
        isTR={isTR}
        colors={colors}
        enableGroups={enableGroups}
        inheritColors={inheritColors}
        customDualThemeCol={customDualThemeCol}
        identityColor={identityColor}
        financeColor={financeColor}
        auditColor={auditColor}
        onToggleGroups={setEnableGroups}
        onToggleInheritColors={setInheritColors}
        onToggleCustomDualThemeCol={setCustomDualThemeCol}
        onIdentityColorChange={setIdentityColor}
        onFinanceColorChange={setFinanceColor}
        onAuditColorChange={setAuditColor}
      />

      <LiveDemoBox
        title={
          isTR
            ? `Canlı Sütun Grupları & ${isDark ? 'Dark (Koyu)' : 'Light (Açık)'} Tema Uyumlu Renklendirme`
            : `Live Banded Column Groups & ${isDark ? 'Dark' : 'Light'} Theme-Aware Coloring`
        }
        subtitle={
          isTR
            ? 'Üstteki grup başlıklarına tıklayarak grubun altındaki tüm sütunları tek tıkla seçebilir; sağ üstten Dark / Light temayı değiştirerek renklerin otomatik uyumunu test edebilirsiniz.'
            : 'Click any top Banded Group Header to select all columns in that group; toggle Dark / Light theme in the top bar to see colors adapt automatically.'
        }
        hints={
          isTR
            ? [
                'Üstteki "FİNANSAL METRİKLER" grup bandına tıklayarak gruptaki tüm sütunları seçin',
                'Yukarıdaki renk seçicilerden grup renklerini değiştirin veya sağ üstten 🌙/☀️ tema geçişi yapın',
              ]
            : [
                'Click the top "FINANCIAL METRICS" group header band to select all columns in that group',
                'Change group color presets above or toggle 🌙/☀️ Dark/Light mode in the top navbar',
              ]
        }
        height={320}
        isDark={isDark}
        isTR={isTR}
        colors={colors}
        data={ALL_COLUMNS_DEMO_DATA}
        columns={demoColumns}
        columnGroups={demoGroups}
        showSummaryFooter={true}
      />

      <h3 id="cgc-groups" style={{ fontSize: 20, fontWeight: 800, margin: '28px 0 8px' }}>
        {isTR
          ? '1. Sütun Grupları Tanımlama (columnGroups & headerGroup)'
          : '1. Defining Banded Column Groups (columnGroups & headerGroup)'}
      </h3>
      <p style={{ fontSize: 13.5, color: colors.muted, marginBottom: 12, lineHeight: 1.6 }}>
        {isTR
          ? 'Sütunları üst bantlar (Banded Header Groups) altında gruplamak için <SheetGL columnGroups={...} /> prop’unu veya ColumnDef üzerinde headerGroup kullanabilirsiniz.'
          : 'Group columns under top multi-column header bands via <SheetGL columnGroups={...} /> or inline headerGroup on ColumnDef.'}
      </p>
      <CodeBlock
        id="cgc-groups-code"
        title="ColumnGroupDef — Banded Column Groups & Group Color Inheritance"
        langBadge="TSX"
        isDark={isDark}
        isTR={isTR}
        colors={colors}
        code={BANDED_GROUPS_CODE}
      />

      <h3 id="cgc-colors" style={{ fontSize: 20, fontWeight: 800, margin: '28px 0 8px' }}>
        {isTR
          ? '2. Dark & Light Tema Uyumlu Başlık (Header) ve Sütun (Column) Renklendirme'
          : '2. Dark & Light Theme-Aware Header & Column Coloring'}
      </h3>
      <p style={{ fontSize: 13.5, color: colors.muted, marginBottom: 12, lineHeight: 1.6 }}>
        {isTR
          ? 'Her sütuna 13 hazır semantik palet adı, { light, dark } renk çifti veya tekil HEX/CSS rengi atayabilirsiniz.'
          : 'Assign colors using 13 semantic presets, explicit { light, dark } pairs, or single HEX/CSS strings.'}
      </p>
      <CodeBlock
        id="cgc-colors-code"
        title="ThemeAwareColor — Semantic Presets, { light, dark } Pairs & Granular Styles"
        langBadge="TSX"
        isDark={isDark}
        isTR={isTR}
        colors={colors}
        code={THEME_AWARE_COLORS_CODE}
      />

      <ColorPresetsGallery isTR={isTR} colors={colors} />
    </div>
  );
};
