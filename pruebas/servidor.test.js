const test = require('node:test'), assert = require('node:assert/strict');
const { entorno, PARTE } = require('./comun.js');
const plano = x => JSON.parse(JSON.stringify(x));   // los objetos de `vm` tienen otros prototipos

test('servidor: cargar da unidades, correo y no da partes a quien no es de coordinación', () => {
  const { Servidor } = entorno();
  const r = Servidor.cargar();
  assert.equal(r.correo, 'ana.inventada@g.educaand.es');
  assert.equal(r.coord, false);
  assert.deepEqual(plano(r.unidades), [{ u: '4ºB', c: '4º de Educ.Prima.', a: ['Alumna Inventada Uno', 'Alumno Inventado Dos'] }]);
  assert.equal(r.partes, undefined);
});

test('servidor: cargar da a coordinación solo los partes del curso actual', () => {
  const { Servidor } = entorno({ correo: 'coord.inventada@g.educaand.es' });
  const c = Servidor.COLS, fila = (n, anio) => { const f = c.map(() => ''); f[0] = n; f[1] = anio; return f; };
  const e = entorno({ correo: 'coord.inventada@g.educaand.es', partes: [c, fila('2025/001', '2025-2026'), fila('2025/002', '2025-2026'), fila('2026/001', '2026-2027'), fila('2026/002', '2026-2027')] });
  const r = e.Servidor.cargar();
  assert.equal(r.coord, true);
  assert.deepEqual(plano(r.partes.map(p => p[0])), ['2026/001', '2026/002']);
  assert.deepEqual(plano(r.cols), plano(Servidor.COLS));
});

test('servidor: guardar añade una fila con appendRow sin releer la hoja Partes', () => {
  const e = entorno({ partes: [entorno().Servidor.COLS] });
  const r = e.Servidor.guardar(PARTE());
  assert.equal(r.n, '2026/001');
  assert.equal(e.libro.Partes.llamadas.appendRow, 1);
  assert.equal(e.libro.Partes.llamadas.getValues, 0, 'no se debe leer Partes al guardar');
  assert.equal(e.libro.Partes.llamadas.getDataRange, 0);
  assert.equal(e.libro.Alumnado.llamadas.getValues, 0, 'no se relee el alumnado al guardar');
  assert.equal(e.props.CONT_2026, '1');
});

test('servidor: la fila sale en el orden de columnas de Séneca y con los valores de Séneca', () => {
  const e = entorno({ partes: [entorno().Servidor.COLS] });
  e.Servidor.guardar(Object.assign(PARTE(), { informe: 'Sí' }));
  const c = e.Servidor.COLS, f = e.libro.Partes.filas[1], v = n => f[c.indexOf(n)];
  assert.deepEqual(plano(c.slice(0, 10)), ['Nº', 'Año académico', 'Curso', 'Unidad', 'Alumno o alumna', 'Fecha', 'Hora', 'Lugar', 'Adjuntar documento', 'Descripción detallada y circunstanciada de los hechos']);
  assert.deepEqual(plano(c.slice(10, 18)), ['Contusiones', 'Quemaduras', 'Asfixias', 'Fracturas', 'Hemorragias', 'Intoxicaciones', 'Nasal', 'Otras']);
  assert.equal(f.length, c.length);
  assert.equal(v('Nº'), '2026/001'); assert.equal(v('Año académico'), '2026-2027');
  assert.equal(v('Fecha'), '03/12/2026'); assert.equal(v('Hora'), '10:15');
  assert.equal(v('Contusiones'), 'Sí'); assert.equal(v('Quemaduras'), ''); assert.equal(v('Otras'), 'Rozadura');
  assert.equal(v('Asistencia recibida'), 'Sí'); assert.equal(v('Por parte de quién'), 'La tutora');
  assert.equal(v('Lo envió'), 'ana.inventada@g.educaand.es'); assert.equal(v('Estado'), 'Pendiente de grabar');
  assert.equal(v('Enviado el'), '03/12/2026 12:30'); assert.equal(v('Qué hacía'), 'Recreo');
});

test('servidor: año académico de septiembre a agosto', () => {
  const { Servidor } = entorno();
  assert.equal(Servidor.anioAcademico(2026, 9), '2026-2027');
  assert.equal(Servidor.anioAcademico(2026, 12), '2026-2027');
  assert.equal(Servidor.anioAcademico(2027, 1), '2026-2027');
  assert.equal(Servidor.anioAcademico(2027, 8), '2026-2027');
});

test('servidor: números seguidos AAAA/NNN', () => {
  const e = entorno({ partes: [entorno().Servidor.COLS] });
  assert.equal(e.Servidor.guardar(PARTE()).n, '2026/001');
  assert.equal(e.Servidor.guardar(PARTE()).n, '2026/002');
});

test('servidor: validación igual que la página', () => {
  const e = entorno({ partes: [entorno().Servidor.COLS] });
  const falla = (cambio, texto) => { const p = Object.assign(PARTE(), cambio); assert.throws(() => e.Servidor.guardar(p), new RegExp(texto)); };
  falla({ unidad: '' }, 'Unidad'); falla({ alumno: '' }, 'Alumno'); falla({ fecha: '' }, 'Fecha'); falla({ fecha: '2026-02-31' }, 'Fecha');
  falla({ hora: '' }, 'Hora'); falla({ lugar: '' }, 'Lugar'); falla({ desc: '  ' }, 'Descripción'); falla({ avisa: '' }, 'Quién avisa a la familia');
  falla({ asistencia: '' }, 'Asistencia'); falla({ quienAsis: '' }, 'Por parte de quién'); falla({ informe: '' }, 'Informe médico');
  assert.equal(e.libro.Partes.llamadas.appendRow, 0);
  assert.doesNotThrow(() => e.Servidor.guardar(Object.assign(PARTE(), { asistencia: 'No', quienAsis: '' })));
});

