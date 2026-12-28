import { useState } from 'react';

export function Photo({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div aria-label={alt} className={`grid place-items-center bg-soft text-accent ${className}`}>
      <svg
        aria-hidden="true"
        width={28}
        height={28}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 4c-1 8-3 13-9 13a5 5 0 0 1-5-5C6 6 13 5 20 4Z" />
        <path d="M4 20 15 9" />
      </svg>
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      className={`block object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}
