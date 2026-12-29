import { ChevronRight } from 'lucide-react';
import { Link } from '../RouterLink';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  inverse?: boolean;
}

export function Breadcrumbs({ items, inverse = false }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="py-3">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs ${
          inverse ? 'text-white/75' : 'text-[#5E6E68]'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 shrink-0 ${inverse ? 'text-white/40' : 'text-[#9AA8A2]'}`}
                  aria-hidden="true"
                />
              )}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={`hover:underline underline-offset-4 motion-surface ${
                    inverse ? 'hover:text-white' : 'hover:text-[#0F2238]'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={inverse ? 'text-white font-medium' : 'text-[#0F2238] font-medium'}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
