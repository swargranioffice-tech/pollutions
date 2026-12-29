import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import { SERVICES } from './src/data/services.ts';
import { KNOWLEDGE_ARTICLES } from './src/data/knowledgeHub.ts';
import { CATALOG_SERVICES, PILLARS } from './src/data/catalog.ts';
import { STATE_LOCATIONS } from './src/data/locations.ts';
import { KNOWLEDGE_AUDIENCES, KNOWLEDGE_TOPICS } from './src/data/knowledgeCentre.ts';
import { ALL_DEPARTMENT_SERVICES } from './src/data/eprWasteDept.ts';
import { ALL_STATE_AND_UT_BOARDS } from './src/data/boardsDirectory.ts';
import { getIndexableGeoNodes, getIndexableLocationServices } from './src/data/geoEngine.ts';
import { buildLocalizedPath, getLanguageMeta, LOCALIZED_CORE_PATHS } from './src/data/languages.ts';
import { resolveRouteSeo } from './src/lib/seo.ts';
import {
  APPROVAL_STATUS_OPTIONS,
  ENQUIRY_FACILITY_IDS,
  ENQUIRY_SERVICE_OPTIONS,
  INDIAN_STATES_AND_UTS,
  INDUSTRY_OPTIONS,
  PREFERRED_CONTACT_OPTIONS,
  SITE,
  UPLOAD_CONSTRAINTS,
} from './src/lib/site.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.jsonl');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');

// Safety check ensuring storage paths stay strictly confined inside DATA_DIR
if (
  !ENQUIRIES_FILE.startsWith(DATA_DIR + path.sep) ||
  !UPLOADS_DIR.startsWith(DATA_DIR + path.sep)
) {
  throw new Error('Invalid enquiry storage path.');
}

// In-memory rate limiter for public enquiry forms (per IP, sliding 15 min window)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;
const ipHits = new Map<string, number[]>();

// Duplicate submission protection (per content fingerprint, 2 minute TTL)
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;
const recentFingerprints = new Map<string, number>();

function isDuplicateSubmission(fingerprint: string): boolean {
  const now = Date.now();
  const prev = recentFingerprints.get(fingerprint);
  if (prev && now - prev < DUPLICATE_WINDOW_MS) {
    return true;
  }
  recentFingerprints.set(fingerprint, now);
  if (recentFingerprints.size > 2000) {
    for (const [key, ts] of recentFingerprints.entries()) {
      if (now - ts >= DUPLICATE_WINDOW_MS) recentFingerprints.delete(key);
    }
  }
  return false;
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);

  // Opportunistic cleanup so memory stays bounded
  if (ipHits.size > 2000) {
    for (const [key, list] of ipHits.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) ipHits.delete(key);
      else ipHits.set(key, fresh);
    }
  }
  return false;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function safeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  // Strip control characters except newline/tab
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

