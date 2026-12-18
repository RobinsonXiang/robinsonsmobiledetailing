import { MessageSquare, Phone } from 'lucide-react';
import { site } from '@/lib/site';

/**
 * Thumb-reach contact bar pinned to the bottom of the screen on phones.
 */
export default function MobileActionBar() {
  const item =
    'flex h-14 flex-1 items-center justify-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase';

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
      <div className="flex">
        <a href={site.phoneHref} className={`${item} bg-primary text-primary-foreground`}>
          <Phone size={15} />
          Call
        </a>
        <a href={site.smsHref} className={`${item} text-foreground`}>
          <MessageSquare size={15} className="text-primary" />
          Text
        </a>
      </div>
    </div>
  );
}
