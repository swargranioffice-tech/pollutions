import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  getCatalogService,
  getPillarById,
  getServicesByPillar,
  type PillarId,
} from '../data/catalog';
import { getLocationBySlug } from '../data/locations';
import { getEcosystemPlatformsByTags, inferEcosystemTags } from '../data/ecosystemData';
import { EcosystemCrossLinks } from '../components/EcosystemPlatformStrip';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { EnquiryForm } from '../components/EnquiryForm';
import { Link } from '../components/RouterLink';
import { NotFoundPage } from './NotFoundPage';

export function CatalogServicePage({ pillarId, slug }: { pillarId: PillarId; slug: string }) {
  const pillar = getPillarById(pillarId);
  const service = getCatalogService(pillarId, slug);
  if (!pillar || !service) return <NotFoundPage />;

  const siblingServices = getServicesByPillar(pillarId).filter((s) => s.slug !== service.slug);
  const relatedServices = service.relatedServiceRefs
    .map((ref) => {
      const targetPillar = getPillarById(ref.pillarId);
      const targetService = getCatalogService(ref.pillarId, ref.slug);
      return targetPillar && targetService ? { pillar: targetPillar, service: targetService } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const relatedLocations = service.featuredLocationSlugs
    .map((locSlug) => getLocationBySlug(locSlug))
    .filter((loc): loc is NonNullable<typeof loc> => loc !== undefined);

  const ecosystemPlatforms = getEcosystemPlatformsByTags(
    inferEcosystemTags(`${pillarId} ${service.slug} ${service.title}`),
    4
  );

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: pillar.navLabel, to: pillar.basePath },
              { label: service.shortTitle },
            ]}
          />
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#14452F] mb-2">
                {pillar.code}.{service.number} · {pillar.navLabel}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2238] tracking-tight leading-tight">
                {service.title}
              </h1>
              <p className="mt-4 text-base text-[#4A5A54] leading-relaxed">{service.summary}</p>
            </div>
            <div className="lg:col-span-5 flex">
              <div className="w-full border border-[#DDE4E0]">
                <SafeImage
                  mediaKey={service.mediaKey}
                  priority
                  className="w-full h-full min-h-[220px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="text-2xl font-semibold text-[#0F2238]">Overview</h2>
              <p className="mt-3 text-[15px] text-[#354440] leading-[1.72] max-w-[70ch]">
                {service.overview}
              </p>
            </div>

            <div className="pt-8 border-t border-[#DDE4E0]">
              <h2 className="text-xl font-semibold text-[#0F2238] mb-3">Who This Applies To</h2>
              <p className="text-sm text-[#4A5A54] leading-relaxed max-w-[70ch]">
                {service.applicability}
              </p>
            </div>

            <div className="pt-8 border-t border-[#DDE4E0]">
              <h2 className="text-xl font-semibold text-[#0F2238] mb-4">Key Deliverables</h2>
              <ul className="space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#4A5A54]">
                    <Check className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-[#DDE4E0]">
              <h2 className="text-xl font-semibold text-[#0F2238] mb-4">Working Approach</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {service.processSteps.map((step, i) => (
                  <div key={step.title} className="border border-[#DDE4E0] bg-[#F7F9F8] p-5">
                    <span className="font-mono text-xs tabular-nums text-[#14452F]">
                      0{i + 1}.
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-[#0F2238]">{step.title}</h3>
                    <p className="mt-1.5 text-xs text-[#4A5A54] leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-[#DDE4E0] grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h3 className="text-base font-semibold text-[#0F2238] mb-3">
                  Typical Documents Needed
                </h3>
                <ul className="space-y-2 text-sm text-[#4A5A54] leading-relaxed">
                  {service.documentsNeeded.map((doc) => (
                    <li key={doc}>— {doc}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#0F2238] mb-3">
                  Regulatory Context
                </h3>
                <ul className="space-y-2 text-sm text-[#4A5A54] leading-relaxed">
                  {service.regulatoryFramework.map((fw) => (
                    <li key={fw}>— {fw}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Related Services, Related Industries & Location Links */}
            <div className="pt-8 border-t border-[#DDE4E0] space-y-8">
              {relatedServices.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-[#0F2238] mb-3">Related Services</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {relatedServices.map((rel) => (
                      <Link
                        key={`${rel.pillar.id}-${rel.service.slug}`}
                        to={`${rel.pillar.basePath}/${rel.service.slug}`}
                        className="border border-[#DDE4E0] p-4 hover:border-[#14452F] motion-surface"
                      >
                        <p className="text-[11px] text-[#5E6E68] mb-1">{rel.pillar.shortTitle}</p>
                        <div className="text-sm font-semibold text-[#0F2238] leading-snug">
                          {rel.service.shortTitle}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-lg font-semibold text-[#0F2238] mb-3">Related Industries</h2>
                  <ul className="space-y-2 text-sm">
                    {service.relatedIndustries.map((ind) => (
                      <li key={ind}>
                        <Link
                          to="/industries"
                          className="text-[#14452F] hover:underline underline-offset-4 font-medium"
                        >
                          {ind}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-[#0F2238] mb-3">
                    Relevant India Locations
                  </h2>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {relatedLocations.map((loc) => (
                      <Link
                        key={loc.slug}
                        to={`/locations/${loc.slug}`}
                        className="text-[#14452F] hover:underline underline-offset-4 font-medium"
                      >
                        {loc.stateName}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <EcosystemCrossLinks platforms={ecosystemPlatforms} />

            <div className="pt-4">
              <Link
                to={pillar.basePath}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:underline underline-offset-4"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to {pillar.navLabel}
              </Link>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <EnquiryForm
              compact
              defaultService={service.enquiryDefaultService}
              sourcePage={`${pillar.basePath}/${service.slug}`}
              heading={`Enquire: ${service.shortTitle}`}
              subheading="Direct enquiry without customer login or registration."
            />

            <div className="border border-[#DDE4E0] bg-[#F7F9F8] p-5">
              <h3 className="text-sm font-semibold text-[#0F2238] mb-3">
                More in {pillar.shortTitle}
              </h3>
              <ul className="divide-y divide-[#DDE4E0] max-h-72 overflow-y-auto pr-1">
                {siblingServices.slice(0, 8).map((item) => (
                  <li key={item.slug} className="py-2 first:pt-0 last:pb-0">
                    <Link
                      to={`${pillar.basePath}/${item.slug}`}
                      className="text-sm text-[#0F2238] hover:text-[#14452F] flex items-center justify-between gap-2 motion-surface"
                    >
                      <span>
                        <span className="font-mono text-xs text-[#14452F] mr-2">
                          {item.number}.
                        </span>
                        {item.shortTitle}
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
