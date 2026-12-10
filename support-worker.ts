import { supportEndpoint, supportLimits, supportTopics } from './support-request';

interface SupportEnvironment {
  ASSETS: { fetch(request: Request): Promise<Response> };
  SUPPORT_RATE_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  SUPPORT_EMAIL: {
    send(message: {
      from: string;
      to: string;
      replyTo: string;
      subject: string;
      text: string;
    }): Promise<{ messageId: string }>;
  };
  SUPPORT_FROM: string;
  SUPPORT_TO: string;
}

const maxBodyBytes = 16 * 1024;
const emailAddress = /^[^\s@<>"(),;:\\]+@[^\s@<>"(),;:\\]+\.[^\s@<>"(),;:\\]+$/u;

async function readRequestBody(body: ReadableStream<Uint8Array> | null) {
  if (!body) return '';

  const reader = body.getReader();
  const decoder = new TextDecoder();
  let length = 0;
  let text = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return text + decoder.decode();
      length += value.byteLength;
      if (length > maxBodyBytes) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

function supportResponse(status: number, message: string, headers?: Record<string, string>) {
  return Response.json({ message }, {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers },
  });
}

function readText(value: unknown, maxLength: number) {
  if (typeof value !== 'string' || value.length > maxLength) return '';
  return value.trim();
}

export default {
  async fetch(request: Request, env: SupportEnvironment): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== supportEndpoint) return env.ASSETS.fetch(request);
    if (request.method !== 'POST') {
      return supportResponse(405, 'Use the support form to send a request.', { Allow: 'POST' });
    }
    if (request.headers.get('Origin') !== url.origin) {
      return supportResponse(403, 'Open the support form on the Nerd Metrics website.');
    }
    const contentType = request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase();
    if (contentType !== 'application/json') {
      return supportResponse(415, 'Use the support form to send a request.');
    }

    const { success } = await env.SUPPORT_RATE_LIMIT.limit({
      key: request.headers.get('CF-Connecting-IP') ?? 'unknown',
    });
    if (!success) {
      return supportResponse(429, 'Too many requests. Wait a minute and try again.', { 'Retry-After': '60' });
    }

    let fields: unknown;
    try {
      const body = await readRequestBody(request.body);
      if (body === null) return supportResponse(413, 'Your request is too long. Shorten it and try again.');
      fields = JSON.parse(body);
    } catch {
      return supportResponse(400, 'We couldn’t read your request. Try submitting the form again.');
    }
    if (!fields || typeof fields !== 'object' || Array.isArray(fields)) {
      return supportResponse(400, 'We couldn’t read your request. Try submitting the form again.');
    }

    const form = fields as Record<string, unknown>;
    const name = readText(form.name, supportLimits.name);
    const email = readText(form.email, supportLimits.email);
    const description = readText(form.description, supportLimits.description);
    const topic = form.topic;
    if (!name || !emailAddress.test(email) || !description ||
        typeof topic !== 'string' || !Object.hasOwn(supportTopics, topic)) {
      return supportResponse(400, 'Enter your name, a valid email address, a request type, and a description.');
    }

    const topicLabel = supportTopics[topic as keyof typeof supportTopics];
    try {
      await env.SUPPORT_EMAIL.send({
        from: env.SUPPORT_FROM,
        to: env.SUPPORT_TO,
        replyTo: email,
        subject: 'Nerd Metrics support — ' + topicLabel,
        text: ['Name: ' + name, 'Email: ' + email, 'Request type: ' + topicLabel, '', description].join('\n'),
      });
    } catch (error) {
      const code = error instanceof Error && 'code' in error ? error.code : 'unknown';
      console.error('Support email failed', code);
      return supportResponse(503, 'We couldn’t send your request. Try again or email support directly.');
    }
    return supportResponse(200, 'Your support request was sent.');
  },
};
