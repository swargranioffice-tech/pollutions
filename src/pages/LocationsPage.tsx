import { useMemo, useState } from 'react';
import { ArrowRight, MapPin, Search, X } from 'lucide-react';
import {
  ALL_GEO_NODES,
  GEO_LAST_VERIFIED,
  GEO_LEVEL_LABELS,
  getIndexableLocationServices,
  type GeoLevel,
} from '../data/geoEngine';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from '../components/RouterLink';

type LevelFilter = 'all' | 'state-ut' | 'district' | 'city' | 'industrial-area' | 'locality';

const WB_FEATURED_SLUGS = [
  { slug: 'kolkata', label: 'Kolkata' },
  { slug: 'howrah', label: 'Howrah' },
  { slug: 'dankuni', label: 'Dankuni' },
  { slug: 'sankrail', label: 'Sankrail' },
  { slug: 'dhulagarh', label: 'Dhulagarh' },
  { slug: 'uluberia', label: 'Uluberia' },
  { slug: 'haldia', label: 'Haldia' },
  { slug: 'durgapur', label: 'Durgapur' },
  { slug: 'asansol', label: 'Asansol' },
  { slug: 'kalyani', label: 'Kalyani' },
  { slug: 'siliguri', label: 'Siliguri' },
  { slug: 'salt-lake', label: 'Salt Lake' },
  { slug: 'new-town', label: 'New Town' },
];

