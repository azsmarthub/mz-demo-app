const http = require('http');
const PORT = process.env.PORT || 3000;
const MSG = process.env.GREETING || 'Hello from MZPanel demo app';
http.createServer((_, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html><html><body style="font-family:system-ui;text-align:center;padding:4rem">
    <h1>${MSG}</h1><p>container build-from-git ✓ · <b>v1</b></p>
    <p style="color:#888">Edit GREETING in the Env tab, or push a commit + Rebuild to see v2.</p>
  </body></html>`);
}).listen(PORT, () => console.log('listening on ' + PORT));
