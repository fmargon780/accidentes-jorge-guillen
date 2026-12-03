// Ayudas para las pruebas: carga el código de Apps Script en `vm` con servicios de Google simulados.
const fs = require('fs'), path = require('path'), vm = require('vm');
const RAIZ = path.join(__dirname, '..');
const leer = r => fs.readFileSync(path.join(RAIZ, r), 'utf8');

function dosDig(n) { return String(n).padStart(2, '0'); }

// Hoja simulada: cuenta lecturas y escrituras.
function hoja(nombre, filas) {
  const h = { nombre, filas: filas.map(f => f.slice()), llamadas: { appendRow: 0, getValues: 0, getDataRange: 0 }, formatos: [] };
  const rango = (f, c, nf, nc) => ({
    getValues() { h.llamadas.getValues++; return h.filas.slice(f - 1, f - 1 + nf).map(r => { const x = r.slice(c - 1, c - 1 + nc); while (x.length < nc) x.push(''); return x; }); },
    setValues(v) { v.forEach((r, i) => { h.filas[f - 1 + i] = h.filas[f - 1 + i] || []; r.forEach((x, j) => { h.filas[f - 1 + i][c - 1 + j] = x; }); }); return this; },
    setFontWeight() { return this; }, setNumberFormat(x) { h.formatos.push([c, x]); return this; },
    createTextFinder(t) { return { matchEntireCell() { return this; }, findNext() { const i = h.filas.findIndex(r => String(r[c - 1]) === t); return i < 0 ? null : { getRow: () => i + 1 }; } }; }
  });
  h.getRange = (f, c, nf, nc) => rango(f, c, nf || 1, nc || 1);
  h.getDataRange = () => { h.llamadas.getDataRange++; return { getValues: () => { h.llamadas.getValues++; return h.filas.map(r => r.slice()); } }; };
  h.getLastRow = () => h.filas.length;
  h.getMaxRows = () => 1000;
  h.maxCols = 26; h.getMaxColumns = () => h.maxCols;
  h.insertColumnsAfter = (c, n) => { h.maxCols = Math.max(h.maxCols, c + n); };
  h.appendRow = f => { h.llamadas.appendRow++; h.filas.push(f.slice()); };
  h.setName = () => h; h.setFrozenRows = () => h;
  return h;
}

// Entorno completo. `opciones.correo`, `opciones.alumnado`, `opciones.partes`, `opciones.ahora` (Date)
function entorno(opciones = {}) {
  const libro = {
    Partes: hoja('Partes', opciones.partes || [[]]),
    Alumnado: hoja('Alumnado', opciones.alumnado || [['Unidad', 'Curso', 'Alumno'], ['4ºB', '4º de Educ.Prima.', 'Alumna Inventada Uno'], ['4ºB', '4º de Educ.Prima.', 'Alumno Inventado Dos']]),
    Coordinacion: hoja('Coordinacion', [['Correo'], ['coord.inventada@g.educaand.es']])
  };
  if (!opciones.sinPersonal) {   // hoja ya montada antes de la fila 2: no tiene estas dos pestañas
    libro.PartesPersonal = hoja('PartesPersonal', opciones.partesPersonal || [[]]);
    libro.Personal = hoja('Personal', opciones.personal || [['Nombre (como en Séneca)'], ['Persona Inventada Uno'], ['Persona Inventada Dos']]);
  }
  const props = Object.assign({ HOJA_ID: 'hoja1', CARPETA_ID: 'carpeta1' }, opciones.props || {});
  const archivos = [], cacheBoton = {}, descargas = [];
  const ahora = opciones.ahora || new Date(2026, 11, 3, 12, 30);
  const RealDate = Date;
  class FechaFija extends RealDate { constructor(...a) { if (a.length) super(...a); else super(+ahora); } static now() { return +ahora; } }
  const ctx = {
    console, Date: FechaFija,
    Session: { getActiveUser: () => ({ getEmail: () => opciones.correo === undefined ? 'ana.inventada@g.educaand.es' : opciones.correo }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] ?? null, setProperty: (k, v) => { props[k] = String(v); }, setProperties: o => Object.assign(props, o) }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    Utilities: {
      formatDate: (d, z, f) => f.replace('yyyy', d.getFullYear()).replace('dd', dosDig(d.getDate())).replace('MM', dosDig(d.getMonth() + 1)).replace('HH', dosDig(d.getHours())).replace('mm', dosDig(d.getMinutes())).replace('M', d.getMonth() + 1),
      base64Decode: s => Buffer.from(s, 'base64'), newBlob: (b, t, n) => ({ bytes: b, tipo: t, nombre: n })
    },
    SpreadsheetApp: { openById: () => ({ getSheetByName: n => libro[n] || null, insertSheet: n => (libro[n] = hoja(n, [])) }) },
    DriveApp: { getFolderById: () => ({ createFile: b => { archivos.push(b); return { getUrl: () => 'https://drive.google.com/file/d/inventado/view' }; } }) },
    Logger: { log() {} },
    CacheService: { getScriptCache: () => ({ get: k => cacheBoton[k] ?? null, put: (k, v) => { cacheBoton[k] = v; } }) },
    UrlFetchApp: { fetch: (url, o) => { descargas.push({ url, o }); if (opciones.boton === 'falla') throw new Error('sin red');
      return { getResponseCode: () => opciones.boton === '404' ? 404 : 200, getContentText: () => opciones.boton === 'raro' ? '<html>entra</html>' : 'window.SOPORTE_AJUSTES={};/*botón*/' }; } }
  };
  vm.createContext(ctx);
  vm.runInContext(leer('apps-script/Servidor.gs'), ctx, { filename: 'Servidor.gs' });
  return { Servidor: vm.runInContext('Servidor', ctx), libro, props, archivos, ctx, descargas, cacheBoton };
}

const PARTE = () => ({ unidad: '4ºB', curso: '4º de Educ.Prima.', alumno: 'Alumna Inventada Uno', fecha: '2026-12-03', hora: '10:15',
  lugar: 'Patio de Primaria', haciendo: ['Recreo'], desc: 'Se cayó corriendo.', lesion: ['Contusiones', 'Otras'], lesionOtra: 'Rozadura',
  asistencia: 'Sí', quienAsis: 'La tutora', hizo: ['Primeros auxilios en el colegio'], avisa: 'La tutora', horaAviso: '10:30',
  informe: 'No', testigos: 'Maestra de guardia', desp: '', doc: null });

const PARTE_P = () => ({ delColegio: 'Sí', persona: 'Persona Inventada Uno', empresa: '', tipo: 'Accidente', fecha: '2026-12-03', hora: '09:40',
  lugar: 'Pasillo', trabajo: 'Maestra de Primaria', tarea: 'Recogía material', desc: 'Resbaló al salir del aula.', testigos: 'Otra maestra', obs: '' });

module.exports = { leer, RAIZ, entorno, hoja, PARTE, PARTE_P };
