// Rapidez: la página llama al servidor una vez al abrir y una vez al guardar (CLAUDE.md, reglas 1 y 2).
const test = require('node:test'), assert = require('node:assert/strict');
const { leer } = require('./comun.js');
const { crear } = require('./servir.js');
const html = leer('web/index.html');

test('página (código): solo estos sitios llaman al servidor y solo por la función llamar()', () => {
  assert.equal((html.match(/google\.script\.run/g) || []).length, 1, 'una sola puerta al servidor');
  const nombres = [...html.matchAll(/(?:llamar|mandar)\('(\w+)'/g)].map(m => m[1]);
  assert.deepEqual([...new Set(nombres)].sort(), ['cargar', 'completarPersonal', 'guardar', 'guardarPersonal', 'marcar']);
  assert.equal(nombres.filter(n => n === 'cargar').length, 1, 'se carga una sola vez');
});

test('página (código): ni al elegir unidad ni al escribir se llama al servidor', () => {
  const rel = html.slice(html.indexOf('function cambiaUnidad'), html.indexOf('function leerDoc'));
  assert.doesNotMatch(rel, /llamar\(/);
});

test('página (código): ni al elegir persona ni al escribir el parte de personal se llama al servidor', () => {
  const rel = html.slice(html.indexOf('function cambiaP'), html.indexOf('function guardarP'));
  assert.ok(rel.length > 100); assert.doesNotMatch(rel, /llamar\(/);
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
      assert.match(await pg.textContent('#msg'), /^Parte 2026\/007 guardado\. La coordinadora ya lo tiene\.$/);
      assert.equal(await pg.inputValue('#lugar'), '');
      const otra = await b.newPage(); await otra.goto(base + '?coord=0');
      await otra.waitForFunction(() => !document.getElementById('guardar').disabled);
      assert.equal(await otra.isVisible('#t-partes'), false);
    } finally { await b.close(); srv.close(); }
  });

test('página (navegador): parte de personal, una llamada al abrir y una al guardar',
  { skip: playwright ? false : 'Playwright no está instalado' }, async () => {
    const srv = crear().listen(0, '127.0.0.1'); await new Promise(r => srv.on('listening', r));
    const base = 'http://127.0.0.1:' + srv.address().port + '/';
    const b = await playwright.chromium.launch();
    const listo = pg => pg.waitForFunction(() => !document.getElementById('guardar').disabled);
    try {
      const pg = await b.newPage({ viewport: { width: 1366, height: 768 } });
      await pg.goto(base + '#personal'); await listo(pg);
      assert.equal(await pg.isVisible('#v-personal'), true); assert.equal(await pg.isVisible('#v-parte'), false);
      assert.ok(await pg.evaluate(() => document.documentElement.scrollHeight <= innerHeight), 'sin barra en 1366×768');
      assert.deepEqual(await pg.$$eval('#pper option', o => o.map(x => x.textContent)), ['Elige', 'Marta Olmo Rey', 'Pablo Ruiz Gil', 'Sara Lima Cano', 'No está en la lista']);
      await pg.click('#guardar');
      assert.equal(await pg.textContent('#msg'), 'Falta: Persona afectada, Tipo, Lugar, Descripción.');
      await pg.selectOption('#pper', '__otro__'); assert.equal(await pg.isVisible('#pw-nom'), true);
      await pg.click('#pcole .chip:nth-child(2)');
      assert.equal(await pg.isVisible('#pw-emp'), true); assert.equal(await pg.isVisible('#pw-per'), false); assert.match(await pg.textContent('#pw-av'), /no va a Séneca/);
      await pg.click('#guardar');
      assert.equal(await pg.textContent('#msg'), 'Falta: Nombre y apellidos, Empresa u organismo, Tipo, Lugar, Descripción.');
      await pg.click('#pcole .chip:nth-child(1)');
      await pg.selectOption('#pper', 'Pablo Ruiz Gil'); assert.equal(await pg.isVisible('#pw-nom'), false);
      await pg.click('#ptipo .chip:nth-child(2)'); await pg.fill('#plugar', 'Pasillo'); await pg.fill('#pdesc', 'Se golpeó con la puerta.');
      assert.deepEqual(await pg.evaluate(() => window.__llamadas), ['cargar'], 'rellenar no llama al servidor');
      await pg.click('#guardar'); await pg.waitForFunction(() => document.getElementById('msg').textContent.includes('guardado'));
      assert.deepEqual(await pg.evaluate(() => window.__llamadas), ['cargar', 'guardarPersonal']);
      assert.equal(await pg.textContent('#msg'), 'Parte 2026/007 guardado. La coordinadora ya lo tiene.');
      assert.equal(await pg.inputValue('#pdesc'), ''); assert.equal(await pg.getAttribute('#pcole .chip:nth-child(1)', 'aria-pressed'), 'true');
      assert.equal((await pg.evaluate(() => window.__guardados))[0].persona, 'Pablo Ruiz Gil');
    } finally { await b.close(); srv.close(); }
  });

test('página (navegador): Partes recibidos tiene Alumnado y Personal; datos de cotización y marcar',
  { skip: playwright ? false : 'Playwright no está instalado' }, async () => {
    const srv = crear().listen(0, '127.0.0.1'); await new Promise(r => srv.on('listening', r));
    const base = 'http://127.0.0.1:' + srv.address().port + '/';
    const b = await playwright.chromium.launch();
    const listo = pg => pg.waitForFunction(() => !document.getElementById('guardar').disabled);
    try {
      const pg = await b.newPage({ viewport: { width: 1366, height: 768 } });
      await pg.goto(base + '#partes'); await listo(pg);
      assert.equal(await pg.isVisible('#lal'), true, 'empieza en Alumnado, como antes'); assert.equal(await pg.isVisible('#lpe'), false);
      await pg.click('#lst .chip:nth-child(2)');
      assert.equal(await pg.textContent('#pcuenta'), '3 partes · 2 por grabar');
      assert.deepEqual(await pg.$$eval('#lpe th', t => t.map(x => x.textContent)), ['Fecha', 'Persona', 'Tipo', 'Datos de cotización', 'Estado']);
      assert.deepEqual(await pg.$$eval('#ptb tr', r => r.map(x => x.children[0].textContent + '|' + x.children[3].textContent)), ['02/12/2026|Faltan', '30/11/2026|—', '25/11/2026|Completos']);
      assert.deepEqual(await pg.$$eval('#pestado option', o => o.map(x => x.textContent)), ['Todos los estados', 'Pendiente de grabar', 'Grabado en Séneca', 'No va a Séneca']);
      await pg.fill('#pbuscar', 'marta'); assert.equal(await pg.locator('#ptb tr').count(), 1); await pg.fill('#pbuscar', '');
      await pg.click('#ptb tr[data-n="2026/002"]');
      assert.deepEqual(await pg.$$eval('#pdet dt', d => d.map(x => x.textContent).slice(0, 13)),
        ['Año académico', 'Persona', 'Tipo', 'Fecha', 'Hora', 'Cuenta de cotización', 'Protección de contingencias profesionales', 'Otra mutua',
          'Posibilidad de repetición del incidente', '¿Ha podido causar un accidente?', '¿Se han tomado medidas para evitar su repetición?', 'Medidas adoptadas', 'Descripción']);
      assert.deepEqual(await pg.$$eval('#pdet dd', d => d.map(x => x.textContent).slice(8, 12)), ['Media', 'Sí', 'No', 'Se ha puesto un tope en la puerta.']);
      assert.equal(await pg.getAttribute('#cc', 'maxlength'), '12');
      assert.equal(await pg.inputValue('#cc'), '41/123456/78', 'sale la última cuenta guardada');
      assert.equal(await pg.isDisabled('#pmarcar'), true); assert.match(await pg.textContent('#pmm'), /^Antes, rellena la cuenta de cotización y la protección\.$/);
      await pg.click('#gd'); assert.match(await pg.textContent('#gdm'), /Elige la protección/);
      await pg.selectOption('#cp', 'Mutua Colaboradora de la Seguridad Social'); await pg.click('#gd');
      await pg.waitForSelector('#pmarcar:not([disabled])');
      await pg.click('#pmarcar'); await pg.waitForFunction(() => document.getElementById('pmarcar').textContent === 'Volver a pendiente');
      assert.deepEqual(await pg.evaluate(() => window.__llamadas), ['cargar', 'completarPersonal', 'marcar']);
      assert.equal(await pg.textContent('#pcuenta'), '3 partes · 1 por grabar');
      await pg.click('#ptb tr[data-n="2026/001"]');
      assert.equal(await pg.locator('#pdet dt', { hasText: 'Posibilidad de repetición' }).count(), 0, 'un accidente no lleva los cuatro datos');
      await pg.click('#ptb tr[data-n="2026/006"]');
      assert.equal(await pg.locator('#cc').count(), 0, 'los de fuera no tienen datos de cotización'); assert.equal(await pg.locator('#pmarcar').count(), 0);
      const otra = await b.newPage(); await otra.goto(base + '?coord=0#personal'); await listo(otra);
      assert.equal(await otra.isVisible('#v-personal'), true); assert.equal(await otra.isVisible('#t-partes'), false);
    } finally { await b.close(); srv.close(); }
  });

test('página (código): textos de Séneca y orden del parte de alumnado',
  () => {
    const orden = ['Fecha del accidente', 'Lugar del accidente', 'Adjuntar documento', 'Descripción detallada y circunstanciada de los hechos', '¿Hay informe médico?', 'Lesiones',
      'Asistencia recibida', 'Persona que hace la comunicación a los familiares', 'Hacer constar si se han producido desperfectos en elementos de uso habitual del alumno o alumna (gafas, audífonos, muletas, otras prótesis, etc.)', 'Otros datos', 'Qué estaba haciendo', 'Qué se hizo en el momento', 'Hora del aviso', 'Testigos'];
    const sec = html.slice(html.indexOf('id="v-parte"'), html.indexOf('id="v-personal"'));
    let ant = -1; orden.forEach(t => { const i = sec.indexOf('>' + t + '</'); assert.ok(i > ant, 'falta o está desordenado: ' + t); ant = i; });
    assert.doesNotMatch(sec, /¿Recibió asistencia|Persona que avisa|Adjuntar el informe|Tipo de lesión/);
  });

test('página (navegador): lesiones solo con informe Sí; Adjuntar documento siempre; Otros datos al final',
  { skip: playwright ? false : 'Playwright no está instalado' }, async () => {
    const srv = crear().listen(0, '127.0.0.1'); await new Promise(r => srv.on('listening', r));
    const b = await playwright.chromium.launch();
    try {
      const pg = await b.newPage({ viewport: { width: 1366, height: 768 } });
      await pg.goto('http://127.0.0.1:' + srv.address().port + '/'); await pg.waitForFunction(() => !document.getElementById('guardar').disabled);
      assert.equal(await pg.isVisible('#w-les'), false); assert.equal(await pg.isVisible('#doc'), true);
      await pg.click('#inf .chip:nth-child(1)'); assert.equal(await pg.isVisible('#w-les'), true); assert.equal(await pg.isVisible('#doc'), true);
      assert.ok(await pg.evaluate(() => document.documentElement.scrollHeight <= innerHeight), 'con lesiones tampoco hay que bajar');
      await pg.click('[data-g=lesion] .chip:nth-child(1)');
      for (const n of [2, 3]) {
        await pg.click('#inf .chip:nth-child(' + n + ')');
        assert.equal(await pg.isVisible('#w-les'), false); assert.equal(await pg.isVisible('#doc'), true);
        assert.equal(await pg.evaluate(() => document.querySelectorAll('[data-g=lesion] .chip[aria-pressed=true]').length), 0, 'se desmarcan');
      }
      assert.match(await pg.textContent('#infAyuda'), /entrégaselo a la coordinadora/);
    } finally { await b.close(); srv.close(); }
  });

test('página (navegador): parte de personal con Incidente: textos, cuatro campos en orden, sin barra y sin guardar al volver a Accidente',
  { skip: playwright ? false : 'Playwright no está instalado' }, async () => {
    const srv = crear().listen(0, '127.0.0.1'); await new Promise(r => srv.on('listening', r));
    const b = await playwright.chromium.launch();
    try {
      const pg = await b.newPage({ viewport: { width: 1366, height: 768 } });
      await pg.goto('http://127.0.0.1:' + srv.address().port + '/#personal'); await pg.waitForFunction(() => !document.getElementById('guardar').disabled);
      assert.equal(await pg.isVisible('#pw-inc'), false);
      assert.equal(await pg.textContent('#pl-fecha'), 'Fecha del accidente'); assert.equal(await pg.textContent('#pl-desc'), 'Descripción detallada del accidente');
      await pg.click('#ptipo .chip:nth-child(2)');
      assert.equal(await pg.isVisible('#pw-inc'), true);
      assert.equal(await pg.textContent('#pl-fecha'), 'Fecha del incidente'); assert.equal(await pg.textContent('#pl-desc'), 'Descripción detallada del incidente');
      assert.deepEqual(await pg.$$eval('#pw-inc b, #pw-inc label.chk', e => e.map(x => x.textContent.trim())),
        ['Posibilidad de repetición del incidente', '¿Ha podido causar un accidente?', '¿Se han tomado medidas para evitar su repetición?', 'Medidas adoptadas']);
      assert.deepEqual(await pg.$$eval('#ppos option', o => o.map(x => x.textContent)), ['Baja', 'Media', 'Alta']); assert.equal(await pg.inputValue('#ppos'), 'Baja');
      assert.equal(await pg.getAttribute('#pcausar', 'type'), 'checkbox'); assert.equal(await pg.getAttribute('#pevitar', 'type'), 'checkbox');
      const y = id => pg.evaluate(i => document.getElementById(i).getBoundingClientRect().top, id);
      assert.ok(await y('ppos') < await y('pmed') && await y('pmed') < await y('pdesc'), 'los campos van antes de la descripción');
      assert.ok(await pg.evaluate(() => document.documentElement.scrollHeight <= innerHeight), 'con Incidente tampoco hay que bajar en 1366×768');
      await pg.click('#guardar'); assert.equal(await pg.textContent('#msg'), 'Falta: Persona afectada, Lugar, Descripción.', 'los cuatro no son obligatorios');
      await pg.selectOption('#ppos', 'Alta'); await pg.check('#pcausar'); await pg.fill('#pmed', 'Tope en la puerta.');
      await pg.click('#ptipo .chip:nth-child(1)');
      assert.equal(await pg.isVisible('#pw-inc'), false); assert.equal(await pg.textContent('#pl-fecha'), 'Fecha del accidente');
      await pg.selectOption('#pper', 'Pablo Ruiz Gil'); await pg.fill('#plugar', 'Pasillo'); await pg.fill('#pdesc', 'Se golpeó.');
      await pg.click('#guardar'); await pg.waitForFunction(() => document.getElementById('msg').textContent.includes('guardado'));
      const g = (await pg.evaluate(() => window.__guardados))[0];
      assert.equal(g.tipo, 'Accidente'); ['posibilidad', 'causar', 'evitar', 'medidas'].forEach(k => assert.equal(g[k], undefined, k));
      await pg.click('#ptipo .chip:nth-child(2)');
      assert.equal(await pg.inputValue('#ppos'), 'Baja'); assert.equal(await pg.isChecked('#pcausar'), false); assert.equal(await pg.inputValue('#pmed'), '');
      await pg.selectOption('#pper', 'Pablo Ruiz Gil'); await pg.fill('#plugar', 'Pasillo'); await pg.fill('#pdesc', 'Puerta abierta.');
      await pg.selectOption('#ppos', 'Media'); await pg.check('#pevitar'); await pg.fill('#pmed', 'Tope.');
      await pg.click('#guardar'); await pg.waitForFunction(() => window.__guardados.length === 2 && document.getElementById('msg').textContent.includes('guardado'));
      const h = (await pg.evaluate(() => window.__guardados))[1];
      assert.deepEqual({ t: h.tipo, a: h.posibilidad, b: h.causar, c: h.evitar, d: h.medidas }, { t: 'Incidente', a: 'Media', b: '', c: 'Sí', d: 'Tope.' });
      assert.deepEqual(await pg.evaluate(() => window.__llamadas), ['cargar', 'guardarPersonal', 'guardarPersonal']);
    } finally { await b.close(); srv.close(); }
  });

test('página (navegador): «Por parte de quién» se ve siempre, apagado hasta Asistencia Sí, y se vacía con No',
  { skip: playwright ? false : 'Playwright no está instalado' }, async () => {
    const srv = crear().listen(0, '127.0.0.1'); await new Promise(r => srv.on('listening', r));
    const b = await playwright.chromium.launch();
    try {
      const pg = await b.newPage({ viewport: { width: 1366, height: 768 } });
      await pg.goto('http://127.0.0.1:' + srv.address().port + '/'); await pg.waitForFunction(() => !document.getElementById('guardar').disabled);
      assert.equal(await pg.isVisible('#w-quien'), true); assert.equal(await pg.isDisabled('#quienAsis'), true);
      assert.ok(await pg.evaluate(() => document.documentElement.scrollHeight <= innerHeight), 'sin barra en 1366×768');
      const y = s => pg.evaluate(q => document.querySelector(q).getBoundingClientRect().top, s);
      await pg.click('#asis .chip:nth-child(1)');
      assert.equal(await pg.isDisabled('#quienAsis'), false); await pg.fill('#quienAsis', 'La tutora');
      await pg.click('#guardar'); assert.match(await pg.textContent('#msg'), /^Falta: .*Informe médico\.$/);
      await pg.click('#asis .chip:nth-child(2)');
      assert.equal(await pg.isDisabled('#quienAsis'), true); assert.equal(await pg.inputValue('#quienAsis'), '');
      await pg.click('#asis .chip:nth-child(1)'); await pg.click('#guardar');
      assert.match(await pg.textContent('#msg'), /Por parte de quién/, 'con Sí es obligatorio');
      await pg.click('#limpiar'); assert.equal(await pg.isVisible('#w-quien'), true); assert.equal(await pg.isDisabled('#quienAsis'), true);
    } finally { await b.close(); srv.close(); }
  });

test('página (código): botón de Soporte con el repositorio exacto, carga aparte y sin llamadas nuevas al servidor', () => {
  assert.match(html, /window\.SOPORTE_APP=\{repo:'fmargon780\/accidentes-jorge-guillen'/);
  assert.match(html, /const BOTON_SRC='https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec\?boton=1&repo=fmargon780\/accidentes-jorge-guillen'/);
  assert.match(html, /s\.async=true;s\.src=BOTON_SRC/, 'respaldo: por dirección, aparte y sin esperar');
  assert.match(html, /d=>\{D=d;ponerBoton\(d\.boton\)/, 'el código del botón llega dentro de cargar');
  assert.doesNotMatch(html, /SOPORTE_APP[^;]*contexto/, 'sin contexto: son datos de menores');
  assert.match(html, /#ver\{position:fixed;left:10px/, 'la versión pasa a la izquierda');
  assert.equal((html.match(/google\.script\.run/g) || []).length, 1, 'el botón no añade llamadas al servidor');
});

test('página (navegador): pantalla() da el nombre de la pestaña abierta y persona() el correo, sin nombres de personas',
  { skip: playwright ? false : 'Playwright no está instalado' }, async () => {
    const srv = crear().listen(0, '127.0.0.1'); await new Promise(r => srv.on('listening', r));
    const base = 'http://127.0.0.1:' + srv.address().port + '/';
    const nav = await playwright.chromium.launch(); 
    try {
      const pg = await nav.newPage();
      await pg.route('**/script.google.com/**', r => r.abort());
      await pg.goto(base); await pg.waitForFunction(() => document.getElementById('guardar').disabled === false);
      const dato = () => pg.evaluate(() => [window.SOPORTE_APP.pantalla(), window.SOPORTE_APP.persona()]);
      assert.equal((await dato())[0], 'Accidente de alumno');
      assert.ok((await dato())[1].correo.includes('@'));
      await pg.evaluate(() => { location.hash = 'personal'; });
      assert.equal((await dato())[0], 'Accidente de personal');
      assert.equal(await pg.evaluate(() => window.__llamadas.length), 1, 'sigue habiendo una sola llamada al abrir');
    } finally { await nav.close(); srv.close(); }
  });

test('página (navegador): el botón se pone con el código que da cargar; sin él, pide el script por dirección',
  { skip: playwright ? false : 'Playwright no está instalado' }, async () => {
    const srv = crear().listen(0, '127.0.0.1'); await new Promise(r => srv.on('listening', r));
    const base = 'http://127.0.0.1:' + srv.address().port + '/';
    const nav = await playwright.chromium.launch();
    try {
      const pg = await nav.newPage(), pedidos = [];
      await pg.route('**/script.google.com/**', r => { pedidos.push(r.request().url()); r.abort(); });
      await pg.goto(base + '?boton=1'); await pg.waitForFunction(() => document.getElementById('guardar').disabled === false);
      assert.equal(await pg.evaluate(() => window.__botonInline), 1); assert.equal(pedidos.length, 0, 'no pide nada fuera');
      const p2 = await nav.newPage(); await p2.route('**/script.google.com/**', r => { pedidos.push(r.request().url()); r.abort(); });
      await p2.goto(base); await p2.waitForFunction(() => document.getElementById('guardar').disabled === false);
      await p2.waitForTimeout(300);
      assert.equal(await p2.evaluate(() => window.__botonInline), undefined); assert.equal(pedidos.length, 1);
      assert.match(pedidos[0], /boton=1&repo=fmargon780\/accidentes-jorge-guillen/);
      assert.equal(await pg.evaluate(() => window.__llamadas.length), 1, 'sigue una sola llamada al abrir');
    } finally { await nav.close(); srv.close(); }
  });
