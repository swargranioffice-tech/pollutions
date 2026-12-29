import { ArrowRight, ChevronDown, Info, MessageCircle, Phone } from 'lucide-react';
import {
  buildLocalizedPath,
  getLanguageMeta,
  type ActiveLocale,
} from '../data/languages';
import { LOCALIZED_CONTENT } from '../data/translations';
import { EDITORIAL_REVIEW_INFO } from '../data/seoStrategy';
import { buildWhatsAppUrl, SITE } from '../lib/site';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EnquiryForm } from '../components/EnquiryForm';
import { Link } from '../components/RouterLink';
import { ButtonLink } from '../components/ui/Button';

export type LocalizedSection = 'home' | 'services' | 'contact' | 'faqs';

export function LocalizedHubPage({
  lang,
  section,
}: {
  lang: ActiveLocale;
  section: LocalizedSection;
}) {
  const t = LOCALIZED_CONTENT[lang];
  const meta = getLanguageMeta(lang);

  const sectionLinks: { id: LocalizedSection; label: string; to: string }[] = [
    { id: 'home', label: meta.nativeName, to: buildLocalizedPath('/', lang) },
    { id: 'services', label: t.nav.services, to: buildLocalizedPath('/services', lang) },
    { id: 'faqs', label: 'FAQs', to: buildLocalizedPath('/faqs', lang) },
    { id: 'contact', label: t.nav.contact, to: buildLocalizedPath('/contact', lang) },
  ];

  return (
    <div className="bg-white" lang={meta.hreflang} dir={meta.dir}>
      {/* Hero */}
      <section className="bg-[#0F2238] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumbs
            inverse
            items={[
              { label: 'Home (EN)', to: '/' },
              { label: `${meta.nativeName} (${lang.toUpperCase()})`, to: buildLocalizedPath('/', lang) },
              ...(section !== 'home' ? [{ label: section.toUpperCase() }] : []),
            ]}
          />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-semibold text-[#9DD5B8] mb-2">{t.hero.eyebrow}</p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              {section === 'services'
                ? t.servicesHub.title
                : section === 'contact'
                  ? t.contactPage.title
                  : section === 'faqs'
                    ? t.faqs.title
                    : t.hero.title}
            </h1>
            <p className="mt-4 text-base text-white/80 leading-relaxed">
              {section === 'services'
                ? t.servicesHub.subtitle
                : section === 'contact'
                  ? t.contactPage.subtitle
                  : section === 'faqs'
                    ? t.faqs.subtitle
                    : t.hero.subtitle}
            </p>
            {section === 'home' && (
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink to={buildLocalizedPath('/contact', lang)} variant="primary" size="lg">
                  {t.hero.primaryCta}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink to="/knowledge-centre" variant="outlineInverse" size="lg">
                  {t.hero.secondaryCta}
                </ButtonLink>
              </div>
            )}
          </div>
        </div>

        {/* Sub-navigation bar */}
        <div className="border-t border-white/15 bg-[#17324F]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2 py-2.5">
            {sectionLinks.map((lnk) => (
              <Link
                key={lnk.id}
                to={lnk.to}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm whitespace-nowrap ${
                  lnk.id === section
                    ? 'bg-white text-[#0F2238]'
                    : 'text-white/85 hover:bg-white/10'
                }`}
              >
                {lnk.label}
              </Link>
            ))}
            <Link
              to="/languages"
              className="ml-auto px-3 py-1.5 text-xs font-medium text-[#9DD5B8] hover:text-white"
            >
              22 Languages →
            </Link>
          </div>
        </div>
      </section>

      {/* Authoritative English Legal Term Preservation Notice */}
      <div className="bg-[#FDF8EC] border-b border-[#E5D4A1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-start gap-2.5 text-xs text-[#5C430D]">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#7A5912]" aria-hidden="true" />
          <p className="leading-relaxed">{t.legalBanner}</p>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
        {/* Services Overview (shown on home & services) */}
        {(section === 'home' || section === 'services') && (
          <div>
            <h2 className="text-2xl font-bold text-[#0F2238] mb-2">{t.servicesHub.title}</h2>
            <p className="text-sm text-[#4A5A54] mb-6 max-w-3xl">{t.servicesHub.subtitle}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.servicesHub.items.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group border border-[#DDE4E0] bg-white p-6 hover:border-[#14452F] flex flex-col justify-between motion-surface"
                >
                  <div>
                    <p className="font-mono text-xs text-[#14452F] mb-1.5">{item.legalTerm}</p>
                    <h3 className="text-lg font-semibold text-[#0F2238] group-hover:text-[#14452F]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4A5A54] leading-relaxed">{item.desc}</p>
                  </div>
                  <span className="mt-4 pt-3 border-t border-[#EFF3F1] inline-flex items-center gap-1 text-xs font-semibold text-[#14452F]">
                    {t.servicesHub.viewEnglishGuide}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* FAQs (shown on home & faqs) */}
        {(section === 'home' || section === 'faqs') && (
          <div className={section === 'home' ? 'pt-10 border-t border-[#DDE4E0]' : ''}>
            <h2 className="text-2xl font-bold text-[#0F2238] mb-2">{t.faqs.title}</h2>
            <p className="text-sm text-[#4A5A54] mb-6">{t.faqs.subtitle}</p>
            <div className="divide-y divide-[#DDE4E0] border-t border-b border-[#DDE4E0] max-w-4xl">
              {t.faqs.items.map((faq) => (
                <details key={faq.q} className="group py-4">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer text-sm font-semibold text-[#0F2238] list-none">
                    <span>{faq.q}</span>
                    <ChevronDown
                      className="w-4 h-4 text-[#5E6E68] shrink-0 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-sm text-[#4A5A54] leading-relaxed pr-6">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        )}

        {/* Contact Form (shown on home & contact) */}
        {(section === 'home' || section === 'contact') && (
          <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-start ${section === 'home' ? 'pt-10 border-t border-[#DDE4E0]' : ''}`}>
            <div className="lg:col-span-4 space-y-5">
              <div className="bg-[#0F2238] text-white p-6 space-y-4">
                <p className="text-xs font-semibold text-[#9DD5B8]">{t.contactPage.whatsappLabel}</p>
                <p className="text-2xl font-bold tabular-nums">{SITE.whatsappDisplay}</p>
                <p className="text-xs text-white/75 leading-relaxed">{t.contactPage.noLoginNote}</p>
                <div className="space-y-2.5">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-medium bg-[#14452F] text-white rounded-sm hover:bg-[#1B5A3D]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    {t.contactPage.whatsappLabel}
                  </a>
                  <a
                    href={SITE.telHref}
                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-medium border border-white/30 text-white rounded-sm hover:bg-white/10"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    {t.contactPage.callLabel}
                  </a>
                </div>
              </div>
              <p className="text-xs text-[#5E6E68] leading-relaxed">
                {EDITORIAL_REVIEW_INFO.author} · {EDITORIAL_REVIEW_INFO.lastUpdated}
              </p>
            </div>
            <div className="lg:col-span-8">
              <EnquiryForm
                sourcePage={buildLocalizedPath(section === 'contact' ? '/contact' : '/', lang)}
                heading={t.contactPage.formHeading}
                subheading={t.contactPage.formSubheading}
              />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
