import { ArrowLeft, ArrowRight, Check, ChevronDown, MapPin } from 'lucide-react';
import {
  GEO_LEVEL_LABELS,
  getGeoAncestors,
  getGeoChildren,
  getGeoNodeBySlug,
  getGeoNodesByState,
  getLocationServicesForLocation,
  type GeoNode,
} from '../data/geoEngine';
import { getLocationBySlug, STATE_LOCATIONS } from '../data/locations';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from '../components/RouterLink';
import { EnquiryForm } from '../components/EnquiryForm';
import { NotFoundPage } from './NotFoundPage';

function GeoNodeView({ node }: { node: GeoNode }) {
  const ancestors = getGeoAncestors(node);
  const directChildren = getGeoChildren(node.slug);
  const isStateOrUt = node.level === 'state' || node.level === 'ut';
  const stateNodes = isStateOrUt ? getGeoNodesByState(node.slug) : [];
  const curatedServices = getLocationServicesForLocation(node.slug);
  const isWestBengal = node.boardSlug === 'west-bengal';

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'Locations – India', to: '/locations' },
    ...ancestors.map((a) => ({ label: a.name, to: `/locations/${a.slug}` })),
    { label: node.name },
  ];

  const hierarchyTrail = [
    { label: 'India', to: '/locations' },
    ...ancestors.map((a) => ({ label: `${a.name} (${GEO_LEVEL_LABELS[a.level]})`, to: `/locations/${a.slug}` })),
    { label: `${node.name} (${GEO_LEVEL_LABELS[node.level]})`, to: null },
  ];

  return (
    <div className="bg-white">
      <section className="bg-[#0F2238] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs inverse items={breadcrumbItems} />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-semibold text-[#9DD5B8] mb-2">
              {GEO_LEVEL_LABELS[node.level]} · {node.region} · {node.boardAcronym}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              Environmental &amp; Pollution Consultancy in {node.name}
            </h1>
            <p className="mt-4 text-base text-white/80 leading-relaxed">{node.summary}</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-10">
            {/* Administrative Hierarchy Box */}
            <div className="bg-[#F7F9F8] border border-[#DDE4E0] p-6 space-y-4">
              <h2 className="text-sm font-semibold text-[#0F2238]">Administrative Hierarchy</h2>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-[#4A5A54]">
                {hierarchyTrail.map((step, idx) => (
                  <span key={`${step.label}-${idx}`} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span className="text-[#9BA8A2]" aria-hidden="true">
                        →
                      </span>
                    )}
                    {step.to ? (
                      <Link
                        to={step.to}
                        className="text-[#14452F] hover:underline underline-offset-2 font-medium"
                      >
                        {step.label}
                      </Link>
                    ) : (
                      <span className="font-semibold text-[#0F2238]">{step.label}</span>
                    )}
                  </span>
                ))}
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#DDE4E0] text-xs">
                <div>
                  <dt className="text-[#5E6E68]">Level</dt>
                  <dd className="font-semibold text-[#0F2238] mt-0.5">
                    {GEO_LEVEL_LABELS[node.level]}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5E6E68]">State / UT</dt>
                  <dd className="font-semibold text-[#0F2238] mt-0.5">
                    <Link
                      to={`/locations/${node.stateSlug}`}
                      className="text-[#14452F] hover:underline underline-offset-2"
                    >
                      {node.stateName}
                    </Link>
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5E6E68]">Relevant Board</dt>
                  <dd className="font-semibold text-[#0F2238] mt-0.5">
                    <Link
                      to={`/cpcb-spcb-wbpcb/${node.boardSlug}`}
                      className="text-[#14452F] hover:underline underline-offset-2"
                    >
                      {node.boardAcronym}
                    </Link>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Verified Industrial Information */}
            <div>
              <h2 className="text-2xl font-semibold text-[#0F2238]">
                Industrial &amp; Regulatory Overview
              </h2>
              <p className="mt-3 text-sm text-[#4A5A54] leading-relaxed">{node.industrialInfo}</p>
            </div>

            {/* Relevant Environmental Board */}
            <div className="pt-8 border-t border-[#DDE4E0]">
              <h2 className="text-xl font-semibold text-[#0F2238]">
                Governing Authority: {node.boardName} ({node.boardAcronym})
              </h2>
              <p className="mt-2 text-sm text-[#4A5A54] leading-relaxed">
                Site-level consents (CTE/CTO), renewals, hazardous waste, and bio-medical waste
                authorisations in {node.name} fall under {node.boardAcronym}. Centralised national
                EPR filings (Plastic, E-Waste, Battery, Waste Tyre, Used Oil) route through CPCB’s
                common portal (<span className="font-mono text-xs">epr.cpcb.gov.in</span>).
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <Link
                  to={`/cpcb-spcb-wbpcb/${node.boardSlug}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#14452F] hover:underline underline-offset-4"
                >
                  Open {node.boardAcronym} Directory Guide
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                {isWestBengal && (
                  <Link
                    to="/cpcb-spcb-wbpcb/west-bengal"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0F2238] hover:underline underline-offset-4"
                  >
                    Silpa Sathi &amp; WBPCB Guide
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>

            {/* Local Clusters & Key Industries */}
            <div className="pt-8 border-t border-[#DDE4E0] grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h2 className="text-lg font-semibold text-[#0F2238] mb-3">
                  Local Industrial Clusters
                </h2>
                <ul className="space-y-2">
                  {node.localClusters.map((cluster) => (
                    <li key={cluster} className="flex items-start gap-2.5 text-sm text-[#4A5A54]">
                      <MapPin
                        className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{cluster}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0F2238] mb-3">
                  Key Industries Served
                </h2>
                <ul className="space-y-2">
                  {node.keyIndustries.map((ind) => (
                    <li key={ind} className="flex items-start gap-2.5 text-sm text-[#4A5A54]">
                      <Check
                        className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Direct Child Locations */}
            {directChildren.length > 0 && (
              <div className="pt-8 border-t border-[#DDE4E0]">
                <h2 className="text-xl font-semibold text-[#0F2238] mb-4">
                  Locations Within {node.name}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {directChildren.map((child) => (
                    <Link
                      key={child.slug}
                      to={`/locations/${child.slug}`}
                      className="border border-[#DDE4E0] p-4 hover:border-[#14452F] flex items-center justify-between gap-2 motion-surface"
                    >
                      <div>
                        <p className="text-xs text-[#5E6E68]">{GEO_LEVEL_LABELS[child.level]}</p>
                        <p className="text-sm font-semibold text-[#0F2238]">{child.name}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#14452F] shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* State-Wide Child Locations (for State/UT pages) */}
            {isStateOrUt && stateNodes.length > directChildren.length && (
              <div className="pt-8 border-t border-[#DDE4E0]">
                <h2 className="text-xl font-semibold text-[#0F2238] mb-3">
                  All Listed Cities, Estates &amp; Localities in {node.stateName}
                </h2>
                <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm">
                  {stateNodes.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/locations/${item.slug}`}
                      className="text-[#14452F] hover:underline underline-offset-4 font-medium"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Curated Location-Service Pages */}
            {curatedServices.length > 0 && (
              <div className="pt-8 border-t border-[#DDE4E0]">
                <h2 className="text-xl font-semibold text-[#0F2238] mb-4">
                  Dedicated Service Guides for {node.name}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {curatedServices.map((svc) => (
                    <Link
                      key={svc.slug}
                      to={svc.urlPath}
                      className="bg-[#F7F9F8] border border-[#DDE4E0] p-4 hover:border-[#14452F] flex items-center justify-between gap-2 motion-surface"
                    >
                      <div>
                        <p className="text-xs text-[#14452F] font-semibold">{svc.serviceName}</p>
                        <p className="text-sm font-semibold text-[#0F2238] mt-0.5">{svc.title}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#14452F] shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Applicable Environmental Services */}
            <div className="pt-8 border-t border-[#DDE4E0]">
              <h2 className="text-xl font-semibold text-[#0F2238] mb-4">
                Applicable Environmental Services
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {node.applicableServices.map((svc) => (
                  <Link
                    key={`${svc.to}-${svc.label}`}
                    to={svc.to}
                    className="border border-[#DDE4E0] p-4 hover:border-[#14452F] flex items-center justify-between gap-2 motion-surface"
                  >
                    <div>
                      <p className="text-xs text-[#5E6E68]">{svc.category}</p>
                      <p className="text-sm font-semibold text-[#0F2238]">{svc.label}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#14452F] shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div className="pt-8 border-t border-[#DDE4E0]">
              <h2 className="text-xl font-semibold text-[#0F2238] mb-4">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-[#DDE4E0] border-t border-b border-[#DDE4E0]">
                {node.faqs.map((faq) => (
                  <details key={faq.q} className="group py-4">
                    <summary className="flex items-center justify-between gap-4 cursor-pointer text-sm font-semibold text-[#0F2238] list-none">
                      <span>{faq.q}</span>
                      <ChevronDown
                        className="w-4 h-4 text-[#5E6E68] shrink-0 transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-3 text-sm text-[#4A5A54] leading-relaxed pr-6">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>

            {/* Verification Note & Back Link */}
            <div className="pt-6 border-t border-[#DDE4E0] space-y-4">
              <p className="text-xs text-[#5E6E68] leading-relaxed">
                {node.verifiedNote} Last verified: {node.lastVerified}.
              </p>
              <Link
                to="/locations"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:underline underline-offset-4"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to Locations – India
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <EnquiryForm
              compact
              sourcePage={`/locations/${node.slug}`}
              heading={`Enquiry for ${node.name}`}
              subheading={`Share your site location and ${node.boardAcronym} consent, EPR, waste, or testing requirement.`}
            />
          </aside>
        </div>
      </section>
    </div>
  );
}

export function LocationDetailPage({ slug }: { slug: string }) {
  const geoNode = getGeoNodeBySlug(slug);
  if (geoNode) return <GeoNodeView node={geoNode} />;

  // Backward-compatibility fallback for legacy STATE_LOCATIONS slugs such as 'delhi-ncr'
  const location = getLocationBySlug(slug);
  if (!location) return <NotFoundPage />;

  const otherLocations = STATE_LOCATIONS.filter((l) => l.slug !== location.slug).slice(0, 6);

  return (
    <div className="bg-white">
      <section className="bg-[#0F2238] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs
            inverse
            items={[
              { label: 'Home', to: '/' },
              { label: 'Locations – India', to: '/locations' },
              { label: location.stateName },
            ]}
          />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-semibold text-[#9DD5B8] mb-2">
              {location.zone} · {location.boardCode}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              Environmental Consultancy in {location.stateName}
            </h1>
            <p className="mt-4 text-base text-white/80 leading-relaxed">{location.summary}</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="text-2xl font-semibold text-[#0F2238]">
                {location.boardFullName} ({location.boardCode})
              </h2>
              <p className="mt-3 text-sm text-[#4A5A54] leading-relaxed">
                Industrial, commercial, healthcare, and infrastructure facilities in{' '}
                {location.stateName} coordinate consents, authorizations, monitoring reports, and
                annual returns under {location.boardCode} procedures alongside national CPCB rules.
              </p>
              <div className="mt-5">
                <Link
                  to="/cpcb-spcb-wbpcb"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:underline underline-offset-4"
                >
                  View CPCB / SPCB / WBPCB Guide
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="pt-8 border-t border-[#DDE4E0]">
              <h2 className="text-xl font-semibold text-[#0F2238] mb-4">
                Key Regulatory Focus Areas
              </h2>
              <ul className="space-y-3">
                {location.regulatoryFocus.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#4A5A54]">
                    <Check className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-[#DDE4E0]">
              <h2 className="text-xl font-semibold text-[#0F2238] mb-3">
                Major Industrial &amp; Commercial Hubs Covered
              </h2>
              <p className="text-sm text-[#4A5A54] leading-relaxed">
                {location.keyIndustrialHubs.join(' · ')}
              </p>
            </div>

            <div className="pt-8 border-t border-[#DDE4E0]">
              <h2 className="text-xl font-semibold text-[#0F2238] mb-4">
                Frequently Requested Services in {location.stateName}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {location.servicesHighlighted.map((svc) => (
                  <Link
                    key={`${svc.pillarId}-${svc.slug}`}
                    to={`/${svc.pillarId}/${svc.slug}`}
                    className="border border-[#DDE4E0] p-4 hover:border-[#14452F] flex items-center justify-between gap-2 motion-surface"
                  >
                    <span className="text-sm font-semibold text-[#0F2238]">{svc.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#14452F] shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-[#DDE4E0]">
              <h3 className="text-sm font-semibold text-[#0F2238] mb-3">
                Other Key State Locations
              </h3>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {otherLocations.map((other) => (
                  <Link
                    key={other.slug}
                    to={`/locations/${other.slug}`}
                    className="text-[#14452F] hover:underline underline-offset-4 font-medium"
                  >
                    {other.stateName}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/locations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:underline underline-offset-4"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Locations – India
            </Link>
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <EnquiryForm
              compact
              sourcePage={`/locations/${location.slug}`}
              heading={`Enquiry for ${location.stateName}`}
              subheading={`Specify your city and ${location.boardCode} compliance or engineering requirement.`}
            />
          </aside>
        </div>
      </section>
    </div>
  );
}
