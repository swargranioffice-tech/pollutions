import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import {
  getServicesByPillar,
  PILLARS,
  type PillarId,
} from '../data/catalog';
import { STATE_LOCATIONS } from '../data/locations';
import { SITE } from '../lib/site';
import { BrandMark } from './BrandMark';
import { LanguageSelector } from './LanguageSelector';
import { Link, useRouter } from './RouterLink';
import { ButtonLink } from './ui/Button';

type MegaMenuKey = 'services' | 'regulatory' | null;

export function Header() {
  const { pathname } = useRouter();
  const [activeMega, setActiveMega] = useState<MegaMenuKey>(null);
  const [activePillarTab, setActivePillarTab] = useState<PillarId>('pollution-control-services');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMega(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveMega(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const toggleMega = (key: Exclude<MegaMenuKey, null>) => {
    setActiveMega((current) => (current === key ? null : key));
  };

  const isServicesRoute = PILLARS.some((p) => pathname.startsWith(p.basePath)) || pathname.startsWith('/services');
  const isRegulatoryRoute =
    pathname === '/cpcb-spcb-wbpcb' || pathname === '/ecosystem' || pathname === '/about';

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 motion-surface border-b-2 ${
      active
        ? 'text-[#14452F] border-[#14452F]'
        : 'text-[#2D3E4F] border-transparent hover:text-[#14452F] hover:border-[#C8D3CD]'
    }`;

  const currentPillar = PILLARS.find((p) => p.id === activePillarTab) || PILLARS[0];
  const currentPillarServices = getServicesByPillar(currentPillar.id);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[#DDE4E0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-[#0F2238] whitespace-nowrap shrink-0"
          aria-label="Pollution Consultants Home"
        >
          <BrandMark />
          <span className="font-display text-[15px] sm:text-base font-extrabold tracking-tight uppercase">
            {SITE.name}
          </span>
        </Link>

        {/* Zone 2: 5 concise single-line triggers giving full Mega Navigation access to all 12 sections */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          <button
            type="button"
            onClick={() => toggleMega('services')}
            aria-expanded={activeMega === 'services'}
            aria-controls="mega-services-directory"
            className={`${navLinkClass(isServicesRoute || activeMega === 'services')} cursor-pointer`}
          >
            Services
            <ChevronDown
              className={`w-3.5 h-3.5 motion-surface ${activeMega === 'services' ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => toggleMega('regulatory')}
            aria-expanded={activeMega === 'regulatory'}
            aria-controls="mega-regulatory-directory"
            className={`${navLinkClass(isRegulatoryRoute || activeMega === 'regulatory')} cursor-pointer`}
          >
            CPCB &amp; About
            <ChevronDown
              className={`w-3.5 h-3.5 motion-surface ${activeMega === 'regulatory' ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          <Link to="/industries" className={navLinkClass(pathname === '/industries')}>
            Industries
          </Link>

          <Link
            to="/locations"
            className={navLinkClass(pathname.startsWith('/locations') || pathname === '/coverage')}
          >
            Locations
          </Link>

          <Link
            to="/knowledge-centre"
            className={navLinkClass(
              pathname.startsWith('/knowledge-centre') || pathname.startsWith('/knowledge-hub')
            )}
          >
            Knowledge Centre
          </Link>
        </nav>

        {/* Zone 3: language selector + 1 primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <LanguageSelector />
          <ButtonLink to="/contact" variant="primary" size="sm" className="hidden sm:inline-flex">
            Contact Us
          </ButtonLink>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#DDE4E0] text-[#0F2238] hover:bg-[#F7F9F8] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Navigation: All 4 Service Pillars & 41 Sub-Services */}
      {activeMega === 'services' && (
        <div
          id="mega-services-directory"
          className="hidden lg:block absolute left-0 right-0 top-16 bg-white border-b border-[#DDE4E0] shadow-lg"
        >
          <div className="max-w-7xl mx-auto px-8 py-7 grid grid-cols-12 gap-8">
            {/* Left Pillar Switcher */}
            <div className="col-span-4 border-r border-[#DDE4E0] pr-6 space-y-1">
              <p className="text-xs font-semibold text-[#5E6E68] mb-3 px-3">
                Select Service Category
              </p>
              {PILLARS.map((pillar) => {
                const isSelected = pillar.id === activePillarTab;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillarTab(pillar.id)}
                    onMouseEnter={() => setActivePillarTab(pillar.id)}
                    className={`w-full text-left px-3 py-3 rounded-sm flex items-center justify-between gap-3 cursor-pointer motion-surface ${
                      isSelected
                        ? 'bg-[#0F2238] text-white'
                        : 'text-[#0F2238] hover:bg-[#F7F9F8]'
                    }`}
                  >
                    <div>
                      <span
                        className={`text-xs font-mono mr-2 ${
                          isSelected ? 'text-[#9DD5B8]' : 'text-[#14452F]'
                        }`}
                      >
                        {pillar.code}.
                      </span>
                      <span className="text-sm font-semibold">{pillar.navLabel}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
                  </button>
                );
              })}

              <div className="pt-4 mt-4 border-t border-[#EFF3F1] px-3 space-y-2">
                <Link
                  to="/ecosystem"
                  className="block text-xs font-semibold text-[#14452F] hover:underline underline-offset-4"
                >
                  Our Services Ecosystem →
                </Link>
                <Link
                  to="/services"
                  className="block text-xs text-[#4A5A54] hover:text-[#0F2238]"
                >
                  Core Consultancy Overview
                </Link>
              </div>
            </div>

            {/* Right Sub-Service Directory */}
            <div className="col-span-8 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-3 mb-4 border-b border-[#EFF3F1]">
                  <div>
                    <h3 className="text-base font-semibold text-[#0F2238]">
                      {currentPillar.title}
                    </h3>
                    <p className="text-xs text-[#5E6E68] mt-0.5">
                      {currentPillarServices.length} dedicated service guides
                    </p>
                  </div>
                  <Link
                    to={currentPillar.basePath}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#14452F] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    Open {currentPillar.shortTitle} hub
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-x-6 gap-y-2.5">
                  {currentPillarServices.map((item) => (
                    <Link
                      key={item.slug}
                      to={`${currentPillar.basePath}/${item.slug}`}
                      className="group py-1.5 text-sm text-[#354440] hover:text-[#14452F] flex items-baseline gap-2 motion-surface"
                    >
                      <span className="font-mono text-[11px] tabular-nums text-[#8A9993] group-hover:text-[#14452F]">
                        {item.number}
                      </span>
                      <span className="font-medium leading-snug">{item.shortTitle}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Mega Navigation: CPCB / SPCB / WBPCB, About, Ecosystem & Locations */}
      {activeMega === 'regulatory' && (
        <div
          id="mega-regulatory-directory"
          className="hidden lg:block absolute left-0 right-0 top-16 bg-white border-b border-[#DDE4E0] shadow-lg"
        >
          <div className="max-w-7xl mx-auto px-8 py-7 grid grid-cols-12 gap-8">
            <div className="col-span-5 space-y-4">
              <p className="text-xs font-semibold text-[#5E6E68]">
                Authorities &amp; Organization
              </p>
              <Link
                to="/"
                className="block py-2 border-b border-[#EFF3F1] hover:border-[#14452F] motion-surface"
              >
                <div className="text-sm font-semibold text-[#0F2238]">Home</div>
                <p className="text-xs text-[#5E6E68] mt-0.5">
                  Portal overview, quick access, and consultation form
                </p>
              </Link>
              <Link
                to="/about"
                className="block py-2 border-b border-[#EFF3F1] hover:border-[#14452F] motion-surface"
              >
                <div className="text-sm font-semibold text-[#0F2238]">
                  About Pollution Consultants
                </div>
                <p className="text-xs text-[#5E6E68] mt-0.5">
                  Powered by {SITE.poweredBy} · Public access commitment
                </p>
              </Link>
              <Link
                to="/cpcb-spcb-wbpcb"
                className="block py-2 border-b border-[#EFF3F1] hover:border-[#14452F] motion-surface"
              >
                <div className="text-sm font-semibold text-[#0F2238]">CPCB / SPCB / WBPCB</div>
                <p className="text-xs text-[#5E6E68] mt-0.5">
                  National, state, and West Bengal pollution board frameworks
                </p>
              </Link>
              <Link
                to="/ecosystem"
                className="block py-2 border-b border-[#EFF3F1] hover:border-[#14452F] motion-surface"
              >
                <div className="text-sm font-semibold text-[#0F2238]">Our Services Ecosystem</div>
                <p className="text-xs text-[#5E6E68] mt-0.5">
                  How consultancy, EPR, waste, testing, and engineering connect
                </p>
              </Link>
            </div>

            <div className="col-span-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[#5E6E68]">Locations – India</p>
                <Link
                  to="/locations"
                  className="text-xs font-semibold text-[#14452F] hover:underline underline-offset-4"
                >
                  View all →
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {STATE_LOCATIONS.map((loc) => (
                  <Link
                    key={loc.slug}
                    to={`/locations/${loc.slug}`}
                    className="text-sm text-[#354440] hover:text-[#14452F] py-1 motion-surface"
                  >
                    {loc.stateName}
                  </Link>
                ))}
              </div>
            </div>

            <div className="col-span-3 bg-[#0F2238] text-white p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#9DD5B8] mb-2">Direct Support</p>
                <h3 className="text-base font-semibold leading-snug">
                  Need help identifying your applicable board or EPR rule?
                </h3>
                <p className="text-xs text-white/75 mt-2 leading-relaxed">
                  Open public guidance backed by direct engineering enquiries—no signup required.
                </p>
              </div>
              <ButtonLink to="/contact" variant="outlineInverse" size="sm" className="w-full mt-5">
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer: Lists ALL 12 Main Navigation Items */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DDE4E0] bg-white max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1 text-sm">
            <Link
              to="/"
              className="block py-2.5 font-semibold text-[#0F2238] border-b border-[#EFF3F1]"
            >
              1. Home
            </Link>
            <Link
              to="/about"
              className="block py-2.5 font-semibold text-[#0F2238] border-b border-[#EFF3F1]"
            >
              2. About Pollution Consultants
            </Link>

            {PILLARS.map((pillar, idx) => {
              const orderNumber = idx === 0 ? 3 : idx === 1 ? 4 : idx === 2 ? 5 : 7;
              const isOpen = mobileSection === pillar.id;
              const items = getServicesByPillar(pillar.id);
              return (
                <div key={pillar.id} className="border-b border-[#EFF3F1]">
                  <button
                    type="button"
                    onClick={() => setMobileSection(isOpen ? null : pillar.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between py-2.5 font-semibold text-[#0F2238] text-left"
                  >
                    <span>
                      {orderNumber}. {pillar.navLabel}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 motion-surface ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pl-3 pb-3 space-y-1.5">
                      <Link
                        to={pillar.basePath}
                        className="block py-1 font-semibold text-[#14452F]"
                      >
                        Overview — {pillar.shortTitle}
                      </Link>
                      {items.map((item) => (
                        <Link
                          key={item.slug}
                          to={`${pillar.basePath}/${item.slug}`}
                          className="block py-1 text-[#4A5A54]"
                        >
                          {item.number}. {item.shortTitle}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              to="/cpcb-spcb-wbpcb"
              className="block py-2.5 font-semibold text-[#0F2238] border-b border-[#EFF3F1]"
            >
              6. CPCB / SPCB / WBPCB
            </Link>
            <Link
              to="/industries"
              className="block py-2.5 font-semibold text-[#0F2238] border-b border-[#EFF3F1]"
            >
              8. Industries
            </Link>
            <Link
              to="/locations"
              className="block py-2.5 font-semibold text-[#0F2238] border-b border-[#EFF3F1]"
            >
              9. Locations – India
            </Link>
            <Link
              to="/knowledge-centre"
              className="block py-2.5 font-semibold text-[#0F2238] border-b border-[#EFF3F1]"
            >
              10. Knowledge Centre
            </Link>
            <Link
              to="/ecosystem"
              className="block py-2.5 font-semibold text-[#0F2238] border-b border-[#EFF3F1]"
            >
              11. Our Services Ecosystem
            </Link>
            <Link
              to="/contact"
              className="block py-2.5 font-semibold text-[#0F2238] border-b border-[#EFF3F1]"
            >
              12. Contact Us
            </Link>

            <div className="pt-4 space-y-2.5">
              <ButtonLink to="/contact" variant="primary" size="lg" className="w-full">
                Contact Us
              </ButtonLink>
              <p className="text-xs text-[#5E6E68] text-center">
                Powered by {SITE.poweredBy}
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
