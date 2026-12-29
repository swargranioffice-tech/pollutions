import { SITE } from '../lib/site';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Use';

  return (
    <div className="bg-white">
      <section className="bg-[#F7F9F8] border-b border-[#DDE4E0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: title }]} />
          <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-[#0F2238] tracking-tight">
            {title}
          </h1>
          <p className="mt-2 text-sm text-[#5E6E68]">
            {SITE.name} ({SITE.domain}) · Powered by {SITE.poweredBy}
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6 text-[15px] text-[#354440] leading-[1.72]">
        {isPrivacy ? (
          <>
            <p>
              {SITE.name}, powered by {SITE.poweredBy}, respects your privacy. This website is an
              open environmental information portal—we do not require user accounts, passwords, or
              logins to read content.
            </p>
            <h2 className="text-xl font-semibold text-[#0F2238] pt-2">Information We Collect</h2>
            <p>
              When you voluntarily submit a consultation enquiry or callback request, we collect the
              contact details and project information you enter (such as your name, company name,
              phone/WhatsApp number, email address, state, city, service category, and enquiry
              message).
            </p>
            <h2 className="text-xl font-semibold text-[#0F2238] pt-2">How Information Is Used</h2>
            <p>
              Enquiry details are used solely to review your environmental requirement, prepare
              relevant technical responses, and communicate with you via phone, email, or WhatsApp.
              We do not sell your contact information to third-party marketing brokers.
            </p>
            <h2 className="text-xl font-semibold text-[#0F2238] pt-2">Contact</h2>
            <p>
              For questions or removal requests regarding a past enquiry, contact us on WhatsApp at{' '}
              {SITE.whatsappDisplay}.
            </p>
          </>
        ) : (
          <>
            <p>
              Welcome to {SITE.domain}, operated by {SITE.name} and powered by {SITE.poweredBy}.
              By accessing this public portal, you agree to the terms below.
            </p>
            <h2 className="text-xl font-semibold text-[#0F2238] pt-2">Educational Purpose</h2>
            <p>
              All articles, reference tables, and summaries published in the Knowledge Hub are
              provided for general informational and educational awareness regarding Indian
              environmental frameworks. They do not constitute legal opinions or official
              government notifications. Always confirm current compliance thresholds and fees with
              the applicable CPCB, SPCB, PCC, or MoEFCC authority.
            </p>
            <h2 className="text-xl font-semibold text-[#0F2238] pt-2">Consultancy Engagements</h2>
            <p>
              Submitting an enquiry through the website or WhatsApp initiates a preliminary
              discussion and does not create a binding engineering or regulatory engagement until
              formal scope and terms are confirmed in writing.
            </p>
          </>
        )}
      </article>
    </div>
  );
}
