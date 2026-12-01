import { IconBox } from '@tabler/icons-react';

export default function CatalogIcon({ svg, size = 16, className = '' }) {
  if (typeof svg !== 'string' || !svg.trim().startsWith('<svg') || svg.length > 32768) return <IconBox size={size} className={className} />;
  const url = `url("data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}")`;

  return <span
    aria-hidden='true'
    className={`inline-block shrink-0 bg-current ${className}`}
    style={{
      width: size,
      height: size,
      maskImage: url,
      maskSize: 'contain',
      maskPosition: 'center',
      maskRepeat: 'no-repeat',
      WebkitMaskImage: url,
      WebkitMaskSize: 'contain',
      WebkitMaskPosition: 'center',
      WebkitMaskRepeat: 'no-repeat'
    }}
  />;
};