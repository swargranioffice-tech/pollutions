import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  MessageCircle,
  Paperclip,
  Phone,
  X,
} from 'lucide-react';
import {
  APPROVAL_STATUS_OPTIONS,
  buildServiceWhatsAppUrl,
  ENQUIRY_FACILITIES,
  ENQUIRY_SERVICE_OPTIONS,
  INDIAN_STATES_AND_UTS,
  INDUSTRY_OPTIONS,
  PREFERRED_CONTACT_OPTIONS,
  SITE,
  UPLOAD_CONSTRAINTS,
  type EnquiryFacilityId,
} from '../lib/site';
import { getLeadAttribution } from '../lib/leadTracking';
import { parseLocalizedPath, type ActiveLocale } from '../data/languages';
import { Button } from './ui/Button';

const FORM_LABELS: Record<
  ActiveLocale,
  {
    detailedTab: string;
    callbackTab: string;
    name: string;
    company: string;
    phone: string;
    email: string;
    optional: string;
    state: string;
    district: string;
    city: string;
    industry: string;
    service: string;
    approval: string;
    preferredContact: string;
    message: string;
    messageCallback: string;
    upload: string;
    submit: string;
    submitCallback: string;
    submitting: string;
    noLoginNote: string;
    defaultSubheading: string;
  }
> = {
  en: {
    detailedTab: 'Detailed Enquiry',
    callbackTab: 'Request Callback',
    name: 'Name *',
    company: 'Company Name',
    phone: 'Mobile Number *',
    email: 'Email',
    optional: '(Optional)',
    state: 'State / Union Territory *',
    district: 'District',
    city: 'City / Industrial Area',
    industry: 'Industry',
    service: 'Service Required *',
    approval: 'Existing Approval Status',
    preferredContact: 'Preferred Communication Method',
    message: 'Project Description *',
    messageCallback: 'Project Description & Preferred Time (Optional)',
    upload: 'Optional Supporting Document',
    submit: 'Submit Enquiry',
    submitCallback: 'Request Callback',
    submitting: 'Submitting Request...',
    noLoginNote: 'No login or account required. Information is used strictly to respond to your enquiry.',
    defaultSubheading: 'Submit directly without signup or login. Prefer instant chat? Use WhatsApp or click-to-call below.',
  },
  bn: {
    detailedTab: 'বিস্তারিত অনুসন্ধান / Detailed Enquiry',
    callbackTab: 'কলব্যাক অনুরোধ / Callback',
    name: 'নাম / Name *',
    company: 'প্রতিষ্ঠানের নাম / Company Name',
    phone: 'মোবাইল নম্বর / Mobile Number *',
    email: 'ইমেল / Email',
    optional: '(ঐচ্ছিক)',
    state: 'রাজ্য / কেন্দ্রশাসিত অঞ্চল / State *',
    district: 'জেলা / District',
    city: 'শহর / শিল্পাঞ্চল / City',
    industry: 'শিল্প বিভাগ / Industry',
    service: 'প্রয়োজনীয় পরিষেবা / Service Required *',
    approval: 'বর্তমান অনুমোদন স্থিতি / Approval Status',
    preferredContact: 'যোগাযোগের মাধ্যম / Preferred Contact',
    message: 'প্রকল্পের বিবরণ / Project Description *',
    messageCallback: 'প্রকল্পের বিবরণ ও সুবিধাজনক সময় (ঐচ্ছিক)',
    upload: 'সহায়ক নথি সংযুক্ত করুন (ঐচ্ছিক / Document)',
    submit: 'অনুসন্ধান জমা দিন / Submit Enquiry',
    submitCallback: 'কলব্যাক অনুরোধ পাঠান / Request Callback',
    submitting: 'জমা দেওয়া হচ্ছে...',
    noLoginNote: 'কোনো লগইন বা অ্যাকাউন্টের প্রয়োজন নেই। প্রদত্ত তথ্য কেবল আপনার অনুসন্ধানের উত্তর দিতে ব্যবহৃত হয়।',
    defaultSubheading: 'লগইন ছাড়াই সরাসরি ফর্ম জমা দিন অথবা নিচে WhatsApp বা ফোনে যোগাযোগ করুন।',
  },
  hi: {
    detailedTab: 'विस्तृत पूछताछ / Detailed Enquiry',
    callbackTab: 'कॉलबैक अनुरोध / Callback',
    name: 'नाम / Name *',
    company: 'कंपनी का नाम / Company Name',
    phone: 'मोबाइल नंबर / Mobile Number *',
    email: 'ईमेल / Email',
    optional: '(वैकल्पिक)',
    state: 'राज्य / केंद्र शासित प्रदेश / State *',
    district: 'ज़िला / District',
    city: 'शहर / औद्योगिक क्षेत्र / City',
    industry: 'उद्योग श्रेणी / Industry',
    service: 'आवश्यक सेवा / Service Required *',
    approval: 'वर्तमान स्वीकृति स्थिति / Approval Status',
    preferredContact: 'संपर्क का पसंदीदा माध्यम / Preferred Contact',
    message: 'परियोजना विवरण / Project Description *',
    messageCallback: 'परियोजना विवरण एवं उपयुक्त समय (वैकल्पिक)',
    upload: 'सहायक दस्तावेज़ संलग्न करें (वैकल्पिक / Document)',
    submit: 'पूछताछ भेजें / Submit Enquiry',
    submitCallback: 'कॉलबैक अनुरोध भेजें / Request Callback',
    submitting: 'अनुरोध भेजा जा रहा है...',
    noLoginNote: 'किसी लॉगिन या खाते की आवश्यकता नहीं है। जानकारी केवल आपकी पूछताछ का उत्तर देने के लिए उपयोग होती है।',
    defaultSubheading: 'बिना लॉगिन के सीधे फ़ॉर्म जमा करें या नीचे WhatsApp अथवा कॉल से संपर्क करें।',
  },
};

