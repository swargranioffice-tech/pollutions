import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES, type ServiceCategory } from '../data/services';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { Link } from '../components/RouterLink';
import { ButtonLink } from '../components/ui/Button';

export function ServicesPage() {
  const [category, setCategory] = useState<'All' | ServiceCategory>('All');

  const visibleServices =
    category === 'All' ? SERVICES : SERVICES.filter((s) => s.category === category);

  return (
    <div className="bg-white">
      <section className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-3xl sm:text-5xl font-bold text-[#0F2238] tracking-tight leading-tight">
              Environmental Consultancy & Technical Services
            </h1>
            <p className="mt-4 text-base text-[#4A5A54] leading-relaxed">
              Practical advisory and engineering support spanning statutory pollution control
              consents, water and wastewater treatment, air emissions, industrial waste, EPR
              obligations, and monitoring coordination across India.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 pb-6 mb-10 border-b border-[#DDE4E0]"
          role="tablist"
          aria-label="Filter consultancy services by practice area"
        >
          {(['All', ...SERVICE_CATEGORIES] as const).map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(item)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-sm whitespace-nowrap cursor-pointer motion-surface ${
                  active
                    ? 'bg-[#14452F] text-white'
                    : 'bg-white text-[#4A5A54] border border-[#DDE4E0] hover:border-[#0F2238] hover:text-[#0F2238]'
                }`}
              >
                {item === 'All' ? 'All Practices' : item}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleServices.map((service) => (
            <article
              key={service.slug}
              className="border border-[#DDE4E0] bg-white flex flex-col justify-between"
            >
              <div>
                <Link to={`/services/${service.slug}`} className="block">
                  <SafeImage mediaKey={service.mediaKey} className="aspect-[16/10] w-full" />
                </Link>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-[#5E6E68] mb-2">
                    <span className="font-mono tabular-nums text-[#14452F]">{service.number}.</span>
                    <span>{service.category}</span>
                  </div>
                  <h2 className="text-xl font-semibold text-[#0F2238] leading-snug">
                    <Link
                      to={`/services/${service.slug}`}
                      className="hover:text-[#14452F] motion-surface"
                    >
                      {service.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm text-[#4A5A54] leading-relaxed">{service.summary}</p>
                  <ul className="mt-4 pt-4 border-t border-[#EFF3F1] space-y-1.5 text-xs text-[#4A5A54]">
                    {service.regulatoryFramework.slice(0, 2).map((ref) => (
                      <li key={ref}>— {ref}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-4">
                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:underline underline-offset-4"
                >
                  View service scope
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <ButtonLink to="/contact" variant="secondary" size="sm">
                  Enquire
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
