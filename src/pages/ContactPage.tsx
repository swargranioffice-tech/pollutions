import { useState } from 'react';
import {
  ArrowUpRight,
  Globe,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  buildServiceWhatsAppUrl,
  ENQUIRY_FACILITIES,
  SITE,
  type EnquiryFacilityId,
} from '../lib/site';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EnquiryForm } from '../components/EnquiryForm';

export function ContactPage() {
  const [selectedFacilityId, setSelectedFacilityId] = useState<EnquiryFacilityId>(
    'general-consultation'
  );

  const activeFacility =
    ENQUIRY_FACILITIES.find((f) => f.id === selectedFacilityId) ?? ENQUIRY_FACILITIES[0];

  return (
    <div className="bg-[#F7F9F8]">
      <section className="bg-white border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact & Enquiry' }]} />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-3xl sm:text-5xl font-bold text-[#0F2238] tracking-tight leading-tight">
              Consultation &amp; Technical Enquiry Desk
            </h1>
            <p className="mt-4 text-base text-[#4A5A54] leading-relaxed">
              Choose from 10 dedicated public enquiry forms covering consents, EPR, SWM, testing,
              ETP/STP, Environmental Clearance, compliance audits, and multi-site quotations. No
              login, signup, or customer account is required.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-10">
        {/* 10 Lead Generation Facilities Selector */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#14452F] mb-3">
            Select Enquiry Facility (10 Options)
          </h2>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
            role="tablist"
            aria-label="Enquiry facilities"
          >
            {ENQUIRY_FACILITIES.map((facility, idx) => {
              const active = facility.id === selectedFacilityId;
              return (
                <button
                  key={facility.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFacilityId(facility.id)}
                  className={`text-left p-3.5 border rounded-sm cursor-pointer motion-surface ${
                    active
                      ? 'bg-[#0F2238] border-[#0F2238] text-white'
                      : 'bg-white border-[#DDE4E0] text-[#0F2238] hover:border-[#14452F]'
                  }`}
                >
                  <p
                    className={`font-mono text-[11px] tabular-nums mb-1 ${
                      active ? 'text-[#9DD5B8]' : 'text-[#14452F]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}.
                  </p>
                  <p className="text-xs font-semibold leading-snug">{facility.label}</p>
                  <p
                    className={`text-[11px] mt-1 leading-snug ${
                      active ? 'text-white/75' : 'text-[#5E6E68]'
                    }`}
                  >
                    {facility.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#0F2238] text-white p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#9DD5B8]">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Direct WhatsApp &amp; Phone Desk</span>
              </div>
              <p className="text-2xl font-bold tabular-nums">{SITE.whatsappDisplay}</p>
              <p className="text-sm text-white/75 leading-relaxed">
                Message us with your selected enquiry prefilled, or call directly for quick
                applicability guidance.
              </p>
              <div className="space-y-2.5">
                <a
                  href={buildServiceWhatsAppUrl(activeFacility.defaultService, activeFacility.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-medium bg-[#14452F] text-white rounded-sm hover:bg-[#1B5A3D] motion-surface"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp: {activeFacility.label}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE.telHref}
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-medium border border-white/30 text-white rounded-sm hover:bg-white/10 motion-surface"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Click to Call {SITE.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#DDE4E0] p-6 space-y-5">
              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#0F2238]">Coverage</h2>
                  <p className="text-sm text-[#4A5A54] mt-1">
                    India-wide advisory aligned with CPCB and state SPCB/WBPCB/PCC procedures.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[#EFF3F1]">
                <ShieldCheck className="w-5 h-5 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#0F2238]">
                    Public Access &amp; File Privacy
                  </h2>
                  <p className="text-sm text-[#4A5A54] mt-1">
                    No customer accounts, subscriptions, or login walls. Optional supporting
                    documents are validated on the server and stored privately for enquiry review
                    only.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EFF3F1] text-xs text-[#5E6E68]">
                <p className="font-semibold text-[#0F2238]">{SITE.name}</p>
                <p className="mt-0.5">Powered by {SITE.poweredBy}</p>
                <p className="mt-0.5">{SITE.domain}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <EnquiryForm
              defaultFacility={activeFacility.id}
              defaultService={activeFacility.defaultService}
              sourcePage={`/contact#${activeFacility.id}`}
              heading={activeFacility.title}
              subheading={activeFacility.shortDesc}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
