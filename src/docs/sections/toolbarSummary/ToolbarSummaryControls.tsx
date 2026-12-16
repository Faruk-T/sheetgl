import React from 'react';
import { MaterialIcon } from '../../../datagrid/ui/MaterialIcon';
import { GridSummaryConfig, ToolbarButtonDisplayMode } from '../../../datagrid/types/grid';
import { DocThemeColors } from '../../types';

export interface ToolbarSummaryControlsProps {
  isTR: boolean;
  colors: DocThemeColors;
  toolbarMode: ToolbarButtonDisplayMode;
  summaryConfig: GridSummaryConfig;
  onToolbarModeChange: (mode: ToolbarButtonDisplayMode) => void;
  onSummaryConfigChange: React.Dispatch<React.SetStateAction<GridSummaryConfig>>;
}

export const ToolbarSummaryControls: React.FC<ToolbarSummaryControlsProps> = ({
  isTR,
  colors,
  toolbarMode,
  summaryConfig,
  onToolbarModeChange,
  onSummaryConfigChange,
}) => {
  const modeOptions: Array<{
    mode: ToolbarButtonDisplayMode;
    icon: string;
    label: string;
  }> = [
    { mode: 'icon', icon: 'apps', label: isTR ? "Sadece İkon ('icon')" : "Icon Only ('icon')" },
    {
      mode: 'icon-text',
      icon: 'view_sidebar',
      label: isTR ? "İkon + Metin ('icon-text')" : "Icon + Text ('icon-text')",
    },
    {
      mode: 'text',
      icon: 'text_fields',
      label: isTR ? "Sadece Metin ('text')" : "Text Only ('text')",
    },
  ];

  return (
    <div
      id="tb-live"
      style={{
        padding: '16px 18px',
        borderRadius: 12,
        backgroundColor: colors.surfaceAlt,
        border: `1px solid ${colors.border}`,
        marginBottom: 16,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 14,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <span
          style={{
            fontWeight: 800,
            fontSize: 13.5,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <MaterialIcon name="smart_button" size={18} color={colors.accent} />
          {isTR ? 'Toolbar Buton Modu:' : 'Toolbar Button Mode:'}
        </span>
        {modeOptions.map((m) => (
          <button
            key={m.mode}
            type="button"
            onClick={() => onToolbarModeChange(m.mode)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 12px',
              borderRadius: 8,
              border: `1px solid ${toolbarMode === m.mode ? colors.accent : colors.border}`,
              backgroundColor: toolbarMode === m.mode ? colors.accentBg : colors.surface,
              color: toolbarMode === m.mode ? colors.accent : colors.text,
              fontWeight: 700,
              fontSize: 12.5,
              cursor: 'pointer',
            }}
          >
            <MaterialIcon
              name={m.icon}
              size={15}
              color={toolbarMode === m.mode ? colors.accent : undefined}
            />
            <span>{m.label}</span>
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          flexWrap: 'wrap',
          fontSize: 12.5,
        }}
      >
        <span style={{ fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <MaterialIcon name="functions" size={17} color={colors.accent} />
          {isTR ? 'Özet Satırı (Summary Row):' : 'Summary Row:'}
        </span>
        {(
          [
            { key: 'visible', label: isTR ? 'Görünür' : 'Visible' },
            { key: 'showTotalCount', label: isTR ? 'Toplam Kayıt' : 'Total Count' },
            { key: 'showSelectionStats', label: isTR ? 'Seçim İstatistiği' : 'Selection Stats' },
            { key: 'showColumnSummaries', label: isTR ? 'Sütun Özetleri' : 'Column Summaries' },
          ] as const
        ).map((item) => (
          <label
            key={item.key}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}
          >
            <input
              type="checkbox"
              checked={summaryConfig[item.key] !== false}
              onChange={(e) =>
                onSummaryConfigChange((p) => ({ ...p, [item.key]: e.target.checked }))
              }
            />
            <span>{item.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
