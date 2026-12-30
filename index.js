const http = require('http');
const TARGET = 'https://wimter-auth' + '.vdebil1337' + '.workers.dev';

http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }

  let body = '';
  for await (const chunk of req) body += chunk;

  try {
    const r = await fetch(TARGET + req.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body
    });
    const txt = await r.text();
    res.writeHead(r.status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(txt);
  } catch (e) {
    res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: false, error: 'Proxy error' }));
  }
}).listen(process.env.PORT || 3000);

