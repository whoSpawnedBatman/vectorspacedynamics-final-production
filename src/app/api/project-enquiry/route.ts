import { getCloudflareContext } from '@opennextjs/cloudflare';
import { capabilityLinks } from '../../../content/site';

const RECIPIENT = 'hello@vectorspacedynamics.com';
const SENDER = 'noreply@vectorspacedynamics.com';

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

export async function POST(request: Request) {
  if (process.env.VSD_ENV === 'staging') {
    const stagingToken = process.env.STAGING_ENQUIRY_TOKEN?.trim();
    const provided = request.headers.get('x-staging-token')?.trim();
    if (!stagingToken || provided !== stagingToken) {
      return Response.json({ delivered: false }, { status: 403 });
    }
  }
  const data = await request.json().catch(() => null);
  if (typeof data?.website === 'string' && data.website.trim()) {
    return Response.json({ delivered: true });
  }
  const name = typeof data?.name === 'string' && data.name.trim();
  const email = typeof data?.email === 'string' && data.email.trim();
  const brief = typeof data?.['project-brief'] === 'string' && data['project-brief'].trim();
  const company = data?.company ?? '';
  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !brief || typeof company !== 'string') {
    return Response.json({ delivered: false }, { status: 400 });
  }

  const service = typeof data.service === 'string'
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
