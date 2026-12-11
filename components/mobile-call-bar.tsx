import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";

/** Persistent thumb-reach contact bar on small screens. */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden">
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <a
          href={site.phone.href}
          className="flex items-center justify-center gap-2.5 rounded-full bg-spark py-3.5 font-semibold text-ink active:scale-[0.98]"
        >
          <Phone className="size-4" aria-hidden="true" />
          Call now · 24/7
        </a>
        <a
          href={site.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message Sparkwize on WhatsApp"
          className="grid aspect-square h-full place-items-center rounded-full border border-white/20 text-bone"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
