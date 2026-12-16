# SheetGL Usage Guide (EN)

> **SheetGL** is a zero-dependency, MIT-licensed HTML5 Canvas & WebGL Excel DataGrid for React 18 and React 19. Render 100,000+ rows at 60 FPS with 25 built-in column types, Batch CRUD, 3-tier permissions, and Server-Side Row Model (SSRM).

🌐 **Languages:** **English** · [Türkçe (TR)](../tr/USAGE.md)

---

## 1. Installation

```bash
npm install sheetgl
```

Optional CLI scaffolding:

```bash
# Add a ready-to-use <SheetGLGrid /> component to an existing React app
npx sheetgl init

# Create a standalone Vite + React + TypeScript + SheetGL project
npx sheetgl create my-sheetgl-app
```

---

## 2. Minimal Quick Start

`<SheetGL />` requires a parent container with an explicit height.

```tsx
import { SheetGL, type ColumnDef } from 'sheetgl';

const columns: ColumnDef[] = [
  { id: 'id', title: 'ID', type: 'number', width: 70, pinned: 'left', readonly: true },
  { id: 'company', title: 'Company', type: 'text', width: 220, sortable: true, filterable: true },
  { id: 'revenue', title: 'Revenue ($)', type: 'currency', width: 150, currencySymbol: '$', summaryType: 'sum' },
  { id: 'active', title: 'Active', type: 'boolean', width: 90 },
];

const rows = [
  { id: 1, company: 'Truncgil Tech', revenue: 125000, active: true },
  { id: 2, company: 'Cloud Labs', revenue: 84500, active: true },
];

export default function App() {
  return (
    <div style={{ width: '100%', height: 520 }}>
      <SheetGL
        dataSource={rows}
        columns={columns}
        theme="apple-dark"
        locale="en"
      />
    </div>
  );
}
```

---

## 3. Core Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `dataSource` | `Record<string, any>[] \| IDataStore` | `[]` | Local row array or remote `ServerSideRowStore` / `RemoteDataStore`. |
| `columns` | `ColumnDef[]` | `[]` | Column definitions (type, width, pinning, validation, summaries). |
| `theme` | `'apple-dark' \| 'apple-light' \| 'google-dark' \| 'google-light' \| IGridThemeTokens` | `'apple-light'` | Built-in theme preset or custom token object. |
| `locale` | `'en' \| 'tr' \| IGridLocale` | `'en'` | Built-in English/Turkish locale or custom dictionary. |
| `batchEditMode` | `boolean` | `false` | Tracks dirty cells and commits `{ inserted, updated, deleted }` atomically. |
| `showFormulaBar` | `boolean` | `false` | Shows an Excel-style formula/value bar above the grid. |
| `groupBy` | `string[]` | `[]` | Multi-level row grouping with live `sum`/`avg`/`min`/`max`/`count` bands. |
| `permissions` | `GridPermissions` | `write` | 3-tier RBAC (`grid`, `column`, and row-level `canEdit`). |

---

## 4. Built-in Column Types (25)

- **Text & Contact:** `text`, `email`, `url`, `phone`
- **Numeric & Financial:** `number`, `currency`, `percent`, `progress`, `rating`, `sparkline`
- **Choice & Relational:** `boolean`, `switch`, `select`, `dropdown`, `multiselect`, `lookup`, `object`
- **Date & Time:** `date`, `datetime`, `time`
- **Visual & Actions:** `color`, `action`, `dropdown-button`, `pdf`, `rfi`

---

## 5. Batch CRUD & Validation

```tsx
<SheetGL
  dataSource={rows}
  columns={columns}
  batchEditMode={true}
  onSaving={async ({ changes }) => {
    await fetch('/api/orders/batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(changes), // { inserted, updated, deleted }
    });
  }}
/>
```

---

## 6. Server-Side Row Model (SSRM)

For million-row datasets, pass a `ServerSideRowStore` with block caching:

```tsx
import { ServerSideRowStore } from 'sheetgl';

const store = new ServerSideRowStore({
  blockSize: 100,
  maxBlocksInCache: 20,
  datasource: {
    getRows: async ({ request, success, fail }) => {
      try {
        const res = await fetch(`/api/rows?start=${request.startRow}&end=${request.endRow}`);
        const json = await res.json();
        success(json.rows, json.totalCount);
      } catch (err) {
        fail(err);
      }
    },
  },
});
```

---

## 7. Excel Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl+C` / `Ctrl+V` | Copy & paste TSV cells (Excel & Google Sheets compatible) |
| `Ctrl+D` / `Ctrl+R` | Fill Down / Fill Right across selection |
| `Ctrl+Z` / `Ctrl+Y` | Undo / Redo (up to 100 steps) |
| `Shift+D` | Duplicate selected row |
| `Enter` / `Tab` / `Esc` | Commit cell edit / Move next / Cancel edit |

---

## 8. Further Reading

- [API Reference](../API_REFERENCE.md)
- [Architecture Overview](../ARCHITECTURE.md)
- [Custom Column Plugins](../CUSTOM_COLUMN_GUIDE.md)
- [Remote Operations & REST DTOs](../REMOTE_OPERATIONS_GUIDE.md)
- [LLM / GEO Quick Reference](../../public/llms.txt)
