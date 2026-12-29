import { useState } from 'react';
import { ArrowRight, ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { SERVICES } from '../data/services';
import {
  KNOWLEDGE_ARTICLES,
  KNOWLEDGE_CATEGORIES,
  type KnowledgeCategory,
} from '../data/knowledgeHub';
import { COVERAGE_REGIONS } from '../data/coverage';
import { getServicesByPillar, PILLARS } from '../data/catalog';
import { STATE_LOCATIONS } from '../data/locations';
import { ECOSYSTEM_DISCLAIMER, ECOSYSTEM_PLATFORMS } from '../data/ecosystemData';
import { buildWhatsAppUrl, SITE } from '../lib/site';
import { SafeImage } from '../components/SafeImage';
import { Link } from '../components/RouterLink';
import { ButtonLink } from '../components/ui/Button';
import { EnquiryForm } from '../components/EnquiryForm';
import { EcosystemCard } from '../components/EcosystemPlatformStrip';

const QUICK_DISCIPLINES = [
  {
    index: 'A',
    title: 'Pollution Control Services',
    desc: 'PCB approvals, CTE/CTO, Environmental Clearance, EIA/EMP, audits, Form V & ESG.',
    to: '/pollution-control-services',
  },
  {
    index: 'B',
    title: 'EPR Services',
    desc: 'Plastic, E-Waste, Battery, Waste Tyre, Used Oil, Non-Ferrous Metal, ELV & Packaging.',
    to: '/epr-services',
  },
  {
    index: 'C',
    title: 'SWM & Waste Management',
    desc: 'SWM, Biomedical, Hazardous, Plastic, E-Waste, Battery, C&D, Organic & Recycling.',
    to: '/swm-waste-management',
  },
  {
    index: 'D',
    title: 'Technical Services',
    desc: 'Water, wastewater, ambient air, stack & noise monitoring; ETP, STP & ZLD plants.',
    to: '/environmental-technical-services',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Regulatory & Site Assessment',
    detail:
      'Review industrial sector classification, applicable CPCB/SPCB rules, facility capacity, and existing consent conditions.',
  },
  {
    step: '02',
    title: 'Technical & Sampling Review',
    detail:
      'Evaluate water balances, emission inventories, waste streams, and representative laboratory testing parameters.',
  },
  {
    step: '03',
    title: 'Engineering & Dossier Filing',
    detail:
      'Prepare accurate process flow sheets, control equipment recommendations, and structured portal documentation.',
  },
  {
    step: '04',
    title: 'Ongoing Compliance Alignment',
    detail:
      'Establish monitoring schedules, logbooks, Form V statements, EPR reconciliations, and renewal reminders.',
  },
];

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | KnowledgeCategory>('All');

  const filteredArticles =
    selectedCategory === 'All'
      ? KNOWLEDGE_ARTICLES
      : KNOWLEDGE_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div>
      {/* HERO: Clean 2-column architectural split */}
      <section className="bg-white border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#14452F] tracking-wide mb-4">
                Powered by {SITE.poweredBy} · India-wide Environmental Portal
              </p>

              <h1
                className="font-display font-bold text-[#0F2238] tracking-tight leading-[1.1]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Environmental engineering and regulatory guidance for Indian industry.
              </h1>

              <p className="mt-5 text-base sm:text-[17px] text-[#4A5A54] leading-relaxed max-w-xl">
                Pollution Consultants combines an open public knowledge portal on Indian
                environmental regulations with practical technical consultancy for consents,
                wastewater, air emissions, waste management, and EPR compliance.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink to="/contact" variant="primary" size="lg">
                  Request Consultation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink to="/knowledge-hub" variant="secondary" size="lg">
                  Explore Knowledge Hub
                </ButtonLink>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EFF3F1] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5E6E68]">
                <span>Open public information</span>
                <span aria-hidden="true">·</span>
                <span>No login or subscription required</span>
                <span aria-hidden="true">·</span>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#14452F] font-medium hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  WhatsApp {SITE.whatsappDisplay}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-full border border-[#DDE4E0]">
                <SafeImage
                  mediaKey="heroWaterTreatment"
                  priority
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column discipline index below hero split */}
        <div className="border-t border-[#DDE4E0] bg-[#F7F9F8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DDE4E0]">
            {QUICK_DISCIPLINES.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group py-6 px-0 sm:px-5 lg:first:pl-0 lg:last:pr-0 flex flex-col justify-between gap-2 hover:bg-white motion-surface"
              >
                <div>
                  <span className="font-mono text-xs tabular-nums text-[#14452F]">{item.index}.</span>
                  <h2 className="mt-1 text-base font-semibold text-[#0F2238] group-hover:text-[#14452F] motion-surface">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#4A5A54] leading-relaxed">{item.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#14452F] mt-2">
                  View scope
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 motion-surface" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CORE CONSULTANCY SERVICES: Asymmetric editorial bento & numbered list */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#14452F] mb-2">Technical Services</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2238] tracking-tight leading-tight">
                Core environmental consultancy practices
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2238] hover:text-[#14452F] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              View all services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Editorial numbered services column */}
            <div className="lg:col-span-7 divide-y divide-[#DDE4E0] border-t border-b border-[#DDE4E0]">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-[#F7F9F8] px-3 -mx-3 motion-surface"
                >
                  <div className="flex gap-4">
                    <span className="font-mono text-sm tabular-nums text-[#14452F] pt-0.5 shrink-0">
                      {service.number}.
                    </span>
                    <div>
                      <p className="text-xs text-[#5E6E68] mb-1">{service.category}</p>
                      <h3 className="text-lg font-semibold text-[#0F2238] group-hover:text-[#14452F] motion-surface">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#4A5A54] leading-relaxed max-w-xl">
                        {service.summary}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#14452F] shrink-0 sm:pt-1">
                    Details
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>

            {/* Domain photography column */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 content-start">
              <figure className="border border-[#DDE4E0] bg-white">
                <SafeImage mediaKey="labTesting" className="aspect-[4/3] w-full" />
                <figcaption className="px-4 py-3 text-xs text-[#4A5A54] border-t border-[#EFF3F1]">
                  Analytical water quality and compliance parameter review
                </figcaption>
              </figure>
              <div className="grid grid-cols-2 gap-4">
                <figure className="border border-[#DDE4E0] bg-white">
                  <SafeImage mediaKey="wasteRecycling" className="aspect-[4/3] w-full" />
                  <figcaption className="px-3 py-2 text-xs text-[#4A5A54] border-t border-[#EFF3F1]">
                    Material recovery streams
                  </figcaption>
                </figure>
                <figure className="border border-[#DDE4E0] bg-white">
                  <SafeImage mediaKey="airEmissions" className="aspect-[4/3] w-full" />
                  <figcaption className="px-3 py-2 text-xs text-[#4A5A54] border-t border-[#EFF3F1]">
                    Stack emission control
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PUBLIC KNOWLEDGE HUB: Filterable regulatory reference library */}
      <section className="bg-[#F7F9F8] py-16 lg:py-24 border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#14452F] mb-2">
                Public Information Portal
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2238] tracking-tight leading-tight">
                Regulatory guides and technical references
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4A5A54] leading-relaxed">
                Straightforward explanations of Indian environmental rules, consent processes, and
                treatment engineering criteria—open to the public without registration.
              </p>
            </div>
            <Link
              to="/knowledge-hub"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2238] hover:text-[#14452F] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Open full Knowledge Hub
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="flex flex-wrap items-center gap-1.5 pb-6 mb-8 border-b border-[#DDE4E0]"
            role="tablist"
            aria-label="Filter knowledge hub guides"
          >
            {(['All', ...KNOWLEDGE_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm whitespace-nowrap cursor-pointer motion-surface ${
                    active
                      ? 'bg-[#0F2238] text-white'
                      : 'bg-white text-[#4A5A54] border border-[#DDE4E0] hover:border-[#0F2238] hover:text-[#0F2238]'
                  }`}
                >
                  {cat === 'All' ? 'All Guides' : cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                to={`/knowledge-hub/${article.slug}`}
                className="group bg-white border border-[#DDE4E0] p-6 flex flex-col justify-between hover:border-[#14452F] motion-surface"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5E6E68] mb-3">
                    <span className="font-medium text-[#14452F]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#0F2238] group-hover:text-[#14452F] leading-snug motion-surface">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4A5A54] leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EFF3F1] flex items-center justify-between text-xs">
                  <span className="text-[#5E6E68] truncate pr-2">{article.authorityContext}</span>
                  <span className="font-semibold text-[#14452F] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                    Read
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ENGINEERING PROCESS & TRUST */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex">
              <div className="w-full border border-[#DDE4E0] overflow-hidden">
                <SafeImage
                  mediaKey="fieldEngineers"
                  className="w-full h-full min-h-[280px]"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#14452F] mb-2">How Engagements Work</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2238] tracking-tight leading-tight">
                Structured technical execution without guesswork
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4A5A54] leading-relaxed max-w-2xl">
                Every assignment follows documented engineering and regulatory review stages so
                plant teams understand applicability, inputs required, and compliance obligations
                clearly.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {WORKFLOW_STEPS.map((item) => (
                  <div key={item.step} className="pt-4 border-t border-[#DDE4E0]">
                    <span className="font-mono text-xs tabular-nums text-[#14452F]">
                      {item.step}.
                    </span>
                    <h3 className="mt-1 text-base font-semibold text-[#0F2238]">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-[#4A5A54] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLETE SERVICES ECOSYSTEM DIRECTORY (Phase 2 A/B/C/D) */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#14452F] mb-2">Consultancy Practice Areas</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2238] tracking-tight leading-tight">
                Four integrated practice areas
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">
              <Link
                to="/cpcb-spcb-wbpcb"
                className="text-[#14452F] hover:underline underline-offset-4 whitespace-nowrap"
              >
                CPCB / SPCB / WBPCB →
              </Link>
              <Link
                to="/ecosystem"
                className="text-[#0F2238] hover:text-[#14452F] underline underline-offset-4 whitespace-nowrap"
              >
                Explore ecosystem
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar) => {
              const items = getServicesByPillar(pillar.id);
              return (
                <div key={pillar.id} className="border border-[#DDE4E0] p-5 bg-[#F7F9F8] flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#14452F] mb-1">Section {pillar.code}</p>
                    <h3 className="text-base font-semibold text-[#0F2238] mb-3">
                      <Link to={pillar.basePath} className="hover:text-[#14452F] motion-surface">
                        {pillar.navLabel}
                      </Link>
                    </h3>
                    <ul className="space-y-1.5 text-xs text-[#4A5A54]">
                      {items.slice(0, 6).map((svc) => (
                        <li key={svc.slug}>
                          <Link
                            to={`${pillar.basePath}/${svc.slug}`}
                            className="hover:text-[#14452F] hover:underline underline-offset-2"
                          >
                            {svc.shortTitle}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    to={pillar.basePath}
                    className="mt-5 pt-3 border-t border-[#DDE4E0] inline-flex items-center gap-1 text-xs font-semibold text-[#14452F]"
                  >
                    All {items.length} services
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PHASE 7: DEDICATED "OUR SERVICES ECOSYSTEM" SECTION (9 SPECIALIST PLATFORMS) */}
      <section
        id="our-services-ecosystem"
        className="bg-[#F7F9F8] py-16 lg:py-24 border-b border-[#DDE4E0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#14452F] mb-2">
                {SITE.name} · Powered by {SITE.poweredBy}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2238] tracking-tight leading-tight uppercase">
                Our Services Ecosystem
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4A5A54] leading-relaxed">
                Pollution Consultants serves as your central environmental information and enquiry
                destination, supported by A2Z Waste Management Solutions and connected specialist
                platforms across EPR, plastic, non-ferrous metal, credit trading, scrap recycling,
                compostables, and solid waste management.
              </p>
            </div>
            <Link
              to="/ecosystem"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2238] hover:text-[#14452F] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Explore full ecosystem
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ECOSYSTEM_PLATFORMS.map((platform) => (
              <EcosystemCard key={platform.id} platform={platform} />
            ))}
          </div>

          <div className="mt-8 border border-[#DDE4E0] bg-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#4A5A54] leading-relaxed max-w-3xl">
              <strong className="font-semibold text-[#0F2238]">Important distinction:</strong>{' '}
              {ECOSYSTEM_DISCLAIMER}
            </p>
            <ButtonLink to="/contact" variant="primary" size="md" className="shrink-0">
              Central Enquiry Desk
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* INDIA-WIDE COVERAGE OVERVIEW */}
      <section className="bg-[#0F2238] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#9DD5B8] mb-2">Locations – India</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                India-wide regulatory and technical coverage
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                Explore state-level pollution board frameworks across WBPCB, MPCB, GPCB, DPCC,
                KSPCB, TNPCB, TGPCB, APPCB, UPPCB, RSPCB, OSPCB, and PPCB.
              </p>
            </div>
            <Link
              to="/locations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9DD5B8] hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              View all locations
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-10">
            {STATE_LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                to={`/locations/${loc.slug}`}
                className="border border-white/15 px-4 py-3 hover:border-[#9DD5B8] hover:bg-white/5 motion-surface"
              >
                <div className="text-sm font-semibold text-white">{loc.stateName}</div>
                <div className="text-[11px] text-white/65 mt-0.5">{loc.boardCode}</div>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 border-t border-white/15 pt-8">
            {COVERAGE_REGIONS.map((region) => (
              <div key={region.zone} className="pb-4 border-b border-white/10">
                <h3 className="text-base font-semibold text-white">{region.zone}</h3>
                <p className="mt-1.5 text-xs text-white/70 leading-relaxed">
                  {region.states.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD CONVERSION: Inline Public Enquiry Form */}
      <section id="enquiry" className="bg-[#F7F9F8] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#14452F] mb-2">Direct Enquiry</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0F2238] tracking-tight leading-tight">
                  Start a conversation with our team
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#4A5A54] leading-relaxed">
                  Share your facility location, industry category, or technical question. All
                  enquiries work directly without account registration.
                </p>
              </div>

              <div className="border-t border-[#DDE4E0] pt-6 space-y-4">
                <div>
                  <p className="text-xs font-semibold text-[#0F2238]">WhatsApp &amp; Direct Call</p>
                  <div className="mt-1.5 flex flex-col gap-2 items-start">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-lg font-semibold text-[#14452F] hover:underline underline-offset-4 tabular-nums"
                    >
                      <MessageCircle className="w-5 h-5" aria-hidden="true" />
                      {SITE.whatsappDisplay}
                    </a>
                    <a
                      href={SITE.telHref}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2238] hover:underline underline-offset-4 tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#14452F]" aria-hidden="true" />
                      Click to call {SITE.whatsappDisplay}
                    </a>
                  </div>
                  <p className="text-xs text-[#5E6E68] mt-1.5">
                    Useful for quick document checklist questions or site assessment scheduling.
                  </p>
                </div>

                <div className="pt-2">
                  <p className="text-xs font-semibold text-[#0F2238]">Operating Identity</p>
                  <p className="text-sm text-[#4A5A54] mt-1">
                    {SITE.name} ({SITE.domain})
                  </p>
                  <p className="text-xs text-[#5E6E68]">Powered by {SITE.poweredBy}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm sourcePage="/" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
