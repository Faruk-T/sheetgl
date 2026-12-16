import React from 'react';
import { COLUMN_COLOR_PRESET_LIST } from '../../../datagrid/theme/ColumnColorEngine';
import { DocThemeColors } from '../../types';

export interface ColorPresetsGalleryProps {
  isTR: boolean;
  colors: DocThemeColors;
}

export const ColorPresetsGallery: React.FC<ColorPresetsGalleryProps> = ({
  isTR,
  colors,
}) => (
  <>
    <h3 id="cgc-reference" style={{ fontSize: 20, fontWeight: 800, margin: '28px 0 10px' }}>
      {isTR
        ? '3. Hazır Semantik Renk Paletleri (ColumnColorPreset) & API Referansı'
        : '3. Built-In Semantic Color Presets (ColumnColorPreset) & API Reference'}
    </h3>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        gap: 8,
        marginBottom: 20,
      }}
    >
      {COLUMN_COLOR_PRESET_LIST.map((preset) => (
        <div
          key={preset.id}
          style={{
            padding: '8px 11px',
            borderRadius: 8,
            backgroundColor: colors.surface,
            border: `1px solid ${colors.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: 4,
                backgroundColor: preset.swatch,
                boxShadow: `0 0 0 2px ${colors.surface}, 0 0 0 3px ${preset.swatch}`,
              }}
            />
            <span style={{ fontWeight: 700, fontSize: 12 }}>
              {isTR ? preset.labelTR : preset.labelEN}
            </span>
          </span>
          <code
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: colors.accent,
              fontFamily: 'monospace',
            }}
          >
            '{preset.id}'
          </code>
        </div>
      ))}
    </div>
  </>
);
