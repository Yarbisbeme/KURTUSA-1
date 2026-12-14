'use client';

import React, { useState } from 'react';
import { IMG_BASE } from '@/data/catalog';

interface PhotoFrameProps {
  file?: string;
  shot: string;
  alt?: string;
  contain?: boolean;
  className?: string;
  priority?: boolean;
  id?: string;
  children?: React.ReactNode;
}

export function PhotoFrame({
  file = '',
  shot,
  alt,
  contain = false,
  className = '',
  priority = false,
  id,
  children,
}: PhotoFrameProps) {
  const [erroredFile, setErroredFile] = useState<string | null>(null);
  const isMissing = !file || erroredFile === file;

  const classes = [
    'ph',
    contain ? 'contain' : '',
    isMissing ? 'missing' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div id={id} className={classes} data-shot={shot}>
      {file ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          loading={priority ? 'eager' : 'lazy'}
          src={`${IMG_BASE}${file}`}
          alt={alt ?? shot.replace(/^SHOT:\s*/i, '')}
          onError={() => setErroredFile(file)}
        />
      ) : null}
      {children}
    </div>
  );
}
