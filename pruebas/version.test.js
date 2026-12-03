const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { RAIZ, leer } = require('./comun.js');

test('version.json: tiene versión y todos sus ficheros existen', () => {
  const v = JSON.parse(leer('version.json'));
  assert.match(v.version, /^\d+\.\d+\.\d+$/);
  assert.ok(v.ficheros.length >= 2);
  v.ficheros.forEach(f => assert.ok(fs.existsSync(path.join(RAIZ, f)), 'falta ' + f));
  assert.ok(v.ficheros.includes('web/index.html') && v.ficheros.includes('apps-script/Servidor.gs'));
});

test('ningún fichero de código pasa de 400 líneas', () => {
  for (const f of ['apps-script/Arranque.gs', 'apps-script/Servidor.gs', 'web/index.html']) {
    assert.ok(leer(f).split('\n').length <= 400, f + ' pasa de 400 líneas');
  }
});

test('datos de menores: el código no lleva nombres reales (solo los inventados de las pruebas)', () => {
  for (const f of ['apps-script/Servidor.gs', 'apps-script/Arranque.gs', 'web/index.html']) {
    assert.doesNotMatch(leer(f), /@g\.educaand\.es(?<!mmarzay138@g\.educaand\.es)(?<!fmargon780@g\.educaand\.es)/, f);
  }
});
