'use client';

import { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  /** Optional caption rendered under the slider. */
  label?: string;
  aspectClass?: string;
  initialPos?: number;
  /** Passed to next/image so the browser picks a sensibly sized file. */
  sizes?: string;
}

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Before',
  afterAlt = 'After',
  label,
  aspectClass = 'aspect-square',
  initialPos = 80,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
}: BeforeAfterSliderProps) {
  const [pos, setPos] = useState(initialPos);
  const containerRef = useRef<HTMLDivElement>(null);

  const update = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPos((x / rect.width) * 100);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    update(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) update(e.clientX);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - step));
    else if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + step));
    else if (e.key === 'Home') setPos(0);
    else if (e.key === 'End') setPos(100);
    else return;
    e.preventDefault();
  };

  const tag =
    'pointer-events-none absolute top-3 bg-black/65 px-2.5 py-1.5 text-[0.625rem] font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-sm';

  return (
    <figure>
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Before and after comparison"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% before, ${100 - Math.round(pos)}% after`}
        className={cn(
          'relative cursor-ew-resize touch-pan-y overflow-hidden rounded-[3px] border border-border bg-card select-none',
          aspectClass,
        )}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onKeyDown={onKeyDown}
      >
        {/* After image (bottom layer) */}
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          sizes={sizes}
          className="object-cover"
          draggable={false}
        />

        {/* Before image (top, clipped to the left portion) */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image
            src={beforeSrc}
            alt={beforeAlt}
            fill
            sizes={sizes}
            className="object-cover"
            draggable={false}
          />
        </div>

        <span className={cn(tag, 'left-3')}>Before</span>
        <span className={cn(tag, 'right-3')}>After</span>

        {/* Divider + handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-white/90"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_4px_20px_rgb(0_0_0/0.5)] ring-2 ring-white/90">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
              <path
                d="M6.5 5 3 9l3.5 4M11.5 5 15 9l-3.5 4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
      {label && <figcaption className="label mt-3">{label}</figcaption>}
    </figure>
  );
}
