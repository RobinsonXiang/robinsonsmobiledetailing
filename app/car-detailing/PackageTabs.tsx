'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CallTextButtons } from '../components/Sections';
import { addons, detailPackages, type DetailCategory } from '@/lib/site';
import { cn } from '@/lib/utils';

const tabs: { id: DetailCategory; label: string }[] = [
  { id: 'full', label: 'Full detail' },
  { id: 'interior', label: 'Interior' },
  { id: 'exterior', label: 'Exterior' },
];

const tiers = [
  { key: 'coupe', label: 'Coupe / Sedan' },
  { key: 'twoRow', label: 'SUV / 2-Row' },
  { key: 'threeRow', label: 'Truck / 3-Row' },
] as const;

export default function PackageTabs() {
  const [activeTab, setActiveTab] = useState<DetailCategory>('full');
  const filtered = detailPackages.filter((pkg) => pkg.categories.includes(activeTab));

  return (
    <>
      <section className="section">
        <div className="container-site">
          <div
            role="tablist"
            aria-label="Detailing package type"
            className="inline-flex w-full border border-border bg-card p-1 sm:w-auto"
            style={{ borderRadius: 3 }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'h-12 flex-1 px-4 text-xs font-semibold tracking-[0.14em] uppercase transition-colors sm:flex-none sm:px-8',
                  'rounded-[2px]',
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-10 space-y-6 lg:mt-12 lg:space-y-8">
            {filtered.map((pkg) => (
              <article
                key={pkg.id}
                className={cn(
                  'panel grid grid-cols-1 overflow-hidden lg:grid-cols-12',
                  pkg.featured && 'border-primary/50',
                )}
              >
                <div className="relative aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:min-h-[32rem]">
                  <Image
                    src={pkg.image}
                    alt={pkg.name}
                    fill
                    className="object-cover"
                    style={pkg.imagePosition ? { objectPosition: pkg.imagePosition } : undefined}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                  {pkg.tag && (
                    <span className="absolute top-4 left-4 bg-primary px-3 py-1.5 text-[0.6875rem] font-semibold tracking-[0.14em] text-primary-foreground uppercase">
                      {pkg.tag}
                    </span>
                  )}
                </div>

                <div className="flex flex-col p-6 sm:p-9 lg:col-span-7 lg:p-12">
                  <h2 className="display text-4xl sm:text-5xl">{pkg.name}</h2>
                  {pkg.description && <p className="mt-3 text-muted-foreground">{pkg.description}</p>}

                  <div className="mt-8 flex-1">
                    {pkg.sections ? (
                      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                        {pkg.sections.map((section) => (
                          <div key={section.label}>
                            <p className="label mb-4 text-primary">{section.label}</p>
                            <ul className="tick-list space-y-2.5">
                              {section.items.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <ul className="tick-list space-y-2.5">
                        {pkg.features?.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-10">
                    <p className="label mb-3">Pricing by vehicle</p>
                    <dl className="grid grid-cols-3 border border-border" style={{ borderRadius: 3 }}>
                      {tiers.map((tier, i) => (
                        <div
                          key={tier.key}
                          className={cn('px-3 py-4 text-center sm:px-5 sm:py-5', i > 0 && 'border-l border-border')}
                        >
                          <dt className="text-[0.6875rem] text-muted-foreground sm:text-xs">{tier.label}</dt>
                          <dd className="display mt-2 text-3xl text-primary sm:text-4xl">
                            {pkg.prices[tier.key]}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <CallTextButtons featured={pkg.featured} className="mt-6" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeTab !== 'interior' && (
        <section className="section border-t border-border bg-surface">
          <div className="container-site">
            <p className="eyebrow mb-6">Add-ons</p>
            <h2 className="display-section">Premium add-ons</h2>
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {addons.map((addon) => (
                <article key={addon.name} className="panel overflow-hidden">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={addon.image}
                      alt={addon.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="display-card">{addon.name}</h3>
                      <span className="display text-3xl text-primary">{addon.price}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{addon.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
