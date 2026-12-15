// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useGridGeometry } from '../../src/datagrid/hooks/useGridGeometry';
import type { ColumnDef } from '../../src/datagrid/types/grid';

function makeColumns(): ColumnDef[] {
  return [
    { id: 'schoolNo', title: 'Öğrenci No', type: 'text', width: 100 },
    { id: 'quotaType', title: 'Kayıt Türü', type: 'select', width: 115, visible: false },
    { id: 'gender', title: 'Cinsiyet', type: 'select', width: 90, visible: false },
    { id: 'bloodType', title: 'Kan Grubu', type: 'select', width: 110, visible: false },
  ];
}

describe('useGridGeometry — runtime column visibility preservation across prop re-renders', () => {
  it('preserves user-shown columns when parent re-renders with a new userColumns array reference', () => {
    const onColumnVisibilityChange = vi.fn();
    const { result, rerender } = renderHook(
      ({ cols }: { cols: ColumnDef[] }) =>
        useGridGeometry({
          userColumns: cols,
          onColumnVisibilityChange,
        }),
      { initialProps: { cols: makeColumns() } }
    );

    expect(result.current.effectiveColumns.map((c) => c.id)).toEqual(['schoolNo']);

    // User clicks "Göster" for quotaType & gender via ToolBar (calls updateColumnDef)
    act(() => {
      result.current.updateColumnDef('quotaType', { visible: true });
      result.current.updateColumnDef('gender', { visible: true });
    });

    expect(result.current.effectiveColumns.map((c) => c.id)).toEqual([
      'schoolNo',
      'quotaType',
      'gender',
    ]);

    // Parent re-renders (e.g. clicking outside popover / selecting row / unlocking edit)
    // and passes a brand new userColumns array with default visible: false
    rerender({ cols: makeColumns() });

    expect(result.current.effectiveColumns.map((c) => c.id)).toEqual([
      'schoolNo',
      'quotaType',
      'gender',
    ]);
    expect(result.current.columns.find((c) => c.id === 'quotaType')?.visible).toBe(true);
    expect(result.current.columns.find((c) => c.id === 'gender')?.visible).toBe(true);
    expect(result.current.columns.find((c) => c.id === 'bloodType')?.visible).toBe(false);
  });

  it('reveals a visible:false column via setColumnVisibility and keeps it visible across re-renders', () => {
    const { result, rerender } = renderHook(
      ({ cols }: { cols: ColumnDef[] }) => useGridGeometry({ userColumns: cols }),
      { initialProps: { cols: makeColumns() } }
    );

    act(() => {
      result.current.setColumnVisibility('bloodType', true);
    });

    expect(result.current.effectiveColumns.map((c) => c.id)).toEqual(['schoolNo', 'bloodType']);

    rerender({ cols: makeColumns() });

    expect(result.current.effectiveColumns.map((c) => c.id)).toEqual(['schoolNo', 'bloodType']);
  });
});
