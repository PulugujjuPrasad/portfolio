const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.jpg':'image/jpeg','.pdf':'application/pdf','.mp4':'video/mp4'};
http.createServer((req,res) => {
  let file;
  try {
    const url = new URL(req.url, 'http://localhost');
    file = path.resolve(__dirname, '.' + decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
    if (!file.startsWith(__dirname + path.sep)) { res.writeHead(403).end(); return; }
  } catch { res.writeHead(400).end(); return; }
  fs.readFile(file, (err,data) => {
    if (err) { res.writeHead(404).end(); return; }
    res.writeHead(200, {'Content-Type':types[path.extname(file).toLowerCase()] || 'application/octet-stream'}).end(data);
  });
}).listen(5173,'127.0.0.1', () => console.log('Portfolio running at http://127.0.0.1:5173'));
