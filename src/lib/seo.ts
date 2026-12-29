import { SITE } from './site.ts';
import { getServiceBySlug } from '../data/services.ts';
import { getArticleBySlug } from '../data/knowledgeHub.ts';
import {
  getCatalogService,
  getPillarById,
  type PillarId,
} from '../data/catalog.ts';
import { getLocationBySlug } from '../data/locations.ts';
import {
  GEO_LEVEL_LABELS,
  getGeoNodeBySlug,
  getLocationServiceBySlug,
} from '../data/geoEngine.ts';
import {
  getAudienceTrackBySlug,
  getKnowledgeTopicBySlug,
} from '../data/knowledgeCentre.ts';
import { getDepartmentServiceByPath } from '../data/eprWasteDept.ts';
import { CPCB_INFO, getBoardBySlug } from '../data/boardsDirectory.ts';
import {
  buildLocalizedPath,
  LIVE_LANGUAGES,
  LOCALIZED_CORE_PATHS,
  parseLocalizedPath,
  type ActiveLocale,
} from '../data/languages.ts';
import { LOCALIZED_CONTENT } from '../data/translations.ts';
import { AEO_DIRECT_ANSWERS, EDITORIAL_REVIEW_INFO } from '../data/seoStrategy.ts';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
  lang?: ActiveLocale;
  hreflangAlternates?: { hreflang: string; path: string }[];
  jsonLd: Record<string, unknown>;
}

const BASE_ORG_SCHEMA = {
  '@type': 'Organization',
  name: SITE.name,
  alternateName: 'PollutionConsultants.in',
  url: SITE.baseUrl,
  telephone: '+91-7439103014',
  areaServed: {
    '@type': 'Country',
    name: 'India',
  },
  knowsLanguage: ['en-IN', 'bn-IN', 'hi-IN'],
  parentOrganization: {
    '@type': 'Organization',
    name: SITE.poweredBy,
  },
};

function buildHreflangForCore(basePath: string): { hreflang: string; path: string }[] {
  if (!(LOCALIZED_CORE_PATHS as readonly string[]).includes(basePath)) return [];
  const alts = LIVE_LANGUAGES.map((l) => ({
    hreflang: l.hreflang,
    path: buildLocalizedPath(basePath, l.code as ActiveLocale),
  }));
  alts.push({ hreflang: 'x-default', path: buildLocalizedPath(basePath, 'en') });
  return alts;
}

