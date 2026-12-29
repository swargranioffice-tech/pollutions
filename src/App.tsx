import { useEffect } from 'react';
import { RouterProvider, useRouter } from './components/RouterLink';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { initLeadAttribution } from './lib/leadTracking';
import { PILLARS, type PillarId } from './data/catalog';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { PillarHubPage } from './pages/PillarHubPage';
import { CatalogServicePage } from './pages/CatalogServicePage';
import { DepartmentServicePage } from './pages/DepartmentServicePage';
import { RegulatoryBoardsPage } from './pages/RegulatoryBoardsPage';
import { CpcbDetailPage } from './pages/CpcbDetailPage';
import { BoardDetailPage } from './pages/BoardDetailPage';
import { LocationsPage } from './pages/LocationsPage';
import { LocationDetailPage } from './pages/LocationDetailPage';
import { LocationServicePage } from './pages/LocationServicePage';
import { getLocationServiceBySlug } from './data/geoEngine';
import { LanguagesPage } from './pages/LanguagesPage';
import { LocalizedHubPage } from './pages/LocalizedHubPage';
import { SearchGuidesPage } from './pages/SearchGuidesPage';
import { parseLocalizedPath } from './data/languages';
import { EcosystemPage } from './pages/EcosystemPage';
import { KnowledgeHubPage } from './pages/KnowledgeHubPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { KnowledgeTopicPage } from './pages/KnowledgeTopicPage';
import { AudienceTrackPage } from './pages/AudienceTrackPage';
import { getKnowledgeTopicBySlug } from './data/knowledgeCentre';
import { IndustriesPage } from './pages/IndustriesPage';
import { CoveragePage } from './pages/CoveragePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';

function PageSwitch() {
  const { pathname } = useRouter();

  // Phase 9: Languages Directory, AEO/GEO Search Guides, and Live Localized Hubs (BN / HI)
  if (pathname === '/languages') return <LanguagesPage />;
  if (pathname === '/search-guides') return <SearchGuidesPage />;

  const parsedLocale = parseLocalizedPath(pathname);
  if (parsedLocale.lang !== 'en') {
    if (parsedLocale.basePath === '/') return <LocalizedHubPage lang={parsedLocale.lang} section="home" />;
    if (parsedLocale.basePath === '/services') return <LocalizedHubPage lang={parsedLocale.lang} section="services" />;
    if (parsedLocale.basePath === '/contact') return <LocalizedHubPage lang={parsedLocale.lang} section="contact" />;
    if (parsedLocale.basePath === '/faqs') return <LocalizedHubPage lang={parsedLocale.lang} section="faqs" />;
  }

  if (pathname === '/') return <HomePage />;
  if (pathname === '/faqs') return <LocalizedHubPage lang="en" section="faqs" />;

  // Phase 4: EPR Consultancy, Solid Waste Management & Other Waste Category Guides
  if (pathname.startsWith('/epr-services/consultancy/')) {
    return (
      <DepartmentServicePage
        group="epr-consultancy"
        slug={pathname.slice('/epr-services/consultancy/'.length)}
      />
    );
  }
  if (pathname.startsWith('/swm-waste-management/swm/')) {
    return (
      <DepartmentServicePage
        group="swm"
        slug={pathname.slice('/swm-waste-management/swm/'.length)}
      />
    );
  }
  if (pathname.startsWith('/swm-waste-management/categories/')) {
    return (
      <DepartmentServicePage
        group="other-waste"
        slug={pathname.slice('/swm-waste-management/categories/'.length)}
      />
    );
  }

  // Phase 2: 4 Core Pillars & 41 Dedicated Service Pages
  for (const pillar of PILLARS) {
    if (pathname === pillar.basePath) {
      return <PillarHubPage pillarId={pillar.id as PillarId} />;
    }
    if (pathname.startsWith(`${pillar.basePath}/`)) {
      const slug = pathname.slice(pillar.basePath.length + 1);
      return <CatalogServicePage pillarId={pillar.id as PillarId} slug={slug} />;
    }
  }

  // Phase 2 & 5: National & State Pollution Control Board Directory
  if (pathname === '/cpcb-spcb-wbpcb') return <RegulatoryBoardsPage />;
  if (pathname === '/cpcb-spcb-wbpcb/cpcb') return <CpcbDetailPage />;
  if (pathname.startsWith('/cpcb-spcb-wbpcb/')) {
    return <BoardDetailPage slug={pathname.slice('/cpcb-spcb-wbpcb/'.length)} />;
  }

  // Phase 2: Locations – India & 12 State Regulatory Guides
  if (pathname === '/locations') return <LocationsPage />;
  if (pathname.startsWith('/locations/')) {
    return <LocationDetailPage slug={pathname.slice('/locations/'.length)} />;
  }

  // Phase 2: Our Services Ecosystem
  if (pathname === '/ecosystem') return <EcosystemPage />;

  // Phase 1 routes preserved completely
  if (pathname === '/services') return <ServicesPage />;
  if (pathname.startsWith('/services/')) {
    return <ServiceDetailPage slug={pathname.slice('/services/'.length)} />;
  }
  if (pathname === '/knowledge-hub' || pathname === '/knowledge-centre') {
    return <KnowledgeHubPage />;
  }
  if (pathname.startsWith('/knowledge-centre/for/')) {
    return <AudienceTrackPage audienceSlug={pathname.slice('/knowledge-centre/for/'.length)} />;
  }
  if (pathname.startsWith('/knowledge-centre/')) {
    const slug = pathname.slice('/knowledge-centre/'.length);
    if (getKnowledgeTopicBySlug(slug)) return <KnowledgeTopicPage slug={slug} />;
    return <ArticleDetailPage slug={slug} />;
  }
  if (pathname.startsWith('/knowledge-hub/')) {
    const slug = pathname.slice('/knowledge-hub/'.length);
    if (getKnowledgeTopicBySlug(slug)) return <KnowledgeTopicPage slug={slug} />;
    return <ArticleDetailPage slug={slug} />;
  }
  if (pathname === '/industries') return <IndustriesPage />;
  if (pathname === '/coverage') return <CoveragePage />;
  if (pathname === '/about') return <AboutPage />;
  if (pathname === '/contact') return <ContactPage />;
  if (pathname === '/privacy') return <LegalPage type="privacy" />;
  if (pathname === '/terms') return <LegalPage type="terms" />;

  // Phase 6: Curated Location-Service SEO Pages (includes editorial-hold route rendered with noindex)
  const lsSlug = pathname.replace(/^\//, '').replace(/\/+$/, '');
  if (lsSlug && !lsSlug.includes('/') && getLocationServiceBySlug(lsSlug)) {
    return <LocationServicePage slug={lsSlug} />;
  }

  return <NotFoundPage />;
}

export default function App() {
  useEffect(() => {
    initLeadAttribution();
  }, []);

  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#0F2238] pb-12 sm:pb-0">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#0F2238] focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:rounded-sm"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <PageSwitch />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </RouterProvider>
  );
}
