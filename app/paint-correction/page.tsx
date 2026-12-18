import type { Metadata } from 'next';
import Image from 'next/image';
import { Info, MessageSquare, Phone } from 'lucide-react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import { CallTextButtons, CtaBand, PageHero, ProcessSteps, SectionHeading } from '../components/Sections';
import { IMG, IMG_EXT, correctionPackages, site } from '@/lib/site';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Paint Correction',
  description:
    'Mobile paint correction in San Jose & the Bay Area. 1-step and 2-step machine polishing to remove swirls, scratches, water spots, and oxidation.',
};

const processSteps = [
  {
    title: 'Wash & decontaminate',
    body: 'We start with a thorough hand wash and iron/tar removal to ensure no contaminants are dragged across the paint during polishing.',
  },
  {
    title: 'Paint inspection',
    body: 'We use a paint depth gauge and lighting to assess the severity of defects and determine the correct polishing strategy.',
  },
  {
    title: 'Machine polish',
    body: 'Using a dual-action or rotary polisher with the right pad and compound combination for your specific paint type and defect level.',
  },
  {
    title: 'Final protection',
    body: 'After correction, we apply a sealant or prepare the surface for ceramic coating to lock in the results.',
  },
];

export default function PaintCorrectionPage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <PageHero
          eyebrow="Swirls · Scratches · Oxidation"
          title="Paint correction"
          image={`${IMG}/two_stage_paint_correction.jpg`}
          imagePosition="center 55%"
          actions={
            <>
              <a href={site.phoneHref} className="btn btn-primary">
                <Phone size={15} />
                Call {site.phoneDisplay}
              </a>
              <a href={site.smsHref} className="btn btn-outline bg-background/30 backdrop-blur-sm">
                <MessageSquare size={15} />
                Text a photo
              </a>
            </>
          }
        >
          Restore your paint to a mirror-like finish. Paint correction removes swirl marks,
          scratches, water spots, and oxidation: defects that washing simply cannot fix.
        </PageHero>

        {/* What is it */}
        <section className="section">
          <div className="container-site grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading eyebrow="The basics" title="What is paint correction?" />
              <Reveal className="mt-8 space-y-5 leading-relaxed text-muted-foreground">
                <p>
                  Paint correction is the process of removing surface defects from a vehicle&apos;s
                  clear coat using machine polishers and specialized abrasive compounds. Unlike
                  waxes or sealants that temporarily mask imperfections, paint correction physically
                  removes them.
                </p>
                <p>
                  The result is a restored factory-level gloss, and the ideal surface for ceramic
                  coating if you want long-term paint protection.
                </p>
                <div className="flex items-start gap-4 border-l-2 border-primary bg-card px-5 py-4">
                  <Info size={18} className="mt-0.5 shrink-0 text-primary" />
                  <p className="text-sm">
                    Paint correction works within the clear coat. The number of passes depends on
                    the paint thickness, so we always measure first to ensure safe correction.
                  </p>
                </div>
              </Reveal>
            </div>
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] border border-border">
                <Image
                  src={`${IMG_EXT}/onesteppaintcorrection.png`}
                  alt="Paint correction result"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Packages */}
        <section className="section border-t border-border bg-surface">
          <div className="container-site">
            <SectionHeading eyebrow="Options" title="Choose your level." />

            <div className="mt-14 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-2 lg:gap-6">
              {correctionPackages.map((pkg, i) => (
                <Reveal key={pkg.id} delay={i * 90}>
                  <article
                    className={cn('panel flex h-full flex-col overflow-hidden', pkg.featured && 'border-primary/50')}
                  >
                    <div className="relative aspect-[16/9]">
                      <Image
                        src={pkg.image}
                        alt={pkg.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      {pkg.featured && (
                        <span className="absolute top-4 left-4 bg-primary px-3 py-1.5 text-[0.6875rem] font-semibold tracking-[0.14em] text-primary-foreground uppercase">
                          Recommended for best results
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-9">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                        <h3 className="display text-4xl">{pkg.name}</h3>
                        <span className="display text-3xl whitespace-nowrap text-primary">{pkg.price}</span>
                      </div>
                      <p className="mt-3 text-muted-foreground">{pkg.tagline}</p>

                      <ul className="tick-list mt-8 flex-1 space-y-2.5">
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
        <section className="section border-t border-border">
          <div className="container-site">
            <SectionHeading eyebrow="Process" title="How we do it." />
            <div className="mt-14 lg:mt-16">
              <ProcessSteps steps={processSteps} />
            </div>
          </div>
        </section>

        <CtaBand title="Ready to restore your paint?">
          Text us a photo of your car and we&apos;ll tell you which correction level is right for
          you.
        </CtaBand>
      </main>
      <Footer />
    </div>
  );
}
