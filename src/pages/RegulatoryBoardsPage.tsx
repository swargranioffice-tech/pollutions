import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Info, Search } from 'lucide-react';
import {
  ALL_STATE_AND_UT_BOARDS,
  BOARDS_LAST_VERIFIED,
  CPCB_INFO,
  STATE_BOARDS,
  UT_COMMITTEES,
} from '../data/boardsDirectory';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from '../components/RouterLink';
import { EnquiryForm } from '../components/EnquiryForm';

type DirectoryFilter = 'all' | 'state' | 'ut';

export function RegulatoryBoardsPage() {
  const [filter, setFilter] = useState<DirectoryFilter>('all');
  const [query, setQuery] = useState('');

  const filteredBoards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_STATE_AND_UT_BOARDS.filter((board) => {
      if (filter !== 'all' && board.kind !== filter) return false;
      if (!q) return true;
      return (
        board.name.toLowerCase().includes(q) ||
        board.acronym.toLowerCase().includes(q) ||
        board.jurisdiction.toLowerCase().includes(q) ||
        board.hqCity.toLowerCase().includes(q) ||
        board.region.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#0F2238] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <Breadcrumbs
            inverse
            items={[{ label: 'Home', to: '/' }, { label: 'CPCB / SPCB / WBPCB Directory' }]}
          />
          <div className="mt-4 max-w-4xl">
            <p className="text-xs font-semibold text-white/75 mb-2">
              CPCB · {STATE_BOARDS.length} State Boards · {UT_COMMITTEES.length} Union Territory
              Committees · Verified {BOARDS_LAST_VERIFIED}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              National &amp; State Pollution Control Board Directory
            </h1>
            <p className="mt-4 text-base text-white/80 leading-relaxed max-w-3xl">
              Public regulatory directory covering India’s Central Pollution Control Board (CPCB),
              all 28 State Pollution Control Boards (SPCBs), and all 8 Union Territory Pollution
              Control Committees (PCCs)—with official websites, consent portals, authority
              distinctions, and a dedicated WBPCB &amp; Silpa Sathi deep dive.
            </p>
          </div>
        </div>
      </section>

      {/* Authority Distinction Bar */}
      <div className="border-b border-[#DDE4E0] bg-[#F7F9F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-start gap-2.5 text-xs text-[#4A5A54]">
          <Info className="w-4 h-4 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <span className="font-semibold text-[#0F2238]">Important Distinction:</span> CPCB sets
            national standards and runs centralised EPR portals—it does not issue routine
            state-level CTE/CTO consents. Always verify live circulars and fees on the issuing
            board’s official portal. No private consultancy can guarantee government approvals.
          </p>
        </div>
      </div>

      {/* Featured National & Focus Authority Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Link
            to="/cpcb-spcb-wbpcb/cpcb"
            className="group border border-[#0F2238] bg-[#0F2238] text-white p-7 flex flex-col justify-between hover:bg-[#17324F] motion-surface"
          >
            <div>
              <p className="text-xs font-semibold text-white/75 mb-2">
                National Apex Authority · MoEFCC
              </p>
              <h2 className="text-2xl font-bold leading-snug">
                {CPCB_INFO.fullName} ({CPCB_INFO.acronym})
              </h2>
              <p className="mt-2.5 text-sm text-white/80 leading-relaxed">
                Dedicated guide to CPCB functions, national standards, unified &amp; stream-specific
                EPR portals (epr.cpcb.gov.in), guidelines, and authority boundaries.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between text-xs font-semibold">
              <span className="text-white/80">Official site: cpcb.gov.in</span>
              <span className="inline-flex items-center gap-1 text-white">
                Open CPCB Guide
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>

          <Link
            to="/cpcb-spcb-wbpcb/west-bengal"
            className="group border border-[#14452F] bg-[#14452F] text-white p-7 flex flex-col justify-between hover:bg-[#19563B] motion-surface"
          >
            <div>
              <p className="text-xs font-semibold text-white/75 mb-2">
                Featured State Board · 11-Section Deep Dive
              </p>
              <h2 className="text-2xl font-bold leading-snug">
                West Bengal Pollution Control Board (WBPCB)
              </h2>
              <p className="mt-2.5 text-sm text-white/85 leading-relaxed">
                Detailed compliance handbook covering CTE, CTO, renewals, amendments, hazardous
                waste, bio-medical waste, EPR interface, monitoring, and Silpa Sathi guidance.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between text-xs font-semibold">
              <span className="text-white/85">Portals: wbpcb.gov.in · silpasathi.wb.gov.in</span>
              <span className="inline-flex items-center gap-1 text-white">
                Open WBPCB Guide
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>

        {/* Search & Filter Controls */}
        <div className="border-t border-[#DDE4E0] pt-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#0F2238]">
                All 28 States &amp; 8 Union Territories
              </h2>
              <p className="mt-1 text-sm text-[#4A5A54]">
                Showing {filteredBoards.length} of {ALL_STATE_AND_UT_BOARDS.length} regulatory
                boards and committees.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search
                  className="w-4 h-4 text-[#5E6E68] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search state, board, acronym, city..."
                  aria-label="Search pollution control boards"
                  className="w-full pl-9 pr-3 py-2 text-sm border border-[#C8D3CD] bg-white text-[#0F2238] placeholder:text-[#7A8A84] focus:border-[#14452F] focus:outline-none rounded-sm"
                />
              </div>

              <div className="inline-flex border border-[#C8D3CD] rounded-sm overflow-hidden shrink-0">
                {(
                  [
                    { id: 'all', label: `All (${ALL_STATE_AND_UT_BOARDS.length})` },
                    { id: 'state', label: `States (${STATE_BOARDS.length})` },
                    { id: 'ut', label: `UTs (${UT_COMMITTEES.length})` },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFilter(tab.id)}
                      className={`px-3 py-2 text-xs font-semibold whitespace-nowrap motion-surface cursor-pointer ${
                        active
                          ? 'bg-[#0F2238] text-white'
                          : 'bg-white text-[#4A5A54] hover:bg-[#F7F9F8] hover:text-[#0F2238]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredBoards.length === 0 ? (
            <div className="border border-[#DDE4E0] bg-[#F7F9F8] p-10 text-center space-y-2">
              <p className="text-sm font-semibold text-[#0F2238]">
                No boards matched “{query}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                }}
                className="text-xs font-semibold text-[#14452F] hover:underline underline-offset-4 cursor-pointer"
              >
                Reset search &amp; filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredBoards.map((board) => (
                <article
                  key={board.slug}
                  className="border border-[#DDE4E0] bg-white p-5 flex flex-col justify-between hover:border-[#14452F] motion-surface"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5E6E68] mb-2">
                      <span className="font-mono font-semibold text-[#14452F]">
                        {board.acronym}
                      </span>
                      <span>
                        {board.kind === 'state' ? 'State Board' : 'UT Committee'} · {board.region}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#0F2238] leading-snug">
                      <Link
                        to={`/cpcb-spcb-wbpcb/${board.slug}`}
                        className="hover:text-[#14452F] motion-surface"
                      >
                        {board.name}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-xs text-[#5E6E68]">
                      {board.jurisdiction} · HQ: {board.hqCity}
                    </p>
                    <p className="mt-2.5 text-xs text-[#4A5A54] leading-relaxed line-clamp-3">
                      {board.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#EFF3F1] flex items-center justify-between gap-2 text-xs">
                    <a
                      href={board.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#5E6E68] hover:text-[#14452F] inline-flex items-center gap-1 truncate"
                    >
                      Official Portal
                      <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                    <Link
                      to={`/cpcb-spcb-wbpcb/${board.slug}`}
                      className="font-semibold text-[#14452F] inline-flex items-center gap-1 whitespace-nowrap shrink-0 hover:underline underline-offset-4"
                    >
                      Open Guide
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Inline Enquiry */}
        <div className="pt-8 border-t border-[#DDE4E0] max-w-4xl mx-auto">
          <EnquiryForm
            defaultService="SPCB / PCC Consent (CTE & CTO)"
            sourcePage="/cpcb-spcb-wbpcb"
            heading="Questions on CPCB, SPCB, PCC, or WBPCB Compliance?"
            subheading="Share your state or UT, industrial activity, and current approval status—no login required."
          />
        </div>
      </section>
    </div>
  );
}