test('servidor: un texto que empieza por = no se guarda como fórmula', () => {
  const e = entorno({ partes: [entorno().Servidor.COLS] });
  e.Servidor.guardar(Object.assign(PARTE(), { desp: '=HYPERLINK("x")' }));
  const c = e.Servidor.COLS, f = e.libro.Partes.filas[1];
  assert.equal(f[c.indexOf('Desperfectos')], "'=HYPERLINK(\"x\")");
});

test('servidor: el informe adjunto va en la misma llamada y su enlace queda en la fila', () => {
  const e = entorno({ partes: [entorno().Servidor.COLS] });
  const pdf = Buffer.from('%PDF-1.4 inventado').toString('base64');
  e.Servidor.guardar(Object.assign(PARTE(), { informe: 'Sí', doc: { nombre: 'x.pdf', tipo: 'application/pdf', datos: pdf } }));
  assert.equal(e.archivos.length, 1);
  assert.equal(e.archivos[0].nombre, '2026-001 documento.pdf');
  const c = e.Servidor.COLS;
  assert.match(e.libro.Partes.filas[1][c.indexOf('Adjuntar documento')], /^https:\/\/drive\.google\.com\//);
  assert.throws(() => e.Servidor.guardar(Object.assign(PARTE(), { doc: { tipo: 'text/html', datos: 'eA==' } })), /PDF o una foto/);
});

test('servidor: marcar solo para coordinación, con TextFinder', () => {
  const c = entorno().Servidor.COLS, f = c.map(() => ''); f[0] = '2026/001'; f[c.indexOf('Estado')] = 'Pendiente de grabar';
  const a = entorno({ correo: 'ana.inventada@g.educaand.es', partes: [c, f] });
  assert.throws(() => a.Servidor.marcar('2026/001', 'Grabado en Séneca'), /solo para la coordinación/);
  assert.throws(() => a.Servidor.cargar().partes.length, TypeError);
  const k = entorno({ correo: 'COORD.inventada@g.educaand.es', partes: [c, f] });
  const r = k.Servidor.marcar('2026/001', 'Grabado en Séneca');
  assert.equal(r.estado, 'Grabado en Séneca'); assert.equal(r.grabadoPor, 'coord.inventada@g.educaand.es');
  assert.equal(k.libro.Partes.filas[1][c.indexOf('Estado')], 'Grabado en Séneca');
  assert.equal(k.libro.Partes.llamadas.getValues, 0);
  assert.equal(k.Servidor.marcar('2026/001', 'Pendiente de grabar').grabadoPor, '');
  assert.throws(() => k.Servidor.marcar('2026/999', 'Grabado en Séneca'), /No encuentro/);
  assert.throws(() => k.Servidor.marcar('2026/001', 'Otro'), /Estado no válido/);
});

test('servidor: sin correo de cuenta no hace nada', () => {
  const e = entorno({ correo: '' });
  assert.throws(() => e.Servidor.cargar(), /con qué cuenta/);
  assert.throws(() => e.Servidor.guardar(PARTE()), /con qué cuenta/);
});

test('servidor: un informe sin tipo (algunos móviles) se acepta por la extensión', () => {
  const e = entorno({ partes: [entorno().Servidor.COLS] });
  const datos = Buffer.from('inventado').toString('base64');
  e.Servidor.guardar(Object.assign(PARTE(), { informe: 'Sí', doc: { nombre: 'foto.JPG', tipo: '', datos } }));
  assert.equal(e.archivos[0].nombre, '2026-001 documento.jpg');
  assert.equal(e.archivos[0].tipo, 'image/jpeg');
});

test('servidor: sin informe médico «Sí» no se guardan lesiones; el documento se guarda con cualquier valor', () => {
  const pdf = Buffer.from('%PDF-1.4 inventado').toString('base64');
  ['No', 'Pendiente'].forEach((informe, i) => {
    const e = entorno({ partes: [entorno().Servidor.COLS] });
    e.Servidor.guardar(Object.assign(PARTE(), { informe, lesion: ['Contusiones', 'Otras'], lesionOtra: 'Rozadura', doc: { nombre: 'x.pdf', tipo: 'application/pdf', datos: pdf } }));
    const c = e.Servidor.COLS, f = e.libro.Partes.filas[1], v = n => f[c.indexOf(n)];
    assert.equal(v('Contusiones'), ''); assert.equal(v('Otras'), '');
    assert.match(v('Adjuntar documento'), /^https:\/\/drive\.google\.com\//); assert.equal(e.archivos[0].nombre, '2026-001 documento.pdf');
  });
});

test('servidor: cargar trae el código del botón de Soporte (lo baja el servidor, una vez por hora) y nunca se rompe si falla', () => {
  const e = entorno();
  const a = e.Servidor.cargar(), b = e.Servidor.cargar();
  assert.match(a.boton, /SOPORTE_AJUSTES/); assert.equal(b.boton, a.boton);
  assert.equal(e.descargas.length, 1, 'la segunda vez sale de la caché');
  assert.match(e.descargas[0].url, /\?boton=1&repo=fmargon780\/accidentes-jorge-guillen$/);
  for (const m of ['falla', '404', 'raro']) {
    const x = entorno({ boton: m }), r = x.Servidor.cargar();
    assert.equal(r.boton, '', m); assert.equal(r.correo, 'ana.inventada@g.educaand.es');
    assert.equal(x.cacheBoton.boton_js, undefined, 'lo malo no se guarda');
  }
});
