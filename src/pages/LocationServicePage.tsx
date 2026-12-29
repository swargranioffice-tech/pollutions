import { ArrowLeft, ArrowRight, Check, ChevronDown, Info } from 'lucide-react';
import { getLocationServiceBySlug, getLocationServicesForLocation } from '../data/geoEngine';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from '../components/RouterLink';
import { EnquiryForm } from '../components/EnquiryForm';
import { NotFoundPage } from './NotFoundPage';

export function LocationServicePage({ slug }: { slug: string }) {
  const record = getLocationServiceBySlug(slug);
  if (!record) return <NotFoundPage />;

  const siblingPages = getLocationServicesForLocation(record.locationSlug).filter(
    (p) => p.slug !== record.slug
  );

  return (
    <div className="bg-white">
      <section className="bg-[#0F2238] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs
            inverse
            items={[
              { label: 'Home', to: '/' },
              { label: 'Locations – India', to: '/locations' },
              { label: record.locationName, to: `/locations/${record.locationSlug}` },
              { label: record.shortTitle },
            ]}
          />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-semibold text-[#9DD5B8] mb-2">
              {record.serviceName} · {record.stateName} · {record.boardAcronym}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              {record.title}
            </h1>
            <p className="mt-4 text-base text-white/80 leading-relaxed">{record.summary}</p>
          </div>
        </div>
      </section>

      {!record.indexable && (
        <div className="bg-[#FDF8EC] border-b border-[#E5D4A1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#7A5912] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-[#5C430D] leading-relaxed">
              <strong className="font-semibold">Editorial hold (noindex):</strong> This location–service
              page is intentionally excluded from XML sitemaps and marked{' '}
              <span className="font-mono text-xs">noindex,follow</span> until district-level
              industrial verification is complete.
            </p>
          </div>
        </div>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div className="bg-[#F7F9F8] border border-[#DDE4E0] p-6">
              <p className="text-xs font-semibold text-[#5E6E68] mb-2">
                Regulatory Authority &amp; Official Portal
              </p>
              <p className="text-sm text-[#0F2238] leading-relaxed">
                Primary board: <strong className="font-semibold">{record.boardAcronym}</strong> ·
                Official filing channel:{' '}
                <strong className="font-semibold">{record.portalHint}</strong>
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <Link
                  to={`/cpcb-spcb-wbpcb/${record.boardSlug}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#14452F] hover:underline underline-offset-4"
                >
                  Open {record.boardAcronym} Board Guide
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/locations/${record.locationSlug}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0F2238] hover:underline underline-offset-4"
                >
                  View {record.locationName} Profile
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-[#0F2238]">
                Local Regulatory Context
              </h2>
              <p className="mt-3 text-sm text-[#4A5A54] leading-relaxed">{record.localContext}</p>
            </div>

            <div className="pt-8 border-t border-[#DDE4E0]">
              <h2 className="text-xl font-semibold text-[#0F2238] mb-4">Key Deliverables</h2>
              <ul className="space-y-3">
                {record.keyDeliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#4A5A54]">
                    <Check className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-[#DDE4E0]">
              <h2 className="text-xl font-semibold text-[#0F2238] mb-3">
                Applicable Industries in {record.locationName}
              </h2>
              <p className="text-sm text-[#4A5A54] leading-relaxed">
                {record.applicableIndustries.join(' · ')}
              </p>
            </div>

            <div className="pt-8 border-t border-[#DDE4E0]">
              <h2 className="text-xl font-semibold text-[#0F2238] mb-4">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-[#DDE4E0] border-t border-b border-[#DDE4E0]">
                {record.faqs.map((faq) => (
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

            <div className="pt-8 border-t border-[#DDE4E0] space-y-4">
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <Link
                  to={record.relatedServiceTo}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#14452F] hover:underline underline-offset-4"
                >
                  Related Regulatory / Service Guide
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                {siblingPages.map((p) => (
                  <Link
                    key={p.slug}
                    to={p.urlPath}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0F2238] hover:underline underline-offset-4"
                  >
                    {p.title}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                ))}
              </div>

              <p className="text-xs text-[#5E6E68] leading-relaxed">
                Pollution Consultants is an independent environmental consultancy powered by A2Z
                Waste Management Solutions. Final consents, authorisations, and registrations are
                issued solely by the respective statutory board or CPCB portal.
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
              defaultService={record.enquiryDefaultService}
              sourcePage={record.urlPath}
              heading={`Enquiry: ${record.shortTitle}`}
              subheading={`Share your facility details in ${record.locationName} for ${record.boardAcronym} compliance or engineering support.`}
            />
          </aside>
        </div>
      </section>
    </div>
  );
}
