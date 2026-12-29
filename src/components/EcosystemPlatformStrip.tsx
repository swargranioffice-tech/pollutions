import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Cog,
  Globe,
  Layers,
  Leaf,
  Package,
  Recycle,
  Repeat,
  Trash2,
} from 'lucide-react';
import {
  ECOSYSTEM_DISCLAIMER,
  type EcosystemIconKey,
  type EcosystemPlatform,
} from '../data/ecosystemData';
import { Link } from './RouterLink';

export function EcosystemIcon({
  iconKey,
  className = 'w-5 h-5',
}: {
  iconKey: EcosystemIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'recycle':
      return <Recycle className={className} aria-hidden="true" />;
    case 'leaf':
      return <Leaf className={className} aria-hidden="true" />;
    case 'cog':
      return <Cog className={className} aria-hidden="true" />;
    case 'package':
      return <Package className={className} aria-hidden="true" />;
    case 'repeat':
      return <Repeat className={className} aria-hidden="true" />;
    case 'trash':
      return <Trash2 className={className} aria-hidden="true" />;
  }
}

export function EcosystemCard({
  platform,
  compact = false,
}: {
  platform: EcosystemPlatform;
  compact?: boolean;
}) {
  return (
    <article className="group border border-[#DDE4E0] bg-white p-5 sm:p-6 flex flex-col justify-between hover:border-[#14452F] motion-surface">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-10 h-10 shrink-0 rounded-sm border border-[#DDE4E0] bg-[#F7F9F8] flex items-center justify-center text-[#14452F] group-hover:bg-[#0F2238] group-hover:text-white group-hover:border-[#0F2238] motion-surface"
              aria-hidden="true"
            >
              <EcosystemIcon iconKey={platform.iconKey} className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#14452F] truncate">
                {platform.categoryLabel}
              </p>
              <p className="font-mono text-[11px] text-[#5E6E68] truncate">{platform.domain}</p>
            </div>
          </div>
          <ArrowUpRight
            className="w-4 h-4 text-[#8A9993] group-hover:text-[#14452F] shrink-0 mt-1 motion-surface"
            aria-hidden="true"
          />
        </div>

        <h3 className={`${compact ? 'text-base' : 'text-lg'} font-semibold text-[#0F2238] leading-snug`}>
          <a
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#14452F] motion-surface"
          >
            {platform.name}
          </a>
        </h3>

        <p className="mt-1 text-xs font-medium text-[#5E6E68]">{platform.shortTagline}</p>

        <p className="mt-2.5 text-sm text-[#4A5A54] leading-relaxed">
          {compact ? platform.description.slice(0, 145).replace(/\s+\S*$/, '') + '…' : platform.description}
        </p>

        {!compact && (
          <p className="mt-3 text-xs text-[#5E6E68]">
            Focus: {platform.focusAreas.join(' · ')}
          </p>
        )}
      </div>

      <div className="mt-5 pt-4 border-t border-[#EFF3F1] flex items-center justify-between gap-3">
        <a
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14452F] hover:underline underline-offset-4"
        >
          {platform.ctaLabel}
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
        <span className="text-[11px] text-[#7D8C86]">External site</span>
      </div>
    </article>
  );
}

export function EcosystemCrossLinks({
  platforms,
  heading = 'Connected Specialist Ecosystem Platforms',
  intro = 'Explore connected private service platforms supporting execution in this area. Submit your central advisory enquiry here on Pollution Consultants.',
}: {
  platforms: EcosystemPlatform[];
  heading?: string;
  intro?: string;
}) {
  if (platforms.length === 0) return null;

  return (
    <section className="pt-8 border-t border-[#DDE4E0] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-[#14452F] mb-1">Our Services Ecosystem</p>
          <h2 className="text-xl font-semibold text-[#0F2238]">{heading}</h2>
        </div>
        <Link
          to="/ecosystem"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#14452F] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
        >
          View full ecosystem
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
      <p className="text-sm text-[#4A5A54] leading-relaxed max-w-[72ch]">{intro}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {platforms.map((platform) => (
          <EcosystemCard key={platform.id} platform={platform} compact />
        ))}
      </div>
      <p className="text-[11px] text-[#5E6E68] leading-relaxed">{ECOSYSTEM_DISCLAIMER}</p>
    </section>
  );
}