interface EnquiryFormProps {
  defaultService?: string;
  defaultFacility?: EnquiryFacilityId;
  defaultEnquiryType?: 'consultation' | 'callback';
  sourcePage?: string;
  compact?: boolean;
  heading?: string;
  subheading?: string;
}

interface AttachmentState {
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  dataBase64: string;
}

interface FormState {
  enquiryType: 'consultation' | 'callback';
  name: string;
  organization: string;
  email: string;
  phone: string;
  state: string;
  district: string;
  city: string;
  industry: string;
  service: string;
  approvalStatus: string;
  preferredContact: string;
  message: string;
  website: string; // Honeypot
}

interface FieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  state?: string;
  industry?: string;
  service?: string;
  approvalStatus?: string;
  message?: string;
  attachment?: string;
}

interface SubmissionSuccess {
  referenceId: string;
  receivedAt: string;
  service: string;
  name: string;
  attachmentAccepted: boolean;
  facilityTitle: string;
}

function makeKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `k-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function EnquiryForm({
  defaultService,
  defaultFacility = 'general-consultation',
  defaultEnquiryType = 'consultation',
  sourcePage = '/',
  compact = false,
  heading,
  subheading,
}: EnquiryFormProps) {
  const uid = useId();
  const activeLocale = parseLocalizedPath(sourcePage).lang;
  const fl = FORM_LABELS[activeLocale] || FORM_LABELS.en;
  const facilityConfig =
    ENQUIRY_FACILITIES.find((f) => f.id === defaultFacility) ?? ENQUIRY_FACILITIES[0];

  const resolvedDefaultService =
    defaultService && (ENQUIRY_SERVICE_OPTIONS as readonly string[]).includes(defaultService)
      ? defaultService
      : facilityConfig.defaultService;

  const [form, setForm] = useState<FormState>({
    enquiryType: defaultEnquiryType,
    name: '',
    organization: '',
    email: '',
    phone: '',
    state: '',
    district: '',
    city: '',
    industry: '',
    service: resolvedDefaultService,
    approvalStatus: '',
    preferredContact: PREFERRED_CONTACT_OPTIONS[0],
    message: '',
    website: '',
  });
  const [attachment, setAttachment] = useState<AttachmentState | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);
  const formStartedAtRef = useRef<number>(Date.now());
  const idempotencyKeyRef = useRef<string>(makeKey());
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync defaults when user switches enquiry facility tab on ContactPage
  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      service: resolvedDefaultService,
    }));
    setSuccess(null);
    setServerError(null);
    idempotencyKeyRef.current = makeKey();
    formStartedAtRef.current = Date.now();
  }, [defaultFacility, resolvedDefaultService]);

  const markEdited = () => {
    // Allow a fresh submission if the user edits fields after a duplicate/error response
    if (serverError) setServerError(null);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setErrors((prev) => ({ ...prev, attachment: undefined }));
    const file = event.target.files?.[0];
    if (!file) {
      setAttachment(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const hasAllowedExt = UPLOAD_CONSTRAINTS.allowedExtensions.some((ext) =>
      lowerName.endsWith(ext)
    );
    if (!hasAllowedExt) {
      setErrors((prev) => ({
        ...prev,
        attachment: 'Please attach a PDF, PNG, JPG, CSV, or TXT file only.',
      }));
      event.target.value = '';
      setAttachment(null);
      return;
    }

    if (file.size === 0) {
      setErrors((prev) => ({ ...prev, attachment: 'The selected file is empty.' }));
      event.target.value = '';
      setAttachment(null);
      return;
    }

    if (file.size > UPLOAD_CONSTRAINTS.maxBytes) {
      setErrors((prev) => ({
        ...prev,
        attachment: `File exceeds the ${UPLOAD_CONSTRAINTS.maxLabel} maximum size.`,
      }));
      event.target.value = '';
      setAttachment(null);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] || '' : result;
      setAttachment({
        originalName: file.name,
        mimeType: file.type || '',
        sizeBytes: file.size,
        dataBase64: base64,
      });
    };
    reader.onerror = () => {
      setErrors((prev) => ({
        ...prev,
        attachment: 'Unable to read the selected file. Please try again.',
      }));
      setAttachment(null);
    };
    reader.readAsDataURL(file);
  };

  const clearAttachment = () => {
    setAttachment(null);
    setErrors((prev) => ({ ...prev, attachment: undefined }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (
      form.enquiryType === 'consultation' &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      next.email = 'Please enter a valid work or personal email address.';
    } else if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.phone = 'Please enter a valid 10-digit Indian mobile or WhatsApp number.';
    }
    if (!form.state) {
      next.state = 'Please select the state or union territory.';
    }
    if (!form.service) {
      next.service = 'Please select a service area.';
    }
    if (form.enquiryType === 'consultation' && form.message.trim().length < 15) {
      next.message =
        'Please share a brief project description (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setServerError(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const attribution = getLeadAttribution(sourcePage);
    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enquiryType: form.enquiryType,
          enquiryCategory: defaultFacility,
          name: form.name.trim(),
          organization: form.organization.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          state: form.state,
          district: form.district.trim(),
          city: form.city.trim(),
          industry: form.industry,
          service: form.service,
          approvalStatus: form.approvalStatus,
          preferredContact: form.preferredContact,
          message: form.message.trim(),
          attachment: attachment
            ? {
                originalName: attachment.originalName,
                mimeType: attachment.mimeType,
                dataBase64: attachment.dataBase64,
              }
            : null,
          sourcePage,
          landingPage: attribution.landingPage,
          leadSource: attribution.leadSource,
          website: form.website,
          formStartedAt: formStartedAtRef.current,
          idempotencyKey: idempotencyKeyRef.current,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        referenceId?: string;
        receivedAt?: string;
        attachmentAccepted?: boolean;
      };

      if (!response.ok || !payload.referenceId) {
        setServerError(
          payload.error ||
            `We could not submit your request right now. Please reach us directly on WhatsApp at ${SITE.whatsappDisplay}.`
        );
        return;
      }

      setSuccess({
        referenceId: payload.referenceId,
        receivedAt: payload.receivedAt || new Date().toISOString(),
        service: form.service,
        name: form.name.trim(),
        attachmentAccepted: Boolean(payload.attachmentAccepted),
        facilityTitle: facilityConfig.title,
      });
    } catch {
      setServerError(
        `Network error while sending your enquiry. You can also connect directly on WhatsApp at ${SITE.whatsappDisplay}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    const whatsappFollowup = buildServiceWhatsAppUrl(
      `${success.service} (Ref: ${success.referenceId})`,
      success.facilityTitle
    );
    return (
      <div className="bg-white border border-[#C8D3CD] p-6 sm:p-8" role="status">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#14452F] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-[#0F2238]">Enquiry Recorded</h3>
            <p className="text-sm text-[#4A5A54] leading-relaxed">
              Thank you, {success.name}. Your{' '}
              {form.enquiryType === 'callback' ? 'callback request' : 'technical enquiry'} for{' '}
              <strong className="font-semibold text-[#0F2238]">{success.service}</strong> has been
              received securely.
              {success.attachmentAccepted
                ? ' Your attached document has been validated and stored privately.'
                : ''}
            </p>
            <div className="bg-[#F7F9F8] border border-[#DDE4E0] px-4 py-3 text-sm">
              <span className="text-[#5E6E68]">Reference ID: </span>
              <span className="font-mono font-medium tabular-nums text-[#0F2238]">
                {success.referenceId}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={whatsappFollowup}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#14452F] text-white rounded-sm hover:bg-[#0B291B] motion-surface"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Continue on WhatsApp
              </a>
              <a
                href={SITE.telHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-[#0F2238] text-[#0F2238] rounded-sm hover:bg-[#F7F9F8] motion-surface"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call {SITE.whatsappDisplay}
              </a>
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  setSuccess(null);
                  clearAttachment();
                  setForm((prev) => ({ ...prev, message: '', website: '' }));
                  idempotencyKeyRef.current = makeKey();
                  formStartedAtRef.current = Date.now();
                }}
              >
                Submit Another
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full px-3.5 py-2.5 text-sm text-[#0F2238] bg-white border border-[#C8D3CD] rounded-sm placeholder:text-[#7D8C86] hover:border-[#5E6E68] focus:border-[#14452F] motion-surface';
  const labelBase = 'block text-xs font-semibold text-[#0F2238] mb-1.5';
  const errBase = 'text-xs text-[#9E2A2B] mt-1';

  const displayHeading = heading || facilityConfig.title;
  const displaySubheading = subheading || fl.defaultSubheading;

  const prefilledWhatsAppHref = buildServiceWhatsAppUrl(form.service, facilityConfig.title);

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white border border-[#DDE4E0] ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'}`}
    >
      <div className="space-y-2 mb-5">
        <h3 className={`${compact ? 'text-xl' : 'text-2xl'} font-semibold text-[#0F2238]`}>
          {displayHeading}
        </h3>
        <p className="text-sm text-[#4A5A54] leading-relaxed">{displaySubheading}</p>
      </div>

      {/* Mode Switch + Quick WhatsApp / Call Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div
          className="inline-flex items-center p-1 bg-[#EFF3F1] rounded-sm"
          role="tablist"
          aria-label="Enquiry type"
        >
          <button
            type="button"
            role="tab"
            aria-selected={form.enquiryType === 'consultation'}
            onClick={() => setForm((p) => ({ ...p, enquiryType: 'consultation' }))}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm motion-surface cursor-pointer whitespace-nowrap ${
              form.enquiryType === 'consultation'
                ? 'bg-white text-[#0F2238] shadow-xs'
                : 'text-[#4A5A54] hover:text-[#0F2238]'
            }`}
          >
            {fl.detailedTab}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={form.enquiryType === 'callback'}
            onClick={() => setForm((p) => ({ ...p, enquiryType: 'callback' }))}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm motion-surface cursor-pointer whitespace-nowrap ${
              form.enquiryType === 'callback'
                ? 'bg-white text-[#0F2238] shadow-xs'
                : 'text-[#4A5A54] hover:text-[#0F2238]'
            }`}
          >
            {fl.callbackTab}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
          <a
            href={prefilledWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#14452F] hover:underline underline-offset-4 whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            WhatsApp this service
          </a>
          <a
            href={SITE.telHref}
            className="inline-flex items-center gap-1.5 text-[#0F2238] hover:underline underline-offset-4 whitespace-nowrap tabular-nums"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            Call {SITE.whatsappDisplay}
          </a>
        </div>
      </div>

      {/* Honeypot field hidden from assistive tech and sighted users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${uid}-name`} className={labelBase}>
            {fl.name}
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={inputBase}
            value={form.name}
            onChange={(e) => {
              markEdited();
              setForm((p) => ({ ...p, name: e.target.value }));
            }}
          />
          {errors.name && <p className={errBase}>{errors.name}</p>}
        </div>

        <div>
          <label htmlFor={`${uid}-org`} className={labelBase}>
            {fl.company}
          </label>
          <input
            id={`${uid}-org`}
            type="text"
            autoComplete="organization"
            placeholder="Company / facility / institution"
            className={inputBase}
            value={form.organization}
            onChange={(e) => {
              markEdited();
              setForm((p) => ({ ...p, organization: e.target.value }));
            }}
          />
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className={labelBase}>
            {fl.phone}
          </label>
          <input
            id={`${uid}-phone`}
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98XXXXXXXX"
            className={inputBase}
            value={form.phone}
            onChange={(e) => {
              markEdited();
              setForm((p) => ({ ...p, phone: e.target.value }));
            }}
          />
          {errors.phone && <p className={errBase}>{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor={`${uid}-email`} className={labelBase}>
            {fl.email} {form.enquiryType === 'consultation' ? '*' : fl.optional}
          </label>
          <input
            id={`${uid}-email`}
            type="email"
            required={form.enquiryType === 'consultation'}
            autoComplete="email"
            placeholder={SITE.emailPlaceholder}
            className={inputBase}
            value={form.email}
            onChange={(e) => {
              markEdited();
              setForm((p) => ({ ...p, email: e.target.value }));
            }}
          />
          {errors.email && <p className={errBase}>{errors.email}</p>}
        </div>

        <div>
          <label htmlFor={`${uid}-state`} className={labelBase}>
            {fl.state}
          </label>
          <select
            id={`${uid}-state`}
            required
            className={inputBase}
            value={form.state}
            onChange={(e) => {
              markEdited();
              setForm((p) => ({ ...p, state: e.target.value }));
            }}
          >
            <option value="">Select state or UT</option>
            {INDIAN_STATES_AND_UTS.map((stateName) => (
              <option key={stateName} value={stateName}>
                {stateName}
              </option>
            ))}
          </select>
          {errors.state && <p className={errBase}>{errors.state}</p>}
        </div>

        <div>
          <label htmlFor={`${uid}-district`} className={labelBase}>
            {fl.district}
          </label>
          <input
            id={`${uid}-district`}
            type="text"
            placeholder="e.g., Howrah, Ahmedabad, Pune"
            className={inputBase}
            value={form.district}
            onChange={(e) => {
              markEdited();
              setForm((p) => ({ ...p, district: e.target.value }));
            }}
          />
        </div>

        <div>
          <label htmlFor={`${uid}-city`} className={labelBase}>
            {fl.city}
          </label>
          <input
            id={`${uid}-city`}
            type="text"
            placeholder="e.g., Dankuni, Sankrail, Vatva GIDC"
            className={inputBase}
            value={form.city}
            onChange={(e) => {
              markEdited();
              setForm((p) => ({ ...p, city: e.target.value }));
            }}
          />
        </div>

        <div>
          <label htmlFor={`${uid}-industry`} className={labelBase}>
            {fl.industry}
          </label>
          <select
            id={`${uid}-industry`}
            className={inputBase}
            value={form.industry}
            onChange={(e) => {
              markEdited();
              setForm((p) => ({ ...p, industry: e.target.value }));
            }}
          >
            <option value="">Select industry (optional)</option>
            {INDUSTRY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.industry && <p className={errBase}>{errors.industry}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-service`} className={labelBase}>
            {fl.service}
          </label>
          <select
            id={`${uid}-service`}
            required
            className={inputBase}
            value={form.service}
            onChange={(e) => {
              markEdited();
              setForm((p) => ({ ...p, service: e.target.value }));
            }}
          >
            {ENQUIRY_SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && <p className={errBase}>{errors.service}</p>}
        </div>

        <div>
          <label htmlFor={`${uid}-approval`} className={labelBase}>
            {fl.approval}
          </label>
          <select
            id={`${uid}-approval`}
            className={inputBase}
            value={form.approvalStatus}
            onChange={(e) => {
              markEdited();
              setForm((p) => ({ ...p, approvalStatus: e.target.value }));
            }}
          >
            <option value="">Select current status (optional)</option>
            {APPROVAL_STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.approvalStatus && <p className={errBase}>{errors.approvalStatus}</p>}
        </div>

        <div>
          <label htmlFor={`${uid}-contact-method`} className={labelBase}>
            {fl.preferredContact}
          </label>
          <select
            id={`${uid}-contact-method`}
            className={inputBase}
            value={form.preferredContact}
            onChange={(e) => {
              markEdited();
              setForm((p) => ({ ...p, preferredContact: e.target.value }));
            }}
          >
            {PREFERRED_CONTACT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-message`} className={labelBase}>
            {form.enquiryType === 'callback' ? fl.messageCallback : fl.message}
          </label>
          <textarea
            id={`${uid}-message`}
            rows={compact ? 3 : 4}
            required={form.enquiryType === 'consultation'}
            placeholder={facilityConfig.placeholder}
            className={inputBase}
            value={form.message}
            onChange={(e) => {
              markEdited();
              setForm((p) => ({ ...p, message: e.target.value }));
            }}
          />
          {errors.message && <p className={errBase}>{errors.message}</p>}
        </div>

        {/* Optional Document Upload */}
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-file`} className={labelBase}>
            {fl.upload} (PDF, PNG, JPG, CSV, or TXT · Max {UPLOAD_CONSTRAINTS.maxLabel})
          </label>
          <div className="border border-dashed border-[#C8D3CD] bg-[#F7F9F8] px-4 py-3 rounded-sm flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0 text-xs text-[#4A5A54]">
              <Paperclip className="w-4 h-4 text-[#14452F] shrink-0" aria-hidden="true" />
              {attachment ? (
                <span className="truncate font-medium text-[#0F2238]">
                  {attachment.originalName} ({formatBytes(attachment.sizeBytes)})
                </span>
              ) : (
                <span>
                  Attach a consent copy, notice, process note, or BOQ (validated &amp; stored
                  privately on the server).
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <input
                ref={fileInputRef}
                id={`${uid}-file`}
                type="file"
                accept={UPLOAD_CONSTRAINTS.allowedExtensions.join(',')}
                onChange={handleFileChange}
                className="sr-only"
              />
              <label
                htmlFor={`${uid}-file`}
                className="px-3 py-1.5 text-xs font-semibold bg-white border border-[#C8D3CD] rounded-sm text-[#0F2238] hover:border-[#14452F] cursor-pointer motion-surface"
              >
                {attachment ? 'Replace File' : 'Choose File'}
              </label>
              {attachment && (
                <button
                  type="button"
                  onClick={clearAttachment}
                  aria-label="Remove attached file"
                  className="p-1.5 text-[#5E6E68] hover:text-[#9E2A2B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
          {errors.attachment && <p className={errBase}>{errors.attachment}</p>}
        </div>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 bg-[#FDF3F2] border border-[#E6C5C3] text-[#7A1E1E] p-3.5 text-sm"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{serverError}</p>
        </div>
      )}

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Button type="submit" variant="primary" size="lg" disabled={submitting}>
          {submitting
            ? fl.submitting
            : form.enquiryType === 'callback'
              ? fl.submitCallback
              : fl.submit}
        </Button>

        <p className="text-xs text-[#5E6E68]">
          {fl.noLoginNote}
        </p>
      </div>
    </form>
  );
}
