/* Servidor LOCAL para el revisor: sirve web/index.html con el servidor simulado (pruebas/simulado.js).
   Solo escucha en 127.0.0.1. Uso: node pruebas/servir.js [puerto]  → http://127.0.0.1:8123/  (?coord=0 para una cuenta sin coordinación) */
const http = require('http'), fs = require('fs'), path = require('path');
const RAIZ = path.join(__dirname, '..');

function crear() {
  return http.createServer((req, res) => {
    const url = req.url.split('?')[0];
    if (url === '/simulado.js') {
      res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8' });
      return res.end(fs.readFileSync(path.join(__dirname, 'simulado.js')));
    }
    if (url === '/' || url === '/index.html') {
      const html = fs.readFileSync(path.join(RAIZ, 'web', 'index.html'), 'utf8')
        .split('__VERSION__').join('local').replace('<head>', '<head><script src="/simulado.js"></script>');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(html);
    }
    res.writeHead(404); res.end();
  });
}
module.exports = { crear };
if (require.main === module) {
  const puerto = +process.argv[2] || 8123;
  crear().listen(puerto, '127.0.0.1', () => console.log('http://127.0.0.1:' + puerto + '/'));
}
