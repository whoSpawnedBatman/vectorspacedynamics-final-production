import { capabilityLinks } from '../../../content/site';

export async function POST(request: Request) {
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
  const endpoint = process.env.PROJECT_ENQUIRY_ENDPOINT;
  if (!endpoint) return Response.json({ delivered: false }, { status: 503 });

  const service = typeof data.service === 'string'
    ? capabilityLinks.find(([, path]) => path === '/services/' + data.service)
    : undefined;
  const projectBrief = service ? service[0] + '\n' + brief : brief;

  try {
    const result = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        email,
        'project-brief': projectBrief,
        ...(company.trim() && { company: company.trim() }),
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
