// Fila 2: parte de personal en el servidor (nombres inventados).
const test = require('node:test'), assert = require('node:assert/strict');
const { entorno, PARTE, PARTE_P } = require('./comun.js');
const plano = x => JSON.parse(JSON.stringify(x));
const COORD = 'coord.inventada@g.educaand.es';
const cabP = () => entorno().Servidor.COLS_P;
const filaP = (c, datos) => { const f = c.map(() => ''); Object.entries(datos).forEach(([k, v]) => { f[c.indexOf(k)] = v; }); return f; };
const PROT = 'Mutua Colaboradora de la Seguridad Social';

test('personal: cargar da la lista del personal a todos y los partes del curso solo a coordinación', () => {
  const c = cabP();
  const partesPersonal = [c, filaP(c, { 'Nº': '2025/001', 'Año académico': '2025-2026' }), filaP(c, { 'Nº': '2026/001', 'Año académico': '2026-2027' })];
  const a = entorno({ partesPersonal }).Servidor.cargar();
  assert.deepEqual(plano(a.personal), ['Persona Inventada Uno', 'Persona Inventada Dos']);
  assert.equal(a.partesPersonal, undefined); assert.equal(a.ultimaCuenta, undefined);
  const k = entorno({ correo: COORD, partesPersonal, props: { ULTIMA_CUENTA: '41/000111/22' } }).Servidor.cargar();
  assert.deepEqual(plano(k.partesPersonal.map(p => p[0])), ['2026/001']);
  assert.deepEqual(plano(k.colsPersonal), plano(c));
  assert.equal(k.ultimaCuenta, '41/000111/22');
});

test('personal: una hoja ya montada sin las pestañas nuevas sigue abriendo', () => {
  const r = entorno({ correo: COORD, sinPersonal: true }).Servidor.cargar();
  assert.deepEqual(plano(r.personal), []); assert.deepEqual(plano(r.partesPersonal), []);
});

test('personal: guardar es un solo envío con appendRow, sin releer la hoja', () => {
  const e = entorno({ partesPersonal: [cabP()] });
  const r = e.Servidor.guardarPersonal(PARTE_P());
  assert.equal(r.n, '2026/001');
  assert.equal(e.libro.PartesPersonal.llamadas.appendRow, 1);
  assert.equal(e.libro.PartesPersonal.llamadas.getValues, 0); assert.equal(e.libro.PartesPersonal.llamadas.getDataRange, 0);
  assert.equal(e.libro.Personal.llamadas.getValues, 0, 'no se relee la lista del personal');
  assert.equal(e.libro.Partes.llamadas.appendRow, 0);
});

test('personal: la fila sale en el orden de Séneca y con sus valores', () => {
  const e = entorno({ partesPersonal: [cabP()] });
  e.Servidor.guardarPersonal(PARTE_P());
  const c = e.Servidor.COLS_P, f = e.libro.PartesPersonal.filas[1], v = n => f[c.indexOf(n)];
  assert.deepEqual(plano(c.slice(0, 10)), ['Nº', 'Año académico', 'Persona afectada', 'Tipo', 'Fecha', 'Hora', 'Cuenta de cotización',
    'Protección de contingencias profesionales', 'Otra mutua', 'Descripción detallada del accidente']);
  assert.deepEqual(plano(c.slice(10)), ['Del colegio', 'Empresa u organismo', 'Lugar', 'Trabajo habitual', 'Tarea', 'Testigos', 'Observaciones',
    'Lo envió', 'Enviado el', 'Estado', 'Grabado por', 'Grabado el', 'Datos completados por', 'Datos completados el',
    'Posibilidad de repetición del incidente', 'Ha podido causar un accidente', 'Medidas para evitar su repetición', 'Medidas adoptadas']);
  assert.equal(f.length, c.length);
  assert.equal(v('Año académico'), '2026-2027'); assert.equal(v('Fecha'), '03/12/2026'); assert.equal(v('Hora'), '09:40');
  assert.equal(v('Tipo'), 'Accidente'); assert.equal(v('Del colegio'), 'Sí'); assert.equal(v('Estado'), 'Pendiente de grabar');
  assert.equal(v('Cuenta de cotización'), ''); assert.equal(v('Lo envió'), 'ana.inventada@g.educaand.es');
  assert.equal(v('Enviado el'), '03/12/2026 12:30');
});

test('personal: la numeración es la misma que la de alumnos', () => {
  const e = entorno({ partes: [entorno().Servidor.COLS], partesPersonal: [cabP()] });
  assert.equal(e.Servidor.guardar(PARTE()).n, '2026/001');
  assert.equal(e.Servidor.guardarPersonal(PARTE_P()).n, '2026/002');
  assert.equal(e.Servidor.guardar(PARTE()).n, '2026/003');
  assert.equal(e.props.CONT_2026, '3');
});

