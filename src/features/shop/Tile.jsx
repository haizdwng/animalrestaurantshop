import { useState } from 'react';
import { initials } from '@/features/shop/shopUtilities';
import { API_BASE_URL } from '@/shared/configuration/environment';
import { Skeleton } from '@/shared/components/ui';

const FAILED = new Map();
const RETRY_AFTER = 5 * 60 * 1000;
const CACHE_LIMIT = 512;

export function imageUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return '';
  const name = value.trim();
  if (/^https?:\/\//i.test(name) || /^data:image\/(png|jpeg|webp|gif);base64,/i.test(name)) return name;
  if (name.startsWith('/') && !name.startsWith('//')) return name;
  if (/[:?#\\]/.test(name)) return '';
  const parts = name.split('/');
  if (parts.some((part) => !part || part === '.' || part === '..')) return '';
  return `${API_BASE_URL.replace(/\/+$/, '')}/images/${parts.map(encodeURIComponent).join('/')}`;
};

function rememberFailure(src) {
  FAILED.delete(src);
  FAILED.set(src, Date.now() + RETRY_AFTER);
  if (FAILED.size > CACHE_LIMIT) FAILED.delete(FAILED.keys().next().value);
};

function TileImage({ src, label }) {
  const [status, setStatus] = useState(() => src && (FAILED.get(src) || 0) <= Date.now() ? 'loading' : 'error');
  return (
    <>
      {status === 'loading' && <Skeleton className='absolute inset-0 rounded-none' />}
      {status === 'error' && <span className='max-w-full truncate px-1 font-extrabold tracking-tight'>{label}</span>}
      {status !== 'error' && (
        <img
          src={src}
          alt=''
          loading='lazy'
          decoding='async'
          draggable={false}
          className={`absolute inset-0 size-full object-contain p-0.5 ${status === 'loading' ? 'opacity-0' : 'opacity-100'}`}
          onLoad={() => { FAILED.delete(src); setStatus('ready'); }}
          onError={() => { rememberFailure(src); setStatus('error'); }}
        />
      )}
    </>
  );
};

export default function Tile({ p, size = 'md' }) {
  const src = imageUrl(p?.image);
  const label = initials(p?.name || p?.key) || '?';
  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-raise text-mute ${size === 'lg' ? 'size-16 text-xl' : 'size-12 text-sm'}`}>
      <TileImage key={src} src={src} label={label} />
    </span>
  );
};
