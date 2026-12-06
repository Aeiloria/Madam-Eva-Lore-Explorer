import { useState } from 'react';

interface ArchivalPlateProps {
  src: string;
  alt: string;
  caption: string;
  aspectClass?: string;
  fallbackTitle: string;
}

export function ArchivalPlate({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  fallbackTitle,
}: ArchivalPlateProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative w-full ${aspectClass} overflow-hidden border border-[#D6CEBE] dark:border-[#2E2926] bg-[#EBE6DF] dark:bg-[#1B1816]`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.015]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#231F1D] via-[#191615] to-[#2B1A1B] p-6 text-center text-[#E8DFD1]">
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
              className="mb-3 opacity-80"
            >
              <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1" />
              <path d="M24 6L29 24L24 42L19 24L24 6Z" stroke="currentColor" strokeWidth="1" />
              <circle cx="24" cy="24" r="4" stroke="currentColor" strokeWidth="1" />
            </svg>
            <p className="font-display text-xl italic">{fallbackTitle}</p>
            <p className="mt-1 font-mono-tabular text-xs text-[#BFB5A5]">
              Archival Plate Unavailable
            </p>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 text-xs italic leading-relaxed text-[#575049] dark:text-[#A39A8E]">
        {caption}
      </figcaption>
    </figure>
  );
}
