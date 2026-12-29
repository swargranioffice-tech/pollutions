import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { getPillarById } from '../data/catalog';
import {
  EPR_CONSULTANCY_ITEMS,
  getDepartmentServiceByGroupAndSlug,
  OTHER_WASTE_CATEGORY_ITEMS,
  SWM_DEPARTMENT_ITEMS,
  type DeptGroup,
} from '../data/eprWasteDept';
import { getEcosystemPlatformsByTags, inferEcosystemTags } from '../data/ecosystemData';
import { EcosystemCrossLinks } from '../components/EcosystemPlatformStrip';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from '../components/RouterLink';
import { ButtonLink } from '../components/ui/Button';
import { EnquiryForm } from '../components/EnquiryForm';
import { NotFoundPage } from './NotFoundPage';

const GROUP_META: Record<
  DeptGroup,
  {
    label: string;
    sectionHeading: string;
  }
> = {
  'epr-consultancy': {
    label: 'EPR Consultancy',
    sectionHeading: 'More EPR Consultancy Services',
  },
  swm: {
    label: 'Solid Waste Management',
    sectionHeading: 'More Solid Waste Management Services',
  },
  'other-waste': {
    label: 'Other Waste Categories',
    sectionHeading: 'More Waste Categories',
  },
};

function getSiblings(group: DeptGroup, slug: string) {
  const pool =
    group === 'epr-consultancy'
      ? EPR_CONSULTANCY_ITEMS
      : group === 'swm'
        ? SWM_DEPARTMENT_ITEMS
        : OTHER_WASTE_CATEGORY_ITEMS;
  return pool.filter((entry) => entry.slug !== slug);
}

