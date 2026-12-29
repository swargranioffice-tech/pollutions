export const SITE = {
  name: 'Pollution Consultants',
  shortName: 'Pollution Consultants',
  poweredBy: 'A2Z Waste Management Solutions',
  domain: 'pollutionconsultants.in',
  baseUrl: 'https://pollutionconsultants.in',
  whatsappDisplay: '+91 7439103014',
  whatsappDigits: '917439103014',
  telHref: 'tel:+917439103014',
  coverageLabel: 'India-wide',
  emailPlaceholder: 'name@company.in',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello Pollution Consultants, I would like to discuss an environmental compliance or technical service requirement.';
  const text = encodeURIComponent((message || defaultMsg).slice(0, 500));
  return `https://wa.me/${SITE.whatsappDigits}?text=${text}`;
}

export function buildServiceWhatsAppUrl(serviceName: string, facilityTitle?: string): string {
  const prefix = facilityTitle ? `${facilityTitle} – ` : '';
  return buildWhatsAppUrl(
    `Hello Pollution Consultants, I would like guidance on ${prefix}${serviceName}. Please share next steps.`
  );
}

export const INDIAN_STATES_AND_UTS = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi (NCT)',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
] as const;

export const ENQUIRY_SERVICE_OPTIONS = [
  'SPCB / PCC Consent (CTE & CTO)',
  'ETP / STP / ZLD Engineering',
  'Environmental Testing & Monitoring',
  'Hazardous, Bio-Medical & Industrial Waste',
  'EPR Registration & Compliance',
  'EIA, Environmental Audit & Statements',
  'Air Pollution Control & Stack Systems',
  'General Environmental Advisory',
] as const;

export const INDUSTRY_OPTIONS = [
  'Manufacturing & Engineering',
  'Pharmaceuticals & Chemicals',
  'Food, Dairy & Beverages',
  'Textiles, Dyeing & Leather',
  'Steel, Foundry & Metals',
  'Plastics, Packaging & FMCG',
  'Electronics, E-Waste & Batteries',
  'Hospitals, Clinics & Diagnostics',
  'Real Estate, Hotels & Malls',
  'Power, Cement & Mining',
  'Warehousing & Logistics',
  'Municipal / Bulk Waste Generator',
  'Other Industry / Institution',
] as const;

export const APPROVAL_STATUS_OPTIONS = [
  'New / Not Yet Applied',
  'Application Pending with Board / CPCB',
  'Active Approval (Renewal / Amendment Needed)',
  'Notice / Non-Compliance Query Received',
  'Not Sure / Need Applicability Check',
] as const;

export const PREFERRED_CONTACT_OPTIONS = [
  'WhatsApp',
  'Phone Call',
  'Email',
] as const;

export const ENQUIRY_FACILITIES = [
  {
    id: 'general-consultation',
    label: 'General Consultation',
    title: 'General Environmental Consultation',
    shortDesc: 'Broad advisory on environmental compliance, applicability, or site planning.',
    defaultService: 'General Environmental Advisory',
    placeholder: 'Briefly describe your facility, activity, location, and compliance question.',
  },
  {
    id: 'service-specific',
    label: 'Service-Specific Enquiry',
    title: 'Service-Specific Enquiry',
    shortDesc: 'Targeted technical support for a specific consultancy or regulatory service.',
    defaultService: 'SPCB / PCC Consent (CTE & CTO)',
    placeholder: 'Specify the exact service needed, plant capacity, and desired timeline.',
  },
  {
    id: 'epr-registration',
    label: 'EPR Registration',
    title: 'EPR Registration & Compliance Enquiry',
    shortDesc: 'Plastic, E-Waste, Battery, Tyre, Used Oil, or Non-Ferrous Metal EPR filings.',
    defaultService: 'EPR Registration & Compliance',
    placeholder: 'Mention your role (Producer / Importer / Brand Owner / Recycler) and waste stream.',
  },
  {
    id: 'swm-consultancy',
    label: 'SWM Consultancy',
    title: 'SWM & Waste Management Enquiry',
    shortDesc: 'Bulk Waste Generator compliance, composting, MRF, and waste management plans.',
    defaultService: 'Hazardous, Bio-Medical & Industrial Waste',
    placeholder: 'Share estimated daily waste volume (kg/day), waste types, and municipal area.',
  },
  {
    id: 'cpcb-spcb-consent',
    label: 'CPCB / SPCB Consent',
    title: 'CPCB / SPCB / WBPCB Consent Enquiry',
    shortDesc: 'Fresh CTE, CTO, renewals, expansions, and Silpa Sathi / OCMMS filings.',
    defaultService: 'SPCB / PCC Consent (CTE & CTO)',
    placeholder: 'Include Red/Orange/Green category (if known), investment slab, and consent stage.',
  },
  {
    id: 'technical-testing',
    label: 'Technical Testing',
    title: 'Environmental Testing & Monitoring Enquiry',
    shortDesc: 'Water, wastewater, ambient air, stack emission, and noise monitoring coordination.',
    defaultService: 'Environmental Testing & Monitoring',
    placeholder: 'List matrices (water/effluent/air/stack/noise), number of stacks/points, and frequency.',
  },
  {
    id: 'etp-stp',
    label: 'ETP / STP / ZLD',
    title: 'ETP / STP / ZLD Engineering Enquiry',
    shortDesc: 'New plant sizing, retrofit, troubleshooting, or reuse engineering.',
    defaultService: 'ETP / STP / ZLD Engineering',
    placeholder: 'Share expected flow rate (KLD), effluent/sewage type, and discharge or reuse target.',
  },
  {
    id: 'environmental-clearance',
    label: 'Environmental Clearance',
    title: 'Environmental Clearance (EC / EIA) Enquiry',
    shortDesc: 'Category A/B1/B2 screening, ToR, EIA/EMP reports, and half-yearly compliance.',
    defaultService: 'EIA, Environmental Audit & Statements',
    placeholder: 'Describe project type, built-up area or production capacity, and current status.',
  },
  {
    id: 'industrial-compliance',
    label: 'Industrial Compliance',
    title: 'Industrial Compliance & Audit Enquiry',
    shortDesc: 'Form V statements, environmental audits, hazardous waste, and notice replies.',
    defaultService: 'EIA, Environmental Audit & Statements',
    placeholder: 'Share active consents, upcoming audit/return deadline, or specific board notice.',
  },
  {
    id: 'bulk-quotation',
    label: 'Bulk Quotation',
    title: 'Bulk / Multi-Site Quotation Enquiry',
    shortDesc: 'Consolidated proposals for multi-plant groups, estates, or annual retainers.',
    defaultService: 'General Environmental Advisory',
    placeholder: 'Outline number of sites/states, consolidated services required, and tentative schedule.',
  },
] as const;

export type EnquiryFacilityId = (typeof ENQUIRY_FACILITIES)[number]['id'];
export const ENQUIRY_FACILITY_IDS = ENQUIRY_FACILITIES.map((f) => f.id) as readonly EnquiryFacilityId[];

export const UPLOAD_CONSTRAINTS = {
  maxBytes: 3 * 1024 * 1024, // 3 MB
  maxLabel: '3 MB',
  allowedExtensions: ['.pdf', '.png', '.jpg', '.jpeg', '.csv', '.txt'] as readonly string[],
  allowedMimeTypes: [
    'application/pdf',
    'image/png',
    'image/jpeg',
    'text/csv',
    'text/plain',
  ] as readonly string[],
} as const;