function getCanonicalOrigin(): string {
  const configured = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (configured && /^https?:\/\//i.test(configured)) return configured;
  return SITE.baseUrl;
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function buildSsrHead(pathname: string): string {
  const meta = resolveRouteSeo(pathname);
  const origin = getCanonicalOrigin();
  const canonicalUrl = `${origin}${meta.canonicalPath}`;
  const ogType = meta.ogType || 'website';

  const headTags = [
    `<title>${escapeHtmlAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    meta.noindex ? `<meta name="robots" content="noindex,follow" />` : '',
    `<meta property="og:type" content="${escapeHtmlAttr(ogType)}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(SITE.name)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
  ];

  // hreflang alternates for localized core hubs (en-IN, bn-IN, hi-IN, x-default)
  if (meta.hreflangAlternates && meta.hreflangAlternates.length > 0) {
    for (const alt of meta.hreflangAlternates) {
      headTags.push(
        `<link rel="alternate" hreflang="${escapeHtmlAttr(alt.hreflang)}" href="${escapeHtmlAttr(`${origin}${alt.path}`)}" />`
      );
    }
  }

  // Optional search engine verification & GA4 (strictly server-side env vars; regex-validated)
  const gscCode = (process.env.GOOGLE_SITE_VERIFICATION || '').trim();
  if (gscCode && /^[A-Za-z0-9_-]{8,120}$/.test(gscCode)) {
    headTags.push(`<meta name="google-site-verification" content="${escapeHtmlAttr(gscCode)}" />`);
  }
  const bingCode = (process.env.BING_SITE_VERIFICATION || '').trim();
  if (bingCode && /^[A-Za-z0-9_-]{8,120}$/.test(bingCode)) {
    headTags.push(`<meta name="msvalidate.01" content="${escapeHtmlAttr(bingCode)}" />`);
  }
  const gaId = (process.env.GA_MEASUREMENT_ID || '').trim();
  if (gaId && /^G-[A-Z0-9]{6,16}$/.test(gaId)) {
    headTags.push(
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${escapeHtmlAttr(gaId)}"></script>`,
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${escapeHtmlAttr(gaId)}');</script>`
    );
  }

  headTags.push(`<script type="application/ld+json">${safeJsonLd(meta.jsonLd)}</script>`);
  return headTags.filter(Boolean).join('\n    ');
}

function buildReferenceId(): string {
  const d = new Date();
  const ymd = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(
    d.getUTCDate()
  ).padStart(2, '0')}`;
  const code = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `PC-${ymd}-${code}`;
}

interface ValidatedUpload {
  originalName: string;
  extension: string;
  mimeType: string;
  sizeBytes: number;
  sha256: string;
  buffer: Buffer;
}

function validateAttachmentPayload(raw: unknown): { ok: true; value: ValidatedUpload | null } | { ok: false; error: string } {
  if (raw === undefined || raw === null) return { ok: true, value: null };
  if (typeof raw !== 'object') return { ok: false, error: 'Invalid document attachment payload.' };

  const obj = raw as Record<string, unknown>;
  const rawName = sanitizeText(obj.originalName, 160);
  const rawMime = sanitizeText(obj.mimeType, 80).toLowerCase();
  const rawData = typeof obj.dataBase64 === 'string' ? obj.dataBase64.trim() : '';

  if (!rawName || !rawData) {
    return { ok: false, error: 'Attached document is missing name or content.' };
  }

  // Keep basename only, stripping any directory separators
  const baseName = path.basename(rawName.replace(/\\/g, '/'));
  const ext = path.extname(baseName).toLowerCase();
  if (!(UPLOAD_CONSTRAINTS.allowedExtensions as readonly string[]).includes(ext)) {
    return { ok: false, error: 'Only PDF, PNG, JPG, CSV, or TXT attachments are allowed.' };
  }

  const expectedMime =
    rawMime ||
    (ext === '.pdf'
      ? 'application/pdf'
      : ext === '.png'
        ? 'image/png'
        : ext === '.jpg' || ext === '.jpeg'
          ? 'image/jpeg'
          : ext === '.csv'
            ? 'text/csv'
            : 'text/plain');

  if (!(UPLOAD_CONSTRAINTS.allowedMimeTypes as readonly string[]).includes(expectedMime)) {
    return { ok: false, error: 'Unsupported document file type.' };
  }

  // Strip optional data-URI prefix if supplied
  const cleanedBase64 = rawData.replace(/^data:[^;]+;base64,/i, '').replace(/\s+/g, '');
  if (!/^[A-Za-z0-9+/=]+$/.test(cleanedBase64)) {
    return { ok: false, error: 'Invalid encoded attachment data.' };
  }

  const buffer = Buffer.from(cleanedBase64, 'base64');
  if (buffer.length === 0) {
    return { ok: false, error: 'Attached file is empty.' };
  }
  if (buffer.length > UPLOAD_CONSTRAINTS.maxBytes) {
    return { ok: false, error: `Attachment exceeds the ${UPLOAD_CONSTRAINTS.maxLabel} maximum size.` };
  }

  // Magic-byte content verification to block spoofed/executable files
  if (ext === '.pdf') {
    if (buffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
      return { ok: false, error: 'PDF attachment failed file-integrity validation.' };
    }
  } else if (ext === '.png') {
    const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    if (buffer.length < 8 || !buffer.subarray(0, 8).equals(pngSig)) {
      return { ok: false, error: 'PNG attachment failed file-integrity validation.' };
    }
  } else if (ext === '.jpg' || ext === '.jpeg') {
    if (buffer.length < 3 || buffer[0] !== 0xff || buffer[1] !== 0xd8 || buffer[2] !== 0xff) {
      return { ok: false, error: 'JPEG attachment failed file-integrity validation.' };
    }
  } else if (ext === '.txt' || ext === '.csv') {
    if (buffer.includes(0x00)) {
      return { ok: false, error: 'Text/CSV attachment cannot contain binary data.' };
    }
    const head = buffer.subarray(0, 512).toString('utf8').trimStart().toLowerCase();
    if (
      head.startsWith('<!doctype') ||
      head.startsWith('<html') ||
      head.startsWith('<script') ||
      head.startsWith('<svg')
    ) {
      return { ok: false, error: 'HTML or SVG content is not permitted inside text/CSV uploads.' };
    }
  }

  const safeDisplayName = baseName.replace(/[^A-Za-z0-9._ -]/g, '_').slice(0, 120) || `document${ext}`;
  const sha256 = crypto.createHash('sha256').update(buffer).digest('hex');

  return {
    ok: true,
    value: {
      originalName: safeDisplayName,
      extension: ext,
      mimeType: expectedMime,
      sizeBytes: buffer.length,
      sha256,
      buffer,
    },
  };
}

async function sendOptionalEmailNotification(record: Record<string, unknown>): Promise<void> {
  const emailTo = (process.env.NOTIFICATION_EMAIL_TO || '').trim();
  const emailFrom = (process.env.NOTIFICATION_EMAIL_FROM || '').trim();
  const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
  const emailWebhookUrl = (process.env.EMAIL_WEBHOOK_URL || '').trim();

  const subject = `[Pollution Consultants] ${String(record.enquiryCategory)} – ${String(record.service)} (${String(record.referenceId)})`;
  const textBody = [
    `Reference ID: ${String(record.referenceId)}`,
    `Facility / Form: ${String(record.enquiryCategory)}`,
    `Service: ${String(record.service)}`,
    `Name: ${String(record.name)}`,
    `Company: ${String(record.organization || '-')}`,
    `Phone / WhatsApp: ${String(record.phone)}`,
    `Email: ${String(record.email || '-')}`,
    `Location: ${[record.city, record.district, record.state].filter(Boolean).join(', ')}`,
    `Industry: ${String(record.industry || '-')}`,
    `Existing Approval Status: ${String(record.approvalStatus || '-')}`,
    `Preferred Contact: ${String(record.preferredContact || '-')}`,
    `Source Page: ${String(record.sourcePage || '/')}`,
    `Landing Page: ${String(record.landingPage || '/')}`,
    `Lead Source: ${String(record.leadSource || 'direct')}`,
    `Attachment: ${record.hasAttachment ? 'Stored privately on server' : 'None'}`,
    '',
    'Project Description:',
    String(record.message || '-'),
  ].join('\n');

  if (resendApiKey && emailTo && emailFrom) {
    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: emailFrom,
          to: [emailTo],
          subject,
          text: textBody,
        }),
        signal: AbortSignal.timeout(4000),
      });
    } catch {
      // Enquiry is already safely recorded locally; do not fail user submission
    }
    return;
  }

  if (emailWebhookUrl && isSafeWebhookUrl(emailWebhookUrl)) {
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      const emailWebhookSecret = (process.env.EMAIL_WEBHOOK_SECRET || '').trim();
      if (emailWebhookSecret) {
        headers['X-Webhook-Secret'] = emailWebhookSecret;
      }
      await fetch(emailWebhookUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify({ subject, to: emailTo || undefined, text: textBody, lead: record }),
        signal: AbortSignal.timeout(4000),
      });
    } catch {
      // Do not fail user submission if external email relay is unreachable
    }
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  // Keep global JSON limit tight; /api/enquiries uses a route-scoped limit for optional attachments
  app.use(express.json({ limit: '32kb' }));

  // Canonical non-www 301 redirect & hardened security headers (without restricting AI Studio iframe embedding)
  app.use((req, res, next) => {
    const rawHost = (req.headers.host || '').split(':')[0].toLowerCase();
    if (IS_PROD && rawHost.startsWith('www.')) {
      const targetHost = rawHost.slice(4);
      if (targetHost === SITE.domain) {
        res.redirect(301, `https://${SITE.domain}${req.originalUrl}`);
        return;
      }
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    if (IS_PROD && req.secure) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Public lead capture endpoint (no login required, write-only, strict validation & optional private upload)
  const enquiryJsonParser = express.json({ limit: '5mb' });
  app.post('/api/enquiries', enquiryJsonParser, async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.setHeader('Retry-After', String(Math.ceil(RATE_WINDOW_MS / 1000)));
      res.status(429).json({
        error: 'Too many submissions received recently. Please try again shortly or reach us on WhatsApp.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;

    // Spam protection: honeypot field & optional rapid-bot timing check
    const honeypot = sanitizeText(body.website, 200);
    const formStartedAt = typeof body.formStartedAt === 'number' ? body.formStartedAt : null;
    const submittedTooFast =
      formStartedAt !== null && Number.isFinite(formStartedAt) && Date.now() - formStartedAt < 500;
    if (honeypot.length > 0 || submittedTooFast) {
      res.status(200).json({
        referenceId: buildReferenceId(),
        receivedAt: new Date().toISOString(),
        attachmentAccepted: false,
      });
      return;
    }

    const rawCategory = sanitizeText(body.enquiryCategory, 60);
    const enquiryCategory = (ENQUIRY_FACILITY_IDS as readonly string[]).includes(rawCategory)
      ? rawCategory
      : 'general-consultation';
    const enquiryType = body.enquiryType === 'callback' ? 'callback' : 'consultation';
    const name = sanitizeText(body.name, 120);
    const organization = sanitizeText(body.organization, 160);
    const email = sanitizeText(body.email, 160);
    const phone = sanitizeText(body.phone, 24);
    const state = sanitizeText(body.state, 80);
    const district = sanitizeText(body.district, 100);
    const city = sanitizeText(body.city, 100);
    const industry = sanitizeText(body.industry, 100);
    const service = sanitizeText(body.service, 120);
    const message = sanitizeText(body.message, 3000);
    const approvalStatus = sanitizeText(body.approvalStatus, 100);
    const preferredContact = sanitizeText(body.preferredContact, 40) || 'WhatsApp';
    const sourcePage = sanitizeText(body.sourcePage, 180);
    const landingPage = sanitizeText(body.landingPage, 180);
    const leadSource = sanitizeText(body.leadSource, 120) || 'direct';

    if (name.length < 2) {
      res.status(400).json({ error: 'Please provide your full name.' });
      return;
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      res.status(400).json({ error: 'Please provide a valid mobile or WhatsApp number.' });
      return;
    }
    if (enquiryType === 'consultation' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (!(INDIAN_STATES_AND_UTS as readonly string[]).includes(state)) {
      res.status(400).json({ error: 'Please select a valid Indian state or union territory.' });
      return;
    }
    if (industry && !(INDUSTRY_OPTIONS as readonly string[]).includes(industry)) {
      res.status(400).json({ error: 'Please select a valid industry category.' });
      return;
    }
    if (!(ENQUIRY_SERVICE_OPTIONS as readonly string[]).includes(service)) {
      res.status(400).json({ error: 'Please select a valid service required.' });
      return;
    }
    if (approvalStatus && !(APPROVAL_STATUS_OPTIONS as readonly string[]).includes(approvalStatus)) {
      res.status(400).json({ error: 'Please select a valid existing approval status.' });
      return;
    }
    if (!(PREFERRED_CONTACT_OPTIONS as readonly string[]).includes(preferredContact)) {
      res.status(400).json({ error: 'Please select a valid preferred communication method.' });
      return;
    }
    if (enquiryType === 'consultation' && message.length < 15) {
      res.status(400).json({ error: 'Please include at least a brief project description (15+ characters).' });
      return;
    }

    // Validate optional document upload before checking duplicate or writing anything to disk
    const attachmentResult = validateAttachmentPayload(body.attachment);
    if (!attachmentResult.ok) {
      res.status(400).json({ error: attachmentResult.error });
      return;
    }

    // Duplicate submission protection (content fingerprint over a 2-minute TTL)
    const idempotencyKey = sanitizeText(body.idempotencyKey, 80);
    const dupBasis = idempotencyKey
      ? `key:${idempotencyKey}`
      : `fp:${phoneDigits}|${email.toLowerCase()}|${enquiryCategory}|${service}|${message.toLowerCase().slice(0, 200)}`;
    const dupHash = crypto.createHash('sha256').update(dupBasis).digest('hex');
    if (isDuplicateSubmission(dupHash)) {
      res.status(409).json({
        error:
          'This exact enquiry was already submitted moments ago. If you need to add details, please wait a couple of minutes or message us on WhatsApp.',
      });
      return;
    }

    const referenceId = buildReferenceId();
    const receivedAt = new Date().toISOString();

    let attachmentMeta: {
      originalName: string;
      storedName: string;
      mimeType: string;
      sizeBytes: number;
      sha256: string;
    } | null = null;

    if (attachmentResult.value) {
      const uploaded = attachmentResult.value;
      const storedName = `${referenceId}-${crypto.randomBytes(6).toString('hex')}${uploaded.extension}`;
      const targetPath = path.resolve(UPLOADS_DIR, storedName);
      if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
        res.status(400).json({ error: 'Invalid upload storage destination.' });
        return;
      }
      try {
        await fs.promises.mkdir(UPLOADS_DIR, { recursive: true, mode: 0o700 });
        await fs.promises.writeFile(targetPath, uploaded.buffer, { mode: 0o600 });
        attachmentMeta = {
          originalName: uploaded.originalName,
          storedName,
          mimeType: uploaded.mimeType,
          sizeBytes: uploaded.sizeBytes,
          sha256: uploaded.sha256,
        };
      } catch (err) {
        console.error('Failed to store attachment:', err instanceof Error ? err.message : 'unknown');
        res.status(500).json({
          error: `Unable to save your attached document right now. Please submit without an attachment or send it via WhatsApp at ${SITE.whatsappDisplay}.`,
        });
        return;
      }
    }

    const record = {
      referenceId,
      receivedAt,
      enquiryType,
      enquiryCategory,
      name,
      organization,
      email,
      phone,
      state,
      district,
      city,
      industry,
      service,
      approvalStatus,
      preferredContact,
      message,
      hasAttachment: attachmentMeta !== null,
      attachment: attachmentMeta,
      sourcePage: sourcePage.startsWith('/') ? sourcePage : '/',
      landingPage: landingPage.startsWith('/') ? landingPage : '/',
      leadSource,
      brand: SITE.name,
      poweredBy: SITE.poweredBy,
    };

    try {
      await fs.promises.mkdir(DATA_DIR, { recursive: true });
      await fs.promises.appendFile(ENQUIRIES_FILE, `${JSON.stringify(record)}\n`, 'utf8');
    } catch (err) {
      console.error('Failed to persist enquiry record:', err instanceof Error ? err.message : 'unknown');
      res.status(500).json({
        error: `Unable to save your enquiry right now. Please contact us on WhatsApp at ${SITE.whatsappDisplay}.`,
      });
      return;
    }

    // Forward safe outbound lead summary (excluding internal disk filename)
    const outboundLead = {
      ...record,
      attachment: attachmentMeta
        ? {
            originalName: attachmentMeta.originalName,
            mimeType: attachmentMeta.mimeType,
            sizeBytes: attachmentMeta.sizeBytes,
            sha256: attachmentMeta.sha256,
          }
        : null,
    };

    // Optional email notification (server-side only)
    await sendOptionalEmailNotification(outboundLead);

    // Optional CRM webhook forwarding (server-side only, SSRF-guarded)
    const webhookUrl = (process.env.CRM_WEBHOOK_URL || '').trim();
    if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
      try {
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        const webhookSecret = (process.env.CRM_WEBHOOK_SECRET || '').trim();
        if (webhookSecret) {
          headers['X-Webhook-Secret'] = webhookSecret;
        }
        await fetch(webhookUrl, {
          method: 'POST',
          headers,
          body: JSON.stringify(outboundLead),
          signal: AbortSignal.timeout(4000),
        });
      } catch {
        // Enquiry is already safely recorded locally; do not fail user submission
      }
    }

    res.status(201).json({
      referenceId,
      receivedAt,
      enquiryCategory,
      attachmentAccepted: attachmentMeta !== null,
    });
  });

  // Dynamic robots.txt and quality-gated XML sitemaps for SEO crawlers
  const renderUrlsetXml = (origin: string, paths: string[]): string => {
    const uniquePaths = Array.from(new Set(paths));
    const urls = uniquePaths
      .map((p) => `  <url><loc>${escapeHtmlAttr(`${origin}${p}`)}</loc></url>`)
      .join('\n');
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
  };

  app.get('/robots.txt', (_req: Request, res: Response) => {
    const origin = getCanonicalOrigin();
    res
      .type('text/plain')
      .send(
        `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /data/\n\nSitemap: ${origin}/sitemap-index.xml\nSitemap: ${origin}/sitemap.xml\n`
      );
  });

  app.get('/sitemap-index.xml', (_req: Request, res: Response) => {
    const origin = getCanonicalOrigin();
    const sitemaps = [
      '/sitemap.xml',
      '/sitemap-locations.xml',
      '/sitemap-boards.xml',
      '/sitemap-knowledge.xml',
      '/sitemap-languages.xml',
    ];
    const entries = sitemaps
      .map((p) => `  <sitemap><loc>${escapeHtmlAttr(`${origin}${p}`)}</loc></sitemap>`)
      .join('\n');
    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</sitemapindex>`
      );
  });

  app.get('/sitemap-languages.xml', (_req: Request, res: Response) => {
    const origin = getCanonicalOrigin();
    const langPaths = [
      '/faqs',
      '/languages',
      '/search-guides',
      ...LOCALIZED_CORE_PATHS.map((p) => buildLocalizedPath(p, 'bn')),
      ...LOCALIZED_CORE_PATHS.map((p) => buildLocalizedPath(p, 'hi')),
    ];
    res.type('application/xml').send(renderUrlsetXml(origin, langPaths));
  });

  app.get('/sitemap-boards.xml', (_req: Request, res: Response) => {
    const origin = getCanonicalOrigin();
    const boardPaths = [
      '/cpcb-spcb-wbpcb',
      '/cpcb-spcb-wbpcb/cpcb',
      ...ALL_STATE_AND_UT_BOARDS.map((b) => `/cpcb-spcb-wbpcb/${b.slug}`),
    ];
    res.type('application/xml').send(renderUrlsetXml(origin, boardPaths));
  });

  app.get('/sitemap-knowledge.xml', (_req: Request, res: Response) => {
    const origin = getCanonicalOrigin();
    const knowledgePaths = [
      '/knowledge-centre',
      '/search-guides',
      ...KNOWLEDGE_AUDIENCES.map((a) => `/knowledge-centre/for/${a.slug}`),
      ...KNOWLEDGE_TOPICS.map((t) => `/knowledge-centre/${t.slug}`),
      ...KNOWLEDGE_ARTICLES.map((a) => `/knowledge-hub/${a.slug}`),
    ];
    res.type('application/xml').send(renderUrlsetXml(origin, knowledgePaths));
  });

  app.get('/sitemap-locations.xml', (_req: Request, res: Response) => {
    const origin = getCanonicalOrigin();
    const locationPaths = [
      '/locations',
      ...getIndexableGeoNodes().map((n) => `/locations/${n.slug}`),
      ...getIndexableLocationServices().map((ls) => ls.urlPath),
    ];
    res.type('application/xml').send(renderUrlsetXml(origin, locationPaths));
  });

  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    const origin = getCanonicalOrigin();
    const paths = [
      '/',
      '/about',
      '/faqs',
      '/languages',
      '/search-guides',
      ...LOCALIZED_CORE_PATHS.map((p) => buildLocalizedPath(p, 'bn')),
      ...LOCALIZED_CORE_PATHS.map((p) => buildLocalizedPath(p, 'hi')),
      ...PILLARS.map((p) => p.basePath),
      ...CATALOG_SERVICES.map((s) => `/${s.pillarId}/${s.slug}`),
      ...ALL_DEPARTMENT_SERVICES.map((d) => d.urlPath),
      '/cpcb-spcb-wbpcb',
      '/cpcb-spcb-wbpcb/cpcb',
      ...ALL_STATE_AND_UT_BOARDS.map((b) => `/cpcb-spcb-wbpcb/${b.slug}`),
      '/industries',
      '/locations',
      ...getIndexableGeoNodes().map((n) => `/locations/${n.slug}`),
      ...STATE_LOCATIONS.map((l) => `/locations/${l.slug}`),
      ...getIndexableLocationServices().map((ls) => ls.urlPath),
      '/knowledge-centre',
      ...KNOWLEDGE_AUDIENCES.map((a) => `/knowledge-centre/for/${a.slug}`),
      ...KNOWLEDGE_TOPICS.map((t) => `/knowledge-centre/${t.slug}`),
      ...KNOWLEDGE_ARTICLES.map((a) => `/knowledge-hub/${a.slug}`),
      '/ecosystem',
      '/services',
      ...SERVICES.map((s) => `/services/${s.slug}`),
      '/contact',
      '/privacy',
      '/terms',
    ];
    res.type('application/xml').send(renderUrlsetXml(origin, paths));
  });

  // Block direct HTTP access to private lead records and uploaded documents in all environments
  app.use('/data', (_req: Request, res: Response) => {
    res.status(404).end('Not Found');
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req: Request, res: Response) => {
      try {
        const url = req.originalUrl.split('?')[0] || '/';
        const templatePath = path.resolve(ROOT_DIR, 'index.html');
        let html = await fs.promises.readFile(templatePath, 'utf8');
        html = await vite.transformIndexHtml(url, html);
        const ssrMeta = resolveRouteSeo(url);
        const langMeta = getLanguageMeta(ssrMeta.lang || 'en');
        html = html.replace('<html lang="en-IN">', `<html lang="${escapeHtmlAttr(langMeta.hreflang)}" dir="${langMeta.dir}">`);
        const ssrHead = buildSsrHead(url);
        html = html.replace(/<!--SSR_HEAD_START-->[\s\S]*?<!--SSR_HEAD_END-->/, ssrHead);
        const httpStatus = ssrMeta.title.startsWith('Page Not Found') ? 404 : 200;
        res.status(httpStatus).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        res.status(500).end('Internal Server Error');
      }
    });
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    const indexHtmlPath = path.resolve(distDir, 'index.html');
    app.use(express.static(distDir, { index: false }));

    app.use('*', async (req: Request, res: Response) => {
      try {
        const url = req.originalUrl.split('?')[0] || '/';
        let html = await fs.promises.readFile(indexHtmlPath, 'utf8');
        const ssrMeta = resolveRouteSeo(url);
        const langMeta = getLanguageMeta(ssrMeta.lang || 'en');
        html = html.replace('<html lang="en-IN">', `<html lang="${escapeHtmlAttr(langMeta.hreflang)}" dir="${langMeta.dir}">`);
        const ssrHead = buildSsrHead(url);
        html = html.replace(/<!--SSR_HEAD_START-->[\s\S]*?<!--SSR_HEAD_END-->/, ssrHead);
        const httpStatus = ssrMeta.title.startsWith('Page Not Found') ? 404 : 200;
        res.status(httpStatus).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch {
        res.status(500).end('Internal Server Error');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Pollution Consultants server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
