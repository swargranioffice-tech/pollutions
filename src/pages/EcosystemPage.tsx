import { ArrowRight, Info } from 'lucide-react';
import { getServicesByPillar, PILLARS } from '../data/catalog';
import { ECOSYSTEM_DISCLAIMER, ECOSYSTEM_PLATFORMS } from '../data/ecosystemData';
import { SITE } from '../lib/site';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EcosystemCard } from '../components/EcosystemPlatformStrip';
import { Link } from '../components/RouterLink';
import { ButtonLink } from '../components/ui/Button';

export function EcosystemPage() {
  const corporatePlatforms = ECOSYSTEM_PLATFORMS.filter((p) => p.tier === 'parent');
  const corePlatforms = ECOSYSTEM_PLATFORMS.filter((p) => p.tier === 'core');
  const specialistVerticals = ECOSYSTEM_PLATFORMS.filter((p) => p.tier === 'specialist');

  return (
    <div className="bg-white">
      <section className="bg-[#0F2238] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <Breadcrumbs
            inverse
            items={[{ label: 'Home', to: '/' }, { label: 'Our Services Ecosystem' }]}
          />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-semibold text-[#9DD5B8] mb-2">
              {SITE.name} · Powered by {SITE.poweredBy}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight uppercase">
              Our Services Ecosystem
            </h1>
            <p className="mt-4 text-base text-white/80 leading-relaxed">
              Pollution Consultants acts as the central public information portal and enquiry hub,
              powered by A2Z Waste Management Solutions and supported by specialist platforms for
              EPR, plastic, non-ferrous metals, credit trading, scrap recycling, compostables, and
              solid waste management.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-2.5 text-xs text-[#4A5A54]">
          <Info className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-[#0F2238]">Independent service ecosystem:</strong>{' '}
            {ECOSYSTEM_DISCLAIMER}
          </p>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
        {/* Corporate Platforms */}
        <div className="space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#14452F] mb-1">Corporate Foundations</p>
            <h2 className="text-2xl font-bold text-[#0F2238]">
              Powering &amp; Corporate Platforms
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {corporatePlatforms.map((platform) => (
              <EcosystemCard key={platform.id} platform={platform} />
            ))}
          </div>
        </div>

        {/* Core Specialist Platforms */}
        <div className="pt-10 border-t border-[#DDE4E0] space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#14452F] mb-1">Core Service Platforms</p>
            <h2 className="text-2xl font-bold text-[#0F2238]">
              EPR, Scrap Recycling &amp; Compostable Platforms
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {corePlatforms.map((platform) => (
              <EcosystemCard key={platform.id} platform={platform} />
            ))}
          </div>
        </div>

        {/* EPR Bazaar Specialist Verticals */}
        <div className="pt-10 border-t border-[#DDE4E0] space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#14452F] mb-1">Dedicated Verticals</p>
            <h2 className="text-2xl font-bold text-[#0F2238]">
              Specialist EPR &amp; SWM Vertical Portals
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialistVerticals.map((platform) => (
              <EcosystemCard key={platform.id} platform={platform} />
            ))}
          </div>
        </div>

        {/* Internal 4 Practice Pillars */}
        <div className="pt-10 border-t border-[#DDE4E0] space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#14452F] mb-1">
              Central Portal: PollutionConsultants.in
            </p>
            <h2 className="text-2xl font-bold text-[#0F2238]">
              Four Core Environmental Consultancy Pillars
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PILLARS.map((pillar) => {
              const services = getServicesByPillar(pillar.id);
              return (
                <div
                  key={pillar.id}
                  className="border border-[#DDE4E0] bg-white p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#EFF3F1] pb-4 mb-5">
                      <div>
                        <p className="font-mono text-xs text-[#14452F] font-medium">
                          Pillar {pillar.code}
                        </p>
                        <h3 className="text-xl font-bold text-[#0F2238] mt-0.5">
                          {pillar.navLabel}
                        </h3>
                      </div>
                      <span className="text-xs text-[#5E6E68] tabular-nums">
                        {services.length} pages
                      </span>
                    </div>
                    <p className="text-sm text-[#4A5A54] leading-relaxed mb-5">
                      {pillar.description}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm">
                      {services.map((svc) => (
                        <li key={svc.slug}>
                          <Link
                            to={`${pillar.basePath}/${svc.slug}`}
                            className="text-[#0F2238] hover:text-[#14452F] hover:underline underline-offset-4"
                          >
                            {svc.number}. {svc.shortTitle}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EFF3F1]">
                    <Link
                      to={pillar.basePath}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:underline underline-offset-4"
                    >
                      Open {pillar.navLabel}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Supporting Knowledge & Regional Layers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/cpcb-spcb-wbpcb"
            className="bg-[#F7F9F8] border border-[#DDE4E0] p-6 hover:border-[#14452F] motion-surface"
          >
            <h3 className="text-lg font-semibold text-[#0F2238]">CPCB / SPCB / WBPCB</h3>
            <p className="mt-2 text-sm text-[#4A5A54] leading-relaxed">
              National, state, and West Bengal regulatory authorities and official government portals.
            </p>
          </Link>
          <Link
            to="/industries"
            className="bg-[#F7F9F8] border border-[#DDE4E0] p-6 hover:border-[#14452F] motion-surface"
          >
            <h3 className="text-lg font-semibold text-[#0F2238]">Industries Served</h3>
            <p className="mt-2 text-sm text-[#4A5A54] leading-relaxed">
              Sector-wise risks and approval checklists from pharma to hospitals and real estate.
            </p>
          </Link>
          <Link
            to="/knowledge-centre"
            className="bg-[#F7F9F8] border border-[#DDE4E0] p-6 hover:border-[#14452F] motion-surface"
          >
            <h3 className="text-lg font-semibold text-[#0F2238]">Knowledge Centre</h3>
            <p className="mt-2 text-sm text-[#4A5A54] leading-relaxed">
              Free, open-access regulatory guides and engineering comparisons—no login needed.
            </p>
          </Link>
        </div>

        <div className="bg-[#0F2238] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-xl font-semibold">
              Keep Pollution Consultants as your central enquiry point
            </h2>
            <p className="mt-2 text-sm text-white/75 leading-relaxed">
              Share your combined compliance, EPR, waste, or testing requirement directly—no signup
              or customer account required.
            </p>
          </div>
          <ButtonLink to="/contact" variant="outlineInverse" size="md">
            Contact Us
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
