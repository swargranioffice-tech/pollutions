import { ArrowLeft, ArrowRight, Check, Info } from 'lucide-react';
import {
  getAudienceTrackBySlug,
  getKnowledgeTopicBySlug,
  KNOWLEDGE_AUDIENCES,
} from '../data/knowledgeCentre';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from '../components/RouterLink';
import { ButtonLink } from '../components/ui/Button';
import { NotFoundPage } from './NotFoundPage';

export function AudienceTrackPage({ audienceSlug }: { audienceSlug: string }) {
  const track = getAudienceTrackBySlug(audienceSlug);
  if (!track) return <NotFoundPage />;

  const topics = track.recommendedTopicSlugs
    .map((s) => getKnowledgeTopicBySlug(s))
    .filter((t): t is NonNullable<typeof t> => t !== undefined);

  return (
    <div className="bg-white">
      <section className="bg-[#0F2238] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs
            inverse
            items={[
              { label: 'Home', to: '/' },
              { label: 'Knowledge Centre', to: '/knowledge-centre' },
              { label: track.label },
            ]}
          />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-semibold text-[#9DD5B8] mb-2">
              Tailored Reading Track · {track.label}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              {track.title}
            </h1>
            <p className="mt-4 text-base text-white/80 leading-relaxed">{track.summary}</p>
          </div>
        </div>
      </section>

      {/* Audience Switcher */}
      <div className="border-b border-[#DDE4E0] bg-[#F7F9F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap gap-1.5">
          {KNOWLEDGE_AUDIENCES.map((aud) => {
            const active = aud.slug === track.slug;
            return (
              <Link
                key={aud.slug}
                to={`/knowledge-centre/for/${aud.slug}`}
                className={`px-3 py-1.5 text-xs font-semibold rounded-sm whitespace-nowrap motion-surface ${
                  active
                    ? 'bg-[#14452F] text-white'
                    : 'bg-white text-[#4A5A54] border border-[#DDE4E0] hover:border-[#0F2238]'
                }`}
              >
                {aud.label}
              </Link>
            );
          })}
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        <div className="flex items-start gap-2.5 text-xs text-[#4A5A54] bg-[#F7F9F8] border border-[#DDE4E0] p-4">
          <Info className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            Educational information only—confirm current Gazette notifications, consent fees, and
            state-specific circulars directly with the applicable CPCB/SPCB/PCC authority.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-[#DDE4E0] p-6 space-y-4">
            <h2 className="text-xl font-semibold text-[#0F2238]">Key Regulatory Focus</h2>
            <ul className="space-y-2.5">
              {track.keyFocus.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#4A5A54]">
                  <Check className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#DDE4E0] bg-[#F7F9F8] p-6 space-y-4">
            <h2 className="text-xl font-semibold text-[#0F2238]">First Steps &amp; Checklist</h2>
            <ol className="space-y-2.5 text-sm text-[#4A5A54] list-decimal pl-5 leading-relaxed">
              {track.priorityActions.map((act) => (
                <li key={act}>{act}</li>
              ))}
            </ol>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-[#0F2238] mb-6">
            Recommended Reading Sequence ({topics.length} Topics)
          </h2>
          <div className="divide-y divide-[#DDE4E0] border-t border-b border-[#DDE4E0]">
            {topics.map((topic, idx) => (
              <Link
                key={topic.slug}
                to={`/knowledge-centre/${topic.slug}`}
                className="group py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-[#F7F9F8] px-3 -mx-3 motion-surface"
              >
                <div className="flex gap-4 max-w-3xl">
                  <span className="font-mono text-sm tabular-nums text-[#14452F] pt-0.5 shrink-0">
                    0{idx + 1}.
                  </span>
                  <div>
                    <p className="text-xs text-[#5E6E68] mb-1">
                      {topic.category} · {topic.ruleStatus}
                    </p>
                    <h3 className="text-lg font-semibold text-[#0F2238] group-hover:text-[#14452F] motion-surface">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#4A5A54] leading-relaxed">
                      {topic.simpleExplanation}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#14452F] shrink-0 sm:pt-4">
                  Read guide
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-[#DDE4E0] pt-10">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="text-xl font-semibold text-[#0F2238]">Related Consultancy Services</h2>
            <div className="flex flex-wrap gap-3">
              {track.recommendedServices.map((svc) => (
                <Link
                  key={`${svc.pillarId}-${svc.slug}`}
                  to={`/${svc.pillarId}/${svc.slug}`}
                  className="border border-[#C8D3CD] px-4 py-2 text-sm font-medium text-[#0F2238] hover:border-[#14452F] hover:text-[#14452F] motion-surface"
                >
                  {svc.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <ButtonLink to="/contact" variant="primary" size="md">
              Request Tailored Advice
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>

        <Link
          to="/knowledge-centre"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:underline underline-offset-4"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Knowledge Centre
        </Link>
      </section>
    </div>
  );
}