export function DepartmentServicePage({
  group,
  slug,
}: {
  group: DeptGroup;
  slug: string;
}) {
  const item = getDepartmentServiceByGroupAndSlug(group, slug);
  if (!item) return <NotFoundPage />;

  const pillar = getPillarById(item.parentPillarId);
  const groupInfo = GROUP_META[group];
  const siblings = getSiblings(group, item.slug);
  const ecosystemPlatforms = getEcosystemPlatformsByTags(
    inferEcosystemTags(`${group} ${item.slug} ${item.title}`),
    4
  );

  const tocItems = [
    { id: 'applicable-law', label: 'Applicable Law & Authority' },
    { id: 'who-needs-it', label: 'Who Needs This Service' },
    { id: 'registration', label: 'Registration Requirements' },
    { id: 'documents-procedure', label: 'Documents & Procedure' },
    { id: 'reporting', label: 'Reporting' },
    { id: 'faqs', label: 'FAQs' },
    { id: 'related-services', label: 'Related Services' },
    { id: 'specialist-links', label: 'Portals & Ecosystem' },
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              ...(pillar ? [{ label: pillar.navLabel, to: pillar.basePath }] : []),
              { label: groupInfo.label, to: pillar ? pillar.basePath : undefined },
              { label: item.shortTitle },
            ]}
          />
          <div className="mt-4 max-w-4xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5E6E68] mb-3">
              <span className="font-mono tabular-nums text-[#14452F] font-semibold">
                {item.number}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#14452F]">{groupInfo.label}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#0F2238]">{item.classification}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0F2238] tracking-tight leading-tight">
              {item.title}
            </h1>
            <p className="mt-4 text-base text-[#4A5A54] leading-relaxed max-w-[72ch]">
              {item.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Framework Distinction Notice Bar */}
      <div className="border-b border-[#DDE4E0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-start gap-2.5 text-xs text-[#4A5A54]">
          <Info className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <span className="font-semibold text-[#0F2238]">{item.classification}:</span>{' '}
            {item.classificationNote} Always verify active gazette notifications and portal
            instructions from MoEFCC, CPCB, or the concerned SPCB/PCC.
          </p>
        </div>
      </div>

      {/* Main Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Primary Content Column */}
          <div className="lg:col-span-7 space-y-10">
            {/* Quick Section Jump Links */}
            <nav
              aria-label="On this page"
              className="border border-[#DDE4E0] bg-[#F7F9F8] p-4 flex flex-wrap gap-x-4 gap-y-2 text-xs"
            >
              {tocItems.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="font-medium text-[#14452F] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Applicable Law & Regulatory Authority */}
            <section id="applicable-law" className="scroll-mt-24 space-y-5">
              <h2 className="text-2xl font-semibold text-[#0F2238]">
                Applicable Law &amp; Regulatory Authority
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border border-[#DDE4E0] bg-[#F7F9F8] p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5E6E68] mb-2">
                    Applicable Law / Framework
                  </h3>
                  <p className="text-sm text-[#0F2238] font-medium leading-relaxed">
                    {item.applicableLaw}
                  </p>
                </div>
                <div className="border border-[#DDE4E0] bg-[#F7F9F8] p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5E6E68] mb-2">
                    Relevant Regulatory Authority
                  </h3>
                  <p className="text-sm text-[#0F2238] font-medium leading-relaxed">
                    {item.regulatoryAuthority}
                  </p>
                </div>
              </div>
            </section>

            {/* Who Needs This Service */}
            <section id="who-needs-it" className="scroll-mt-24 pt-8 border-t border-[#DDE4E0] space-y-3">
              <h2 className="text-xl font-semibold text-[#0F2238]">Who Needs This Service</h2>
              <ul className="space-y-2.5 text-[15px] text-[#354440] leading-relaxed list-disc pl-5">
                {item.whoNeedsIt.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </section>

            {/* Registration Requirements */}
            <section id="registration" className="scroll-mt-24 pt-8 border-t border-[#DDE4E0] space-y-3">
              <h2 className="text-xl font-semibold text-[#0F2238]">Registration Requirements</h2>
              <p className="text-[15px] text-[#354440] leading-[1.72] max-w-[72ch]">
                {item.registrationRequirements}
              </p>
            </section>

            {/* Documents & Procedure */}
            <section
              id="documents-procedure"
              className="scroll-mt-24 pt-8 border-t border-[#DDE4E0] grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <div>
                <h2 className="text-xl font-semibold text-[#0F2238] mb-3">Documents Required</h2>
                <ul className="space-y-2 text-sm text-[#354440] leading-relaxed">
                  {item.documents.map((doc) => (
                    <li key={doc}>— {doc}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[#0F2238] mb-3">Typical Procedure</h2>
                <ol className="space-y-2.5 text-sm text-[#354440] leading-relaxed list-decimal pl-5">
                  {item.procedure.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            </section>

            {/* Reporting */}
            <section id="reporting" className="scroll-mt-24 pt-8 border-t border-[#DDE4E0] space-y-3">
              <h2 className="text-xl font-semibold text-[#0F2238]">Reporting &amp; Recordkeeping</h2>
              <p className="text-[15px] text-[#354440] leading-[1.72] max-w-[72ch]">
                {item.reporting}
              </p>
            </section>

            {/* FAQs */}
            <section id="faqs" className="scroll-mt-24 pt-8 border-t border-[#DDE4E0] space-y-4">
              <h2 className="text-xl font-semibold text-[#0F2238]">Frequently Asked Questions</h2>
              <div className="divide-y divide-[#DDE4E0] border-t border-b border-[#DDE4E0]">
                {item.faqs.map((faq) => (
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
            {item.relatedServices.length > 0 && (
              <section
                id="related-services"
                className="scroll-mt-24 pt-8 border-t border-[#DDE4E0] space-y-4"
              >
                <h2 className="text-xl font-semibold text-[#0F2238]">Related Services</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {item.relatedServices.map((rel) => (
                    <Link
                      key={rel.to}
                      to={rel.to}
                      className="border border-[#DDE4E0] p-4 hover:border-[#14452F] flex items-center justify-between gap-3 motion-surface"
                    >
                      <div>
                        <p className="text-[11px] text-[#5E6E68] mb-0.5">{rel.category}</p>
                        <p className="text-sm font-semibold text-[#0F2238] leading-snug">
                          {rel.label}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#14452F] shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Specialist Portals & Ecosystem Links */}
            <section
              id="specialist-links"
              className="scroll-mt-24 pt-8 border-t border-[#DDE4E0] space-y-4"
            >
              <h2 className="text-xl font-semibold text-[#0F2238]">
                Official Portals &amp; Specialist Ecosystem
              </h2>
              <p className="text-sm text-[#4A5A54] leading-relaxed max-w-[70ch]">
                Access official government compliance portals or explore connected specialist hubs
                across Pollution Consultants and A2Z Waste Management Solutions.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {item.specialistLinks.map((lnk) =>
                  lnk.external ? (
                    <a
                      key={lnk.url}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-[#DDE4E0] bg-[#F7F9F8] p-4 hover:border-[#14452F] motion-surface flex flex-col justify-between gap-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-[#0F2238]">{lnk.name}</span>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-xs text-[#5E6E68] leading-relaxed">{lnk.note}</p>
                    </a>
                  ) : (
                    <Link
                      key={lnk.url}
                      to={lnk.url}
                      className="border border-[#DDE4E0] bg-[#F7F9F8] p-4 hover:border-[#14452F] motion-surface flex flex-col justify-between gap-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-[#0F2238]">{lnk.name}</span>
                        <ArrowRight
                          className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-xs text-[#5E6E68] leading-relaxed">{lnk.note}</p>
                    </Link>
                  )
                )}
              </div>

              <div className="pt-2 flex flex-wrap gap-3 text-xs font-semibold">
                <Link
                  to="/ecosystem"
                  className="text-[#14452F] hover:underline underline-offset-4"
                >
                  Explore Our Services Ecosystem →
                </Link>
                <span className="text-[#C8D3CD]" aria-hidden="true">
                  |
                </span>
                <Link
                  to="/cpcb-spcb-wbpcb"
                  className="text-[#14452F] hover:underline underline-offset-4"
                >
                  CPCB / SPCB / WBPCB Guide →
                </Link>
                <span className="text-[#C8D3CD]" aria-hidden="true">
                  |
                </span>
                <Link
                  to="/knowledge-centre"
                  className="text-[#14452F] hover:underline underline-offset-4"
                >
                  Open Knowledge Centre →
                </Link>
              </div>
            </section>

            {/* Phase 7: Contextual Specialist Ecosystem Platforms */}
            <EcosystemCrossLinks platforms={ecosystemPlatforms} />

            {/* Bottom Consultation CTA */}
            <div className="border border-[#0F2238] bg-[#0F2238] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Need help with {item.shortTitle}?
                </h2>
                <p className="mt-1 text-sm text-[#DDE4E0] leading-relaxed max-w-lg">
                  Request a technical consultation or applicability check from our environmental
                  compliance team—no login or account required.
                </p>
              </div>
              <ButtonLink to="/contact" variant="primary" size="md" className="shrink-0">
                Request Consultation
              </ButtonLink>
            </div>

            {pillar && (
              <div className="pt-2">
                <Link
                  to={pillar.basePath}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:underline underline-offset-4"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Back to {pillar.navLabel}
                </Link>
              </div>
            )}
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <EnquiryForm
              compact
              defaultService={item.enquiryDefaultService}
              sourcePage={item.urlPath}
              heading={`Enquire: ${item.shortTitle}`}
              subheading="Direct enquiry without customer login or registration."
            />

            <div className="border border-[#DDE4E0] bg-[#F7F9F8] p-5">
              <h3 className="text-sm font-semibold text-[#0F2238] mb-3">
                {groupInfo.sectionHeading}
              </h3>
              <ul className="divide-y divide-[#DDE4E0] max-h-80 overflow-y-auto pr-1">
                {siblings.map((sib) => (
                  <li key={sib.slug} className="py-2 first:pt-0 last:pb-0">
                    <Link
                      to={sib.urlPath}
                      className="text-sm text-[#0F2238] hover:text-[#14452F] flex items-center justify-between gap-2 motion-surface"
                    >
                      <span className="truncate">
                        <span className="font-mono text-xs text-[#14452F] mr-2">
                          {sib.number}.
                        </span>
                        {sib.shortTitle}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#8A9993] shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
