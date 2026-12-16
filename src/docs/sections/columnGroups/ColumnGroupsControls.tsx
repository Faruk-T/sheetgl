import React from 'react';
import { MaterialIcon } from '../../../datagrid/ui/MaterialIcon';
import { ColumnColorPreset } from '../../../datagrid/types/grid';
import { COLUMN_COLOR_PRESET_LIST } from '../../../datagrid/theme/ColumnColorEngine';
import { DocThemeColors } from '../../types';

export interface ColumnGroupsControlsProps {
  isTR: boolean;
  colors: DocThemeColors;
  enableGroups: boolean;
  inheritColors: boolean;
  customDualThemeCol: boolean;
  identityColor: ColumnColorPreset;
  financeColor: ColumnColorPreset;
  auditColor: ColumnColorPreset;
  onToggleGroups: (next: boolean) => void;
  onToggleInheritColors: (next: boolean) => void;
  onToggleCustomDualThemeCol: (next: boolean) => void;
  onIdentityColorChange: (next: ColumnColorPreset) => void;
  onFinanceColorChange: (next: ColumnColorPreset) => void;
  onAuditColorChange: (next: ColumnColorPreset) => void;
}

export const ColumnGroupsControls: React.FC<ColumnGroupsControlsProps> = ({
  isTR,
  colors,
  enableGroups,
  inheritColors,
  customDualThemeCol,
  identityColor,
  financeColor,
  auditColor,
  onToggleGroups,
  onToggleInheritColors,
  onToggleCustomDualThemeCol,
  onIdentityColorChange,
  onFinanceColorChange,
  onAuditColorChange,
}) => {
  const groupPickers = [
    {
      label: isTR ? '1. Grup: Kurumsal Kimlik' : 'Group 1: Account Identity',
      value: identityColor,
      onChange: onIdentityColorChange,
    },
    {
      label: isTR ? '2. Grup: Finansal Metrikler' : 'Group 2: Financial Metrics',
      value: financeColor,
      onChange: onFinanceColorChange,
    },
    {
      label: isTR ? '3. Grup: Denetim & Durum' : 'Group 3: Audit & Status',
      value: auditColor,
      onChange: onAuditColorChange,
    },
  ];

  const checkboxStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    fontSize: 12.5,
    fontWeight: 700,
    cursor: 'pointer',
  };

  return (
    <div
      id="cgc-live"
      style={{
        padding: '16px 18px',
        borderRadius: 12,
        backgroundColor: colors.surfaceAlt,
        border: `1px solid ${colors.border}`,
        marginBottom: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <span
          style={{
            fontWeight: 800,
            fontSize: 13.5,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <MaterialIcon name="palette" size={18} color={colors.accent} />
          {isTR
            ? 'Sütun Grupları & Dark/Light Renk Kontrolü:'
            : 'Column Groups & Dark/Light Color Controls:'}
        </span>

        <label style={checkboxStyle}>
          <input
            type="checkbox"
            checked={enableGroups}
            onChange={(e) => onToggleGroups(e.target.checked)}
          />
          <span>
            {isTR ? 'Üst Sütun Grupları (columnGroups)' : 'Banded Column Groups (columnGroups)'}
          </span>
        </label>

        <label style={checkboxStyle}>
          <input
            type="checkbox"
            checked={inheritColors}
            onChange={(e) => onToggleInheritColors(e.target.checked)}
          />
          <span>
            {isTR
              ? 'Grup Rengini Alt Sütunlara Miras Bırak (inheritColumnColors)'
              : 'Inherit Group Color to Columns (inheritColumnColors)'}
          </span>
        </label>

        <label style={checkboxStyle}>
          <input
            type="checkbox"
            checked={customDualThemeCol}
            onChange={(e) => onToggleCustomDualThemeCol(e.target.checked)}
          />
          <span>
            {isTR
              ? 'Bakiye Sütununa Özel { light, dark } Renk Ata'
              : 'Custom { light, dark } Override on Balance Column'}
          </span>
        </label>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 10,
        }}
      >
        {groupPickers.map((g, idx) => {
          const activeSwatch =
            COLUMN_COLOR_PRESET_LIST.find((p) => p.id === g.value)?.swatch || '#38BDF8';
          return (
            <div
              key={idx}
              style={{
                padding: '8px 12px',
                borderRadius: 8,
                backgroundColor: colors.surface,
                border: `1px solid ${colors.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: activeSwatch,
                  }}
                />
                <span>{g.label}</span>
              </span>
              <select
                value={g.value}
                onChange={(e) => g.onChange(e.target.value as ColumnColorPreset)}
                style={{
                  padding: '4px 8px',
                  borderRadius: 6,
                  border: `1px solid ${colors.border}`,
                  backgroundColor: colors.surfaceAlt,
                  color: colors.text,
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {COLUMN_COLOR_PRESET_LIST.map((p) => (
                  <option key={p.id} value={p.id}>
                    {isTR ? p.labelTR : p.labelEN} ({p.id})
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>
    </div>
  );
};
