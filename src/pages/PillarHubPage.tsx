import { ArrowRight } from 'lucide-react';
import {
  getPillarById,
  getServicesByPillar,
  PILLARS,
  type PillarId,
} from '../data/catalog';
import {
  EPR_CONSULTANCY_ITEMS,
  EPR_LEGAL_DISTINCTION_MATRIX,
  OTHER_WASTE_CATEGORY_ITEMS,
  SWM_DEPARTMENT_ITEMS,
} from '../data/eprWasteDept';
import { STATE_LOCATIONS } from '../data/locations';
import { getEcosystemPlatformsByTags } from '../data/ecosystemData';
import { EcosystemCrossLinks } from '../components/EcosystemPlatformStrip';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { Link } from '../components/RouterLink';
import { EnquiryForm } from '../components/EnquiryForm';
import { NotFoundPage } from './NotFoundPage';

export function PillarHubPage({ pillarId }: { pillarId: PillarId }) {
  const pillar = getPillarById(pillarId);
  if (!pillar) return <NotFoundPage />;

  const items = getServicesByPillar(pillarId);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: pillar.navLabel }]} />
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#14452F] mb-2">
                Section {pillar.code} · {items.length} Core Service Guides
                {pillarId === 'epr-services'
                  ? ` + ${EPR_CONSULTANCY_ITEMS.length} EPR Consultancy Pages`
                  : pillarId === 'swm-waste-management'
                    ? ` + ${SWM_DEPARTMENT_ITEMS.length} SWM & ${OTHER_WASTE_CATEGORY_ITEMS.length} Waste Category Pages`
                    : ''}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F2238] tracking-tight leading-tight">
                {pillar.title}
              </h1>
              <p className="mt-4 text-base text-[#4A5A54] leading-relaxed max-w-2xl">
                {pillar.heroSummary}
              </p>
            </div>
            <div className="lg:col-span-5 flex">
              <div className="w-full border border-[#DDE4E0]">
                <SafeImage
                  mediaKey={pillar.mediaKey}
                  priority
                  className="w-full h-full min-h-[220px]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Pillar Switcher Strip */}
        <div className="border-t border-[#DDE4E0] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2 py-3">
            {PILLARS.map((p) => {
              const active = p.id === pillarId;
              return (
                <Link
                  key={p.id}
                  to={p.basePath}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm whitespace-nowrap motion-surface ${
                    active
                      ? 'bg-[#0F2238] text-white'
                      : 'text-[#4A5A54] bg-[#F7F9F8] hover:text-[#0F2238] hover:bg-[#EFF3F1]'
                  }`}
                >
                  {p.code}. {p.shortTitle}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete Sub-Service Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {(pillarId === 'epr-services' || pillarId === 'swm-waste-management') && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#0F2238]">
              {pillarId === 'epr-services'
                ? 'Core EPR Frameworks & Stream Guides'
                : 'Core Waste Management Service Guides'}
            </h2>
            <p className="mt-2 text-sm text-[#4A5A54] max-w-3xl leading-relaxed">
              {pillarId === 'epr-services'
                ? 'Dedicated guides covering major Indian producer responsibility categories. Legal obligations, portal readiness, and reporting formats vary substantially by stream.'
                : 'Overview of core municipal, industrial, biomedical, hazardous, organic, and recovery services supported across India.'}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((service) => (
            <Link
              key={service.slug}
              to={`${pillar.basePath}/${service.slug}`}
              className="group border border-[#DDE4E0] bg-white p-6 flex flex-col justify-between hover:border-[#14452F] motion-surface"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#5E6E68] mb-3">
                  <span className="font-mono tabular-nums text-[#14452F] font-medium">
                    {service.number}.
                  </span>
                  <span>{pillar.shortTitle}</span>
                </div>
                <h2 className="text-lg font-semibold text-[#0F2238] group-hover:text-[#14452F] leading-snug motion-surface">
                  {service.title}
                </h2>
                <p className="mt-2.5 text-sm text-[#4A5A54] leading-relaxed">{service.summary}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EFF3F1] flex items-center justify-between text-xs">
                <span className="text-[#5E6E68] truncate pr-2">
                  {service.deliverables.length} key deliverables
                </span>
                <span className="font-semibold text-[#14452F] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                  Read guide
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Phase 4: EPR Legal Distinction Matrix + 11 EPR Consultancy Pages */}
        {pillarId === 'epr-services' && (
          <>
            <div className="mt-16 pt-12 border-t border-[#DDE4E0]">
              <div className="max-w-3xl mb-6">
                <p className="text-xs font-semibold text-[#14452F] mb-1.5">
                  Regulatory Clarity Notice
                </p>
                <h2 className="text-2xl font-bold text-[#0F2238]">
                  EPR Legal Status &amp; Framework Distinction Matrix
                </h2>
                <p className="mt-2 text-sm text-[#4A5A54] leading-relaxed">
                  Not all EPR categories share identical legal requirements, and not every waste
                  stream in India has a standalone centralised CPCB EPR portal. Review the active
                  distinction below before planning registrations or targets.
                </p>
              </div>

              <div className="overflow-x-auto border border-[#DDE4E0]">
                <table className="w-full text-left text-sm min-w-[720px]">
                  <thead className="bg-[#0F2238] text-white text-xs uppercase tracking-wider">
                    <tr>
                      <th className="py-3.5 px-4 font-semibold">Waste / Packaging Stream</th>
                      <th className="py-3.5 px-4 font-semibold">Governing Rule</th>
                      <th className="py-3.5 px-4 font-semibold">Portal Status</th>
                      <th className="py-3.5 px-4 font-semibold">Key Legal Distinction</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDE4E0] bg-white">
                    {EPR_LEGAL_DISTINCTION_MATRIX.map((row) => (
                      <tr key={row.stream} className="hover:bg-[#F7F9F8] motion-surface">
                        <td className="py-3.5 px-4 font-semibold text-[#0F2238]">
                          <Link
                            to={row.to}
                            className="text-[#14452F] hover:underline underline-offset-4"
                          >
                            {row.stream}
                          </Link>
                        </td>
                        <td className="py-3.5 px-4 text-[#354440]">{row.governingRule}</td>
                        <td className="py-3.5 px-4 font-medium text-[#0F2238] whitespace-nowrap">
                          {row.portalStatus}
                        </td>
                        <td className="py-3.5 px-4 text-[#4A5A54] leading-relaxed">
                          {row.distinctionNote}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-16 pt-12 border-t border-[#DDE4E0]">
              <div className="max-w-3xl mb-8">
                <p className="text-xs font-semibold text-[#14452F] mb-1.5">
                  EPR Department · {EPR_CONSULTANCY_ITEMS.length} Dedicated Guides
                </p>
                <h2 className="text-2xl font-bold text-[#0F2238]">EPR Consultancy Services</h2>
                <p className="mt-2 text-sm text-[#4A5A54] leading-relaxed">
                  Operational and regulatory support spanning eligibility review, documentation,
                  target calculation, portal assistance, returns, amendments, and recycler/PIBO
                  compliance.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {EPR_CONSULTANCY_ITEMS.map((item) => (
                  <Link
                    key={item.slug}
                    to={item.urlPath}
                    className="group border border-[#DDE4E0] bg-white p-6 flex flex-col justify-between hover:border-[#14452F] motion-surface"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#5E6E68] mb-3 gap-2">
                        <span className="font-mono tabular-nums text-[#14452F] font-medium">
                          {item.number}.
                        </span>
                        <span className="truncate">{item.classification}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-[#0F2238] group-hover:text-[#14452F] leading-snug motion-surface">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#4A5A54] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#EFF3F1] flex items-center justify-between text-xs">
                      <span className="text-[#5E6E68] truncate pr-2">
                        {item.documents.length} key documents
                      </span>
                      <span className="font-semibold text-[#14452F] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        View details
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Phase 4: 12 Solid Waste Management Services + 12 Other Waste Categories */}
        {pillarId === 'swm-waste-management' && (
          <>
            <div className="mt-16 pt-12 border-t border-[#DDE4E0]">
              <div className="max-w-3xl mb-8">
                <p className="text-xs font-semibold text-[#14452F] mb-1.5">
                  SWM Department · {SWM_DEPARTMENT_ITEMS.length} Dedicated Guides
                </p>
                <h2 className="text-2xl font-bold text-[#0F2238]">
                  Solid Waste Management Services
                </h2>
                <p className="mt-2 text-sm text-[#4A5A54] leading-relaxed">
                  Structured compliance, engineering, and processing guides covering SWM Rules,
                  Bulk Waste Generators, segregation, composting, MRF, waste-to-energy, audits, and
                  management plans.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SWM_DEPARTMENT_ITEMS.map((item) => (
                  <Link
                    key={item.slug}
                    to={item.urlPath}
                    className="group border border-[#DDE4E0] bg-white p-6 flex flex-col justify-between hover:border-[#14452F] motion-surface"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#5E6E68] mb-3 gap-2">
                        <span className="font-mono tabular-nums text-[#14452F] font-medium">
                          {item.number}.
                        </span>
                        <span className="truncate">{item.classification}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-[#0F2238] group-hover:text-[#14452F] leading-snug motion-surface">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#4A5A54] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#EFF3F1] flex items-center justify-between text-xs">
                      <span className="text-[#5E6E68] truncate pr-2">
                        {item.documents.length} key documents
                      </span>
                      <span className="font-semibold text-[#14452F] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        View details
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-16 pt-12 border-t border-[#DDE4E0]">
              <div className="max-w-3xl mb-8">
                <p className="text-xs font-semibold text-[#14452F] mb-1.5">
                  Waste Category Guides · {OTHER_WASTE_CATEGORY_ITEMS.length} Streams
                </p>
                <h2 className="text-2xl font-bold text-[#0F2238]">Other Waste Categories</h2>
                <p className="mt-2 text-sm text-[#4A5A54] leading-relaxed">
                  Category-specific compliance pages distinguishing streams governed by SPCB
                  authorizations, standalone environmental notifications (such as Fly Ash), and
                  active or expanding EPR rules.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {OTHER_WASTE_CATEGORY_ITEMS.map((item) => (
                  <Link
                    key={item.slug}
                    to={item.urlPath}
                    className="group border border-[#DDE4E0] bg-white p-6 flex flex-col justify-between hover:border-[#14452F] motion-surface"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#5E6E68] mb-3 gap-2">
                        <span className="font-mono tabular-nums text-[#14452F] font-medium">
                          {item.number}.
                        </span>
                        <span className="truncate">{item.classification}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-[#0F2238] group-hover:text-[#14452F] leading-snug motion-surface">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#4A5A54] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#EFF3F1] flex items-center justify-between text-xs">
                      <span className="text-[#5E6E68] truncate pr-2">
                        {item.classification}
                      </span>
                      <span className="font-semibold text-[#14452F] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        View details
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Phase 7: Contextual Specialist Ecosystem Cross-Links for EPR & SWM Hubs */}
        {(pillarId === 'epr-services' || pillarId === 'swm-waste-management') && (
          <div className="mt-14">
            <EcosystemCrossLinks
              platforms={getEcosystemPlatformsByTags(
                pillarId === 'epr-services'
                  ? ['epr', 'plastic', 'metal', 'credit-trading']
                  : ['swm', 'waste', 'compostable', 'scrap'],
                4
              )}
              heading={
                pillarId === 'epr-services'
                  ? 'Specialist EPR Ecosystem Platforms'
                  : 'Specialist Waste, Scrap & SWM Platforms'
              }
            />
          </div>
        )}

        {/* Cross-linking: Regulatory Boards & Key Locations */}
        <div className="mt-14 pt-10 border-t border-[#DDE4E0] grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xl font-semibold text-[#0F2238]">Key India Locations</h2>
            <p className="text-sm text-[#4A5A54] leading-relaxed">
              Explore state-level regulatory frameworks and industrial hubs where these services
              apply.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 pt-1">
              {STATE_LOCATIONS.slice(0, 9).map((loc) => (
                <Link
                  key={loc.slug}
                  to={`/locations/${loc.slug}`}
                  className="text-sm font-medium text-[#14452F] hover:underline underline-offset-4"
                >
                  {loc.stateName}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xl font-semibold text-[#0F2238]">Related Hubs</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <Link
                to="/cpcb-spcb-wbpcb"
                className="border border-[#DDE4E0] p-4 hover:border-[#14452F] motion-surface"
              >
                <div className="text-sm font-semibold text-[#0F2238]">CPCB / SPCB / WBPCB</div>
                <p className="text-xs text-[#5E6E68] mt-1">Authority mandates &amp; portal filings</p>
              </Link>
              <Link
                to="/industries"
                className="border border-[#DDE4E0] p-4 hover:border-[#14452F] motion-surface"
              >
                <div className="text-sm font-semibold text-[#0F2238]">Industries Served</div>
                <p className="text-xs text-[#5E6E68] mt-1">Sector risks &amp; typical approvals</p>
              </Link>
              <Link
                to="/knowledge-centre"
                className="border border-[#DDE4E0] p-4 hover:border-[#14452F] motion-surface"
              >
                <div className="text-sm font-semibold text-[#0F2238]">Knowledge Centre</div>
                <p className="text-xs text-[#5E6E68] mt-1">Open regulatory guides &amp; tables</p>
              </Link>
              <Link
                to="/ecosystem"
                className="border border-[#DDE4E0] p-4 hover:border-[#14452F] motion-surface"
              >
                <div className="text-sm font-semibold text-[#0F2238]">Our Services Ecosystem</div>
                <p className="text-xs text-[#5E6E68] mt-1">End-to-end compliance integration</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Inline Enquiry Band */}
      <section className="bg-[#F7F9F8] border-t border-[#DDE4E0] py-14 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            defaultService={pillar.enquiryDefaultService}
            sourcePage={pillar.basePath}
            heading={`Enquire About ${pillar.navLabel}`}
            subheading="Share your facility location, category, or technical question—no signup required."
          />
        </div>
      </section>
    </div>
  );
}
