import { FileText, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SITE } from '../lib/site';
import { Link } from './RouterLink';

export function WhatsAppFloat() {
  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Contact Pollution Consultants on WhatsApp at ${SITE.whatsappDisplay}`}
        className="hidden sm:inline-flex fixed bottom-5 right-5 z-30 items-center gap-2.5 bg-[#14452F] text-white border border-white/20 shadow-md rounded-full h-12 px-4 hover:bg-[#0B291B] motion-surface"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="text-xs font-semibold whitespace-nowrap">
          WhatsApp · {SITE.whatsappDisplay}
        </span>
      </a>

      {/* Sticky Mobile Contact Bar (Call + WhatsApp + Enquire) */}
      <nav
        aria-label="Quick mobile contact actions"
        className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-[#0F2238] text-white border-t border-white/15 grid grid-cols-3 divide-x divide-white/15 shadow-lg"
      >
        <a
          href={SITE.telHref}
          className="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold text-white hover:bg-[#17324F]"
        >
          <Phone className="w-4 h-4 text-[#9DD5B8] shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold bg-[#14452F] text-white hover:bg-[#0B291B]"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <Link
          to="/contact"
          className="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold text-white hover:bg-[#17324F]"
        >
          <FileText className="w-4 h-4 text-[#9DD5B8] shrink-0" aria-hidden="true" />
          <span>Enquire</span>
        </Link>
      </nav>
    </>
  );
}
