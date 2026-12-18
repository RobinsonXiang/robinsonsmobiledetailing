'use client';

import { useState } from 'react';
import Image from 'next/image';
import { galleryPhotos } from '@/lib/site';
import { cn } from '@/lib/utils';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior' },
] as const;

type Filter = (typeof filters)[number]['id'];

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('all');
  const photos = filter === 'all' ? galleryPhotos : galleryPhotos.filter((photo) => photo.category === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos">
        {filters.map((item) => {
          const count =
            item.id === 'all'
              ? galleryPhotos.length
              : galleryPhotos.filter((photo) => photo.category === item.id).length;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={cn(
                'h-10 rounded-[2px] border px-5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors',
                filter === item.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border text-muted-foreground hover:border-border-strong hover:text-foreground',
              )}
            >
              {item.label}
              <span className="ml-2 opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {photos.map((photo) => (
          <li
            key={photo.src}
            className="group relative aspect-square overflow-hidden rounded-[3px] border border-border bg-card"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
