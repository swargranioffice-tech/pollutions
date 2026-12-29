import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import {
  getAudienceTrackBySlug,
  getKnowledgeTopicBySlug,
  KNOWLEDGE_TOPICS,
} from '../data/knowledgeCentre';
import { getEcosystemPlatformsByTags, inferEcosystemTags } from '../data/ecosystemData';
import { EcosystemCrossLinks } from '../components/EcosystemPlatformStrip';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from '../components/RouterLink';
import { ButtonLink } from '../components/ui/Button';
import { NotFoundPage } from './NotFoundPage';

export function KnowledgeTopicPage({ slug }: { slug: string }) {
  const topic = getKnowledgeTopicBySlug(slug);
  if (!topic) return <NotFoundPage />;

  const currentIndex = KNOWLEDGE_TOPICS.findIndex((t) => t.slug === topic.slug);
  const prevTopic = currentIndex > 0 ? KNOWLEDGE_TOPICS[currentIndex - 1] : undefined;
  const nextTopic =
    currentIndex >= 0 && currentIndex < KNOWLEDGE_TOPICS.length - 1
      ? KNOWLEDGE_TOPICS[currentIndex + 1]
      : undefined;

  const audienceTracks = topic.audiences
    .map((a) => getAudienceTrackBySlug(a))
    .filter((a): a is NonNullable<typeof a> => a !== undefined);

  const tocItems = [
    { id: 'simple-explanation', label: 'Simple Explanation' },
    { id: 'legal-background', label: 'Legal Background' },
    { id: 'who-is-affected', label: 'Who Is Affected' },
    { id: 'applicability', label: 'Applicability' },
    { id: 'authority', label: 'Regulatory Authority' },
    { id: 'documents', label: 'Documents' },
    { id: 'procedures', label: 'Procedures' },
    { id: 'common-issues', label: 'Common Compliance Issues' },
    { id: 'faqs', label: 'FAQs' },
    { id: 'official-references', label: 'Official References' },
  ];

  return (
    <div className="bg-white">
      {/* Topic Header */}
      <section className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Knowledge Centre', to: '/knowledge-centre' },
              { label: topic.shortTitle },
            ]}
          />
          <div className="mt-4 max-w-4xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5E6E68] mb-3">
              <span className="font-mono text-[#14452F] font-semibold">Topic {topic.number}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#14452F]">{topic.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#0F2238]">{topic.ruleStatus}</span>
              <span aria-hidden="true">·</span>
              <span>Last verified: {topic.lastVerified}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0F2238] tracking-tight leading-tight">
              {topic.title}
            </h1>
            <p className="mt-3 text-sm text-[#4A5A54] leading-relaxed">{topic.statusNote}</p>
          </div>
        </div>
      </section>

      {/* Educational Disclaimer */}
      <div className="border-b border-[#DDE4E0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-start gap-2.5 text-xs text-[#4A5A54]">
          <Info className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            Educational information only—not formal legal advice. Always verify current rule text,
            amendments, portal deadlines, and state-specific requirements from official CPCB,
            MoEFCC, or SPCB/PCC notifications before taking compliance decisions.
          </p>
        </div>
      </div>

      {/* Main Content + Sticky Table of Contents */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Desktop Sticky TOC */}
          <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24 space-y-6">
            <nav aria-label="On this page" className="border border-[#DDE4E0] bg-[#F7F9F8] p-5">
              <p className="text-xs font-semibold text-[#0F2238] mb-3">On This Page</p>
              <ul className="space-y-2 text-xs">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-[#4A5A54] hover:text-[#14452F] hover:underline underline-offset-4 block py-0.5"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {audienceTracks.length > 0 && (
              <div className="border border-[#DDE4E0] p-5">
                <p className="text-xs font-semibold text-[#0F2238] mb-2.5">Relevant For</p>
                <div className="flex flex-col gap-1.5 text-xs">
                  {audienceTracks.map((aud) => (
                    <Link
                      key={aud.slug}
                      to={`/knowledge-centre/for/${aud.slug}`}
                      className="text-[#14452F] font-medium hover:underline underline-offset-4"
                    >
                      {aud.label} Guide →
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Article Body */}
          <article className="lg:col-span-9 space-y-10 max-w-[76ch]">
            {/* Rule Status & Amendment Clarity Box */}
            <div className="border border-[#DDE4E0] bg-[#F7F9F8] p-6 space-y-3 text-sm">
              <h2 className="text-sm font-semibold text-[#0F2238]">
                Rule Status &amp; Legislative Distinction
              </h2>
              <dl className="space-y-2.5 text-[#354440] leading-relaxed">
                <div>
                  <dt className="inline font-semibold text-[#0F2238]">Current Status: </dt>
                  <dd className="inline">{topic.statusHistory.current}</dd>
                </div>
                {topic.statusHistory.amendments && (
                  <div>
                    <dt className="inline font-semibold text-[#0F2238]">Amendments: </dt>
                    <dd className="inline">{topic.statusHistory.amendments}</dd>
                  </div>
                )}
                {topic.statusHistory.draftOrPending && (
                  <div>
                    <dt className="inline font-semibold text-[#0F2238]">Draft / Pending Updates: </dt>
                    <dd className="inline">{topic.statusHistory.draftOrPending}</dd>
                  </div>
                )}
                {topic.statusHistory.superseded && (
                  <div>
                    <dt className="inline font-semibold text-[#0F2238]">Superseded Rules: </dt>
                    <dd className="inline">{topic.statusHistory.superseded}</dd>
                  </div>
                )}
              </dl>
            </div>

            <section id="simple-explanation" className="scroll-mt-24 space-y-3">
              <h2 className="text-2xl font-semibold text-[#0F2238]">Simple Explanation</h2>
              <p className="text-[15px] text-[#354440] leading-[1.75]">
                {topic.simpleExplanation}
              </p>
            </section>

            <section id="legal-background" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#EFF3F1]">
              <h2 className="text-2xl font-semibold text-[#0F2238]">Legal Background</h2>
              <p className="text-[15px] text-[#354440] leading-[1.75]">
                {topic.legalBackground}
              </p>
            </section>

            <section id="who-is-affected" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#EFF3F1]">
              <h2 className="text-2xl font-semibold text-[#0F2238]">Who Is Affected</h2>
              <ul className="space-y-2 text-[15px] text-[#354440] leading-relaxed list-disc pl-5">
                {topic.whoIsAffected.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="applicability" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#EFF3F1]">
              <h2 className="text-2xl font-semibold text-[#0F2238]">Applicability</h2>
              <p className="text-[15px] text-[#354440] leading-[1.75]">{topic.applicability}</p>
            </section>

            <section id="authority" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#EFF3F1]">
              <h2 className="text-2xl font-semibold text-[#0F2238]">Regulatory Authority</h2>
              <p className="text-[15px] text-[#354440] leading-[1.75]">
                {topic.regulatoryAuthority}
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#EFF3F1]">
              <section id="documents" className="scroll-mt-24 space-y-3">
                <h2 className="text-xl font-semibold text-[#0F2238]">Typical Documents</h2>
                <ul className="space-y-2 text-sm text-[#354440] leading-relaxed">
                  {topic.documents.map((doc) => (
                    <li key={doc}>— {doc}</li>
                  ))}
                </ul>
              </section>

              <section id="procedures" className="scroll-mt-24 space-y-3">
                <h2 className="text-xl font-semibold text-[#0F2238]">General Procedures</h2>
                <ol className="space-y-2 text-sm text-[#354440] leading-relaxed list-decimal pl-5">
                  {topic.procedures.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </section>
            </div>

            <section id="common-issues" className="scroll-mt-24 space-y-3 pt-6 border-t border-[#EFF3F1]">
              <h2 className="text-2xl font-semibold text-[#0F2238]">Common Compliance Issues</h2>
              <ul className="space-y-2 text-[15px] text-[#354440] leading-relaxed list-disc pl-5">
                {topic.commonComplianceIssues.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ul>
            </section>

            {/* FAQs */}
            <section id="faqs" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#EFF3F1]">
              <h2 className="text-2xl font-semibold text-[#0F2238]">Frequently Asked Questions</h2>
              <div className="divide-y divide-[#DDE4E0] border-t border-b border-[#DDE4E0]">
                {topic.faqs.map((faq) => (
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

            {/* Related Services */}
            <section className="space-y-4 pt-6 border-t border-[#EFF3F1]">
              <h2 className="text-xl font-semibold text-[#0F2238]">Related Consultancy Services</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {topic.relatedServices.map((svc) => (
                  <Link
                    key={`${svc.pillarId}-${svc.slug}`}
                    to={`/${svc.pillarId}/${svc.slug}`}
                    className="border border-[#DDE4E0] p-4 hover:border-[#14452F] flex items-center justify-between gap-2 motion-surface"
                  >
                    <span className="text-sm font-semibold text-[#0F2238]">{svc.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#14452F] shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>

            {/* Phase 7: Connected Specialist Ecosystem Platforms (private platforms, distinct from official govt refs) */}
            <EcosystemCrossLinks
              platforms={getEcosystemPlatformsByTags(
                inferEcosystemTags(`${topic.slug} ${topic.title} ${topic.category}`),
                4
              )}
              intro="These connected private specialist platforms support operational execution related to this topic. Official statutory portals are listed separately below."
            />

            {/* Official Government References */}
            <section id="official-references" className="scroll-mt-24 space-y-4 pt-6 border-t border-[#EFF3F1]">
              <h2 className="text-xl font-semibold text-[#0F2238]">
                Official Government References
              </h2>
              <ul className="divide-y divide-[#DDE4E0] border border-[#DDE4E0] bg-[#F7F9F8]">
                {topic.officialReferences.map((ref) => (
                  <li key={ref.name} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[#14452F] hover:underline underline-offset-4 inline-flex items-center gap-1"
                      >
                        {ref.name}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <p className="text-xs text-[#5E6E68] mt-0.5">{ref.note}</p>
                    </div>
                    <span className="text-[11px] font-mono text-[#5E6E68]">{new URL(ref.url).hostname}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#5E6E68]">
                Last verified date: <strong className="text-[#0F2238]">{topic.lastVerified}</strong>.
                Confirm live amendments directly on the official portals above.
              </p>
            </section>

            {/* Consultation Callout */}
            <div className="bg-[#0F2238] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <h2 className="text-lg font-semibold">Need help applying this rule to your site?</h2>
                <p className="text-sm text-white/75 mt-1">
                  Submit a direct consultation enquiry without signup or login.
                </p>
              </div>
              <ButtonLink to="/contact" variant="outlineInverse" size="md">
                Contact Us
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            {/* Prev / Next Navigation */}
            <div className="pt-8 border-t border-[#DDE4E0] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              {prevTopic ? (
                <Link
                  to={`/knowledge-centre/${prevTopic.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#0F2238] hover:text-[#14452F]"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="text-xs text-[#5E6E68] block">Previous</span>
                    {prevTopic.shortTitle}
                  </span>
                </Link>
              ) : (
                <Link
                  to="/knowledge-centre"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#14452F]"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  All 25 Topics
                </Link>
              )}

              {nextTopic && (
                <Link
                  to={`/knowledge-centre/${nextTopic.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#0F2238] hover:text-[#14452F] sm:text-right sm:ml-auto"
                >
                  <span>
                    <span className="text-xs text-[#5E6E68] block">Next</span>
                    {nextTopic.shortTitle}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              )}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
