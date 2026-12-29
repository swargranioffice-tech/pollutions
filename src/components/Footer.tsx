import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { getServicesByPillar, PILLARS } from '../data/catalog';
import { STATE_LOCATIONS } from '../data/locations';
import { buildWhatsAppUrl, SITE } from '../lib/site';
import { FOOTER_ECOSYSTEM_STATEMENT } from '../data/ecosystemData';
import { BrandMark } from './BrandMark';
import { Link } from './RouterLink';

export function Footer() {
  return (
    <footer className="bg-[#0F2238] text-white border-t border-[#17324F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 text-white">
              <BrandMark inverse />
              <span className="font-display text-base font-extrabold tracking-tight uppercase">
                {SITE.name}
              </span>
            </Link>
            <p className="text-sm text-white/85 font-medium">
              Powered by {SITE.poweredBy}
            </p>
            <p className="text-xs text-white/70 leading-relaxed">
              India-wide environmental information portal and technical consultancy covering
              approvals, EPR, waste management, testing, and pollution control engineering.
            </p>
            <div className="space-y-2 pt-1">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-[#9DD5B8] hover:text-white motion-surface"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp: {SITE.whatsappDisplay}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={SITE.telHref}
                className="flex items-center gap-2 text-sm font-medium text-white/85 hover:text-white motion-surface"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#9DD5B8]" aria-hidden="true" />
                <span>Call: {SITE.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          {/* Complete 12-Item Main Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Main Navigation</h3>
            <ul className="space-y-1.5 text-xs text-white/75">
              <li><Link to="/" className="hover:text-white motion-surface">Home</Link></li>
              <li><Link to="/about" className="hover:text-white motion-surface">About Pollution Consultants</Link></li>
              <li><Link to="/pollution-control-services" className="hover:text-white motion-surface">Pollution Control Services</Link></li>
              <li><Link to="/epr-services" className="hover:text-white motion-surface">EPR Services</Link></li>
              <li><Link to="/swm-waste-management" className="hover:text-white motion-surface">SWM and Waste Management</Link></li>
              <li><Link to="/cpcb-spcb-wbpcb" className="hover:text-white motion-surface">CPCB / SPCB / WBPCB</Link></li>
              <li><Link to="/environmental-technical-services" className="hover:text-white motion-surface">Environmental Technical Services</Link></li>
              <li><Link to="/industries" className="hover:text-white motion-surface">Industries</Link></li>
              <li><Link to="/locations" className="hover:text-white motion-surface">Locations – India</Link></li>
              <li><Link to="/knowledge-centre" className="hover:text-white motion-surface">Knowledge Centre</Link></li>
              <li><Link to="/ecosystem" className="hover:text-white motion-surface">Our Services Ecosystem</Link></li>
              <li><Link to="/contact" className="hover:text-white motion-surface">Contact Us</Link></li>
            </ul>
          </div>

          {/* Pillars Quick Links */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6">
            {PILLARS.map((pillar) => (
              <div key={pillar.id} className="space-y-2.5">
                <h3 className="text-xs font-semibold text-white">
                  <Link to={pillar.basePath} className="hover:text-[#9DD5B8] motion-surface">
                    {pillar.shortTitle}
                  </Link>
                </h3>
                <ul className="space-y-1.5 text-xs text-white/70">
                  {getServicesByPillar(pillar.id)
                    .slice(0, 5)
                    .map((svc) => (
                      <li key={svc.slug}>
                        <Link
                          to={`${pillar.basePath}/${svc.slug}`}
                          className="hover:text-white motion-surface"
                        >
                          {svc.shortTitle}
                        </Link>
                      </li>
                    ))}
                  <li>
                    <Link
                      to={pillar.basePath}
                      className="text-[#9DD5B8] hover:text-white font-medium"
                    >
                      View all →
                    </Link>
                  </li>
                </ul>
              </div>
            ))}
          </div>

          {/* Key State Boards */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Locations – India</h3>
            <ul className="space-y-1.5 text-xs text-white/70">
              {STATE_LOCATIONS.slice(0, 8).map((loc) => (
                <li key={loc.slug}>
                  <Link
                    to={`/locations/${loc.slug}`}
                    className="hover:text-white motion-surface"
                  >
                    {loc.stateName} ({loc.boardCode.split(' ')[0]})
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/locations" className="text-[#9DD5B8] hover:text-white font-medium">
                  All locations →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 space-y-3 text-xs text-white/65">
          <p className="text-white/80 leading-relaxed">{FOOTER_ECOSYSTEM_STATEMENT}</p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p>
              © {new Date().getFullYear()} {SITE.name} ({SITE.domain}). Powered by {SITE.poweredBy}.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link to="/languages" className="hover:text-white">Languages (22)</Link>
              <Link to="/search-guides" className="hover:text-white">Quick Answers</Link>
              <Link to="/ecosystem" className="hover:text-white">Our Services Ecosystem</Link>
              <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white">Terms of Use</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