function buildBreadcrumbSchema(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE.baseUrl}${item.path}`,
    })),
  };
}

const PILLAR_IDS: PillarId[] = [
  'pollution-control-services',
  'epr-services',
  'swm-waste-management',
  'environmental-technical-services',
];

export function resolveRouteSeo(pathname: string): RouteSeoMeta {
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';

  // Phase 9: Languages Directory (English + 22 Scheduled Indian Languages)
  if (cleanPath === '/languages') {
    return {
      title: '22 Scheduled Indian Languages – Pollution Consultants',
      description:
        'Multilingual environmental portal supporting English, Bengali (বাংলা), Hindi (हिन्दी), and a scalable Unicode registry of all 22 Eighth Schedule Indian languages.',
      canonicalPath: '/languages',
      lang: 'en',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: 'Multilingual Environmental Portal – 22 Scheduled Indian Languages',
            url: `${SITE.baseUrl}/languages`,
            about: BASE_ORG_SCHEMA,
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Languages', path: '/languages' },
          ]),
        ],
      },
    };
  }

  // Phase 9: AEO & GEO Quick Answers, Definitions & Keyword Index
  if (cleanPath === '/search-guides') {
    return {
      title: 'Quick Answers & Compliance Index – Pollution Consultants India',
      description:
        'Source-referenced direct answers on CTE vs CTO, EPR registration, Form V, SWM, hazardous waste, and monitoring for Indian industry.',
      canonicalPath: '/search-guides',
      lang: 'en',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'TechArticle',
            headline: 'Quick Answers, Definitions & Compliance Index',
            description:
              'Structured Indian environmental compliance definitions, eligibility rules, document checklists, and framework comparison.',
            author: { '@type': 'Organization', name: EDITORIAL_REVIEW_INFO.author },
            reviewedBy: { '@type': 'Organization', name: EDITORIAL_REVIEW_INFO.reviewer },
            publisher: BASE_ORG_SCHEMA,
            dateModified: '2026-12-29',
            mainEntityOfPage: `${SITE.baseUrl}/search-guides`,
          },
          {
            '@type': 'FAQPage',
            mainEntity: AEO_DIRECT_ANSWERS.map((block) => ({
              '@type': 'Question',
              name: block.question,
              acceptedAnswer: { '@type': 'Answer', text: block.shortAnswer },
            })),
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Knowledge Centre', path: '/knowledge-centre' },
            { name: 'Quick Answers', path: '/search-guides' },
          ]),
        ],
      },
    };
  }

  // Phase 9: Localized Bengali (/bn/*) & Hindi (/hi/*) Core Hub Pages
  const parsedLocale = parseLocalizedPath(cleanPath);
  if (
    parsedLocale.lang !== 'en' &&
    (LOCALIZED_CORE_PATHS as readonly string[]).includes(parsedLocale.basePath)
  ) {
    const t = LOCALIZED_CONTENT[parsedLocale.lang];
    const base = parsedLocale.basePath;
    const title =
      base === '/services'
        ? t.seo.servicesTitle
        : base === '/contact'
          ? t.seo.contactTitle
          : base === '/faqs'
            ? t.seo.faqsTitle
            : t.seo.homeTitle;
    const description =
      base === '/services'
        ? t.seo.servicesDesc
        : base === '/contact'
          ? t.seo.contactDesc
          : base === '/faqs'
            ? t.seo.faqsDesc
            : t.seo.homeDesc;
    return {
      title,
      description: description.slice(0, 158),
      canonicalPath: cleanPath,
      lang: parsedLocale.lang,
      hreflangAlternates: buildHreflangForCore(base),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: title,
            inLanguage: `${parsedLocale.lang}-IN`,
            url: `${SITE.baseUrl}${cleanPath}`,
            description,
            publisher: BASE_ORG_SCHEMA,
          },
          {
            '@type': 'FAQPage',
            mainEntity: t.faqs.items.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
          },
        ],
      },
    };
  }

  if (cleanPath === '/faqs') {
    const t = LOCALIZED_CONTENT.en;
    return {
      title: t.seo.faqsTitle,
      description: t.seo.faqsDesc.slice(0, 158),
      canonicalPath: '/faqs',
      lang: 'en',
      hreflangAlternates: buildHreflangForCore('/faqs'),
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: t.seo.faqsTitle,
            inLanguage: 'en-IN',
            url: `${SITE.baseUrl}/faqs`,
            description: t.seo.faqsDesc,
            publisher: BASE_ORG_SCHEMA,
          },
          {
            '@type': 'FAQPage',
            mainEntity: t.faqs.items.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'FAQs', path: '/faqs' },
          ]),
        ],
      },
    };
  }

  if (cleanPath === '/') {
    return {
      title: 'Pollution Consultants – Environmental Portal & Consultancy India',
      description:
        'Public environmental information portal and pollution consultancy across India, powered by A2Z Waste Management Solutions. Explore compliance guides and request technical support.',
      canonicalPath: '/',
      ogType: 'website',
      lang: 'en',
      hreflangAlternates: buildHreflangForCore('/'),
      jsonLd: {
        '@context': 'https://schema.org',
        ...BASE_ORG_SCHEMA,
        description:
          'India-wide environmental consultancy, EPR compliance, waste management, wastewater and air pollution control engineering, and public regulatory portal.',
      },
    };
  }

  // Phase 4: EPR Consultancy, SWM Department & Other Waste Category Guides
  const deptItem = getDepartmentServiceByPath(cleanPath);
  if (deptItem) {
    const pillar = getPillarById(deptItem.parentPillarId);
    return {
      title: `${deptItem.shortTitle} Compliance Guide – Pollution Consultants`,
      description: `Detailed compliance workflow for ${deptItem.shortTitle}: ${deptItem.summary}`.slice(0, 158),
      canonicalPath: deptItem.urlPath,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            name: deptItem.title,
            serviceType: pillar ? pillar.navLabel : 'Environmental Consultancy',
            description: deptItem.summary,
            provider: BASE_ORG_SCHEMA,
            areaServed: { '@type': 'Country', name: 'India' },
          },
          {
            '@type': 'FAQPage',
            mainEntity: deptItem.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a,
              },
            })),
          },
        ],
      },
    };
  }

  // Phase 2 Pillar Hubs & 41 Dedicated Service Pages
  for (const pillarId of PILLAR_IDS) {
    const basePath = `/${pillarId}`;
    const pillar = getPillarById(pillarId);
    if (!pillar) continue;

    if (cleanPath === basePath) {
      return {
        title: `${pillar.navLabel} – Pollution Consultants India`,
        description: pillar.description.slice(0, 158),
        canonicalPath: basePath,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: pillar.title,
          url: `${SITE.baseUrl}${basePath}`,
          provider: BASE_ORG_SCHEMA,
        },
      };
    }

    if (cleanPath.startsWith(`${basePath}/`)) {
      const slug = cleanPath.slice(basePath.length + 1);
      const item = getCatalogService(pillarId, slug);
      if (item) {
        return {
          title: `${item.shortTitle} – Pollution Consultants India`,
          description: item.summary.slice(0, 158),
          canonicalPath: `${basePath}/${item.slug}`,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: item.title,
            serviceType: pillar.navLabel,
            description: item.summary,
            provider: BASE_ORG_SCHEMA,
            areaServed: { '@type': 'Country', name: 'India' },
          },
        };
      }
    }
  }

  // Regulatory Authorities Directory Hub: CPCB / SPCB / WBPCB
  if (cleanPath === '/cpcb-spcb-wbpcb') {
    return {
      title: 'CPCB, SPCB, PCC & WBPCB Directory – Pollution Consultants India',
      description:
        'Directory of India’s Central Pollution Control Board (CPCB), all 28 State Pollution Control Boards, and 8 Union Territory PCCs with official portals and Silpa Sathi WBPCB guidance.',
      canonicalPath: '/cpcb-spcb-wbpcb',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'National & State Pollution Control Board Directory',
        url: `${SITE.baseUrl}/cpcb-spcb-wbpcb`,
        about: BASE_ORG_SCHEMA,
      },
    };
  }

  if (cleanPath === '/cpcb-spcb-wbpcb/cpcb') {
    return {
      title: 'CPCB Guide & Official EPR Portals – Pollution Consultants India',
      description: CPCB_INFO.summary.slice(0, 158),
      canonicalPath: '/cpcb-spcb-wbpcb/cpcb',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: 'Central Pollution Control Board (CPCB) Directory Guide',
            url: `${SITE.baseUrl}/cpcb-spcb-wbpcb/cpcb`,
            description: CPCB_INFO.summary,
          },
          {
            '@type': 'FAQPage',
            mainEntity: CPCB_INFO.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
          },
        ],
      },
    };
  }

  if (cleanPath.startsWith('/cpcb-spcb-wbpcb/')) {
    const slug = cleanPath.slice('/cpcb-spcb-wbpcb/'.length);
    const board = getBoardBySlug(slug);
    if (board) {
      return {
        title: `${board.acronym} – ${board.name} | Pollution Consultants`,
        description: board.summary.slice(0, 158),
        canonicalPath: `/cpcb-spcb-wbpcb/${board.slug}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              name: `${board.name} (${board.acronym}) Compliance Guide`,
              url: `${SITE.baseUrl}/cpcb-spcb-wbpcb/${board.slug}`,
              description: board.summary,
            },
            {
              '@type': 'FAQPage',
              mainEntity: board.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: { '@type': 'Answer', text: faq.a },
              })),
            },
          ],
        },
      };
    }
  }

  // Locations – India (/coverage canonicalizes to /locations to avoid duplicate content)
  if (cleanPath === '/locations' || cleanPath === '/coverage') {
    return {
      title: 'Locations – India Environmental Coverage | Pollution Consultants',
      description:
        'Searchable India-wide environmental directory covering 28 States, 8 Union Territories, districts, cities, industrial estates, and localities mapped to WBPCB, SPCB, and PCC boards.',
      canonicalPath: '/locations',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Locations – India',
        url: `${SITE.baseUrl}${cleanPath}`,
        about: BASE_ORG_SCHEMA,
      },
    };
  }

  if (cleanPath.startsWith('/locations/')) {
    const slug = cleanPath.slice('/locations/'.length);
    const geo = getGeoNodeBySlug(slug);
    if (geo) {
      return {
        title: `${geo.name} (${geo.boardAcronym}) – ${GEO_LEVEL_LABELS[geo.level]} Guide | Pollution Consultants`,
        description: geo.summary.slice(0, 158),
        canonicalPath: `/locations/${geo.slug}`,
        noindex: !geo.indexable,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              name: `Environmental & Pollution Consultancy in ${geo.name}`,
              url: `${SITE.baseUrl}/locations/${geo.slug}`,
              description: geo.summary,
              about: BASE_ORG_SCHEMA,
            },
            {
              '@type': 'FAQPage',
              mainEntity: geo.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: { '@type': 'Answer', text: faq.a },
              })),
            },
          ],
        },
      };
    }

    const location = getLocationBySlug(slug);
    if (location) {
      return {
        title: `${location.stateName} (${location.boardCode}) – Pollution Consultants`,
        description: location.summary.slice(0, 158),
        canonicalPath: `/locations/${location.slug}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `${location.stateName} Environmental Consultancy & ${location.boardCode}`,
          url: `${SITE.baseUrl}/locations/${location.slug}`,
          about: BASE_ORG_SCHEMA,
        },
      };
    }
  }

  // Our Services Ecosystem
  if (cleanPath === '/ecosystem') {
    return {
      title: 'Our Services Ecosystem – Pollution Consultants India',
      description:
        'Explore how Pollution Consultants and A2Z Waste Management Solutions integrate regulatory consultancy, EPR, waste management, testing, and environmental engineering.',
      canonicalPath: '/ecosystem',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Our Services Ecosystem',
        url: `${SITE.baseUrl}/ecosystem`,
        about: BASE_ORG_SCHEMA,
      },
    };
  }

  // Phase 1 Services Index & Details (preserved)
  if (cleanPath === '/services') {
    return {
      title: 'Environmental Consultancy Services India – Pollution Consultants',
      description:
        'Explore SPCB/PCC consent management, ETP/STP engineering, hazardous waste advisory, EPR compliance, air pollution control, and testing coordination across India.',
      canonicalPath: '/services',
      lang: 'en',
      hreflangAlternates: buildHreflangForCore('/services'),
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Environmental Consultancy Services',
        url: `${SITE.baseUrl}/services`,
        provider: BASE_ORG_SCHEMA,
      },
    };
  }

  if (cleanPath.startsWith('/services/')) {
    const slug = cleanPath.slice('/services/'.length);
    const service = getServiceBySlug(slug);
    if (service) {
      return {
        title: `${service.shortTitle} – Pollution Consultants India`,
        description: service.summary.slice(0, 158),
        canonicalPath: `/services/${service.slug}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          serviceType: service.category,
          description: service.summary,
          provider: BASE_ORG_SCHEMA,
          areaServed: { '@type': 'Country', name: 'India' },
        },
      };
    }
  }

  // Knowledge Centre (/knowledge-hub canonicalizes to /knowledge-centre to avoid duplicate content)
  if (cleanPath === '/knowledge-hub' || cleanPath === '/knowledge-centre') {
    return {
      title: 'Knowledge Centre – Environmental Guides | Pollution Consultants',
      description:
        'Free, publicly accessible guides on Indian environmental regulations: CTE/CTO consents, Red/Orange/Green categories, ETP vs STP design, EPR rules, and Form V reporting.',
      canonicalPath: '/knowledge-centre',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Knowledge Centre',
        url: `${SITE.baseUrl}${cleanPath}`,
        publisher: BASE_ORG_SCHEMA,
      },
    };
  }

  if (cleanPath.startsWith('/knowledge-centre/for/')) {
    const audSlug = cleanPath.slice('/knowledge-centre/for/'.length);
    const track = getAudienceTrackBySlug(audSlug);
    if (track) {
      return {
        title: `${track.label} Compliance Guide – Pollution Consultants`,
        description: track.summary.slice(0, 158),
        canonicalPath: `/knowledge-centre/for/${track.slug}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: track.title,
          description: track.summary,
          url: `${SITE.baseUrl}/knowledge-centre/for/${track.slug}`,
          publisher: BASE_ORG_SCHEMA,
        },
      };
    }
  }

  if (cleanPath.startsWith('/knowledge-hub/') || cleanPath.startsWith('/knowledge-centre/')) {
    const prefix = cleanPath.startsWith('/knowledge-centre/')
      ? '/knowledge-centre/'
      : '/knowledge-hub/';
    const slug = cleanPath.slice(prefix.length);
    const topic = getKnowledgeTopicBySlug(slug);
    if (topic) {
      return {
        title: `${topic.shortTitle} – Knowledge Centre | Pollution Consultants`,
        description: topic.simpleExplanation.slice(0, 158),
        canonicalPath: `/knowledge-centre/${topic.slug}`,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'TechArticle',
              headline: topic.title,
              description: topic.simpleExplanation,
              articleSection: topic.category,
              author: { '@type': 'Organization', name: EDITORIAL_REVIEW_INFO.author },
              reviewedBy: { '@type': 'Organization', name: EDITORIAL_REVIEW_INFO.reviewer },
              dateModified: '2026-12-29',
              publisher: BASE_ORG_SCHEMA,
              mainEntityOfPage: `${SITE.baseUrl}/knowledge-centre/${topic.slug}`,
            },
            {
              '@type': 'FAQPage',
              mainEntity: topic.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.a,
                },
              })),
            },
          ],
        },
      };
    }
    const article = getArticleBySlug(slug);
    if (article) {
      return {
        title: `${article.title.slice(0, 48)} – Pollution Consultants`,
        description: article.summary.slice(0, 158),
        canonicalPath: `${prefix}${article.slug}`,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: article.title,
          description: article.summary,
          author: { '@type': 'Organization', name: EDITORIAL_REVIEW_INFO.author },
          reviewedBy: { '@type': 'Organization', name: EDITORIAL_REVIEW_INFO.reviewer },
          dateModified: '2026-12-29',
          publisher: BASE_ORG_SCHEMA,
          mainEntityOfPage: `${SITE.baseUrl}${prefix}${article.slug}`,
        },
      };
    }
  }

  if (cleanPath === '/industries') {
    return {
      title: 'Industries Served – Pollution Consultants India',
      description:
        'Environmental compliance and wastewater, air, and waste engineering advisory tailored for pharma, textiles, food processing, chemicals, healthcare, and real estate.',
      canonicalPath: '/industries',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Industries Served',
        url: `${SITE.baseUrl}/industries`,
        about: BASE_ORG_SCHEMA,
      },
    };
  }

  if (cleanPath === '/about') {
    return {
      title: 'About Pollution Consultants – A2Z Waste Management Solutions',
      description:
        'Learn about PollutionConsultants.in, powered by A2Z Waste Management Solutions, and our commitment to transparent public environmental information and engineering rigor.',
      canonicalPath: '/about',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Pollution Consultants',
        url: `${SITE.baseUrl}/about`,
        mainEntity: BASE_ORG_SCHEMA,
      },
    };
  }

  if (cleanPath === '/contact') {
    return {
      title: 'Contact Us – Environmental Consultation | Pollution Consultants',
      description:
        'Submit a public consultation enquiry without login or connect on WhatsApp (+91 7439103014) for India-wide environmental compliance and engineering support.',
      canonicalPath: '/contact',
      lang: 'en',
      hreflangAlternates: buildHreflangForCore('/contact'),
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Pollution Consultants',
        url: `${SITE.baseUrl}/contact`,
        mainEntity: BASE_ORG_SCHEMA,
      },
    };
  }

  if (cleanPath === '/privacy' || cleanPath === '/terms') {
    const isPrivacy = cleanPath === '/privacy';
    return {
      title: `${isPrivacy ? 'Privacy Policy' : 'Terms of Use'} – Pollution Consultants`,
      description: isPrivacy
        ? 'How PollutionConsultants.in handles information submitted through public consultation enquiry forms.'
        : 'Terms governing public access to educational environmental guides and enquiry services on PollutionConsultants.in.',
      canonicalPath: cleanPath,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: isPrivacy ? 'Privacy Policy' : 'Terms of Use',
        url: `${SITE.baseUrl}${cleanPath}`,
      },
    };
  }

  // Phase 6: Quality-gated Location–Service SEO Pages
  const maybeLsSlug = cleanPath.slice(1);
  if (maybeLsSlug && !maybeLsSlug.includes('/')) {
    const lsRecord = getLocationServiceBySlug(maybeLsSlug);
    if (lsRecord) {
      return {
        title: `${lsRecord.title} | Pollution Consultants`,
        description: lsRecord.summary.slice(0, 158),
        canonicalPath: lsRecord.urlPath,
        noindex: !lsRecord.indexable,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: lsRecord.title,
              serviceType: lsRecord.serviceName,
              description: lsRecord.summary,
              provider: BASE_ORG_SCHEMA,
              areaServed: {
                '@type': 'Place',
                name: `${lsRecord.locationName}, ${lsRecord.stateName}, India`,
              },
            },
            {
              '@type': 'FAQPage',
              mainEntity: lsRecord.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: { '@type': 'Answer', text: faq.a },
              })),
            },
          ],
        },
      };
    }
  }

  return {
    title: 'Page Not Found – Pollution Consultants',
    description: 'The requested page could not be found on PollutionConsultants.in.',
    canonicalPath: cleanPath,
    noindex: true,
    jsonLd: {
      '@context': 'https://schema.org',
      ...BASE_ORG_SCHEMA,
    },
  };
}
