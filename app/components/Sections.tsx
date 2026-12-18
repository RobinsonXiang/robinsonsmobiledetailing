import { MessageSquare, Phone, Star } from 'lucide-react';
import Image from 'next/image';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';
import Reveal from './Reveal';

/** Eyebrow + headline + optional intro, used at the top of every section. */
export function SectionHeading({
  eyebrow,
  title,
  children,
  align = 'left',
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
}) {
  const centered = align === 'center';
  return (
    <Reveal className={cn(centered && 'mx-auto text-center', 'max-w-3xl', className)}>
      <p className={cn('eyebrow mb-6', centered && 'eyebrow-center')}>{eyebrow}</p>
      <h2 className="display-section text-balance">{title}</h2>
      {children && <p className={cn('lead mt-6 max-w-xl text-pretty', centered && 'mx-auto')}>{children}</p>}
    </Reveal>
  );
}

/** Photo-backed header for the service pages. */
export function PageHero({
  eyebrow,
  title,
  children,
  image,
  imagePosition = 'center',
  actions,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  image?: string;
  imagePosition?: string;
  actions?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
            style={{ objectPosition: imagePosition }}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/90 to-background/40" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-transparent to-background/70" />
        </>
      )}
      <div className="container-site pt-36 pb-16 sm:pt-44 sm:pb-20 lg:pt-52 lg:pb-24">
        <div className="max-w-3xl">
          <p className="eyebrow rise mb-6">{eyebrow}</p>
          <h1 className="display-page rise text-balance" style={{ animationDelay: '80ms' }}>
            {title}
          </h1>
          {children && (
            <p className="lead rise mt-7 max-w-xl text-pretty" style={{ animationDelay: '160ms' }}>
              {children}
            </p>
          )}
          {actions && (
            <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '240ms' }}>
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Linked Google rating chip. */
export function GoogleRating({ className }: { className?: string }) {
  return (
    <a
      href={site.googleUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group inline-flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground',
        className,
      )}
    >
      <Image src="/google_logo.png" alt="Google" width={22} height={22} className="shrink-0" unoptimized />
      <span className="text-base font-semibold text-foreground">5.0</span>
      <span className="flex gap-0.5 text-primary" aria-hidden>
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} fill="currentColor" />
        ))}
      </span>
      <span className="underline decoration-border-strong underline-offset-4 group-hover:decoration-primary">
        Google reviews
      </span>
    </a>
  );
}

/** Numbered process steps with a connecting rule. */
export function ProcessSteps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol
      className={cn(
        'grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2',
        steps.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4',
      )}
    >
      {steps.map((step, i) => (
        <li key={step.title}>
          <Reveal delay={i * 90}>
            <div className="mb-6 flex items-center gap-4">
              <span className="display text-5xl text-primary">{String(i + 1).padStart(2, '0')}</span>
              <span className="h-px flex-1 bg-border" />
            </div>
            <h3 className="display-card mb-3">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

/** Call + text pair for package cards. Sits side by side when there is room and stacks when there is not. */
export function CallTextButtons({ featured = false, className }: { featured?: boolean; className?: string }) {
  return (
    <div className={cn('flex flex-wrap gap-3', className)}>
      <a href={site.phoneHref} className={cn('btn flex-1 px-5', featured ? 'btn-primary' : 'btn-outline')}>
        <Phone size={15} />
        Call {site.phoneDisplay}
      </a>
      <a href={site.smsHref} className="btn btn-outline flex-1 px-5">
        <MessageSquare size={15} />
        Text us
      </a>
    </div>
  );
}

/** Closing call to action shared by every page. */
export function CtaBand({
  title = 'Book your appointment today',
  children = 'Call or text us with your car’s year, make, and model, and we’ll get you a quote and set up a time.',
}: {
  title?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="section border-t border-border bg-surface">
      <Reveal className="container-site">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow eyebrow-center mb-6">Call or text</p>
          <h2 className="display-section text-balance">{title}</h2>
          <p className="lead mx-auto mt-6 max-w-xl text-pretty">{children}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn btn-primary">
              <Phone size={15} />
              Call {site.phoneDisplay}
            </a>
            <a href={site.smsHref} className="btn btn-outline">
              <MessageSquare size={15} />
              Text us
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