export function LocationsPage() {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');

  const curatedServices = useMemo(() => getIndexableLocationServices(), []);

  const counts = useMemo(() => {
    const byLevel: Record<GeoLevel, number> = {
      state: 0,
      ut: 0,
      district: 0,
      city: 0,
      'industrial-area': 0,
      locality: 0,
    };
    for (const node of ALL_GEO_NODES) {
      byLevel[node.level] += 1;
    }
    return {
      all: ALL_GEO_NODES.length,
      stateUt: byLevel.state + byLevel.ut,
      district: byLevel.district,
      city: byLevel.city,
      industrialArea: byLevel['industrial-area'],
      locality: byLevel.locality,
    };
  }, []);

  const filterTabs: { id: LevelFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Locations', count: counts.all },
    { id: 'state-ut', label: 'States & UTs', count: counts.stateUt },
    { id: 'district', label: 'Districts', count: counts.district },
    { id: 'city', label: 'Cities & Towns', count: counts.city },
    { id: 'industrial-area', label: 'Industrial Estates', count: counts.industrialArea },
    { id: 'locality', label: 'Localities', count: counts.locality },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_GEO_NODES.filter((node) => {
      if (levelFilter === 'state-ut') {
        if (node.level !== 'state' && node.level !== 'ut') return false;
      } else if (levelFilter !== 'all' && node.level !== levelFilter) {
        return false;
      }

      if (!q) return true;
      return (
        node.name.toLowerCase().includes(q) ||
        node.stateName.toLowerCase().includes(q) ||
        node.boardAcronym.toLowerCase().includes(q) ||
        node.boardName.toLowerCase().includes(q) ||
        node.region.toLowerCase().includes(q) ||
        node.keyIndustries.some((ind) => ind.toLowerCase().includes(q)) ||
        node.localClusters.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [query, levelFilter]);

  return (
    <div className="bg-white">
      <section className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Locations – India' }]} />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-semibold text-[#14452F] mb-2">
              India · 28 States &amp; 8 UTs · {counts.district} Districts · {counts.city} Cities ·{' '}
              {counts.industrialArea} Estates · {counts.locality} Localities
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#0F2238] tracking-tight leading-tight">
              Locations – India
            </h1>
            <p className="mt-4 text-base text-[#4A5A54] leading-relaxed">
              Verified geographical environmental directory covering India’s 28 States and 8 Union
              Territories, key districts, industrial cities, MIDC/GIDC/WBIDC estates, and localities.
              Every profile maps directly to the issuing SPCB, WBPCB, or PCC authority.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-12">
        {/* West Bengal Featured Industrial Coverage */}
        <div className="bg-[#0F2238] text-white p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#9DD5B8] mb-2">
                Detailed Regional Coverage · WBPCB &amp; Silpa Sathi
              </p>
              <h2 className="text-2xl font-semibold tracking-tight">
                West Bengal Industrial &amp; Commercial Directory
              </h2>
              <p className="mt-2 text-sm text-white/80 leading-relaxed">
                Explore district, municipal, industrial park, and locality profiles across Kolkata,
                Howrah, Hooghly, Purba Medinipur, Paschim Bardhaman, Nadia, and North Bengal.
              </p>
            </div>
            <Link
              to="/locations/west-bengal"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9DD5B8] hover:text-white shrink-0"
            >
              Open West Bengal State Hub
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap gap-x-5 gap-y-2.5 text-sm">
            {WB_FEATURED_SLUGS.map((item) => (
              <Link
                key={item.slug}
                to={`/locations/${item.slug}`}
                className="text-white/90 hover:text-[#9DD5B8] hover:underline underline-offset-4 font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Curated Quality-Gated Location-Service Pages */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <h2 className="text-2xl font-semibold text-[#0F2238]">
                Key Location–Service Guides
              </h2>
              <p className="mt-1 text-sm text-[#4A5A54]">
                Focused service pages published only after local regulatory context and issuing
                board pathways are verified.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {curatedServices.map((svc) => (
              <Link
                key={svc.slug}
                to={svc.urlPath}
                className="group border border-[#DDE4E0] bg-[#F7F9F8] p-4 hover:border-[#14452F] flex flex-col justify-between motion-surface"
              >
                <div>
                  <p className="text-xs font-semibold text-[#14452F] mb-1">
                    {svc.boardAcronym} · {svc.locationName}
                  </p>
                  <h3 className="text-sm font-semibold text-[#0F2238] group-hover:text-[#14452F] leading-snug">
                    {svc.title}
                  </h3>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#14452F]">
                  Read guide
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Search & Level Filter Controls */}
        <div className="pt-8 border-t border-[#DDE4E0] space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:max-w-md">
              <Search
                className="w-4 h-4 text-[#5E6E68] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search state, city, estate, board (e.g., Sankrail, GIDC, WBPCB)..."
                aria-label="Search India location directory"
                className="w-full pl-10 pr-9 py-2.5 text-sm text-[#0F2238] bg-white border border-[#C8D3CD] rounded-sm placeholder:text-[#7D8C86] focus:border-[#14452F] outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5E6E68] hover:text-[#0F2238] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="text-xs text-[#5E6E68] font-mono tabular-nums">
              Showing {filtered.length} of {counts.all} verified locations
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2 pb-2"
            role="tablist"
            aria-label="Filter locations by administrative level"
          >
            {filterTabs.map((tab) => {
              const active = levelFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLevelFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm whitespace-nowrap cursor-pointer motion-surface ${
                    active
                      ? 'bg-[#0F2238] text-white'
                      : 'bg-white text-[#4A5A54] border border-[#DDE4E0] hover:border-[#0F2238]'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>

          {filtered.length === 0 ? (
            <div className="border border-[#DDE4E0] bg-[#F7F9F8] p-8 text-center">
              <p className="text-sm text-[#4A5A54]">
                No locations matched <strong className="text-[#0F2238]">&ldquo;{query}&rdquo;</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setLevelFilter('all');
                }}
                className="mt-3 text-xs font-semibold text-[#14452F] hover:underline underline-offset-4 cursor-pointer"
              >
                Reset search and filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((node) => (
                <div
                  key={node.slug}
                  className="group border border-[#DDE4E0] bg-white p-5 flex flex-col justify-between hover:border-[#14452F] motion-surface"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5E6E68] mb-2">
                      <span className="font-semibold text-[#14452F]">
                        {GEO_LEVEL_LABELS[node.level]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <Link
                        to={`/cpcb-spcb-wbpcb/${node.boardSlug}`}
                        className="hover:text-[#0F2238] hover:underline underline-offset-2 font-medium"
                      >
                        {node.boardAcronym}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <span>{node.region}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#0F2238] group-hover:text-[#14452F] motion-surface">
                      <Link to={`/locations/${node.slug}`} className="inline-flex items-start gap-1.5">
                        <MapPin
                          className="w-4 h-4 text-[#14452F] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{node.name}</span>
                      </Link>
                    </h3>
                    {node.stateName !== node.name && (
                      <p className="mt-1 text-xs text-[#5E6E68]">{node.stateName}</p>
                    )}
                    <p className="mt-2 text-sm text-[#4A5A54] leading-relaxed line-clamp-3">
                      {node.summary}
                    </p>
                    {node.keyIndustries.length > 0 && (
                      <p className="mt-3 text-xs text-[#5E6E68] leading-relaxed">
                        Sectors: {node.keyIndustries.slice(0, 3).join(', ')}
                      </p>
                    )}
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#EFF3F1]">
                    <Link
                      to={`/locations/${node.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#14452F] hover:underline underline-offset-4"
                    >
                      View location profile
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sitemap Quality & Indexing Policy Note */}
        <div className="bg-[#F7F9F8] border border-[#DDE4E0] p-6 text-xs text-[#4A5A54] leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p>
            <strong className="font-semibold text-[#0F2238]">Indexing &amp; quality policy:</strong>{' '}
            Only verified, information-complete location and location–service pages are included in
            our XML sitemaps. Thin or draft entries carry{' '}
            <span className="font-mono">noindex,follow</span>. Data last verified{' '}
            {GEO_LAST_VERIFIED}.
          </p>
          <a
            href="/sitemap-index.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#14452F] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            View XML Sitemap Index
          </a>
        </div>
      </section>
    </div>
  );
}
