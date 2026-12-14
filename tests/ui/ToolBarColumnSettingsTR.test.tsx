// @vitest-environment jsdom
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ToolBar } from '../../src/datagrid/ui/ToolBar';
import { appleLight } from '../../src/datagrid/theme/presets/appleLight';
import { enUS } from '../../src/datagrid/i18n/locales/enUS';
import { trTR } from '../../src/datagrid/i18n/locales/trTR';
import type { ColumnDef } from '../../src/datagrid/types/grid';

const sampleColumns: ColumnDef[] = [
  { id: 'schoolNo', title: 'Öğrenci No', type: 'text', width: 100 },
  { id: 'fullName', title: 'Adı Soyadı', type: 'text', width: 180, readonly: true },
];

describe('ToolBar Column Settings Popover TR localization & scroll bounds', () => {
  it('renders Turkish Write/ReadOnly and summary labels in locale=tr without English leaks', () => {
    const { container } = render(
      <ToolBar
        theme={appleLight}
        locale={trTR}
        currentThemeName="apple-light"
        onThemeChange={vi.fn()}
        onLocaleChange={vi.fn()}
        searchKeyword=""
        onSearchChange={vi.fn()}
        onExportCsv={vi.fn()}
        availableColumns={sampleColumns}
        permissions={{ mode: 'write', allowAdding: true, allowUpdating: true, allowDeleting: true }}
        toolbarConfig={{ showColumnSettings: true }}
        onUpdateColumn={vi.fn()}
        onChangeSummaryType={vi.fn()}
      />
    );

    const toggleBtn = screen.getByTitle('Sütun, Toolbar ve Özet Satırı Ayarları');
    fireEvent.click(toggleBtn);

    const popover = container.querySelector('[data-sheetgl-col-settings="true"]') as HTMLElement;
    expect(popover).not.toBeNull();
    expect(popover.style.display).toBe('flex');
    expect(popover.style.flexDirection).toBe('column');
    expect(popover.style.overflow).toBe('hidden');

    const body = container.querySelector('[data-sheetgl-col-settings-body="true"]') as HTMLElement;
    expect(body).not.toBeNull();
    expect(body.style.overflowY).toBe('auto');
    expect(body.style.padding).toContain('10px');

    expect(popover.textContent).toContain('Yazılabilir');
    expect(popover.textContent).toContain('Salt Okunur');
    expect(popover.textContent).toContain('Özet Yok');
    expect(popover.textContent).not.toContain('No Sum');
    expect(popover.textContent).not.toMatch(/\bWrite\b/);
    expect(popover.textContent).not.toMatch(/\bReadOnly\b/);
  });

  it('preserves English labels when locale is en-US', () => {
    const { container } = render(
      <ToolBar
        theme={appleLight}
        locale={enUS}
        currentThemeName="apple-light"
        onThemeChange={vi.fn()}
        onLocaleChange={vi.fn()}
        searchKeyword=""
        onSearchChange={vi.fn()}
        onExportCsv={vi.fn()}
        availableColumns={sampleColumns}
        permissions={{ mode: 'write', allowAdding: true, allowUpdating: true, allowDeleting: true }}
        toolbarConfig={{ showColumnSettings: true }}
        onUpdateColumn={vi.fn()}
        onChangeSummaryType={vi.fn()}
      />
    );

    const toggleBtn = screen.getByTitle('Columns, Toolbar & Summary Settings');
    fireEvent.click(toggleBtn);

    const popover = container.querySelector('[data-sheetgl-col-settings="true"]') as HTMLElement;
    expect(popover.textContent).toContain('Write');
    expect(popover.textContent).toContain('ReadOnly');
    expect(popover.textContent).toContain('No Sum');
  });
});
