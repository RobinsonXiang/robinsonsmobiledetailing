import type { Metadata } from 'next';
import Image from 'next/image';
import { MessageSquare, Phone } from 'lucide-react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import Faq from '../components/Faq';
import Reveal from '../components/Reveal';
import { CallTextButtons, CtaBand, PageHero, ProcessSteps, SectionHeading } from '../components/Sections';
import { IMG, coatingPackages, site } from '@/lib/site';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Ceramic Coating',
  description:
    'Mobile ceramic coating in San Jose & the Bay Area. 3, 5, and 10-year coatings with wash, decontamination, and paint prep included.',
};

const processSteps = [
  {
    title: 'Full soap hand wash',
    body: 'We start with a thorough two-bucket hand wash using pH-neutral soap to remove all surface dirt and contaminants safely.',
  },
  {
    title: 'Clay bar decontamination',
    body: 'A clay bar removes bonded contaminants that washing alone cannot reach: tar, iron fallout, and industrial deposits.',
  },
  {
    title: 'Paint correction polish',
    body: 'The paint is machine-polished to remove swirls, scratches, and oxidation. Coating bonds directly to corrected paint, making this step essential.',
  },
  {
    title: 'Coating application',
    body: 'The ceramic coating is applied panel by panel, bonding to the clear coat. Leveling and flash times are carefully controlled for a flawless finish.',
  },
];

const faqs = [
  {
    q: 'How long does ceramic coating last?',
    a: 'Our 5-year coating provides protection for approximately 5 years with proper maintenance. The 10-year coating is formulated with a denser SiO2 concentration and lasts up to 10 years.',
  },
  {
    q: 'Can I wash my car after coating?',
    a: 'We recommend avoiding washing for 7 days after application to allow full curing. After that, hand washing or touchless car washes are recommended. Avoid automatic brush washes.',
  },
  {
    q: 'Do I need paint correction before coating?',
    a: 'Yes, and it’s included in the price. Ceramic coating locks in whatever condition your paint is in, so we correct the paint first to ensure you’re locking in perfection, not imperfections.',
  },
  {
    q: 'What does “hydrophobic” mean?',
    a: 'Hydrophobic means water-repelling. After coating, water beads up and rolls off the surface, carrying dirt with it. This makes your car easier to maintain and keeps it cleaner longer.',
  },
  {
    q: 'Does ceramic coating prevent scratches?',
    a: 'Ceramic coating provides scratch resistance against light swirls and minor contact, but it is not scratch-proof. For maximum scratch protection, consider paint protection film (PPF) in addition.',
  },
  {
    q: 'How long does the application take?',
    a: 'The full process including wash, decontamination, paint correction, and coating application takes 1–2 days depending on the vehicle and package selected.',
  },
];

export default function CeramicCoatingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <PageHero
          eyebrow="Paint protection"
          title="Ceramic coating"
          image={`${IMG}/ceramic_coating_10_year.webp`}
          imagePosition="center 35%"
          actions={
            <>
              <a href={site.phoneHref} className="btn btn-primary">
                <Phone size={15} />
                Call {site.phoneDisplay}
              </a>
              <a href={site.smsHref} className="btn btn-outline bg-background/30 backdrop-blur-sm">
                <MessageSquare size={15} />
                Text us
              </a>
            </>
          }
        >
          The ultimate paint protection: a nano-ceramic layer that bonds permanently to your clear
          coat, providing years of hydrophobic, UV, and chemical resistance.
        </PageHero>

        {/* Packages */}
        <section className="section">
          <div className="container-site">
            <SectionHeading eyebrow="Packages" title="Choose your protection." />

            <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
              {coatingPackages.map((pkg, i) => (
                <Reveal key={pkg.id} delay={i * 90}>
                  <article
                    className={cn('panel flex h-full flex-col overflow-hidden', pkg.featured && 'border-primary/50')}
                  >
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={pkg.image}
                        alt={pkg.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                      {pkg.featured && (
                        <span className="absolute top-4 left-4 bg-primary px-3 py-1.5 text-[0.6875rem] font-semibold tracking-[0.14em] text-primary-foreground uppercase">
                          Best value
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <div className="flex items-end justify-between gap-4 border-b border-border pb-6">
                        <h3 className="flex items-baseline gap-2.5">
                          <span className="display text-7xl leading-[0.8] text-primary">{pkg.years}</span>
                          <span className="display text-2xl">
                            Year
                            <br />
                            coating
                          </span>
                        </h3>
                        <span className="display text-4xl">{pkg.price}</span>
                      </div>
                      <p className="mt-5 text-sm text-muted-foreground">{pkg.tagline}</p>

                      <ul className="tick-list mt-7 flex-1 space-y-2.5">
                        {pkg.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>

                      <p className="mt-8 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
                        <span className="label mb-1.5 block">Best for</span>
                        {pkg.bestFor}
                      </p>

                      <CallTextButtons featured={pkg.featured} className="mt-8" />
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="section border-t border-border bg-surface">
          <div className="container-site">
            <SectionHeading eyebrow="Our process" title="4 steps to flawless protection.">
              Every ceramic coating begins with meticulous prep. Skipping steps compromises the
              result. We never cut corners.
            </SectionHeading>
            <div className="mt-14 lg:mt-16">
              <ProcessSteps steps={processSteps} />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section border-t border-border">
          <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeading eyebrow="FAQ" title="Ceramic coating questions." />
              </div>
            </div>
            <Reveal className="lg:col-span-8">
              <Faq items={faqs} />
            </Reveal>
          </div>
        </section>

        <CtaBand title="Protect your investment.">
          Ceramic coating is the best long-term decision you can make for your paint. Let&apos;s get
          yours protected.
        </CtaBand>
      </main>
      <Footer />
    </div>
  );
}
