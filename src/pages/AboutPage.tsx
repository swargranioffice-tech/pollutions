import { ArrowRight } from 'lucide-react';
import { SITE } from '../lib/site';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { ButtonLink } from '../components/ui/Button';

export function AboutPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-semibold text-[#14452F] mb-2">
              Powered by {SITE.poweredBy}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#0F2238] tracking-tight leading-tight">
              Clear environmental information backed by practical engineering.
            </h1>
            <p className="mt-4 text-base text-[#4A5A54] leading-relaxed">
              PollutionConsultants.in is an India-wide environmental information portal and
              consultancy platform powered by {SITE.poweredBy}. We built this platform to remove
              unnecessary barriers to understanding Indian pollution control compliance.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6 text-[15px] text-[#354440] leading-[1.72] max-w-[68ch]">
            <h2 className="text-2xl font-semibold text-[#0F2238]">Why this portal exists</h2>
            <p>
              Industrial operators, hospital administrators, real estate developers, and brand
              owners across India often struggle to find plain-language explanations of SPCB
              consent rules, wastewater treatment sizing, hazardous waste records, and EPR
              obligations. Information is frequently fragmented across PDF notifications or locked
              behind paywalls.
            </p>
            <p>
              Our commitment is straightforward: core regulatory information on this portal stays
              freely accessible to the public—without signups, logins, subscriptions, or hidden
              walls. When organizations need project-specific engineering drawings, technical
              documentation, or regulatory filing support, they can reach our team directly.
            </p>

            <h2 className="text-2xl font-semibold text-[#0F2238] pt-4">
              Operating principles
            </h2>
            <ul className="space-y-3 border-t border-[#DDE4E0] pt-4">
              <li>
                <strong className="text-[#0F2238]">Open public access:</strong> Every reference
                guide and technical overview is publicly readable without an account.
              </li>
              <li>
                <strong className="text-[#0F2238]">Grounded documentation:</strong> Advice is based
                on actual statutory acts, rules, and engineering mass balances rather than vague
                claims.
              </li>
              <li>
                <strong className="text-[#0F2238]">Direct communication:</strong> Enquiries route
                straight to our advisory desk via secure web form or WhatsApp ({SITE.whatsappDisplay}).
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="border border-[#DDE4E0]">
              <SafeImage mediaKey="labTesting" className="aspect-[4/3] w-full" />
            </div>
            <div className="bg-[#F7F9F8] border border-[#DDE4E0] p-6 space-y-3">
              <h3 className="text-base font-semibold text-[#0F2238]">Brand Attribution</h3>
              <p className="text-sm text-[#4A5A54] leading-relaxed">
                <strong>{SITE.name}</strong> ({SITE.domain}) operates as an initiative powered by{' '}
                <strong>{SITE.poweredBy}</strong>, serving industrial, commercial, and
                institutional facilities across India.
              </p>
              <div className="pt-2">
                <ButtonLink to="/contact" variant="primary" size="md">
                  Connect With Our Team
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
