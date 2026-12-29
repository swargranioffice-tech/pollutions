import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import {
  buildLocalizedPath,
  LIVE_LANGUAGES,
  LOCALIZED_CORE_PATHS,
  parseLocalizedPath,
} from '../data/languages';
import { Link, useRouter } from './RouterLink';

export function LanguageSelector() {
  const { pathname } = useRouter();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { lang, basePath } = parseLocalizedPath(pathname);

  const activeMeta = LIVE_LANGUAGES.find((l) => l.code === lang) ?? LIVE_LANGUAGES[0];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  const targetBase = (LOCALIZED_CORE_PATHS as readonly string[]).includes(basePath)
    ? basePath
    : '/';

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Select language (current: ${activeMeta.nameEnglish})`}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[#0F2238] border border-[#DDE4E0] bg-white rounded-sm hover:border-[#14452F] cursor-pointer whitespace-nowrap motion-surface"
      >
        <Globe className="w-3.5 h-3.5 text-[#14452F] shrink-0" aria-hidden="true" />
        <span className="uppercase">{activeMeta.code}</span>
        <ChevronDown
          className={`w-3 h-3 text-[#5E6E68] motion-surface ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2 w-60 bg-white border border-[#DDE4E0] shadow-lg z-50 py-2"
        >
          <p className="px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#5E6E68]">
            Active Languages
          </p>
          {LIVE_LANGUAGES.map((item) => {
            const isActive = item.code === lang;
            const href = buildLocalizedPath(targetBase, item.code as 'en' | 'bn' | 'hi');
            return (
              <Link
                key={item.code}
                to={href}
                role="menuitem"
                className={`flex items-center justify-between px-3.5 py-2 text-xs motion-surface ${
                  isActive
                    ? 'bg-[#F7F9F8] text-[#14452F] font-semibold'
                    : 'text-[#0F2238] hover:bg-[#F7F9F8]'
                }`}
              >
                <span>
                  {item.nativeName}{' '}
                  <span className="text-[#5E6E68] font-normal">({item.code.toUpperCase()})</span>
                </span>
                {isActive && <span className="text-[10px] text-[#14452F]">Active</span>}
              </Link>
            );
          })}
          <div className="mt-1.5 pt-1.5 border-t border-[#EFF3F1]">
            <Link
              to="/languages"
              role="menuitem"
              className="block px-3.5 py-2 text-xs font-semibold text-[#14452F] hover:bg-[#F7F9F8]"
            >
              All 22 Indian Languages →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
