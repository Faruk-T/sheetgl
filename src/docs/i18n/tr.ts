import { DocTranslationSchema } from './types';

export const docsTr: DocTranslationSchema = {
  portal: {
    brandSubtitle: 'Dokümantasyon',
    searchPlaceholder: 'Dokümanlarda ara...',
    noResults: 'Eşleşen dokümantasyon bölümü bulunamadı.',
    openStudio: 'Canlı Stüdyo',
    backToHome: 'Ana Sayfa',
    toggleTheme: 'Karanlık/aydınlık temayı değiştir',
    toggleLang: 'Dili İngilizce yap',
    previousSection: 'Önceki',
    nextSection: 'Sonraki',
    copyCode: 'Kopyala',
    copiedCode: 'Kopyalandı!',
    liveDemoTitle: 'Etkileşimli Canlı Demo',
  },
  categories: {
    all: 'Tümü (25)',
    text: 'Metin ve İletişim',
    numeric: 'Sayısal ve Finans',
    choice: 'Seçim ve İlişkiler',
    structured: 'Tarih ve Saat',
    visual: 'Görsel ve Aksiyon',
  },
  seo: {
    quickstart: {
      title: 'Hızlı Başlangıç ve Kurulum — SheetGL Dokümantasyon',
      description: 'SheetGL kurulumu ve React 18 & 19 projelerinde sıfır bağımlılıkla 100.000+ satırı 60 FPS render etme rehberi.',
    },
    columns: {
      title: '25 Yerleşik Sütun Tipi — SheetGL Dokümantasyon',
      description: 'Para birimi, tarih, saat, lookup, çoklu seçim, sparkline, PDF ve RFI dahil 25 yerleşik sütun tipini keşfedin.',
    },
    validation: {
      title: 'Senkron ve Asenkron Doğrulama — SheetGL Dokümantasyon',
      description: 'SheetGL hücrelerinde senkron ve asenkron doğrulama kuralları ve hata ipuçlarını yapılandırın.',
    },
    permissions: {
      title: '3 Katmanlı Yetkilendirme (RBAC) — SheetGL Dokümantasyon',
      description: 'Tablo, sütun ve satır bazlı koşullu düzenleme izinlerini SheetGL ile yönetin.',
    },
    events: {
      title: 'Yaşam Döngüsü Olayları ve Asenkron Zincirleme — SheetGL Dokümantasyon',
      description: 'onEditingStart, onCellValueChanged, onSaving ve asenkron setCellValue akışlarını yönetin.',
    },
    filtering: {
      title: 'Filtreleme ve Çok Seviyeli Satır Gruplama — SheetGL Dokümantasyon',
      description: 'Büyük veri kümelerini canlı özet bantlarıyla filtreleyin, sıralayın ve gruplayın.',
    },
    'excel-ux': {
      title: 'Excel Deneyimi ve Klavye Kısayolları — SheetGL Dokümantasyon',
      description: 'Fill Handle, TSV kopyala/yapıştır, Ctrl+D/R doldurma, 100 adımlı Geri Al/Yinele ve Formül Çubuğu.',
    },
    'batch-store': {
      title: 'Toplu CRUD ve Sunucu Taraflı Satır Modeli (SSRM) — SheetGL Dokümantasyon',
      description: 'Değişiklikleri atomik olarak kaydedin ve ServerSideRowStore ile milyonluk veri kümelerini yönetin.',
    },
    'toolbar-summary': {
      title: 'Araç Çubuğu ve Özet Satırı — SheetGL Dokümantasyon',
      description: 'Araç çubuğu butonları, CSV/Excel dışa aktarma ve canlı sum/avg/min/max/count özet satırları.',
    },
    'theming-i18n': {
      title: 'Tema Motoru ve Yerelleştirme (TR / EN) — SheetGL Dokümantasyon',
      description: 'Apple ve Google açık/koyu temaları arasında geçiş yapın ve SheetGL dil ayarlarını özelleştirin.',
    },
    'column-groups-colors': {
      title: 'Sütun Grupları ve Semantik Renkler — SheetGL Dokümantasyon',
      description: 'Sütunları üst bantlı gruplar altında toplayın ve 13 tema uyumlu renk önayarını uygulayın.',
    },
  },
};
