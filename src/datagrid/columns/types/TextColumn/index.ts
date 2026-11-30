import { IColumnTypePlugin } from '../../IColumnTypePlugin';
import { paintText } from './TextPainter';
import { TextEditor } from './TextEditor';

export const TextColumnPlugin: IColumnTypePlugin<string> = {
  type: 'text',
  paint: paintText,
  editorComponent: TextEditor,

  onPointerDown({ localX, column, row, rowIndex, value }) {
    const inlineAction = column?.inlineAction;
    if (inlineAction && typeof inlineAction.onClick === 'function') {
      const btnW = inlineAction.width ?? 64;
      const btnX = column.width - btnW - 6;
      if (localX >= btnX - 2 && localX <= btnX + btnW + 2) {
        inlineAction.onClick(row, rowIndex ?? 0, value);
        return { handled: true, shouldOpenEditor: false };
      }
    }
    return { handled: false, shouldOpenEditor: false };
  },

  onKeyDown({ event, openEditor }) {
    // First-key capture: Klavyeden herhangi bir harfe basıldığında editörü doğrudan o harfle aç
    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      openEditor(event.key);
      return true;
    }
    return false;
  },

  parseClipboard(text) {
    return text.trim();
  },

  formatClipboard(value) {
    return value != null ? String(value) : '';
  },

  comparator(a, b) {
    return String(a ?? '').localeCompare(String(b ?? ''), 'tr-TR', { numeric: true });
  },
};
