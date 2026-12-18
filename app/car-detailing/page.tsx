import type { Metadata } from 'next';
import { MessageSquare, Phone } from 'lucide-react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { CtaBand, PageHero } from '../components/Sections';
import { site } from '@/lib/site';
import PackageTabs from './PackageTabs';

export const metadata: Metadata = {
  title: 'Mobile Car Detailing Packages',
  description:
    'Interior, exterior, and full mobile detailing packages in San Jose & the Bay Area, priced by vehicle size. We come to your home or office.',
};

export default function CarDetailingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <PageHero
          eyebrow="Interior · Exterior · Full detail"
          title="Detailing packages"
          image="/full_interior_exterior_detail.png"
          imagePosition="center 60%"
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
          Interior, exterior, or both. Every package is priced by vehicle size and done at your home
          or office.
        </PageHero>

        <PackageTabs />

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
