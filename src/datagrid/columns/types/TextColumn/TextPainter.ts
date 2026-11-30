import { CellPaintContext } from '../../IColumnTypePlugin';

function drawInlineActionButton(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  btnW: number,
  label: string,
  isDark: boolean,
  isHovered: boolean,
  fontFamily: string
): void {
  const btnH = Math.min(22, height - 6);
  const btnX = x + width - btnW - 6;
  const btnY = y + (height - btnH) / 2;
  const radius = 5;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(btnX, btnY, btnW, btnH, radius);
  ctx.fillStyle = isHovered
    ? (isDark ? 'rgba(59, 130, 246, 0.28)' : '#dbeafe')
    : (isDark ? 'rgba(59, 130, 246, 0.16)' : '#eff6ff');
  ctx.fill();
  ctx.strokeStyle = isDark ? 'rgba(96, 165, 250, 0.45)' : '#93c5fd';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = isDark ? '#93c5fd' : '#1d4ed8';
  ctx.font = `600 11px ${fontFamily}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, btnX + btnW / 2, btnY + btnH / 2 + 0.5, btnW - 8);
  ctx.restore();
}

export function paintText({ ctx, value, theme, x, y, width, height, column, isHovered }: CellPaintContext<string>): void {
  const padX = 10;
  const inlineAction = column?.inlineAction;
  const btnW = inlineAction ? (inlineAction.width ?? 64) : 0;
  const reservedRight = inlineAction ? btnW + 12 : padX;
  const maxW = width - padX - reservedRight;

  const isValEmpty = value === null || value === undefined || value === '' || typeof value === 'function';

  if (maxW > 0) {
    if (isValEmpty) {
      if (column?.placeholder) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x + padX, y, maxW, height);
        ctx.clip();

        ctx.fillStyle = isHovered
          ? (theme.isDark ? '#60A5FA' : '#2563EB')
          : (theme.isDark ? '#64748B' : '#94A3B8');
        ctx.font = `italic ${theme.fontSize}px ${theme.fontFamily}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(column.placeholder, x + padX, y + height / 2);

        ctx.restore();
      }
    } else {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x + padX, y, maxW, height);
      ctx.clip();

      if (column?.onCellClick) {
        ctx.fillStyle = isHovered
          ? (theme.isDark ? '#93C5FD' : '#1D4ED8')
          : (theme.isDark ? '#E2E8F0' : '#0F172A');
        ctx.font = `600 ${theme.fontSize}px ${theme.fontFamily}`;
      } else {
        ctx.fillStyle = theme.canvas.cellText;
        ctx.font = `normal ${theme.fontSize}px ${theme.fontFamily}`;
      }

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(value), x + padX, y + height / 2);

      ctx.restore();
    }
  }

  if (inlineAction && width >= btnW + 16) {
    drawInlineActionButton(ctx, x, y, width, height, btnW, inlineAction.label, theme.isDark, Boolean(isHovered), theme.fontFamily);
  }
}
