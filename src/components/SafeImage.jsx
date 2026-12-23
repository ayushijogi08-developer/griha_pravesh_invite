import { useState } from 'react';

export default function SafeImage({
  src,
  alt,
  className = '',
  placeholderLabel,
  loading = 'lazy',
  decoding = 'async',
  ...props
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    const fileName = src ? src.split('/').pop() : 'missing-file';
    return (
      <div
        className={`flex flex-col items-center justify-center border border-gold/50 bg-butter/40 p-3 text-center text-ink ${className}`}
        role="img"
        aria-label={alt || placeholderLabel || fileName}
      >
        <span className="text-xs font-semibold uppercase tracking-widest text-gold">
          Placeholder
        </span>
        <span className="mt-1 text-xs leading-tight text-ink">
          {placeholderLabel || fileName}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      className={className}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
