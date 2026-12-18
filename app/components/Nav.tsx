'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, MessageSquare, Phone, X } from 'lucide-react';
import { navLinks, site } from '@/lib/site';
import { cn } from '@/lib/utils';

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <Image
        src="/brand/mark.png"
        alt=""
        width={640}
        height={293}
        className="h-8 w-auto sm:h-9"
        priority
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.375rem] font-bold tracking-[0.06em] uppercase sm:text-2xl">
          Robinsons
        </span>
        <span className="mt-1 text-[0.5rem] font-medium tracking-[0.34em] text-muted-foreground uppercase sm:text-[0.5625rem]">
          Mobile Detailing
        </span>
      </span>
    </span>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300',
        scrolled || menuOpen
          ? 'border-b border-border bg-background/90 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-black/60 to-transparent',
      )}
    >
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Link href="/" onClick={close} aria-label={`${site.name} home`} className="shrink-0">
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-9" aria-label="Main">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group relative py-2 text-xs font-semibold tracking-[0.1em] whitespace-nowrap uppercase transition-colors xl:tracking-[0.16em]',
                  active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {link.label}
                <span
                  className={cn(
                    'absolute bottom-0 left-0 h-px bg-primary transition-all duration-300',
                    active ? 'w-full' : 'w-0 group-hover:w-full',
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-5">
          <a
            href={site.smsHref}
            className="hidden items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:text-foreground xl:flex"
          >
            <MessageSquare size={15} className="text-primary" />
            Text us
          </a>
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phoneDisplay}`}
            className="btn btn-primary btn-sm hidden sm:inline-flex"
          >
            <Phone size={14} />
            {/* The word is dropped between lg and xl, where the nav links need the room. */}
            <span>
              <span className="lg:max-xl:hidden">Call </span>
              {site.phoneDisplay}
            </span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-foreground lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="animate-in fade-in h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background duration-200 lg:hidden">
          <div className="container-site flex min-h-full flex-col justify-between gap-10 py-8">
            <nav className="flex flex-col" aria-label="Mobile">
              {navLinks.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  className={cn(
                    'flex items-baseline gap-5 border-b border-border py-5',
                    pathname === link.href ? 'text-primary' : 'text-foreground',
                  )}
                >
                  <span className="text-xs font-semibold tracking-[0.2em] text-subtle-foreground">
                    0{i + 1}
                  </span>
                  <span className="display text-4xl">{link.label}</span>
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-3 pb-20">
              <a href={site.phoneHref} className="btn btn-primary btn-block">
                <Phone size={15} />
                Call {site.phoneDisplay}
              </a>
              <a href={site.smsHref} className="btn btn-outline btn-block">
                <MessageSquare size={15} />
                Text us
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
