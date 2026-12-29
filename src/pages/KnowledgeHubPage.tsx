import { useState } from 'react';
import { ArrowRight, Info, Search } from 'lucide-react';
import { KNOWLEDGE_ARTICLES } from '../data/knowledgeHub';
import {
  KNOWLEDGE_AUDIENCES,
  KNOWLEDGE_TOPIC_CATEGORIES,
  KNOWLEDGE_TOPICS,
  LAST_VERIFIED_LABEL,
  type KnowledgeTopicCategory,
  type RuleStatus,
} from '../data/knowledgeCentre';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from '../components/RouterLink';

const STATUS_OPTIONS: Array<'All' | RuleStatus> = [
  'All',
  'Act (In Force)',
  'Current Rule',
  'Amended Framework',
  'Standards & Norms',
  'Procedural Framework',
];

export function KnowledgeHubPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | KnowledgeTopicCategory>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | RuleStatus>('All');

  const normalizedQuery = query.trim().toLowerCase();
  const filteredTopics = KNOWLEDGE_TOPICS.filter((topic) => {
    const matchesCat = category === 'All' || topic.category === category;
    const matchesStatus = statusFilter === 'All' || topic.ruleStatus === statusFilter;
    if (!matchesCat || !matchesStatus) return false;
    if (!normalizedQuery) return true;
    return (
      topic.title.toLowerCase().includes(normalizedQuery) ||
      topic.simpleExplanation.toLowerCase().includes(normalizedQuery) ||
      topic.regulatoryAuthority.toLowerCase().includes(normalizedQuery) ||
      topic.category.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div className="bg-white">
      {/* Header Band */}
      <section className="bg-[#0F2238] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <Breadcrumbs
            inverse
            items={[{ label: 'Home', to: '/' }, { label: 'Knowledge Centre' }]}
          />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-semibold text-[#9DD5B8] mb-2">
              Open Public Resource · 25 Comprehensive Topics · Last reviewed: {LAST_VERIFIED_LABEL}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              India’s Environmental Information Knowledge Centre
            </h1>
            <p className="mt-4 text-base text-white/80 leading-relaxed">
              Structured, plain-language regulatory reference covering Indian environmental Acts,
              CTE/CTO consents, EIA/EC procedures, Waste &amp; EPR rules, groundwater, air/water/noise
              standards, annual returns, and monitoring—freely accessible without login.
            </p>
          </div>
        </div>
      </section>

      {/* Educational Disclaimer */}
      <section className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-3 text-xs sm:text-sm text-[#354440]">
          <Info className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="text-[#0F2238]">Educational Information Disclaimer:</strong>{' '}
            Content in this Knowledge Centre is compiled for public awareness using authoritative
            Indian government sources (MoEFCC, CPCB, SPCBs, official portals, and India Code). It
            is not legal advice. Always verify current notifications, fees, and portal deadlines
            with the relevant authority before filing.
          </p>
        </div>
      </section>

      {/* 8 Audience Learning Tracks */}
      <section className="border-b border-[#DDE4E0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-6">
            <p className="text-xs font-semibold text-[#14452F] mb-1">Guided Reading Paths</p>
            <h2 className="text-2xl font-semibold text-[#0F2238]">
              Browse by Role or Industry Perspective
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {KNOWLEDGE_AUDIENCES.map((aud) => (
              <Link
                key={aud.slug}
                to={`/knowledge-centre/for/${aud.slug}`}
                className="group border border-[#DDE4E0] bg-[#F7F9F8] p-4 hover:border-[#14452F] hover:bg-white flex flex-col justify-between motion-surface"
              >
                <div>
                  <h3 className="text-base font-semibold text-[#0F2238] group-hover:text-[#14452F] motion-surface">
                    {aud.label}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#4A5A54] leading-relaxed line-clamp-2">
                    {aud.summary}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#14452F]">
                  {aud.recommendedTopicSlugs.length} key topics
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All 25 Topics Searchable & Filterable Index */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#14452F] mb-1">Complete Reference Index</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2238]">
              All 25 Environmental &amp; Regulatory Subjects
            </h2>
          </div>
          <p className="text-xs text-[#5E6E68] tabular-nums">
            Showing {filteredTopics.length} of {KNOWLEDGE_TOPICS.length} topics
          </p>
        </div>

        {/* Search & Filters */}
        <div className="space-y-4 pb-6 mb-8 border-b border-[#DDE4E0]">
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#5E6E68] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search EPA, CTE, CTO, Hazardous Waste, EPR, Groundwater, Form V..."
                aria-label="Search all 25 regulatory topics"
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-[#C8D3CD] rounded-sm bg-white text-[#0F2238] placeholder:text-[#7D8C86]"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | RuleStatus)}
              aria-label="Filter by rule status"
              className="px-3.5 py-2.5 text-sm border border-[#C8D3CD] rounded-sm bg-white text-[#0F2238] lg:w-56"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'All' ? 'All Rule Statuses' : opt}
                </option>
              ))}
            </select>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter regulatory topics by category"
          >
            {(['All', ...KNOWLEDGE_TOPIC_CATEGORIES] as const).map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm whitespace-nowrap cursor-pointer motion-surface ${
                    active
                      ? 'bg-[#14452F] text-white'
                      : 'bg-white text-[#4A5A54] border border-[#DDE4E0] hover:border-[#0F2238]'
                  }`}
                >
                  {cat === 'All' ? 'All Categories' : cat}
                </button>
              );
            })}
          </div>
        </div>

        {filteredTopics.length === 0 ? (
          <div className="py-16 text-center border border-[#DDE4E0] bg-[#F7F9F8]">
            <p className="text-base font-medium text-[#0F2238]">
              No regulatory topics matched your current filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setStatusFilter('All');
              }}
              className="mt-3 text-sm font-semibold text-[#14452F] hover:underline underline-offset-4 cursor-pointer"
            >
              Reset search and filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#DDE4E0] border-t border-b border-[#DDE4E0]">
            {filteredTopics.map((topic) => (
              <Link
                key={topic.slug}
                to={`/knowledge-centre/${topic.slug}`}
                className="group py-5 px-3 -mx-3 flex flex-col md:flex-row md:items-start justify-between gap-4 hover:bg-[#F7F9F8] motion-surface"
              >
                <div className="flex gap-4 max-w-3xl">
                  <span className="font-mono text-sm tabular-nums text-[#14452F] pt-0.5 shrink-0">
                    {topic.number}.
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5E6E68] mb-1">
                      <span className="font-medium text-[#14452F]">{topic.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{topic.ruleStatus}</span>
                      <span aria-hidden="true">·</span>
                      <span>Reviewed {topic.lastVerified}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#0F2238] group-hover:text-[#14452F] motion-surface">
                      {topic.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4A5A54] leading-relaxed">
                      {topic.simpleExplanation}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#14452F] shrink-0 md:pt-5">
                  Read full guide
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        )}

        {/* Phase 1 Quick Reference Briefs (preserved) */}
        <div className="mt-16 pt-12 border-t border-[#DDE4E0]">
          <h2 className="text-xl font-semibold text-[#0F2238] mb-2">Quick Reference Briefs</h2>
          <p className="text-sm text-[#4A5A54] mb-6">
            Concise comparison articles and tables covering common industrial compliance questions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {KNOWLEDGE_ARTICLES.map((article) => (
              <Link
                key={article.slug}
                to={`/knowledge-hub/${article.slug}`}
                className="group border border-[#DDE4E0] bg-white p-5 flex flex-col justify-between hover:border-[#14452F] motion-surface"
              >
                <div>
                  <p className="text-xs text-[#5E6E68] mb-2">
                    {article.category} · {article.readingTime}
                  </p>
                  <h3 className="text-base font-semibold text-[#0F2238] group-hover:text-[#14452F] leading-snug motion-surface">
                    {article.title}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#14452F]">
                  Open brief
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
