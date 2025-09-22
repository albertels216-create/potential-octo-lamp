/* Local API proxy to keep API key server-side during development.
   Reads API_BASE_URL, API_KEY, AUTH_STYLE from repository .env and forwards
   requests under /proxy to the upstream API. Used together with Vite dev
   server proxying /api -> http://localhost:3000
*/
require('dotenv').config();
const express = require('express');
const app = express();
app.use(express.json());

const fetchFn = globalThis.fetch || ((...args) => import('node-fetch').then(({ default: f }) => f(...args)));

const PORT = process.env.LOCAL_PROXY_PORT || 3000;
const BASE = process.env.API_BASE_URL;
const KEY = process.env.API_KEY || '';
const MODE = (process.env.AUTH_STYLE || 'none').toLowerCase();

app.all('/proxy', async (req, res) => {
  try {
    if (!BASE) return res.status(500).json({ error: 'Server missing API_BASE_URL' });
    if ((MODE === 'bearer' || MODE === 'x-api-key' || MODE === 'query') && !KEY) {
      return res.status(500).json({ error: 'Server missing API_KEY for selected AUTH_STYLE' });
    }

    const rawPath = req.query.path || '';
    if (!rawPath.startsWith('/')) return res.status(400).json({ error: 'Provide ?path=/resource' });

    const url = new URL(rawPath, BASE);
    Object.entries(req.query).forEach(([k, v]) => {
      if (k !== 'path') {
        if (Array.isArray(v)) v.forEach(val => url.searchParams.append(k, String(val)));
        else if (v != null) url.searchParams.set(k, String(v));
      }
    });

    const headers = { 'Content-Type': req.headers['content-type'] || 'application/json' };
    if (MODE === 'bearer') headers['Authorization'] = `Bearer ${KEY}`;
    if (MODE === 'x-api-key') headers['x-api-key'] = KEY;
    if (MODE === 'query') url.searchParams.set('api_key', KEY);

    const upstream = await fetchFn(url.toString(), {
      method: req.method,
      headers,
      body: ['GET','HEAD'].includes(req.method || 'GET') ? undefined : JSON.stringify(req.body ?? {}),
    });

    const text = await upstream.text();
    const contentType = upstream.headers?.get('content-type') || 'application/json';
    res.status(upstream.status).setHeader('Content-Type', contentType).send(text);
  } catch (err) {
    res.status(502).json({ error: 'Upstream error', detail: String(err?.message || err) });
  }
});

app.listen(PORT, () => console.log(`Local API proxy listening on ${PORT}`));
