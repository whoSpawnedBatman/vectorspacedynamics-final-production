import { getCloudflareContext } from '@opennextjs/cloudflare';
import { capabilityLinks } from '../../../content/site';

const RECIPIENT = 'hello@vectorspacedynamics.com';
const SENDER = 'noreply@vectorspacedynamics.com';

const MAX_BODY_BYTES = 16 * 1024;
const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_COMPANY = 160;
const MAX_BRIEF = 5000;

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_MAX_KEYS = 1000;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

type EmailBinding = {
  send(message: {
    from: string | { name: string; email: string };
    to: string;
    replyTo: string | { name: string; email: string };
    subject: string;
    text: string;
  }): Promise<unknown>;
};

const cleanHeader = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

function constantTimeEqual(a: string, b: string): boolean {
  const maxLen = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < maxLen; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

const TRUSTED_PROD_ORIGINS = [
  'https://vectorspacedynamics.com',
  'https://www.vectorspacedynamics.com',
];
const TRUSTED_STAGING_ORIGINS = [
  'https://vectorspacedynamics-website-staging.vectorspacedynamics.workers.dev',
];

function isAllowedOrigin(request: Request): boolean {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return false;
  const originHeader = request.headers.get('origin');
  if (!originHeader) return true;
  let parsedOrigin: string;
  try {
    parsedOrigin = new URL(originHeader).origin;
  } catch {
    return false;
  }
  const allowed = new Set<string>(TRUSTED_PROD_ORIGINS);
  if (process.env.VSD_ENV === 'staging') {
    for (const o of TRUSTED_STAGING_ORIGINS) allowed.add(o);
  }
  const configuredSiteUrl = process.env.SITE_URL?.trim();
  if (configuredSiteUrl) {
    try {
      allowed.add(new URL(configuredSiteUrl).origin);
    } catch { /* ignore malformed SITE_URL */ }
  }
  // Allow loopback origins only outside production builds (local dev/tests).
  if (process.env.NODE_ENV !== 'production') {
    try {
      const reqUrl = new URL(request.url);
      if (reqUrl.hostname === '127.0.0.1' || reqUrl.hostname === 'localhost') {
        allowed.add(reqUrl.origin);
      }
    } catch { /* ignore malformed request.url */ }
  }
  return allowed.has(parsedOrigin);
}

function checkRateLimit(request: Request): boolean {
  const ip =
    request.headers.get('cf-connecting-ip')?.trim() ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown';
  const now = Date.now();
  const current = rateBuckets.get(ip);
  if (!current || now >= current.resetAt) {
    if (rateBuckets.size >= RATE_LIMIT_MAX_KEYS) {
      const oldestKey = rateBuckets.keys().next().value;
      if (oldestKey !== undefined) rateBuckets.delete(oldestKey);
    }
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (current.count >= RATE_LIMIT_MAX) return false;
  current.count += 1;
  return true;
}

async function readJsonWithLimit(request: Request): Promise<{ ok: true; data: Record<string, unknown> | null } | { ok: false; status: number }> {
  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return { ok: false, status: 415 };
  }
  const contentLength = request.headers.get('content-length');
  if (contentLength) {
    const parsedLength = Number(contentLength);
    if (!Number.isFinite(parsedLength) || parsedLength > MAX_BODY_BYTES) {
      return { ok: false, status: 413 };
    }
  }
  let totalBytes = 0;
  const chunks: Uint8Array[] = [];
  if (request.body) {
    const reader = request.body.getReader();
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        totalBytes += value.byteLength;
        if (totalBytes > MAX_BODY_BYTES) {
          await reader.cancel().catch(() => {});
          return { ok: false, status: 413 };
        }
        chunks.push(value);
      }
    } catch {
      return { ok: false, status: 400 };
    }
  }
  const merged = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  const rawBody = new TextDecoder().decode(merged);
  try {
    const parsed = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: true, data: null };
    }
    return { ok: true, data: parsed as Record<string, unknown> };
  } catch {
    return { ok: true, data: null };
  }
}

