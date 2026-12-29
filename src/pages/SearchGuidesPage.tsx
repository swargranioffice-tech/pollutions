import { ArrowRight, ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import {
  AEO_DIRECT_ANSWERS,
  EDITORIAL_REVIEW_INFO,
  HIGH_INTENT_KEYWORDS,
  REGULATORY_COMPARISON_ROWS,
} from '../data/seoStrategy';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from '../components/RouterLink';

export function SearchGuidesPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#0F2238] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs
            inverse
            items={[
              { label: 'Home', to: '/' },
              { label: 'Knowledge Centre', to: '/knowledge-centre' },
              { label: 'Quick Answers & Regulatory Index' },
            ]}
          />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-semibold text-[#9DD5B8] mb-2">
              Reviewed Reference · Updated {EDITORIAL_REVIEW_INFO.lastUpdated}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              Quick Answers, Definitions &amp; Compliance Index
            </h1>
            <p className="mt-4 text-base text-white/80 leading-relaxed">
              Structured, source-referenced answers for Indian manufacturers, importers, brand
              owners, recyclers, and facility teams—covering consents, EPR, waste rules, testing,
              and treatment plants.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
        {/* Direct Answers & Definition Blocks (AEO) */}
        <div className="space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2238]">
              Direct Answers &amp; Definitions
            </h2>
            <p className="mt-2 text-sm text-[#4A5A54]">
              Concise explanations of common Indian environmental compliance questions, paired with
              eligibility rules, required documents, and official sources.
            </p>
          </div>

          <div className="space-y-6">
            {AEO_DIRECT_ANSWERS.map((block) => (
              <article
                key={block.id}
                id={block.id}
                className="border border-[#DDE4E0] bg-white p-6 sm:p-8 space-y-4"
              >
                <h3 className="text-xl font-semibold text-[#0F2238]">{block.question}</h3>
                <p className="text-sm sm:text-base text-[#0F2238] font-medium leading-relaxed bg-[#F7F9F8] border-l-4 border-[#14452F] px-4 py-3">
                  {block.shortAnswer}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#4A5A54]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#14452F] mb-1">
                      Definition
                    </p>
                    <p className="leading-relaxed">{block.definition}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#14452F] mb-1">
                      Who Is Eligible / Covered
                    </p>
                    <p className="leading-relaxed">{block.eligibility}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-[#EFF3F1]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5E6E68] mb-2">
                    Common Documents Checklist
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#4A5A54]">
                    {block.documents.map((doc) => (
                      <li key={doc} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-3 border-t border-[#EFF3F1] text-xs text-[#5E6E68] flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={block.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#14452F] hover:underline underline-offset-4"
                  >
                    Official Source: {block.sourceLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <span>Last updated: {EDITORIAL_REVIEW_INFO.lastUpdated}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Regulatory Comparison Table */}
        <div className="pt-8 border-t border-[#DDE4E0] space-y-4">
          <h2 className="text-2xl font-bold text-[#0F2238]">
            Indian Environmental Frameworks Comparison
          </h2>
          <div className="overflow-x-auto border border-[#DDE4E0]">
            <table className="w-full text-left text-sm min-w-[700px]">
              <thead className="bg-[#0F2238] text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-4 font-semibold">Framework</th>
                  <th className="py-3.5 px-4 font-semibold">Issuing Authority</th>
                  <th className="py-3.5 px-4 font-semibold">Portal</th>
                  <th className="py-3.5 px-4 font-semibold">Legal Status</th>
                  <th className="py-3.5 px-4 font-semibold">Primary Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDE4E0] bg-white">
                {REGULATORY_COMPARISON_ROWS.map((row) => (
                  <tr key={row.framework} className="hover:bg-[#F7F9F8]">
                    <td className="py-3 px-4 font-semibold text-[#0F2238]">{row.framework}</td>
                    <td className="py-3 px-4 text-[#4A5A54]">{row.authority}</td>
                    <td className="py-3 px-4 font-mono text-xs text-[#14452F]">{row.portal}</td>
                    <td className="py-3 px-4 text-xs text-[#4A5A54]">{row.status}</td>
                    <td className="py-3 px-4 text-xs text-[#4A5A54]">{row.keyOutput}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* High-Intent Keyword & Topic Index (18 Target Terms) */}
        <div className="pt-8 border-t border-[#DDE4E0] space-y-4">
          <h2 className="text-2xl font-bold text-[#0F2238]">
            Topic Directory by Search Intent ({HIGH_INTENT_KEYWORDS.length} Key Queries)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {HIGH_INTENT_KEYWORDS.map((entry) => (
              <Link
                key={entry.keyword}
                to={entry.targetPath}
                className="group border border-[#DDE4E0] bg-[#F7F9F8] p-4 hover:border-[#14452F] flex flex-col justify-between motion-surface"
              >
                <div>
                  <p className="text-[11px] font-semibold text-[#14452F] mb-1">{entry.intent}</p>
                  <h3 className="text-sm font-semibold text-[#0F2238] group-hover:text-[#14452F]">
                    {entry.keyword}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#4A5A54] leading-relaxed">
                    {entry.directAnswer}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#14452F]">
                  Open guide <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Editorial Review & Entity Transparency Box (GEO) */}
        <div className="bg-[#F7F9F8] border border-[#DDE4E0] p-6 space-y-3">
          <div className="flex items-start gap-2.5">
            <Info className="w-5 h-5 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5 text-xs text-[#4A5A54] leading-relaxed">
              <p className="font-semibold text-[#0F2238]">Editorial Review &amp; Entity Identity</p>
              <p>
                <strong>Published by:</strong> {EDITORIAL_REVIEW_INFO.organization} ·{' '}
                <strong>Author:</strong> {EDITORIAL_REVIEW_INFO.author} ·{' '}
                <strong>Reviewer:</strong> {EDITORIAL_REVIEW_INFO.reviewer} ·{' '}
                <strong>Last Updated:</strong> {EDITORIAL_REVIEW_INFO.lastUpdated}
              </p>
              <p>{EDITORIAL_REVIEW_INFO.note}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
