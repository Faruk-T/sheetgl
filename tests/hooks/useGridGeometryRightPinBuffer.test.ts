import { describe, it, expect } from 'vitest';
import { GeometryEngine } from '../../src/datagrid/core/GeometryEngine';
import type { ColumnDef } from '../../src/datagrid/types/grid';
import fs from 'node:fs';
import path from 'node:path';

describe('Right-pinned column horizontal scroll buffer', () => {
  it('computes exact total width without dead gap when right-pinned columns exist', () => {
    const cols: ColumnDef[] = [
      { id: 'name', title: 'Name', type: 'text', width: 300, pinned: 'left' },
      { id: 'mid1', title: 'Mid 1', type: 'text', width: 500 },
      { id: 'mid2', title: 'Mid 2', type: 'text', width: 500 },
      { id: 'actions', title: 'Actions', type: 'action', width: 88, pinned: 'right' },
    ];
    const engine = new GeometryEngine(cols, 34, 38);
    expect(engine.totalRightPinnedWidth).toBe(88);
    expect(engine.getTotalWidth()).toBe(engine.totalLeftPinnedWidth + engine.totalCenterWidth + engine.totalRightPinnedWidth);
  });

  it('useGridGeometry omits +18px horizontal scroll buffer when totalRightPinnedWidth > 0', () => {
    const hookSrc = fs.readFileSync(
      path.resolve(__dirname, '../../src/datagrid/hooks/useGridGeometry.ts'),
      'utf8'
    );
    expect(hookSrc).toContain('totalRightPinnedWidth > 0 ? 0 : 18');
  });
});
