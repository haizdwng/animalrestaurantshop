export function floatingPosition(rect, viewport, desiredWidth, desiredHeight, align = 'end') {
  const margin = 12;
  const gap = 6;
  const width = Math.max(0, Math.min(desiredWidth, viewport.width - margin * 2));
  const below = Math.max(0, viewport.height - rect.bottom - margin - gap);
  const above = Math.max(0, rect.top - margin - gap);
  const placeBelow = below >= desiredHeight || below >= above;
  const maxHeight = Math.min(desiredHeight, placeBelow ? below : above);
  const top = placeBelow ? rect.bottom + gap : rect.top - maxHeight - gap;
  const left = align === 'start' ? rect.left : rect.right - width;
  return { top: Math.max(margin, top), left: Math.max(margin, Math.min(left, viewport.width - width - margin)), width, maxHeight };
};
