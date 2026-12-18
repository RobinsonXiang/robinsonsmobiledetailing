import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin, MessageSquare, Phone, Star } from 'lucide-react';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Faq from './components/Faq';
import Reveal from './components/Reveal';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import { GoogleRating, ProcessSteps, SectionHeading } from './components/Sections';
import {
  IMG,
  IMG_EXT,
  IMG_INT,
  beforeAfter,
  coatingPackages,
  reviews,
  serviceAreas,
  site,
} from '@/lib/site';

const services = [
  {
    href: '/car-detailing',
    name: 'Mobile Detailing',
    body: 'Interior, exterior, and full-service packages, done at your home or office.',
    from: 'From $150',
    image: '/interior_detail.png',
    alt: 'Freshly detailed cream leather interior',
  },
  {
    href: '/paint-correction',
    name: 'Paint Correction',
    body: 'Machine polishing that removes swirls, scratches, water spots, and oxidation.',
    from: 'From $200',
    image: `${IMG}/two_stage_paint_correction.jpg`,
    alt: 'Machine polishing a hood during paint correction',
  },
  {
    href: '/ceramic-coating',
    name: 'Ceramic Coating',
    body: 'Long-lasting hydrophobic protection for your paint, in 3, 5, and 10-year options.',
    from: `From ${coatingPackages[0].price}`,
    image: `${IMG}/ceramic_coating_10_year.webp`,
    alt: 'Applying ceramic coating to a blue hood',
  },
];

const facts = [
  { value: '5.0', label: 'Google rating' },
  { value: '100%', label: 'Mobile service' },
  { value: '4–6 hrs', label: 'Typical full detail' },
  { value: '$150', label: 'Details start at' },
];

const steps = [
  {
    title: 'Call or text us',
    body: 'Give us a call, or text your year, make, and model with a photo of your car. We reply within a few hours.',
  },
  {
    title: 'We come to you',
    body: 'We’re 100% mobile and detail at your home or office. All we need is water and power nearby.',
  },
  {
    title: 'Drive it like new',
    body: 'A full interior and exterior detail takes 4–6 hours. Just remove important personal items beforehand and we handle the rest.',
  },
];

const featuredGallery = [
  { src: `${IMG_EXT}/blacksupra.png`, alt: 'Black Toyota Supra after an exterior detail' },
  { src: `${IMG_EXT}/Screenshot_2026-05-25_at_9.43.59_PM.png`, alt: 'Red Tesla after an exterior detail' },
  { src: `${IMG_INT}/Screenshot_2026-05-25_at_9.57.40_PM.png`, alt: 'Detailed SUV interior' },
  { src: `${IMG_EXT}/bmw.png`, alt: 'Blue BMW sedan after an exterior detail' },
];

