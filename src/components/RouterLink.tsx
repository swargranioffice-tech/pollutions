import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getLanguageMeta, parseLocalizedPath } from '../data/languages';
import { resolveRouteSeo } from '../lib/seo';

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  search: '',
  navigate: () => {},
});

function splitUrl(url: string): { pathname: string; search: string; hash: string } {
  const hashIndex = url.indexOf('#');
  const hash = hashIndex >= 0 ? url.slice(hashIndex) : '';
  const withoutHash = hashIndex >= 0 ? url.slice(0, hashIndex) : url;
  const queryIndex = withoutHash.indexOf('?');
  const search = queryIndex >= 0 ? withoutHash.slice(queryIndex) : '';
  const rawPath = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;
  const pathname = rawPath.replace(/\/+$/, '') || '/';
  return { pathname, search, hash };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState<{ pathname: string; search: string }>(() => {
    if (typeof window === 'undefined') {
      return { pathname: '/', search: '' };
    }
    return {
      pathname: window.location.pathname.replace(/\/+$/, '') || '/',
      search: window.location.search || '',
    };
  });

  useEffect(() => {
    const seo = resolveRouteSeo(locationState.pathname);
    document.title = seo.title;

    const { lang } = parseLocalizedPath(locationState.pathname);
    const langMeta = getLanguageMeta(lang);
    document.documentElement.lang = langMeta.hreflang;
    document.documentElement.dir = langMeta.dir;

    const updateMeta = (selector: string, attribute: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attribute, value);
    };

    updateMeta('meta[name="description"]', 'content', seo.description);
    updateMeta('meta[property="og:title"]', 'content', seo.title);
    updateMeta('meta[property="og:description"]', 'content', seo.description);
    updateMeta('meta[name="twitter:title"]', 'content', seo.title);
    updateMeta('meta[name="twitter:description"]', 'content', seo.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `${window.location.origin}${seo.canonicalPath}`);
    }
  }, [locationState.pathname]);

  useEffect(() => {
    const onPopState = () => {
      setLocationState({
        pathname: window.location.pathname.replace(/\/+$/, '') || '/',
        search: window.location.search || '',
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    if (typeof window === 'undefined') return;
    const { pathname, search, hash } = splitUrl(to);
    const fullTarget = `${pathname}${search}${hash}`;

    if (options?.replace) {
      window.history.replaceState({}, '', fullTarget);
    } else if (
      pathname !== window.location.pathname ||
      search !== window.location.search ||
      hash !== window.location.hash
    ) {
      window.history.pushState({}, '', fullTarget);
    }

    setLocationState({ pathname, search });

    if (hash) {
      window.requestAnimationFrame(() => {
        const id = hash.slice(1);
        const targetEl = document.getElementById(id);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ ...locationState, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    if (/^https?:\/\/|^mailto:|^tel:/i.test(to)) {
      return;
    }
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