test('personal: validación, también la rama de fuera del colegio', () => {
  const e = entorno({ partesPersonal: [cabP()] });
  const falla = (cambio, texto) => assert.throws(() => e.Servidor.guardarPersonal(Object.assign(PARTE_P(), cambio)), new RegExp(texto));
  falla({ delColegio: '' }, 'Es del colegio'); falla({ persona: '' }, 'Persona afectada'); falla({ tipo: 'Otro' }, 'Tipo');
  falla({ fecha: '2026-02-31' }, 'Fecha'); falla({ hora: '25:00' }, 'Hora'); falla({ lugar: ' ' }, 'Lugar'); falla({ desc: '' }, 'Descripción');
  falla({ delColegio: 'No', persona: '' }, 'Nombre y apellidos'); falla({ delColegio: 'No', empresa: '' }, 'Empresa u organismo');
  assert.equal(e.libro.PartesPersonal.llamadas.appendRow, 0);
  assert.doesNotThrow(() => e.Servidor.guardarPersonal(Object.assign(PARTE_P(), { trabajo: '', tarea: '', testigos: '' })));
});

test('personal: el parte de alguien de fuera queda «No va a Séneca» y con su empresa', () => {
  const e = entorno({ partesPersonal: [cabP()] });
  e.Servidor.guardarPersonal(Object.assign(PARTE_P(), { delColegio: 'No', persona: 'Visitante Inventado', empresa: 'Empresa Inventada' }));
  const c = e.Servidor.COLS_P, f = e.libro.PartesPersonal.filas[1];
  assert.equal(f[c.indexOf('Estado')], 'No va a Séneca'); assert.equal(f[c.indexOf('Empresa u organismo')], 'Empresa Inventada');
  e.Servidor.guardarPersonal(Object.assign(PARTE_P(), { empresa: 'Se ignora' }));
  assert.equal(e.libro.PartesPersonal.filas[2][c.indexOf('Empresa u organismo')], '');
});

test('personal: un texto que empieza por = no se guarda como fórmula', () => {
  const e = entorno({ partesPersonal: [cabP()] });
  e.Servidor.guardarPersonal(Object.assign(PARTE_P(), { obs: '=HYPERLINK("x")' }));
  assert.equal(e.libro.PartesPersonal.filas[1][e.Servidor.COLS_P.indexOf('Observaciones')], "'=HYPERLINK(\"x\")");
});

function conParte(extra = {}, correo = COORD) {
  const c = cabP(), f = filaP(c, Object.assign({ 'Nº': '2026/001', 'Del colegio': 'Sí', Estado: 'Pendiente de grabar' }, extra));
  const g = filaP(c, { 'Nº': '2026/002', 'Del colegio': 'No', Estado: 'No va a Séneca' });
  const e = entorno({ correo, partesPersonal: [c, f, g] });
  return { e, c, f: () => e.libro.PartesPersonal.filas[1], g: () => e.libro.PartesPersonal.filas[2] };
}

test('personal: completarPersonal escribe los tres datos y guarda la última cuenta', () => {
  const { e, c, f } = conParte();
  const r = e.Servidor.completarPersonal('2026/001', '41/123456/78', PROT, 'Mutua Inventada');
  assert.equal(r.cuenta, '41/123456/78'); assert.equal(r.por, COORD);
  assert.equal(f()[c.indexOf('Cuenta de cotización')], '41/123456/78');
  assert.equal(f()[c.indexOf('Protección de contingencias profesionales')], PROT);
  assert.equal(f()[c.indexOf('Otra mutua')], 'Mutua Inventada');
  assert.equal(f()[c.indexOf('Datos completados por')], COORD); assert.equal(f()[c.indexOf('Datos completados el')], '03/12/2026 12:30');
  assert.equal(e.props.ULTIMA_CUENTA, '41/123456/78');
  assert.equal(e.libro.PartesPersonal.llamadas.getDataRange, 0);
});

test('personal: completarPersonal se niega a otra cuenta, a una protección inventada y a los de fuera', () => {
  const o = conParte({}, 'ana.inventada@g.educaand.es');
  assert.throws(() => o.e.Servidor.completarPersonal('2026/001', 'x', PROT, ''), /solo para la coordinación/);
  assert.equal(o.f()[o.c.indexOf('Cuenta de cotización')], '');
  const { e, g, c } = conParte();
  assert.throws(() => e.Servidor.completarPersonal('2026/001', 'x', 'Otra cosa', ''), /protección/);
  assert.throws(() => e.Servidor.completarPersonal('2026/002', 'x', PROT, ''), /no va a Séneca/);
  assert.throws(() => e.Servidor.completarPersonal('2026/999', 'x', PROT, ''), /No encuentro/);
  assert.equal(g()[c.indexOf('Cuenta de cotización')], ''); assert.equal(e.props.ULTIMA_CUENTA, undefined);
});

