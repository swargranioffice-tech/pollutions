import { ArrowRight } from 'lucide-react';
import { COVERAGE_REGIONS } from '../data/coverage';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ButtonLink } from '../components/ui/Button';

export function CoveragePage() {
  return (
    <div className="bg-white">
      <section className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'India Coverage' }]} />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-3xl sm:text-5xl font-bold text-[#0F2238] tracking-tight leading-tight">
              India-Wide Service Coverage
            </h1>
            <p className="mt-4 text-base text-[#4A5A54] leading-relaxed">
              Pollution Consultants operates across India through structured digital documentation,
              central CPCB portal coordination, and state-specific SPCB/PCC alignment. State-level
              regulatory guides will be expanded methodically on top of this foundation.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COVERAGE_REGIONS.map((region) => (
            <div key={region.zone} className="border border-[#DDE4E0] p-6 bg-white space-y-3">
              <h2 className="text-xl font-semibold text-[#0F2238]">{region.zone}</h2>
              <p className="text-sm font-medium text-[#14452F] leading-relaxed">
                {region.states.join(' · ')}
              </p>
              <p className="text-sm text-[#4A5A54] leading-relaxed pt-2 border-t border-[#EFF3F1]">
                {region.regulatoryContext}
              </p>
              <p className="text-xs text-[#5E6E68] leading-relaxed">
                Scope: {region.coordinationScope}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-[#0F2238] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-xl font-semibold">Need regional consent or monitoring coordination?</h2>
            <p className="mt-2 text-sm text-white/75 leading-relaxed">
              Specify your state and industrial estate in the enquiry form so our team reviews the
              applicable SPCB/PCC portal requirements accurately.
            </p>
          </div>
          <ButtonLink to="/contact" variant="outlineInverse" size="md">
            Request Regional Support
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
