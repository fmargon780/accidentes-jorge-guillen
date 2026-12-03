const test = require('node:test'), assert = require('node:assert/strict'), vm = require('vm');
const { leer } = require('./comun.js');

// Arranque.gs con CacheService y UrlFetchApp simulados.
function montar(version = '1.0.0', web = '<p>v__VERSION__</p>') {
  const cache = new Map(), pedidos = [];
  const repo = { version, web, caido: false };
  const fichero = r => r === 'version.json' ? JSON.stringify({ version: repo.version, ficheros: ['apps-script/Servidor.gs', 'web/index.html'] })
    : r === 'apps-script/Servidor.gs' ? "var Servidor = { cargar: function () { return 'cargado ' + '" + repo.version + "'; } };" : repo.web;
  const ctx = {
    CacheService: { getScriptCache: () => ({
      get: k => cache.has(k) ? cache.get(k) : null,
      getAll: ks => Object.fromEntries(ks.filter(k => cache.has(k)).map(k => [k, cache.get(k)])),
      put: (k, v) => { cache.set(k, v); }, putAll: o => Object.entries(o).forEach(([k, v]) => cache.set(k, v)) }) },
    UrlFetchApp: { fetch: u => { pedidos.push(u.replace(/^.*\/main\//, ''));
      if (repo.caido) return { getResponseCode: () => 503, getContentText: () => '' };
      return { getResponseCode: () => 200, getContentText: () => fichero(u.replace(/^.*\/main\//, '')) }; } },
    HtmlService: { createHtmlOutput: h => ({ html: h, setTitle() { return this; }, addMetaTag() { return this; } }) },
    JSON, String, Error, Object, Array
  };
  vm.createContext(ctx);
  vm.runInContext(leer('apps-script/Arranque.gs'), ctx, { filename: 'Arranque.gs' });
  return { ctx, cache, pedidos, repo, ejecutar: s => vm.runInContext(s, ctx) };
}

test('arranque: la primera vez baja version.json y los ficheros; la segunda, nada', () => {
  const a = montar();
  assert.equal(a.ejecutar('cargar()'), 'cargado 1.0.0');
  assert.deepEqual(a.pedidos, ['version.json', 'apps-script/Servidor.gs', 'web/index.html']);
  a.pedidos.length = 0;
  a.ejecutar('cargar()'); a.ejecutar('cargar()');
  assert.equal(a.pedidos.length, 0, 'dentro de los 10 minutos no se llama a GitHub');
});

test('arranque: pasados 10 minutos mira solo la versión; si cambió, baja los ficheros', () => {
  const a = montar();
  a.ejecutar('cargar()'); a.pedidos.length = 0;
  a.cache.delete('revisado');
  a.ejecutar('cargar()');
  assert.deepEqual(a.pedidos, ['version.json']);
  a.pedidos.length = 0; a.cache.delete('revisado'); a.repo.version = '1.0.1';
  assert.equal(a.ejecutar('cargar()'), 'cargado 1.0.1');
  assert.deepEqual(a.pedidos, ['version.json', 'apps-script/Servidor.gs', 'web/index.html']);
});

test('arranque: si GitHub no contesta usa la copia guardada', () => {
  const a = montar();
  a.ejecutar('cargar()'); a.cache.delete('revisado'); a.repo.caido = true;
  assert.equal(a.ejecutar('cargar()'), 'cargado 1.0.0');
  assert.throws(() => montar().repo && (() => { const b = montar(); b.repo.caido = true; b.ejecutar('cargar()'); })(), /GitHub contestó 503/);
});

test('arranque: guarda en trozos los ficheros grandes y los recompone', () => {
  const a = montar('1.0.0', 'ñ'.repeat(70000) + '__VERSION__');
  a.ejecutar('doGet()');
  const n = +a.cache.get('cod_1.0.0_n');
  assert.ok(n >= 3, 'trozos: ' + n);
  a.pedidos.length = 0;
  const out = a.ejecutar('doGet()');
  assert.equal(a.pedidos.length, 0);
  assert.ok(out.html.endsWith('ñ1.0.0'));
});

test('arranque: doGet sirve la página con su versión', () => {
  assert.equal(montar('2.3.4').ejecutar('doGet()').html, '<p>v2.3.4</p>');
});

test('arranque: expone las funciones que llama la página, también las del parte de personal', () => {
  const src = leer('apps-script/Arranque.gs');
  for (const f of ['cargar', 'guardar', 'marcar', 'guardarPersonal', 'completarPersonal', 'montar']) assert.match(src, new RegExp('^function ' + f + '\\(', 'm'), f);
  assert.match(src, /function marcar\(numero, estado, lista\)/);
  assert.match(src, /completarPersonal\(numero, cuenta, proteccion, otraMutua\) \{ return servidor_\(\)\.completarPersonal\(numero, cuenta, proteccion, otraMutua\)/);
});
