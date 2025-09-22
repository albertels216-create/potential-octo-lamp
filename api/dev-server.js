import 'dotenv/config'
import http from 'node:http'
import { URL } from 'node:url'

const API_BASE_URL = process.env.API_BASE_URL
const API_KEY = process.env.API_KEY || ''
const AUTH_STYLE = (process.env.AUTH_STYLE || 'none').toLowerCase()

function applyAuth(url, headers) {
  if (AUTH_STYLE === 'bearer') headers['Authorization'] = `Bearer ${API_KEY}`
  if (AUTH_STYLE === 'x-api-key') headers['x-api-key'] = API_KEY
  if (AUTH_STYLE === 'query') url.searchParams.set('api_key', API_KEY)
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '', `http://${req.headers.host}`)
    if (reqUrl.pathname !== '/api/proxy') {
      res.writeHead(404, { 'content-type': 'application/json' })
      res.end(JSON.stringify({ error: 'Not found' }))
      return
    }
    const path = reqUrl.searchParams.get('path') || ''
    if (!path.startsWith('/')) {
      res.writeHead(400, { 'content-type': 'application/json' })
      res.end(JSON.stringify({ error: 'Provide ?path=/resource' }))
      return
    }
    if (!API_BASE_URL) {
      res.writeHead(500, { 'content-type': 'application/json' })
      res.end(JSON.stringify({ error: 'Missing API_BASE_URL' }))
      return
    }
    const upstreamUrl = new URL(path, API_BASE_URL)
    for (const [k, v] of reqUrl.searchParams.entries()) {
      if (k !== 'path') upstreamUrl.searchParams.set(k, v)
    }
    const headers = { 'content-type': req.headers['content-type'] || 'application/json' }
    applyAuth(upstreamUrl, headers)

    const chunks = []
    for await (const c of req) chunks.push(c)
    const body = chunks.length ? Buffer.concat(chunks) : undefined

    const upstream = await fetch(upstreamUrl, {
      method: req.method,
      headers,
      body: (req.method && ['GET','HEAD'].includes(req.method)) ? undefined : body,
    })
    const text = await upstream.text()
    res.writeHead(upstream.status, { 'content-type': upstream.headers.get('content-type') || 'application/json' })
    res.end(text)
  } catch (e) {
    res.writeHead(502, { 'content-type': 'application/json' })
    res.end(JSON.stringify({ error: 'Upstream error', detail: String(e && e.message || e) }))
  }
})

const PORT = process.env.API_DEV_PORT ? Number(process.env.API_DEV_PORT) : 5174
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Local API proxy listening on http://0.0.0.0:${PORT}`)
})
