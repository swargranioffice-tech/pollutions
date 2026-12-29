import { ArrowRight, Globe, Info } from 'lucide-react';
import { LANGUAGE_REGISTRY, LIVE_LANGUAGES, PLANNED_LANGUAGES } from '../data/languages';
import { EDITORIAL_REVIEW_INFO } from '../data/seoStrategy';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from '../components/RouterLink';

export function LanguagesPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#0F2238] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs
            inverse
            items={[{ label: 'Home', to: '/' }, { label: 'Languages (India)' }]}
          />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-semibold text-[#9DD5B8] mb-2">
              English + 22 Eighth Schedule Indian Languages
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              Multilingual Environmental Portal
            </h1>
            <p className="mt-4 text-base text-white/80 leading-relaxed">
              Scalable Unicode architecture supporting English (authoritative primary language) and
              all 22 scheduled Indian languages. Live reviewed hubs are published in English,
              Bengali (বাংলা), and Hindi (हिन्दी), retaining exact English statutory terms alongside
              translated explanations.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-2.5 text-xs text-[#4A5A54]">
          <Info className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-[#0F2238]">Legal translation safeguard:</strong>{' '}
            Unchecked machine translations of Indian environmental laws are never published. Live
            translations preserve English regulatory terminology (CTE, CTO, EPR, Form V, CPCB, SPCB,
            WBPCB), and the remaining scheduled languages remain clearly marked until human
            compliance review is complete.
          </p>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        {/* Live Reviewed Languages */}
        <div>
          <h2 className="text-2xl font-bold text-[#0F2238] mb-5">
            Live Languages ({LIVE_LANGUAGES.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LIVE_LANGUAGES.map((lang) => {
              const prefix = lang.code === 'en' ? '' : `/${lang.code}`;
              return (
                <div
                  key={lang.code}
                  className="border border-[#14452F] bg-[#F7F9F8] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-mono text-[#14452F] font-semibold">
                        {lang.hreflang}
                      </span>
                      <span className="font-semibold text-[#14452F]">Live</span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#0F2238]">{lang.nativeName}</h3>
                    <p className="text-sm font-medium text-[#4A5A54]">{lang.nameEnglish}</p>
                    <p className="mt-2.5 text-xs text-[#4A5A54] leading-relaxed">{lang.notes}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#DDE4E0] flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold">
                    <Link
                      to={prefix || '/'}
                      className="text-[#14452F] hover:underline underline-offset-4 inline-flex items-center gap-1"
                    >
                      Home <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`${prefix}/services`}
                      className="text-[#0F2238] hover:text-[#14452F] hover:underline underline-offset-4"
                    >
                      Services
                    </Link>
                    <Link
                      to={`${prefix}/contact`}
                      className="text-[#0F2238] hover:text-[#14452F] hover:underline underline-offset-4"
                    >
                      Contact
                    </Link>
                    {lang.code !== 'en' && (
                      <Link
                        to={`${prefix}/faqs`}
                        className="text-[#0F2238] hover:text-[#14452F] hover:underline underline-offset-4"
                      >
                        FAQs
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Full 23-Entry Registry Table (English + 22 Scheduled Languages) */}
        <div className="pt-8 border-t border-[#DDE4E0]">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-[#14452F]" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-[#0F2238]">
              Complete Scheduled Languages Registry ({PLANNED_LANGUAGES.length} Planned + 3 Live)
            </h2>
          </div>
          <div className="overflow-x-auto border border-[#DDE4E0]">
            <table className="w-full text-left text-sm min-w-[700px]">
              <thead className="bg-[#0F2238] text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4 font-semibold">Language</th>
                  <th className="py-3 px-4 font-semibold">Native Script (Unicode)</th>
                  <th className="py-3 px-4 font-semibold">hreflang</th>
                  <th className="py-3 px-4 font-semibold">Script / Direction</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE4E0] bg-white">
                {LANGUAGE_REGISTRY.map((lang) => (
                  <tr key={lang.code} className="hover:bg-[#F7F9F8]">
                    <td className="py-3 px-4 font-semibold text-[#0F2238]">{lang.nameEnglish}</td>
                    <td
                      className="py-3 px-4 text-base text-[#0F2238]"
                      lang={lang.code}
                      dir={lang.dir}
                    >
                      {lang.nativeName}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[#5E6E68]">{lang.hreflang}</td>
                    <td className="py-3 px-4 text-xs text-[#4A5A54]">
                      {lang.script} · {lang.dir.toUpperCase()}
                    </td>
                    <td className="py-3 px-4 text-xs">
                      {lang.status === 'live' ? (
                        <Link
                          to={lang.code === 'en' ? '/' : `/${lang.code}`}
                          className="font-semibold text-[#14452F] hover:underline underline-offset-4"
                        >
                          Live — Open
                        </Link>
                      ) : (
                        <span className="text-[#5E6E68]">Planned (review pending)</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[#5E6E68]">
            Reviewed by: {EDITORIAL_REVIEW_INFO.reviewer} · Last updated:{' '}
            {EDITORIAL_REVIEW_INFO.lastUpdated}.
          </p>
        </div>
      </section>
    </div>
  );
}
