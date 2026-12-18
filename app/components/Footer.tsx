import Link from 'next/link';
import { MapPin, Phone, Star } from 'lucide-react';
import { navLinks, serviceAreas, site } from '@/lib/site';
import { Wordmark } from './Nav';

export default function Footer() {
  const heading = 'label mb-5 block';
  const link = 'text-sm text-muted-foreground transition-colors hover:text-primary';

  return (
    <footer className="border-t border-border bg-surface pb-14 md:pb-0">
      <div className="container-site py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" aria-label={`${site.name} home`} className="inline-block">
              <Wordmark />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Mobile detailing, paint correction, and ceramic coating, done at your home or office
              across San Jose and the Bay Area.
            </p>
            <a
              href={site.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="flex gap-0.5 text-primary" aria-hidden>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </span>
              5.0 on Google
            </a>
          </div>

          <div className="lg:col-span-2">
            <h2 className={heading}>Services</h2>
            <ul className="space-y-3">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className={heading}>Service area</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{serviceAreas.map((area) => area.replace(/ /g, '\u00A0')).join(' · ')}</p>
          </div>

          <div className="lg:col-span-3">
            <h2 className={heading}>Contact</h2>
            <ul className="space-y-4">
              <li>
                <a
                  href={site.phoneHref}
                  className="display inline-flex items-center gap-3 text-3xl transition-colors hover:text-primary"
                >
                  <Phone size={18} className="text-primary" />
                  {site.phoneDisplay}
                </a>
                <p className="mt-1.5 text-xs text-subtle-foreground">Call or text</p>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin size={15} className="mt-0.5 shrink-0 text-primary" />
                {site.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-7 text-xs text-subtle-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Fully mobile. We come to you.</p>
        </div>
      </div>
    </footer>
  );
}
