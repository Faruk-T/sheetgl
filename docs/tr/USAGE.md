# SheetGL Kullanım Kılavuzu (TR)

> **SheetGL**, React 18 ve React 19 için sıfır bağımlılıklı, MIT lisanslı, HTML5 Canvas ve WebGL tabanlı yüksek performanslı bir Excel DataGrid bileşenidir. 100.000+ satırı 60 FPS akıcılıkla render eder; 25 yerleşik sütun tipi, Toplu CRUD (Batch CRUD), 3 katmanlı yetkilendirme ve Sunucu Taraflı Satır Modeli (SSRM) sunar.

🌐 **Diller:** [English (EN)](../en/USAGE.md) · **Türkçe**

---

## 1. Kurulum

```bash
npm install sheetgl
```

Opsiyonel CLI şablon kurulumu:

```bash
# Mevcut React projesine hazır <SheetGLGrid /> bileşeni ekler
npx sheetgl init

# Bağımsız Vite + React + TypeScript + SheetGL projesi oluşturur
npx sheetgl create my-sheetgl-app
```

---

## 2. Hızlı Başlangıç

`<SheetGL />` bileşeni, belirli bir yüksekliğe sahip kapsayıcı (`height`) içinde kullanılmalıdır.

```tsx
import { SheetGL, type ColumnDef } from 'sheetgl';

const columns: ColumnDef[] = [
  { id: 'id', title: 'ID', type: 'number', width: 70, pinned: 'left', readonly: true },
  { id: 'company', title: 'Şirket', type: 'text', width: 220, sortable: true, filterable: true },
  { id: 'revenue', title: 'Gelir (₺)', type: 'currency', width: 150, currencySymbol: '₺', summaryType: 'sum' },
  { id: 'active', title: 'Aktif', type: 'boolean', width: 90 },
];

const rows = [
  { id: 1, company: 'Trunçgil Teknoloji', revenue: 125000, active: true },
  { id: 2, company: 'Bulut Sistemleri', revenue: 84500, active: true },
];

export default function App() {
  return (
    <div style={{ width: '100%', height: 520 }}>
      <SheetGL
        dataSource={rows}
        columns={columns}
        theme="apple-dark"
        locale="tr"
      />
    </div>
  );
}
```

---

## 3. Temel Props

| Prop | Tip | Varsayılan | Açıklama |
| :--- | :--- | :--- | :--- |
| `dataSource` | `Record<string, any>[] \| IDataStore` | `[]` | Yerel veri dizisi veya uzak `ServerSideRowStore` / `RemoteDataStore`. |
| `columns` | `ColumnDef[]` | `[]` | Sütun tanımları (tip, genişlik, sabitleme, doğrulama, özetler). |
| `theme` | `'apple-dark' \| 'apple-light' \| 'google-dark' \| 'google-light' \| IGridThemeTokens` | `'apple-light'` | Hazır tema önayarı veya özel tema token nesnesi. |
| `locale` | `'en' \| 'tr' \| IGridLocale` | `'en'` | Yerleşik Türkçe/İngilizce dil paketi veya özel sözlük. |
| `batchEditMode` | `boolean` | `false` | Değişen hücreleri takip eder ve `{ inserted, updated, deleted }` paketini atomik kaydeder. |
| `showFormulaBar` | `boolean` | `false` | Tablo üstünde Excel benzeri formül/değer çubuğunu gösterir. |
| `groupBy` | `string[]` | `[]` | Canlı `sum`/`avg`/`min`/`max`/`count` özetli çok seviyeli satır gruplama. |
| `permissions` | `GridPermissions` | `write` | 3 katmanlı yetkilendirme (`grid`, `column` ve satır bazlı `canEdit`). |

---

## 4. Yerleşik Sütun Tipleri (25 Adet)

- **Metin ve İletişim:** `text`, `email`, `url`, `phone`
- **Sayısal ve Finansal:** `number`, `currency`, `percent`, `progress`, `rating`, `sparkline`
- **Seçim ve İlişkisel:** `boolean`, `switch`, `select`, `dropdown`, `multiselect`, `lookup`, `object`
- **Tarih ve Saat:** `date`, `datetime`, `time`
- **Görsel ve Aksiyon:** `color`, `action`, `dropdown-button`, `pdf`, `rfi`

---

## 5. Toplu CRUD (Batch CRUD) ve Doğrulama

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

## 6. Sunucu Taraflı Satır Modeli (SSRM)

Milyonluk veri kümelerinde blok önbellekli `ServerSideRowStore` kullanılabilir:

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

## 7. Excel Klavye Kısayolları

| Kısayol | İşlem |
| :--- | :--- |
| `Ctrl+C` / `Ctrl+V` | TSV kopyala / yapıştır (Excel ve Google Sheets uyumlu) |
| `Ctrl+D` / `Ctrl+R` | Seçili alana Aşağı / Sağa doldur |
| `Ctrl+Z` / `Ctrl+Y` | Geri Al / Yinele (100 adıma kadar) |
| `Shift+D` | Seçili satırı çoğalt |
| `Enter` / `Tab` / `Esc` | Hücreyi kaydet / Sonraki hücre / İptal et |

---

## 8. İleri Okuma

- [API Referansı](../API_REFERENCE.md)
- [Mimari Genel Bakış](../ARCHITECTURE.md)
- [Özel Sütun Eklentisi Kılavuzu](../CUSTOM_COLUMN_GUIDE.md)
- [Uzak İşlemler ve REST DTO Rehberi](../REMOTE_OPERATIONS_GUIDE.md)
- [LLM / GEO Hızlı Referans](../../public/llms.txt)
