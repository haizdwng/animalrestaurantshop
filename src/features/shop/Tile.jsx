import { useState } from 'react';
import { initials } from '@/features/shop/shopUtilities';
import { API_BASE_URL } from '@/shared/configuration/environment';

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

export default function Tile({ p, size = 'md' }) {
  const large = size === 'lg';
  const [failed, setFailed] = useState('');
  const src = imageUrl(p?.image);
  const unavailable = failed === src || (FAILED.get(src) || 0) > Date.now();

  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-raise text-mute ${large ? 'size-16' : 'size-12'}`}>
      <span className={`font-extrabold tracking-tight ${large ? 'text-xl' : 'text-sm'}`}>{initials(p?.name || p?.key) || '?'}</span>
      {src && !unavailable && (
        <img
          key={src}
          src={src}
          alt=''
          loading='lazy'
          decoding='async'
          className='absolute inset-0 size-full bg-raise object-contain p-0.5'
          onError={() => {
            rememberFailure(src);
            setFailed(src);
          }}
        />
      )}
    </span>
  );
};
