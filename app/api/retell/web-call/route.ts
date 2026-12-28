import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const DEFAULT_AGENT_ID = 'agent_f3dcfc6c8da939a4ff6e855554';
const WINDOW_MS = 10 * 60 * 1000;
const MAX_STARTS_PER_WINDOW = 5;
const BOOKING_HINT =
  'Please book a quick call at https://calendly.com/solomedia-group/new-meeting-1.';

type RateBucket = { count: number; resetAt: number };

const globalStore = globalThis as typeof globalThis & {
  __smgRetellRateLimit?: Map<string, RateBucket>;
};

function rateLimitStore() {
  if (!globalStore.__smgRetellRateLimit) {
    globalStore.__smgRetellRateLimit = new Map();
  }
  return globalStore.__smgRetellRateLimit;
}

function json(body: Record<string, unknown>, status: number) {
  return NextResponse.json(body, { status });
}

function hostnameFrom(value: string | null) {
  if (!value) return '';
  try {
    return new URL(value).hostname.toLowerCase();
  } catch {
    return '';
  }
}

function isAllowedHost(hostname: string) {
  if (!hostname) return false;
  if (hostname === 'solomedia.group') return true;
  if (hostname.endsWith('.vercel.app')) return true;
  if (process.env.NODE_ENV !== 'production') {
    return hostname === 'localhost' || hostname === '127.0.0.1';
  }
  return hostname === 'localhost' || hostname === '127.0.0.1';
}

function isAllowedOrigin(req: Request) {
  const originHost = hostnameFrom(req.headers.get('origin'));
  if (originHost) return isAllowedHost(originHost);
  const refererHost = hostnameFrom(req.headers.get('referer'));
  if (refererHost) return isAllowedHost(refererHost);
  return false;
}

function clientIp(req: Request) {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown';
  return req.headers.get('x-real-ip') || 'unknown';
}

function consumeRateLimit(ip: string) {
  const now = Date.now();
  const store = rateLimitStore();
  const current = store.get(ip);
  if (!current || current.resetAt <= now) {
    store.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (current.count >= MAX_STARTS_PER_WINDOW) return false;
  current.count += 1;
  store.set(ip, current);
  return true;
}

async function createRetellWebCall(apiKey: string, agentId: string) {
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
  };
  const body = JSON.stringify({ agent_id: agentId });

  // The task originally named /v2/create-web-call. Retell retired that endpoint
  // (HTTP 400) in favor of /v3/create-web-call, which returns the connection
  // details the current browser SDK needs.
  const v2 = await fetch('https://api.retellai.com/v2/create-web-call', {
    method: 'POST',
    headers,
    body,
  });
  if (v2.ok) return v2;
  if (v2.status !== 400 && v2.status !== 404 && v2.status !== 410) return v2;

  return fetch('https://api.retellai.com/v3/create-web-call', {
    method: 'POST',
    headers,
    body,
  });
}

export async function POST(req: Request) {
  if (!isAllowedOrigin(req)) {
    return json(
      {
        ok: false,
        code: 'ORIGIN_FORBIDDEN',
        message: 'This voice demo can only be started from solomedia.group.',
      },
      403,
    );
  }

  if (!consumeRateLimit(clientIp(req))) {
    return json(
      {
        ok: false,
        code: 'RATE_LIMITED',
        message: `Too many voice sessions from this network. Please wait a few minutes. ${BOOKING_HINT}`,
      },
      429,
    );
  }

  const apiKey = process.env.RETELL_API_KEY?.trim();
  if (!apiKey) {
    return json(
      {
        ok: false,
        code: 'RETELL_NOT_CONFIGURED',
        message: `The browser voice demo is not configured yet. ${BOOKING_HINT}`,
      },
      503,
    );
  }

  const agentId = process.env.RETELL_SMG_AGENT_ID?.trim() || DEFAULT_AGENT_ID;

  try {
    const upstream = await createRetellWebCall(apiKey, agentId);
    const payload = (await upstream.json().catch(() => ({}))) as {
      access_token?: string;
      call_id?: string;
      transport?: string;
      ice_servers?: unknown;
      expires_at?: number;
    };

    if (!upstream.ok || !payload.access_token) {
      return json(
        {
          ok: false,
          code: 'RETELL_UPSTREAM_ERROR',
          message: `Sarah could not start a browser call just now. ${BOOKING_HINT}`,
        },
        502,
      );
    }

    return json(
      {
        ok: true,
        access_token: payload.access_token,
        call_id: payload.call_id,
        transport: payload.transport,
        ice_servers: payload.ice_servers,
        expires_at: payload.expires_at,
      },
      200,
    );
  } catch {
    return json(
      {
        ok: false,
        code: 'RETELL_NETWORK_ERROR',
        message: `Sarah could not start a browser call just now. ${BOOKING_HINT}`,
      },
      502,
    );
  }
}