export async function POST(request: Request) {
  if (process.env.VSD_ENV === 'staging') {
    const stagingToken = process.env.STAGING_ENQUIRY_TOKEN?.trim();
    const provided = request.headers.get('x-staging-token')?.trim() ?? '';
    if (!stagingToken || !constantTimeEqual(provided, stagingToken)) {
      return Response.json({ delivered: false }, { status: 403 });
    }
  }

  if (!isAllowedOrigin(request)) {
    return Response.json({ delivered: false }, { status: 403 });
  }

  if (!checkRateLimit(request)) {
    return Response.json(
      { delivered: false },
      { status: 429, headers: { 'Retry-After': '60' } }
    );
  }

  const parsed = await readJsonWithLimit(request);
  if (!parsed.ok) {
    return Response.json({ delivered: false }, { status: parsed.status });
  }
  const data = parsed.data;
  if (typeof data?.website === 'string' && data.website.trim()) {
    return Response.json({ delivered: true });
  }
  const name = typeof data?.name === 'string' ? data.name.trim() : '';
  const email = typeof data?.email === 'string' ? data.email.trim() : '';
  const brief = typeof data?.['project-brief'] === 'string' ? data['project-brief'].trim() : '';
  const company = data?.company ?? '';
  if (
    !name || name.length > MAX_NAME ||
    !email || email.length > MAX_EMAIL || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !brief || brief.length > MAX_BRIEF ||
    typeof company !== 'string' || company.trim().length > MAX_COMPANY
  ) {
    return Response.json({ delivered: false }, { status: 400 });
  }

  const service = typeof data?.service === 'string'
    ? capabilityLinks.find(([, path]) => path === '/services/' + data.service)
    : undefined;
  const serviceName = service ? service[0] : 'General enquiry';
  const projectBrief = service ? service[0] + '\n' + brief : brief;
  const cleanCompany = company.trim();

  // Prefer native Cloudflare Email Service binding when configured on the Worker.
  let emailBinding: EmailBinding | undefined;
  try {
    const { env } = await getCloudflareContext({ async: true });
    const candidate = (env as { EMAIL?: EmailBinding }).EMAIL;
    if (candidate && typeof candidate.send === 'function') emailBinding = candidate;
  } catch { /* Running outside Cloudflare Workers context; fall through to webhook. */ }

  if (emailBinding) {
    const safeName = cleanHeader(name);
    const safeEmail = cleanHeader(email);
    const safeCompany = cleanHeader(cleanCompany);
    const subject = `New website enquiry: ${serviceName} — ${safeName}`;
    const text = [
      `Name: ${safeName}`,
      `Email: ${safeEmail}`,
      `Company: ${safeCompany || 'Not provided'}`,
      `Service: ${serviceName}`,
      '',
      'Project brief:',
      brief,
    ].join('\n');

    try {
      await emailBinding.send({
        from: { name: 'Vector Space Dynamics', email: SENDER },
        to: RECIPIENT,
        replyTo: { name: safeName, email: safeEmail },
        subject,
        text,
      });
      return Response.json({ delivered: true });
    } catch {
      return Response.json({ delivered: false }, { status: 502 });
    }
  }

  const endpoint = process.env.PROJECT_ENQUIRY_ENDPOINT;
  if (!endpoint) return Response.json({ delivered: false }, { status: 503 });

  try {
    const result = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        email,
        'project-brief': projectBrief,
        ...(cleanCompany && { company: cleanCompany }),
      }),
      signal: AbortSignal.timeout(10000),
      redirect: 'error',
    });
    if (result.ok && (await result.json()).delivered === true) {
      return Response.json({ delivered: true });
    }
  } catch { /* A delivery failure remains retryable. */ }
  return Response.json({ delivered: false }, { status: 502 });
}
