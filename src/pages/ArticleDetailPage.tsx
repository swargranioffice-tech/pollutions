import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getArticleBySlug, KNOWLEDGE_ARTICLES } from '../data/knowledgeHub';
import { getServiceBySlug } from '../data/services';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from '../components/RouterLink';
import { ButtonLink } from '../components/ui/Button';
import { NotFoundPage } from './NotFoundPage';

export function ArticleDetailPage({ slug }: { slug: string }) {
  const article = getArticleBySlug(slug);
  if (!article) return <NotFoundPage />;

  const relatedService = getServiceBySlug(article.relatedServiceSlug);
  const moreArticles = KNOWLEDGE_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="bg-white">
      <section className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Knowledge Hub', to: '/knowledge-hub' },
              { label: article.category },
            ]}
          />
          <div className="mt-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E6E68] mb-3">
              <span className="font-semibold text-[#14452F]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.updatedLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readingTime}</span>
              <span aria-hidden="true">·</span>
              <span>{article.authorityContext}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2238] tracking-tight leading-tight">
              {article.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#4A5A54] leading-relaxed">
              {article.summary}
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <article className="lg:col-span-8 space-y-10 max-w-[72ch]">
            {/* Key Takeaways */}
            <div className="bg-[#F7F9F8] border border-[#DDE4E0] p-6">
              <h2 className="text-sm font-semibold text-[#0F2238] mb-3">Key Takeaways</h2>
              <ul className="space-y-2 text-sm text-[#4A5A54] leading-relaxed">
                {article.keyTakeaways.map((point) => (
                  <li key={point}>— {point}</li>
                ))}
              </ul>
            </div>

            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-semibold text-[#0F2238]">{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-[15px] text-[#354440] leading-[1.72]">
                    {p}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-2.5 pl-4 border-t border-[#EFF3F1] pt-4 text-[15px] text-[#354440] leading-relaxed list-disc">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="overflow-x-auto border border-[#DDE4E0] my-6">
                    <table className="w-full text-left border-collapse text-sm">
                      <caption className="sr-only">{section.table.caption}</caption>
                      <thead>
                        <tr className="bg-[#0F2238] text-white">
                          {section.table.headers.map((head) => (
                            <th
                              key={head}
                              scope="col"
                              className="py-3 px-4 font-semibold text-xs whitespace-nowrap"
                            >
                              {head}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DDE4E0] bg-white">
                        {section.table.rows.map((row, idx) => (
                          <tr key={idx} className="hover:bg-[#F7F9F8]">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-3 px-4 align-top text-sm leading-relaxed tabular-nums ${
                                  cIdx === 0 ? 'font-semibold text-[#0F2238]' : 'text-[#4A5A54]'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            <div className="pt-6 border-t border-[#DDE4E0] text-xs text-[#5E6E68] leading-relaxed">
              Disclaimer: This public reference guide is intended for general awareness and does
              not constitute formal legal advice. Confirm applicable state notifications, fees,
              and standards with the relevant SPCB/PCC or CPCB authority.
            </div>

            <Link
              to="/knowledge-hub"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:underline underline-offset-4"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Knowledge Hub
            </Link>
          </article>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            {relatedService && (
              <div className="border border-[#DDE4E0] bg-[#0F2238] text-white p-6 space-y-4">
                <p className="text-xs font-medium text-[#9DD5B8]">Need Technical Support?</p>
                <h3 className="text-lg font-semibold leading-snug">{relatedService.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{relatedService.summary}</p>
                <div className="flex flex-col gap-2.5 pt-2">
                  <ButtonLink
                    to="/contact"
                    variant="outlineInverse"
                    size="sm"
                    className="w-full"
                  >
                    Request Consultation
                  </ButtonLink>
                  <Link
                    to={`/services/${relatedService.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#9DD5B8] hover:text-white py-1"
                  >
                    View service details
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}

            <div className="border border-[#DDE4E0] bg-[#F7F9F8] p-6">
              <h3 className="text-sm font-semibold text-[#0F2238] mb-3">More Reference Guides</h3>
              <ul className="divide-y divide-[#DDE4E0]">
                {moreArticles.map((item) => (
                  <li key={item.slug} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      to={`/knowledge-hub/${item.slug}`}
                      className="text-sm font-medium text-[#0F2238] hover:text-[#14452F] leading-snug block motion-surface"
                    >
                      {item.title}
                    </Link>
                    <p className="text-xs text-[#5E6E68] mt-1">{item.category}</p>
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