test('personal: marcar «Grabado» se niega sin cuenta y protección, y solo lo hace coordinación', () => {
  const o = conParte({}, 'ana.inventada@g.educaand.es');
  assert.throws(() => o.e.Servidor.marcar('2026/001', 'Grabado en Séneca', 'personal'), /solo para la coordinación/);
  const { e, c, f } = conParte();
  assert.throws(() => e.Servidor.marcar('2026/001', 'Grabado en Séneca', 'personal'), /rellena la cuenta de cotización/);
  e.Servidor.completarPersonal('2026/001', '41/123456/78', PROT, '');
  const r = e.Servidor.marcar('2026/001', 'Grabado en Séneca', 'personal');
  assert.equal(r.grabadoPor, COORD); assert.equal(f()[c.indexOf('Estado')], 'Grabado en Séneca');
  assert.equal(f()[c.indexOf('Grabado por')], COORD);
  assert.equal(e.Servidor.marcar('2026/001', 'Pendiente de grabar', 'personal').grabadoPor, '');
  assert.equal(f()[c.indexOf('Estado')], 'Pendiente de grabar');
});

test('personal: marcar no cambia el estado de los de fuera ni toca la hoja de alumnos', () => {
  const { e, c, g } = conParte();
  assert.throws(() => e.Servidor.marcar('2026/002', 'Grabado en Séneca', 'personal'), /no va a Séneca/);
  assert.throws(() => e.Servidor.marcar('2026/002', 'Pendiente de grabar', 'personal'), /no va a Séneca/);
  assert.equal(g()[c.indexOf('Estado')], 'No va a Séneca');
  assert.equal(e.libro.Partes.llamadas.getValues, 0);
});

test('personal: montar() sobre una hoja ya montada añade las dos pestañas sin tocar Partes', () => {
  const e = entorno({ sinPersonal: true, partes: [entorno().Servidor.COLS, ['2026/001']] });
  const antes = JSON.stringify(e.libro.Partes.filas);
  assert.match(e.Servidor.montar(), /Pestañas añadidas: PartesPersonal, Personal/);
  assert.equal(JSON.stringify(e.libro.Partes.filas), antes);
  assert.deepEqual(plano(e.libro.PartesPersonal.filas[0]), plano(e.Servidor.COLS_P));
  assert.deepEqual(plano(e.libro.Personal.filas[0]), ['Nombre (como en Séneca)']);
  assert.equal(e.libro.PartesPersonal.formatos.length, 8, 'fechas, horas y cuenta como texto');
  assert.equal(e.Servidor.montar(), 'Ya está montada.');
});

// ---- Fila 8: campos del incidente (datos inventados) ----
const INC = () => Object.assign(PARTE_P(), { tipo: 'Incidente', posibilidad: 'Media', causar: 'Sí', evitar: 'Sí', medidas: 'Se ha puesto un tope.' });
const NUEVAS = ['Posibilidad de repetición del incidente', 'Ha podido causar un accidente', 'Medidas para evitar su repetición', 'Medidas adoptadas'];

test('incidente: los cuatro campos se guardan en sus columnas, al final de la hoja', () => {
  const e = entorno({ partesPersonal: [cabP()] });
  e.Servidor.guardarPersonal(INC());
  const c = e.Servidor.COLS_P, f = e.libro.PartesPersonal.filas[1];
  assert.deepEqual(plano(c.slice(-4)), NUEVAS); assert.equal(c.indexOf(NUEVAS[0]), 24);
  assert.deepEqual(plano(NUEVAS.map(n => f[c.indexOf(n)])), ['Media', 'Sí', 'Sí', 'Se ha puesto un tope.']);
  assert.equal(f[c.indexOf('Tipo')], 'Incidente'); assert.equal(f.length, c.length);
});

test('incidente: sin casillas ni medidas se guarda igual (no son obligatorios) y las casillas solo valen «Sí»', () => {
  const e = entorno({ partesPersonal: [cabP()] });
  e.Servidor.guardarPersonal(Object.assign(INC(), { causar: '', evitar: 'quizá', medidas: '' }));
  const c = e.Servidor.COLS_P, f = e.libro.PartesPersonal.filas[1];
  assert.deepEqual(plano(NUEVAS.map(n => f[c.indexOf(n)])), ['Media', '', '', '']);
});

