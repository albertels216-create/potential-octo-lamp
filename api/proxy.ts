import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const base = process.env.API_BASE_URL;
    const key  = process.env.API_KEY || '';
    const mode = (process.env.AUTH_STYLE || 'none').toLowerCase(); // 'bearer' | 'x-api-key' | 'query' | 'none'

    if (!base) {
      return res.status(500).json({ error: 'Server missing API_BASE_URL' });
    }
    if ((mode === 'bearer' || mode === 'x-api-key' || mode === 'query') && !key) {
      return res.status(500).json({ error: 'Server missing API_KEY for selected AUTH_STYLE' });
    }

    const rawPath = (req.query.path as string) || '';
    if (!rawPath.startsWith('/')) {
      return res.status(400).json({ error: 'Provide ?path=/resource' });
    }

    const url = new URL(rawPath, base);
    // Forward non-auth query params
    Object.entries(req.query).forEach(([k, v]) => {
      if (k !== 'path') {
        if (Array.isArray(v)) v.forEach(val => url.searchParams.append(k, String(val)));
        else if (v != null) url.searchParams.set(k, String(v));
      }
    });

    // Apply auth according to AUTH_STYLE
    const headers: Record<string, string> = {
      'Content-Type': (req.headers['content-type'] as string) || 'application/json',
    };
    if (mode === 'bearer') headers['Authorization'] = `Bearer ${key}`;
    if (mode === 'x-api-key') headers['x-api-key'] = key;
    if (mode === 'query') url.searchParams.set('api_key', key);

    const upstream = await fetch(url.toString(), {
      method: req.method,
      headers,
      body: ['GET','HEAD'].includes(req.method || 'GET') ? undefined : JSON.stringify(req.body ?? {}),
    });

    const contentType = upstream.headers.get('content-type') || 'application/json';
    res.status(upstream.status);
    res.setHeader('Content-Type', contentType);
    res.send(await upstream.text());
  } catch (err) {
  res.status(502).json({ error: 'Upstream error', detail: String((err && typeof err === 'object' && 'message' in err) ? (err as any).message : String(err)) });
  }
}
