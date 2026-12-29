import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Info } from 'lucide-react';
import {
  ALL_STATE_AND_UT_BOARDS,
  getBoardBySlug,
  WBPCB_DEEP_DIVE,
} from '../data/boardsDirectory';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from '../components/RouterLink';
import { EnquiryForm } from '../components/EnquiryForm';
import { NotFoundPage } from './NotFoundPage';

export function BoardDetailPage({ slug }: { slug: string }) {
  const board = getBoardBySlug(slug);
  if (!board) return <NotFoundPage />;

  const isWbpcb = board.slug === 'west-bengal';
  const sameRegion = ALL_STATE_AND_UT_BOARDS.filter(
    (b) => b.region === board.region && b.slug !== board.slug
  );

  return (
    <div className="bg-white">
      {/* Header */}
      <section className={isWbpcb ? 'bg-[#0F2238] text-white' : 'bg-[#F7F9F8] border-b border-[#DDE4E0]'}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 lg:py-14">
          <Breadcrumbs
            inverse={isWbpcb}
            items={[
              { label: 'Home', to: '/' },
              { label: 'Board Directory', to: '/cpcb-spcb-wbpcb' },
              { label: board.acronym },
            ]}
          />
          <div className="mt-4 max-w-4xl">
            <div
              className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mb-3 ${
                isWbpcb ? 'text-white/75' : 'text-[#5E6E68]'
              }`}
            >
              <span className={`font-semibold ${isWbpcb ? 'text-white' : 'text-[#14452F]'}`}>
                {board.kind === 'state'
                  ? 'State Pollution Control Board (SPCB)'
                  : 'Union Territory Pollution Control Committee (PCC)'}
              </span>
              <span aria-hidden="true">·</span>
              <span>HQ: {board.hqCity}</span>
              <span aria-hidden="true">·</span>
              <span>Last verified: {board.lastVerified}</span>
            </div>

            <h1
              className={`text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-tight ${
                isWbpcb ? 'text-white' : 'text-[#0F2238]'
              }`}
            >
              {board.name} ({board.acronym})
            </h1>
            <p
              className={`mt-4 text-base leading-relaxed max-w-[72ch] ${
                isWbpcb ? 'text-white/80' : 'text-[#4A5A54]'
              }`}
            >
              {board.summary}
            </p>

            {/* Official External Website & Portal Actions */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={board.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#14452F] hover:bg-[#19563B] text-white text-sm font-semibold rounded-sm motion-surface"
              >
                Website: {board.websiteLabel}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={board.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-sm motion-surface ${
                  isWbpcb
                    ? 'bg-white/15 hover:bg-white/25 text-white'
                    : 'bg-[#0F2238] hover:bg-[#17324F] text-white'
                }`}
              >
                {board.portalLabel}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Authority Distinction & Disclaimer Strip */}
      <div className="border-b border-[#DDE4E0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-start gap-2.5 text-xs text-[#4A5A54]">
          <Info className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <span className="font-semibold text-[#0F2238]">Authority Distinction:</span>{' '}
            {board.authorityDistinction} Pollution Consultants provides independent consultancy and
            does not guarantee government approvals.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Primary Column */}
          <div className="lg:col-span-7 space-y-10">
            {/* Official Facts Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-[#DDE4E0] bg-[#F7F9F8] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5E6E68] mb-1.5">
                  Jurisdiction
                </p>
                <p className="text-sm font-semibold text-[#0F2238]">{board.jurisdiction}</p>
                <p className="text-xs text-[#5E6E68] mt-1">Headquarters: {board.hqCity}</p>
              </div>
              <div className="border border-[#DDE4E0] bg-[#F7F9F8] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5E6E68] mb-1.5">
                  Official Links Verified
                </p>
                <div className="space-y-1 text-sm">
                  <a
                    href={board.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#14452F] font-medium hover:underline underline-offset-4 flex items-center gap-1"
                  >
                    {board.websiteLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  {board.additionalPortals?.map((ap) => (
                    <a
                      key={ap.url}
                      href={ap.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#14452F] font-medium hover:underline underline-offset-4 flex items-center gap-1 text-xs"
                    >
                      {ap.label}
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </section>

            {/* WBPCB Extended 11-Section Deep Dive */}
            {isWbpcb && (
              <section className="pt-8 border-t border-[#DDE4E0] space-y-6">
                <div>
                  <p className="text-xs font-semibold text-[#14452F] mb-1.5">
                    Special Deep-Dive Section · 11 Regulatory Modules
                  </p>
                  <h2 className="text-2xl font-bold text-[#0F2238]">
                    Complete WBPCB Compliance &amp; Silpa Sathi Guide
                  </h2>
                  <p className="mt-2 text-sm text-[#4A5A54] leading-relaxed">
                    Detailed guidance covering CTE, CTO, renewals, amendments, hazardous waste,
                    bio-medical waste, EPR interface, air/water control, monitoring, industrial
                    belts, and step-by-step Silpa Sathi portal filing in West Bengal.
                  </p>
                </div>

                <nav
                  aria-label="WBPCB guide sections"
                  className="border border-[#DDE4E0] bg-[#F7F9F8] p-4 flex flex-wrap gap-x-4 gap-y-2 text-xs"
                >
                  {WBPCB_DEEP_DIVE.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="font-medium text-[#14452F] hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      {sec.number}. {sec.title.split('(')[0].trim()}
                    </a>
                  ))}
                </nav>

                <div className="space-y-6">
                  {WBPCB_DEEP_DIVE.map((sec) => (
                    <article
                      key={sec.id}
                      id={sec.id}
                      className="scroll-mt-24 border border-[#DDE4E0] bg-white p-6 space-y-3"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs font-semibold text-[#14452F]">
                          {sec.number}
                        </span>
                        <h3 className="text-lg font-bold text-[#0F2238]">{sec.title}</h3>
                      </div>
                      <p className="text-xs font-medium text-[#5E6E68]">
                        Authority: {sec.authority}
                      </p>
                      <p className="text-sm text-[#354440] leading-relaxed">{sec.summary}</p>
                      <ul className="space-y-2 pt-1">
                        {sec.keyPoints.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5 text-sm text-[#4A5A54]">
                            <Check
                              className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed">{pt}</span>
                          </li>
                        ))}
                      </ul>
                      {sec.portalNote && (
                        <p className="text-xs text-[#0F2238] bg-[#F7F9F8] border border-[#DDE4E0] p-3 leading-relaxed">
                          {sec.portalNote}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Consent Services */}
            <section className="pt-8 border-t border-[#DDE4E0] space-y-3">
              <h2 className="text-xl font-semibold text-[#0F2238]">Relevant Consent Services</h2>
              <ul className="space-y-2.5">
                {board.consentServices.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#354440]">
                    <Check className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Authorization & Registration Services */}
            <section className="pt-8 border-t border-[#DDE4E0] space-y-3">
              <h2 className="text-xl font-semibold text-[#0F2238]">
                Authorization &amp; Registration Services
              </h2>
              <ul className="space-y-2.5">
                {board.authorizationServices.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#354440]">
                    <Check className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* EPR-Related Responsibilities */}
            <section className="pt-8 border-t border-[#DDE4E0] space-y-3">
              <h2 className="text-xl font-semibold text-[#0F2238]">
                EPR-Related Responsibilities ({board.acronym} vs CPCB)
              </h2>
              <p className="text-[15px] text-[#354440] leading-[1.72]">
                {board.eprResponsibilities}
              </p>
              <a
                href="https://epr.cpcb.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#14452F] hover:underline underline-offset-4"
              >
                Open CPCB Unified Common EPR Portal (epr.cpcb.gov.in)
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </section>

            {/* Waste Management & Monitoring */}
            <section className="pt-8 border-t border-[#DDE4E0] grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-lg font-semibold text-[#0F2238] mb-3">
                  Waste-Management Requirements
                </h2>
                <ul className="space-y-2 text-sm text-[#354440] leading-relaxed">
                  {board.wasteRequirements.map((req) => (
                    <li key={req}>— {req}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0F2238] mb-3">
                  Monitoring Requirements
                </h2>
                <p className="text-sm text-[#354440] leading-relaxed">
                  {board.monitoringRequirements}
                </p>
              </div>
            </section>

            {/* Official Notifications & Industrial Context */}
            <section className="pt-8 border-t border-[#DDE4E0] space-y-5">
              <div className="border border-[#DDE4E0] bg-[#F7F9F8] p-5 space-y-2">
                <h2 className="text-base font-semibold text-[#0F2238]">
                  Official Notifications &amp; Portal Verification
                </h2>
                <p className="text-sm text-[#4A5A54] leading-relaxed">
                  {board.officialNotificationsNote}
                </p>
                <p className="text-xs text-[#5E6E68]">Last verified: {board.lastVerified}</p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-[#0F2238] mb-2">
                  Regional Industrial Context
                </h2>
                <p className="text-sm text-[#4A5A54] leading-relaxed">{board.industrialContext}</p>
                {board.locationSlug && (
                  <Link
                    to={`/locations/${board.locationSlug}`}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#14452F] hover:underline underline-offset-4"
                  >
                    View {board.jurisdiction.replace(/^(State|Union Territory|National Capital Territory) of /, '')} Location Guide
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </section>

            {/* FAQs */}
            <section className="pt-8 border-t border-[#DDE4E0] space-y-4">
              <h2 className="text-xl font-semibold text-[#0F2238]">Frequently Asked Questions</h2>
              <div className="divide-y divide-[#DDE4E0] border-t border-b border-[#DDE4E0]">
                {board.faqs.map((faq) => (
                  <details key={faq.q} className="group py-4">
                    <summary className="cursor-pointer font-semibold text-[15px] text-[#0F2238] list-none flex items-center justify-between gap-4">
                      <span>{faq.q}</span>
                      <span className="text-[#14452F] text-lg leading-none shrink-0 group-open:rotate-45 motion-surface">
                        +
                      </span>
                    </summary>
                    <p className="mt-2.5 text-sm text-[#4A5A54] leading-relaxed">{faq.a}</p>
                  </details>
                ))}
              </div>
            </section>

            {/* Related Services */}
            <section className="pt-8 border-t border-[#DDE4E0] space-y-4">
              <h2 className="text-xl font-semibold text-[#0F2238]">Related Services</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {board.relatedServices.map((rel) => (
                  <Link
                    key={rel.to}
                    to={rel.to}
                    className="border border-[#DDE4E0] p-4 hover:border-[#14452F] flex items-center justify-between gap-3 motion-surface"
                  >
                    <div>
                      <p className="text-[11px] text-[#5E6E68] mb-0.5">{rel.category}</p>
                      <p className="text-sm font-semibold text-[#0F2238]">{rel.label}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#14452F] shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>

            <div className="pt-2">
              <Link
                to="/cpcb-spcb-wbpcb"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:underline underline-offset-4"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to National &amp; State Board Directory
              </Link>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <EnquiryForm
              compact
              defaultService="SPCB / PCC Consent (CTE & CTO)"
              sourcePage={`/cpcb-spcb-wbpcb/${board.slug}`}
              heading={`Enquire: ${board.acronym} Compliance`}
              subheading="Share your facility details for consent, renewal, waste, or monitoring support."
            />

            <div className="border border-[#DDE4E0] bg-[#F7F9F8] p-5 space-y-3">
              <h3 className="text-sm font-semibold text-[#0F2238]">
                Other Boards in {board.region} India
              </h3>
              <ul className="divide-y divide-[#DDE4E0]">
                {sameRegion.slice(0, 8).map((sib) => (
                  <li key={sib.slug} className="py-2 first:pt-0 last:pb-0">
                    <Link
                      to={`/cpcb-spcb-wbpcb/${sib.slug}`}
                      className="text-sm text-[#0F2238] hover:text-[#14452F] flex items-center justify-between gap-2 motion-surface"
                    >
                      <span className="truncate">
                        <span className="font-semibold text-[#14452F] mr-1.5">{sib.acronym}</span>
                        <span className="text-[#5E6E68]">
                          {sib.jurisdiction.replace(/^(State|Union Territory|National Capital Territory) of /, '')}
                        </span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#8A9993] shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to="/cpcb-spcb-wbpcb/cpcb"
                className="block pt-2 border-t border-[#DDE4E0] text-xs font-semibold text-[#14452F] hover:underline underline-offset-4"
              >
                View CPCB National Directory →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
