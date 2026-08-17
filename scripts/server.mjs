import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 4173);
const mime = new Map([
  ['.css', 'text/css; charset=utf-8'], ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'], ['.mjs', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8']
]);

function resolveAllowed(rawUrl = '/') {
  let pathname;
  try { pathname = decodeURIComponent(rawUrl.split('?')[0]); } catch { return null; }
  const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const absolute = path.resolve(root, relative);
  if (absolute !== root && !absolute.startsWith(`${root}${path.sep}`)) return null;
  const normalized = path.relative(root, absolute).split(path.sep).join('/');
  const allowed = normalized === 'index.html' || normalized.startsWith('src/') ||
    normalized.startsWith('node_modules/react/') || normalized.startsWith('node_modules/react-dom/') ||
    normalized.startsWith('node_modules/htm/');
  return allowed ? absolute : null;
}

function send(response, status, body, type = 'text/plain; charset=utf-8') {
  response.writeHead(status, {'Cache-Control':'no-store','Content-Type':type,'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'});
  response.end(body);
}

const server = http.createServer(async (request, response) => {
  const pathname=(request.url||'').split('?')[0];
  if (pathname === '/health') { send(response,200,JSON.stringify({ok:true,service:'tax-compliance-control'}),'application/json; charset=utf-8'); return; }
  if (!['GET','HEAD'].includes(request.method||'GET')) { response.setHeader('Allow','GET, HEAD'); send(response,405,'Method not allowed'); return; }
  const absolute=resolveAllowed(request.url||'/');
  if (!absolute) { send(response,403,'Forbidden'); return; }
  try {
    const metadata=await stat(absolute); if (!metadata.isFile()) throw new Error('not-file');
    const body=request.method==='HEAD' ? '' : await readFile(absolute);
    send(response,200,body,mime.get(path.extname(absolute))||'application/octet-stream');
  } catch { send(response,404,'Not found'); }
});
server.listen(port,host,()=>console.log(`Tax compliance control listening on http://${host}:${port}`));
