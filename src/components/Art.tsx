import { useState } from 'react';
import type { ReactNode } from 'react';

/**
 * A sticker image with a fallback. Shows `src` when there is one and it
 * loads; until the file exists (or if it fails), shows `children` instead,
 * so a sticker can be wired up before its image has been added.
 */
export function Art({
  src,
  size,
  className,
  children,
}: {
  src?: string;
  size?: number | string;
  className?: string;
  children?: ReactNode;
}) {
  const [broken, setBroken] = useState(false);
  if (!src || broken) return <>{children}</>;
  return (
    <img
      src={src}
      alt=""
      className={className}
      style={{ width: size, height: size, objectFit: 'contain', flex: 'none' }}
      draggable={false}
      onError={() => setBroken(true)}
    />
  );
}
