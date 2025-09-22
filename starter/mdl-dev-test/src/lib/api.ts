export async function apiGet(path: string, params?: Record<string, string | number | boolean>) {
  const url = new URL('/api/proxy', window.location.origin);
  url.searchParams.set('path', path);
  if (params) for (const [k,v] of Object.entries(params)) url.searchParams.set(k, String(v));
  const res = await fetch(url.toString(), { method: 'GET' });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  const ct = res.headers.get('content-type') || '';
  return ct.includes('application/json') ? res.json() : res.text();
}
