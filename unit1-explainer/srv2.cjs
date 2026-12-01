const http = require('http'), fs = require('fs'), p = require('path');
http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  const f = p.join(__dirname, u === '/' ? 'unit1-explainer.html' : u);
  fs.readFile(f, (e, d) => {
    if (e) { res.writeHead(404); res.end('404'); return; }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(d);
  });
}).listen(5184, () => console.log('up'));
