'use client';

import { useEffect, useRef } from 'react';
import type { Media } from '@/lib/types';

// plays only while visible
export function AutoVideo({
  media,
  poster,
  className,
  elAttr,
  loop = false,
  label,
}: {
  media: Media;
  poster?: Media | null;
  className?: string;
  elAttr?: string;
  loop?: boolean;
  label?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      data-el={elAttr}
      src={media.url}
      poster={poster?.url}
      preload="metadata"
      muted
      playsInline
      loop={loop}
      aria-label={label}
      disablePictureInPicture
    />
  );
}