test('accidente: los cuatro campos quedan vacíos aunque la página los mande', () => {
  const e = entorno({ partesPersonal: [cabP()] });
  e.Servidor.guardarPersonal(Object.assign(INC(), { tipo: 'Accidente' }));
  const c = e.Servidor.COLS_P, f = e.libro.PartesPersonal.filas[1];
  assert.deepEqual(plano(NUEVAS.map(n => f[c.indexOf(n)])), ['', '', '', '']);
  assert.equal(e.libro.PartesPersonal.llamadas.getValues, 0, 'un accidente no lee nada de la hoja');
});

test('incidente: la posibilidad tiene que ser Baja, Media o Alta; las medidas se cortan en 4000', () => {
  const e = entorno({ partesPersonal: [cabP()] });
  ['', 'Muy alta', 'baja'].forEach(v => assert.throws(() => e.Servidor.guardarPersonal(Object.assign(INC(), { posibilidad: v })), /Posibilidad de repetición/));
  assert.equal(e.libro.PartesPersonal.llamadas.appendRow, 0);
  ['Baja', 'Alta'].forEach(v => assert.doesNotThrow(() => e.Servidor.guardarPersonal(Object.assign(INC(), { posibilidad: v }))));
  e.Servidor.guardarPersonal(Object.assign(INC(), { medidas: 'x'.repeat(5000) }));
  assert.equal(e.libro.PartesPersonal.filas[3][e.Servidor.COLS_P.indexOf('Medidas adoptadas')].length, 4000);
});

test('incidente: guardar es un solo envío; solo mira las cabeceras de la fila 1, nunca las filas de datos', () => {
  const e = entorno({ partesPersonal: [cabP()] });
  e.Servidor.guardarPersonal(INC());
  const h = e.libro.PartesPersonal;
  assert.equal(h.llamadas.appendRow, 1); assert.equal(h.llamadas.getDataRange, 0);
  assert.ok(h.llamadas.getValues <= 1, 'como mucho la fila de cabeceras');
  assert.equal(e.libro.Personal.llamadas.getValues, 0);
});

test('incidente: hoja antigua (24 columnas): montar() añade las cuatro cabeceras al final sin tocar lo demás', () => {
  const vieja = cabP().slice(0, 24), dato = vieja.map((_, i) => 'x' + i);
  const e = entorno({ partesPersonal: [vieja, dato] });
  const antes = JSON.stringify(e.libro.PartesPersonal.filas.map(f => f.slice(0, 24)));
  assert.match(e.Servidor.montar(), /Columnas añadidas a PartesPersonal: Posibilidad de repetición del incidente, Ha podido causar un accidente, Medidas para evitar su repetición, Medidas adoptadas\./);
  assert.deepEqual(plano(e.libro.PartesPersonal.filas[0]), plano(e.Servidor.COLS_P));
  assert.equal(JSON.stringify(e.libro.PartesPersonal.filas.map(f => f.slice(0, 24))), antes);
  assert.equal(e.libro.PartesPersonal.maxCols, 28, 'la hoja tiene sitio para las 28 columnas');
  assert.equal(e.Servidor.montar(), 'Ya está montada.', 'la segunda vez no hay nada que añadir');
});

test('incidente: con la hoja antigua y sin montar(), guardar un incidente añade las cabeceras antes de la fila', () => {
  const e = entorno({ partesPersonal: [cabP().slice(0, 24)] });
  e.Servidor.guardarPersonal(INC());
  const h = e.libro.PartesPersonal;
  assert.deepEqual(plano(h.filas[0]), plano(e.Servidor.COLS_P));
  assert.equal(h.filas[1][e.Servidor.COLS_P.indexOf('Medidas adoptadas')], 'Se ha puesto un tope.');
  assert.equal(h.llamadas.appendRow, 1);
  e.Servidor.guardarPersonal(INC());
  assert.deepEqual(plano(h.filas[0]), plano(e.Servidor.COLS_P), 'la segunda vez no las repite');
});

test('cuenta de cotización: más de 12 caracteres se rechaza; 12 vale', () => {
  const { e, f, c } = conParte();
  assert.throws(() => e.Servidor.completarPersonal('2026/001', '41/1234567/890', PROT, ''), /más de 12 caracteres/);
  assert.equal(f()[c.indexOf('Cuenta de cotización')], ''); assert.equal(e.props.ULTIMA_CUENTA, undefined);
  assert.throws(() => e.Servidor.completarPersonal('2026/001', '41/123456/789', PROT, ''), /más de 12 caracteres/, '13 caracteres');
  assert.equal(e.Servidor.completarPersonal('2026/001', '41/123456/78', PROT, '').cuenta, '41/123456/78');
});
