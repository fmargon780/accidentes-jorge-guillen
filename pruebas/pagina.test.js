// Rapidez: la página llama al servidor una vez al abrir y una vez al guardar (CLAUDE.md, reglas 1 y 2).
const test = require('node:test'), assert = require('node:assert/strict');
const { leer } = require('./comun.js');
const { crear } = require('./servir.js');
const html = leer('web/index.html');

test('página (código): solo tres sitios llaman al servidor y solo por la función llamar()', () => {
  assert.equal((html.match(/google\.script\.run/g) || []).length, 1, 'una sola puerta al servidor');
  const nombres = [...html.matchAll(/llamar\('(\w+)'/g)].map(m => m[1]);
  assert.deepEqual(nombres.sort(), ['cargar', 'guardar', 'marcar']);
});

test('página (código): ni al elegir unidad ni al escribir se llama al servidor', () => {
  const rel = html.slice(html.indexOf('function cambiaUnidad'), html.indexOf('function leerDoc'));
  assert.doesNotMatch(rel, /llamar\(/);
});

let playwright = null;
try { playwright = require('playwright'); } catch (e) { /* sin Playwright no se hacen las pruebas con navegador */ }

test('página (navegador): una llamada al abrir y una al guardar; Partes recibidos solo en coordinación',
  { skip: playwright ? false : 'Playwright no está instalado' }, async () => {
    const srv = crear().listen(0, '127.0.0.1'); await new Promise(r => srv.on('listening', r));
    const base = 'http://127.0.0.1:' + srv.address().port + '/';
    const b = await playwright.chromium.launch();
    try {
      const pg = await b.newPage({ viewport: { width: 1366, height: 768 } });
      await pg.goto(base); await pg.waitForFunction(() => !document.getElementById('guardar').disabled);
      assert.deepEqual(await pg.evaluate(() => window.__llamadas), ['cargar']);
      assert.equal(await pg.isVisible('#t-partes'), true);
      assert.ok(await pg.evaluate(() => document.documentElement.scrollHeight <= innerHeight), 'en 1366×768 hay que poder verlo sin bajar');
      await pg.selectOption('#unidad', '4ºB'); await pg.selectOption('#alumno', 'Lucía Rey Campos');
      assert.equal(await pg.textContent('#curso'), '4º de Educ.Prima.');
      await pg.fill('#lugar', 'Patio'); await pg.fill('#desc', 'Se cayó.'); await pg.fill('#avisa', 'Tutora');
      await pg.click('#asis .chip:nth-child(2)'); await pg.click('#inf .chip:nth-child(2)');
      assert.equal(await pg.evaluate(() => window.__llamadas.length), 1, 'rellenar no llama al servidor');
      await pg.click('#guardar'); await pg.waitForFunction(() => document.getElementById('msg').textContent.includes('guardado'));
      assert.deepEqual(await pg.evaluate(() => window.__llamadas), ['cargar', 'guardar']);
      assert.match(await pg.textContent('#msg'), /^Parte 2026\/005 guardado\. La coordinadora ya lo tiene\.$/);
      assert.equal(await pg.inputValue('#lugar'), '');
      const otra = await b.newPage(); await otra.goto(base + '?coord=0');
      await otra.waitForFunction(() => !document.getElementById('guardar').disabled);
      assert.equal(await otra.isVisible('#t-partes'), false);
    } finally { await b.close(); srv.close(); }
  });
