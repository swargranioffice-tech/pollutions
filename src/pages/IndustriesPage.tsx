import { ArrowRight } from 'lucide-react';
import { INDUSTRY_SECTORS } from '../data/industries';
import { getServiceBySlug } from '../data/services';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from '../components/RouterLink';
import { ButtonLink } from '../components/ui/Button';

export function IndustriesPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Industries' }]} />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-3xl sm:text-5xl font-bold text-[#0F2238] tracking-tight leading-tight">
              Industries & Sectors Supported
            </h1>
            <p className="mt-4 text-base text-[#4A5A54] leading-relaxed">
              Environmental compliance obligations differ sharply by sector. Below is a practical
              overview of core pollution streams, common approvals, and relevant technical services
              across Indian industries.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="divide-y divide-[#DDE4E0] border-t border-b border-[#DDE4E0]">
          {INDUSTRY_SECTORS.map((sector) => (
            <div key={sector.code} className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              <div className="lg:col-span-4">
                <span className="font-mono text-xs tabular-nums text-[#14452F]">{sector.code}.</span>
                <h2 className="mt-1 text-xl font-semibold text-[#0F2238]">{sector.name}</h2>
                <p className="mt-2 text-sm text-[#4A5A54] leading-relaxed">{sector.description}</p>
              </div>

              <div className="lg:col-span-3">
                <h3 className="text-xs font-semibold text-[#0F2238] mb-2">Primary Risks</h3>
                <ul className="space-y-1.5 text-sm text-[#4A5A54]">
                  {sector.primaryRisks.map((risk) => (
                    <li key={risk}>— {risk}</li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3">
                <h3 className="text-xs font-semibold text-[#0F2238] mb-2">Typical Approvals</h3>
                <ul className="space-y-1.5 text-sm text-[#4A5A54]">
                  {sector.typicalApprovals.map((app) => (
                    <li key={app}>— {app}</li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-2 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <h3 className="text-xs font-semibold text-[#0F2238] mb-2">Related Services</h3>
                  {sector.relevantServices.map((slug) => {
                    const svc = getServiceBySlug(slug);
                    if (!svc) return null;
                    return (
                      <Link
                        key={slug}
                        to={`/services/${slug}`}
                        className="block text-xs font-medium text-[#14452F] hover:underline underline-offset-4"
                      >
                        {svc.shortTitle}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-[#F7F9F8] border border-[#DDE4E0] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-xl font-semibold text-[#0F2238]">
              Operating in a different industrial sector?
            </h2>
            <p className="mt-2 text-sm text-[#4A5A54] leading-relaxed">
              Share your process description and location for a tailored applicability check.
            </p>
          </div>
          <ButtonLink to="/contact" variant="primary" size="md">
            Discuss Your Sector
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
