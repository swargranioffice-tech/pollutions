import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Info } from 'lucide-react';
import { CPCB_INFO, STATE_BOARDS, UT_COMMITTEES } from '../data/boardsDirectory';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from '../components/RouterLink';
import { EnquiryForm } from '../components/EnquiryForm';

export function CpcbDetailPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#0F2238] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <Breadcrumbs
            inverse
            items={[
              { label: 'Home', to: '/' },
              { label: 'Board Directory', to: '/cpcb-spcb-wbpcb' },
              { label: 'CPCB' },
            ]}
          />
          <div className="mt-4 max-w-4xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-white/75 mb-3">
              <span className="font-mono font-semibold text-white">National Authority</span>
              <span aria-hidden="true">·</span>
              <span>MoEFCC Statutory Body</span>
              <span aria-hidden="true">·</span>
              <span>Last verified: {CPCB_INFO.lastVerified}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              {CPCB_INFO.fullName} ({CPCB_INFO.acronym})
            </h1>
            <p className="mt-4 text-base text-white/80 leading-relaxed max-w-[72ch]">
              {CPCB_INFO.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CPCB_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14452F] hover:bg-[#19563B] text-white text-sm font-semibold rounded-sm motion-surface"
              >
                Visit {CPCB_INFO.websiteLabel}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://epr.cpcb.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-sm motion-surface"
              >
                Unified Common EPR Portal
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Disclaimer */}
      <div className="border-b border-[#DDE4E0] bg-[#F7F9F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-start gap-2.5 text-xs text-[#4A5A54]">
          <Info className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            CPCB is India’s national standard-setting and EPR portal authority—it does not issue
            routine factory CTE/CTO consents inside states or UTs. Pollution Consultants is an
            independent consultancy and does not guarantee regulatory approvals. Verify live portal
            notices on <span className="font-semibold text-[#0F2238]">cpcb.gov.in</span>.
          </p>
        </div>
      </div>

      {/* Main Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Primary Column */}
          <div className="lg:col-span-8 space-y-12">
            {/* Statutory Basis & Functions */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-[#0F2238]">Statutory Basis &amp; Functions</h2>
              <p className="text-[15px] text-[#354440] leading-[1.72]">{CPCB_INFO.statutoryBasis}</p>
              <ul className="space-y-2.5 pt-2">
                {CPCB_INFO.functions.map((fn) => (
                  <li key={fn} className="flex items-start gap-3 text-sm text-[#354440]">
                    <Check className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{fn}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Regulatory Responsibilities */}
            <section className="pt-8 border-t border-[#DDE4E0] space-y-5">
              <h2 className="text-2xl font-bold text-[#0F2238]">Regulatory Responsibilities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {CPCB_INFO.regulatoryResponsibilities.map((item) => (
                  <div key={item.title} className="border border-[#DDE4E0] bg-[#F7F9F8] p-5">
                    <h3 className="text-base font-semibold text-[#0F2238]">{item.title}</h3>
                    <p className="mt-2 text-sm text-[#4A5A54] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Official Portals & EPR Portals Table */}
            <section className="pt-8 border-t border-[#DDE4E0] space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-[#0F2238]">
                  Official CPCB &amp; EPR Portals
                </h2>
                <p className="mt-1.5 text-sm text-[#4A5A54]">
                  Always verify active SSO migration notices before filing on legacy sub-domains.
                </p>
              </div>
              <div className="overflow-x-auto border border-[#DDE4E0]">
                <table className="w-full text-left text-sm min-w-[680px]">
                  <thead className="bg-[#0F2238] text-white text-xs uppercase tracking-wider">
                    <tr>
                      <th className="py-3.5 px-4 font-semibold">Portal</th>
                      <th className="py-3.5 px-4 font-semibold">Category</th>
                      <th className="py-3.5 px-4 font-semibold">Status</th>
                      <th className="py-3.5 px-4 font-semibold">Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDE4E0] bg-white">
                    {CPCB_INFO.officialPortals.map((portal) => (
                      <tr key={portal.url} className="hover:bg-[#F7F9F8] motion-surface">
                        <td className="py-3.5 px-4 font-semibold text-[#0F2238]">
                          <a
                            href={portal.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#14452F] hover:underline underline-offset-4 inline-flex items-center gap-1"
                          >
                            {portal.name}
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        </td>
                        <td className="py-3.5 px-4 text-[#354440] whitespace-nowrap">
                          {portal.category}
                        </td>
                        <td className="py-3.5 px-4 text-[#0F2238] font-medium whitespace-nowrap">
                          {portal.status}
                        </td>
                        <td className="py-3.5 px-4 text-[#4A5A54] leading-relaxed">
                          {portal.purpose}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Authority Distinction Matrix */}
            <section className="pt-8 border-t border-[#DDE4E0] space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-[#0F2238]">
                  Who Issues What? CPCB vs SPCB/PCC vs MoEFCC
                </h2>
                <p className="mt-1.5 text-sm text-[#4A5A54]">
                  Clear separation of issuing authorities prevents filing applications on the wrong
                  portal.
                </p>
              </div>
              <div className="divide-y divide-[#DDE4E0] border border-[#DDE4E0]">
                {CPCB_INFO.authorityDistinction.map((row) => (
                  <div key={row.domain} className="p-5 bg-white grid grid-cols-1 md:grid-cols-12 gap-3">
                    <div className="md:col-span-4 font-semibold text-sm text-[#0F2238]">
                      {row.domain}
                    </div>
                    <div className="md:col-span-3 text-sm font-medium text-[#14452F]">
                      {row.primaryAuthority}
                    </div>
                    <div className="md:col-span-5 text-sm text-[#4A5A54] leading-relaxed">
                      {row.note}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Guidelines & Procedures */}
            <section className="pt-8 border-t border-[#DDE4E0] grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-bold text-[#0F2238] mb-4">Key National Guidelines</h2>
                <ul className="space-y-3.5">
                  {CPCB_INFO.keyGuidelines.map((g) => (
                    <li key={g.title} className="border-b border-[#EFF3F1] pb-3 last:border-b-0">
                      <p className="text-sm font-semibold text-[#0F2238]">{g.title}</p>
                      <p className="text-xs text-[#5E6E68] mt-1">{g.reference}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#0F2238] mb-4">
                  General Compliance Procedures
                </h2>
                <ol className="space-y-4">
                  {CPCB_INFO.complianceProcedures.map((proc, idx) => (
                    <li key={proc.step} className="flex items-start gap-3">
                      <span className="font-mono text-xs tabular-nums font-semibold text-[#14452F] mt-0.5 shrink-0">
                        0{idx + 1}.
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#0F2238]">{proc.step}</p>
                        <p className="text-xs text-[#4A5A54] leading-relaxed mt-1">{proc.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* FAQs */}
            <section className="pt-8 border-t border-[#DDE4E0] space-y-4">
              <h2 className="text-2xl font-bold text-[#0F2238]">Frequently Asked Questions</h2>
              <div className="divide-y divide-[#DDE4E0] border-t border-b border-[#DDE4E0]">
                {CPCB_INFO.faqs.map((faq) => (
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

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/cpcb-spcb-wbpcb"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:underline underline-offset-4"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to National &amp; State Board Directory
              </Link>
              <Link
                to="/cpcb-spcb-wbpcb/west-bengal"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:underline underline-offset-4"
              >
                Detailed WBPCB &amp; Silpa Sathi Guide
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <EnquiryForm
              compact
              defaultService="EPR Compliance & Registration"
              sourcePage="/cpcb-spcb-wbpcb/cpcb"
              heading="CPCB / EPR Portal Enquiry"
              subheading="Need clarity on CPCB EPR modules or authority mapping?"
            />

            <div className="border border-[#DDE4E0] bg-[#F7F9F8] p-5 space-y-4">
              <h3 className="text-sm font-semibold text-[#0F2238]">
                State &amp; UT Directory ({STATE_BOARDS.length} States · {UT_COMMITTEES.length} UTs)
              </h3>
              <ul className="space-y-1.5 text-xs">
                {['west-bengal', 'maharashtra', 'gujarat', 'delhi', 'karnataka', 'tamil-nadu', 'telangana', 'uttar-pradesh'].map((slug) => {
                  const found = [...STATE_BOARDS, ...UT_COMMITTEES].find((b) => b.slug === slug);
                  if (!found) return null;
                  return (
                    <li key={slug}>
                      <Link
                        to={`/cpcb-spcb-wbpcb/${found.slug}`}
                        className="text-[#14452F] font-medium hover:underline underline-offset-4 flex items-center justify-between py-1"
                      >
                        <span>
                          {found.acronym} — {found.jurisdiction.replace(/^(State|Union Territory|National Capital Territory) of /, '')}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                to="/cpcb-spcb-wbpcb"
                className="block pt-2 border-t border-[#DDE4E0] text-xs font-semibold text-[#0F2238] hover:text-[#14452F]"
              >
                View all 36 State &amp; UT boards →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
