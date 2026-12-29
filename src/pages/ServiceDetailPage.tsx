import { ArrowLeft, Check } from 'lucide-react';
import { getServiceBySlug, SERVICES } from '../data/services';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { EnquiryForm } from '../components/EnquiryForm';
import { Link } from '../components/RouterLink';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug);
  if (!service) return <NotFoundPage />;

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="bg-white">
      <section className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: service.shortTitle },
            ]}
          />
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#14452F] mb-2">
                {service.number}. {service.category}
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

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Technical Scope Column */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="text-2xl font-semibold text-[#0F2238]">Technical Scope</h2>
              <p className="mt-3 text-[15px] text-[#4A5A54] leading-[1.7] max-w-[70ch]">
                {service.description}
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
              <h2 className="text-xl font-semibold text-[#0F2238] mb-4">Execution Approach</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {service.processSteps.map((step, index) => (
                  <div key={step.title} className="border border-[#DDE4E0] p-5 bg-[#F7F9F8]">
                    <span className="font-mono text-xs tabular-nums text-[#14452F]">
                      0{index + 1}.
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
                  Typical Documents Requested
                </h3>
                <ul className="space-y-2 text-sm text-[#4A5A54] leading-relaxed">
                  {service.typicalDocuments.map((doc) => (
                    <li key={doc}>— {doc}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-base font-semibold text-[#0F2238] mb-3">
                  Applicable Regulatory Context
                </h3>
                <ul className="space-y-2 text-sm text-[#4A5A54] leading-relaxed">
                  {service.regulatoryFramework.map((fw) => (
                    <li key={fw}>— {fw}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-[#DDE4E0]">
              <h3 className="text-base font-semibold text-[#0F2238] mb-2">Who Requires This</h3>
              <p className="text-sm text-[#4A5A54] leading-relaxed max-w-[68ch]">
                {service.whoNeedsThis}
              </p>
            </div>

            <div className="pt-6">
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:underline underline-offset-4"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to all services
              </Link>
            </div>
          </div>

          {/* Enquiry Sidebar */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <EnquiryForm
              compact
              defaultService={service.enquiryDefaultService}
              sourcePage={`/services/${service.slug}`}
              heading={`Enquire: ${service.shortTitle}`}
              subheading="Share your facility location and requirement. No login needed."
            />

            <div className="border border-[#DDE4E0] p-5 bg-[#F7F9F8]">
              <h3 className="text-sm font-semibold text-[#0F2238] mb-3">Related Services</h3>
              <ul className="divide-y divide-[#DDE4E0]">
                {related.map((item) => (
                  <li key={item.slug} className="py-2.5 first:pt-0 last:pb-0">
                    <Link
                      to={`/services/${item.slug}`}
                      className="text-sm font-medium text-[#0F2238] hover:text-[#14452F] motion-surface"
                    >
                      {item.number}. {item.shortTitle}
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