const faqs = [
  {
    q: 'How much does detailing cost?',
    a: 'An interior detail starts at $200, exterior at $150, and the full package starts at $250. Paint correction starts at $200, and ceramic coating starts at $500.',
  },
  {
    q: 'Do you come to my home or office?',
    a: 'Yes, we are 100% mobile. We just need water and power nearby.',
  },
  {
    q: 'How long does a detail take?',
    a: 'A full interior + exterior package takes 4–6 hours. Paint correction and ceramic coating services take longer and will be discussed during booking.',
  },
  {
    q: 'What products do you use?',
    a: 'We use a mix of professional-grade products from CarPro, Koch Chemie, Adam’s Polishes, Griot’s Garage, and P&S.',
  },
  {
    q: 'Do I need to prepare my car?',
    a: 'Just remove important personal items from the interior. Trash is okay to leave.',
  },
  {
    q: 'How do I book an appointment?',
    a: `Call or text us at ${site.phoneDisplay}. We’ll get back to you within a few hours.`,
  },
  {
    q: 'What’s the difference between paint correction and ceramic coating?',
    a: 'Paint correction removes existing defects like swirls and light scratches using polishing compounds. Ceramic coating is a protective layer applied after paint correction that bonds to the paint and provides hydrophobic, UV, and chemical protection for years.',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <main>
        {/* ── Hero ── */}
        <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden">
          <Image
            src={`${IMG}/lambo_soap_wash.jpg`}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-[62%_center]"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/75 to-background/20" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/20 to-background/60" />

          <div className="container-site pt-32 pb-10 sm:pb-14">
            <div className="max-w-6xl">
              <h1>
                <span className="eyebrow rise mb-6 sm:mb-8">
                  Bay Area mobile detailing · Ceramic coating · Paint correction
                </span>
                <span className="display-hero rise block" style={{ animationDelay: '80ms' }}>
                  Showroom finish.
                  <br />
                  Right in <span className="text-primary">your driveway.</span>
                </span>
              </h1>
              <p className="lead rise mt-7 max-w-xl text-pretty" style={{ animationDelay: '160ms' }}>
                Interior and exterior detailing, paint correction, and ceramic coating across San
                Jose and the Bay Area. We come to your home or office, so you never have to drop
                your car off.
              </p>
              <div
                className="rise mt-9 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '240ms' }}
              >
                <a href={site.phoneHref} className="btn btn-primary">
                  <Phone size={15} />
                  Call {site.phoneDisplay}
                </a>
                <a href={site.smsHref} className="btn btn-outline bg-background/30 backdrop-blur-sm">
                  <MessageSquare size={15} />
                  Text us
                </a>
              </div>
              <GoogleRating className="rise mt-8" />
            </div>

            <dl className="rise mt-12 grid grid-cols-2 border-t border-border sm:mt-16 lg:grid-cols-4">
              {facts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={[
                    'flex flex-col-reverse gap-1 border-border py-5 sm:py-6',
                    i % 2 === 1 ? 'border-l pl-5 sm:pl-8' : '',
                    i >= 2 ? 'border-t lg:border-t-0' : '',
                    i === 2 ? 'lg:border-l lg:pl-8' : '',
                  ].join(' ')}
                >
                  <dt className="label">{fact.label}</dt>
                  <dd className="display text-3xl sm:text-4xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Products strip ── */}
        <section aria-label="Products we use" className="border-y border-border bg-surface">
          <div className="container-site flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:gap-12">
            <p className="label shrink-0">Professional-grade products from</p>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-2 lg:flex-1 lg:justify-between">
              {site.productBrands.map((brand) => (
                <li key={brand} className="display text-xl text-foreground/70 sm:text-2xl">
                  {brand}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Services ── */}
        <section className="section" id="services">
          <div className="container-site">
            <SectionHeading eyebrow="What we do" title="Three services. One standard.">
              Every job is done on site with the same care, whether it’s a daily driver or a
              weekend car.
            </SectionHeading>

            <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-16 lg:gap-6">
              {services.map((service, i) => (
                <Reveal key={service.href} delay={i * 90}>
                  <Link
                    href={service.href}
                    className="group panel flex h-full flex-col overflow-hidden transition-colors duration-300 hover:border-primary/60"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden md:aspect-[4/5]">
                      <Image
                        src={service.image}
                        alt={service.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                      <span className="absolute top-5 left-5 text-xs font-semibold tracking-[0.2em] text-white/80">
                        0{i + 1}
                      </span>
                      <span className="absolute top-4 right-4 bg-primary px-3 py-1.5 text-[0.6875rem] font-semibold tracking-[0.14em] text-primary-foreground uppercase">
                        {service.from}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col px-6 pt-2 pb-7 sm:px-7">
                      <h3 className="display-card">{service.name}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {service.body}
                      </p>
                      <span className="link-arrow mt-7">
                        View packages
                        <ArrowRight size={15} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Before / After ── */}
        <section className="section border-t border-border bg-surface" id="results">
          <div className="container-site">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading eyebrow="Before & after" title="The proof is in the results.">
                Real cars from real Bay Area driveways. Drag the handle to compare.
              </SectionHeading>
              <Reveal>
                <Link href="/results" className="link-arrow">
                  See all results
                  <ArrowRight size={15} />
                </Link>
              </Reveal>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
              {beforeAfter.slice(0, 3).map((pair, i) => (
                <Reveal key={pair.before} delay={i * 90} className={i === 2 ? 'sm:hidden lg:block' : ''}>
                  <BeforeAfterSlider
                    beforeSrc={pair.before}
                    afterSrc={pair.after}
                    beforeAlt={`Before: ${pair.label}`}
                    afterAlt={`After: ${pair.label}`}
                    aspectClass={pair.aspect}
                    initialPos={pair.initialPos}
                  />
                </Reveal>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-5 lg:mt-6 lg:grid-cols-4 lg:gap-6">
              {featuredGallery.map((photo, i) => (
                <Reveal key={photo.src} delay={i * 70}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] border border-border bg-card">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="section border-t border-border">
          <div className="container-site">
            <SectionHeading eyebrow="How it works" title="Simple to book. Done at your door." />
            <div className="mt-14 lg:mt-16">
              <ProcessSteps steps={steps} />
            </div>
          </div>
        </section>

        {/* ── Reviews ── */}
        <section className="section border-t border-border bg-surface" id="reviews">
          <div className="container-site">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading eyebrow="Reviews" title="What our customers say." />
              <Reveal>
                <GoogleRating />
              </Reveal>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
              {reviews.map((review, i) => (
                <Reveal key={review.name} delay={(i % 3) * 90}>
                  <figure className="panel flex h-full flex-col p-7 sm:p-8">
                    <div className="mb-6 flex items-center justify-between">
                      <span className="flex gap-1 text-primary" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, s) => (
                          <Star key={s} size={15} fill="currentColor" aria-hidden />
                        ))}
                      </span>
                      <Image
                        src="/google_logo.png"
                        alt="Posted on Google"
                        width={20}
                        height={20}
                        unoptimized
                      />
                    </div>
                    <blockquote className="flex-1 text-[0.9375rem] leading-relaxed text-foreground/90">
                      “{review.text}”
                    </blockquote>
                    <figcaption className="mt-7 border-t border-border pt-5">
                      <p className="font-semibold">{review.name}</p>
                      <p className="mt-1 text-xs text-subtle-foreground">
                        {review.context ?? 'Google review'}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10 text-center">
              <a href={site.googleUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
                Read every review on Google
                <ArrowUpRight size={15} />
              </a>
            </Reveal>
          </div>
        </section>

        {/* ── Service area ── */}
        <section className="section border-t border-border" id="service-area">
          <div className="container-site grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading eyebrow="Service area" title="We come to you.">
                Serving San Jose and the surrounding Bay Area. Don’t see your city? Text us and
                we’ll let you know.
              </SectionHeading>
              <Reveal>
                <ul className="mt-10 grid grid-cols-2 gap-x-6 border-t border-border sm:grid-cols-3">
                  {serviceAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2.5 border-b border-border py-3.5 text-sm text-foreground/90"
                    >
                      <MapPin size={13} className="shrink-0 text-primary" />
                      {area}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] border border-border lg:aspect-square">
                <iframe
                  title="Service area map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-122.40%2C36.95%2C-121.40%2C37.60&layer=mapnik&marker=37.2155%2C-121.8683"
                  className="pointer-events-none h-full w-full"
                  style={{ filter: 'grayscale(100%) invert(90%) contrast(1.05) brightness(0.9)' }}
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="section border-t border-border bg-surface" id="faq">
          <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeading eyebrow="FAQ" title="Common questions.">
                  Still unsure about something? Call or text and we’ll walk you through it.
                </SectionHeading>
              </div>
            </div>
            <Reveal className="lg:col-span-8">
              <Faq items={faqs} />
            </Reveal>
          </div>
        </section>

        {/* ── Contact ── */}
        <section className="section border-t border-border" id="contact">
          <div className="container-site grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="Contact" title="Book your appointment today.">
                Call us, or text your car’s year, make, and model with a photo, and we’ll get you a
                quote and set up a time.
              </SectionHeading>
            </div>

            <Reveal className="lg:col-span-7">
              <div className="panel p-6 sm:p-10 lg:p-12">
                <p className="label">Call or text</p>
                <a
                  href={site.phoneHref}
                  className="display mt-4 block text-[2.5rem] leading-none whitespace-nowrap transition-colors hover:text-primary sm:text-6xl lg:text-[clamp(3.5rem,6vw,5.5rem)]"
                >
                  {site.phoneDisplay}
                </a>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href={site.phoneHref} className="btn btn-primary sm:flex-1">
                    <Phone size={15} />
                    Call us
                  </a>
                  <a href={site.smsHref} className="btn btn-outline sm:flex-1">
                    <MessageSquare size={15} />
                    Text us
                  </a>
                </div>
                <dl className="mt-10 grid grid-cols-1 gap-x-10 border-t border-border sm:grid-cols-2">
                  <div className="flex items-start gap-4 border-b border-border py-5 sm:border-b-0 sm:pb-0">
                    <MessageSquare size={18} className="mt-0.5 shrink-0 text-primary" />
                    <div>
                      <dt className="label">Text</dt>
                      <dd className="mt-1.5 text-base text-foreground">
                        Send a photo of your car for a quote
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 pt-5">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-primary" />
                    <div>
                      <dt className="label">Based in</dt>
                      <dd className="mt-1.5 text-base text-foreground">{site.address}</dd>
                    </div>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
