import type { Metadata } from 'next';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { CtaBand, GoogleRating, PageHero, SectionHeading } from '../components/Sections';
import { beforeAfter } from '@/lib/site';
import Gallery from './Gallery';

export const metadata: Metadata = {
  title: 'Before & After Results',
  description:
    'Before and after photos of real interior and exterior details by Robinson’s Mobile Detailing in San Jose & the Bay Area.',
};

/** Relative height of a slider for a given Tailwind aspect class, e.g. `aspect-[3/4]` is 4/3. */
function relativeHeight(aspect: string) {
  const ratio = aspect.match(/\[(\d+)\/(\d+)\]/);
  return ratio ? Number(ratio[2]) / Number(ratio[1]) : 1;
}

/** Deals the sliders into three columns, always adding to the shortest, so the desktop grid ends level. */
const sliderColumns = beforeAfter.reduce<{ items: (typeof beforeAfter)[number][]; height: number }[]>(
  (columns, pair) => {
    const shortest = columns.reduce((a, b) => (b.height < a.height ? b : a));
    shortest.items.push(pair);
    shortest.height += relativeHeight(pair.aspect);
    return columns;
  },
  [0, 1, 2].map(() => ({ items: [], height: 0 })),
).map((column) => column.items);

export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <PageHero eyebrow="Before & after" title="Our results">
          Real cars, detailed in real Bay Area driveways. Drag any slider to compare.
        </PageHero>

        {/* Before/After sliders */}
        <section className="section">
          <div className="container-site">
            {/* One column on phones, two on tablets (CSS columns), three balanced columns on desktop. */}
            <div className="columns-1 gap-5 sm:columns-2 lg:grid lg:columns-auto lg:grid-cols-3 lg:items-start lg:gap-6">
              {sliderColumns.map((column, i) => (
                <div key={i} className="contents lg:block">
                  {column.map((pair) => (
                    <div key={pair.before} className="mb-5 break-inside-avoid lg:mb-6 lg:last:mb-0">
                      <BeforeAfterSlider
                        beforeSrc={pair.before}
                        afterSrc={pair.after}
                        beforeAlt={`Before: ${pair.label}`}
                        afterAlt={`After: ${pair.label}`}
                        aspectClass={pair.aspect}
                        initialPos={pair.initialPos}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Photo grid */}
        <section className="section border-t border-border bg-surface">
          <div className="container-site">
            <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading eyebrow="Gallery" title="More results." />
              <GoogleRating />
            </div>
            <Gallery />
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
