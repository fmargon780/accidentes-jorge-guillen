/* Servidor de Partes de accidente. Lo baja Arranque.gs de GitHub; no se pega en Apps Script.
   Reglas de rapidez (CLAUDE.md): cargar() es la única lectura al abrir; guardar() es un solo envío
   que añade la fila con appendRow sin releer la hoja; la lista solo lee los partes del curso actual. */
var Servidor = (function () {
  var NOMBRE_HOJA = 'Partes de accidente - datos';
  var NOMBRE_CARPETA = 'Partes de accidente - informes médicos';
  var COORDINADORA = 'mmarzay138@g.educaand.es';
  var EDITOR = 'fmargon780@g.educaand.es';
  var ZONA = 'Europe/Madrid';
  var PENDIENTE = 'Pendiente de grabar', GRABADO = 'Grabado en Séneca';
  var LESIONES = ['Contusiones', 'Quemaduras', 'Asfixias', 'Fracturas', 'Hemorragias', 'Intoxicaciones', 'Nasal'];
  var HACIENDO = ['Recreo', 'Educación Física', 'Clase', 'Entrada o salida', 'Comedor', 'Aula matinal'];
  var HIZO = ['Primeros auxilios en el colegio', 'Llamada al 112', 'Traslado a un centro sanitario',
    'Lo recogió la familia', 'Volvió a clase'];
  var TIPOS_DOC = { 'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp',
    'image/heic': 'heic', 'image/heif': 'heif', 'image/gif': 'gif' };
  var MAX_DOC = 11000000;   // caracteres base64 (unos 8 MB)

  // Columnas de la pestaña Partes: primero, en el orden de la pantalla de Séneca; después, lo que Séneca no pide.
  var DESC = 'Descripción detallada y circunstanciada de los hechos';
  var COLS = ['Nº', 'Año académico', 'Curso', 'Unidad', 'Alumno o alumna', 'Fecha', 'Hora', 'Lugar',
    'Adjuntar documento', DESC].concat(LESIONES).concat(['Otras', 'Asistencia recibida', 'Por parte de quién',
    'Persona que comunica a la familia', 'Desperfectos', 'Qué hacía', 'Qué se hizo', 'Hora del aviso', 'Testigos',
    'Informe médico', 'Lo envió', 'Enviado el', 'Estado', 'Grabado por', 'Grabado el']);
  var I = {};
  COLS.forEach(function (c, i) { I[c] = i; });
  var COLS_TEXTO = ['Nº', 'Año académico', 'Fecha', 'Hora', 'Hora del aviso', 'Enviado el', 'Grabado el'];

  function prop_(k) {
    var v = PropertiesService.getScriptProperties().getProperty(k);
    if (!v) throw new Error('La app todavía no está montada (falta ' + k + ').');
    return v;
  }
  function correo_() {
    var e = Session.getActiveUser().getEmail();
    if (!e) throw new Error('No se ha podido saber con qué cuenta has entrado.');
    return e.toLowerCase();
  }
  function fmt_(d, f) { return Utilities.formatDate(d, ZONA, f); }
  function t_(v) {                       // todo lo que sale de la hoja viaja como texto
    if (v instanceof Date) return fmt_(v, 'dd/MM/yyyy HH:mm');
    return v == null ? '' : String(v);
  }
  function anioAcademico_(anio, mes) { return mes >= 9 ? anio + '-' + (anio + 1) : (anio - 1) + '-' + anio; }
  function anioDeFecha_(iso) { var p = iso.split('-'); return anioAcademico_(+p[0], +p[1]); }
  function anioActual_() { var h = new Date(); return anioAcademico_(+fmt_(h, 'yyyy'), +fmt_(h, 'M')); }
  function fechaEs_(iso) { return iso.split('-').reverse().join('/'); }
  // Un texto que empieza por = + - @ se guardaría como fórmula: se deja como texto.
  function seguro_(s) { return /^[=+\-@]/.test(s) ? "'" + s : s; }
  function corto_(s, max) { return (s == null ? '' : String(s)).replace(/\r/g, '').trim().slice(0, max || 500); }
  function lista_(a, permitidos) {
    return (Array.isArray(a) ? a : []).filter(function (x) { return permitidos.indexOf(x) >= 0; });
  }

  function libro_() { return SpreadsheetApp.openById(prop_('HOJA_ID')); }
  function esCoord_(libro, correo) {
    var filas = libro.getSheetByName('Coordinacion').getDataRange().getValues();
    return filas.slice(1).some(function (f) { return t_(f[0]).trim().toLowerCase() === correo; });
  }
  function exigirCoord_(libro, correo) {
    if (!esCoord_(libro, correo)) throw new Error('Esta pantalla es solo para la coordinación.');
  }

  function unidades_(libro) {
    var filas = libro.getSheetByName('Alumnado').getDataRange().getValues().slice(1);
    var orden = [], mapa = {};
    filas.forEach(function (f) {
      var u = t_(f[0]).trim(), c = t_(f[1]).trim(), a = t_(f[2]).trim();
      if (!u || !a) return;
      if (!mapa[u]) { mapa[u] = { u: u, c: c, a: [] }; orden.push(mapa[u]); }
      mapa[u].a.push(a);
    });
    return orden;
  }

  // Solo los partes del curso actual: se mira la columna «Año académico» y se lee desde el primero de ese curso.
  function partesDelCurso_(libro) {
    var hoja = libro.getSheetByName('Partes'), ult = hoja.getLastRow();
    if (ult < 2) return [];
    var anio = anioActual_(), iA = I['Año académico'];
    var col = hoja.getRange(2, iA + 1, ult - 1, 1).getValues(), primera = -1;
    for (var i = 0; i < col.length; i++) if (t_(col[i][0]) === anio) { primera = i; break; }
    if (primera < 0) return [];
    return hoja.getRange(2 + primera, 1, ult - 1 - primera, COLS.length).getValues()
      .filter(function (r) { return t_(r[iA]) === anio; })
      .map(function (r) { return r.map(t_); });
  }

  // La única llamada al abrir la página.
  function cargar() {
    var libro = libro_(), correo = correo_(), coord = esCoord_(libro, correo);
    var r = { correo: correo, coord: coord, unidades: unidades_(libro) };
    if (coord) { r.cols = COLS; r.partes = partesDelCurso_(libro); }
    return r;
  }

  function validar_(p) {
    var f = [];
    if (!p.unidad) f.push('Unidad');
    if (!p.alumno) f.push('Alumno');
    var d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(p.fecha);
    var ok = d && new Date(+d[1], +d[2] - 1, +d[3]).getMonth() === +d[2] - 1;
    if (!ok) f.push('Fecha');
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(p.hora)) f.push('Hora');
    if (!p.lugar) f.push('Lugar');
    if (!p.desc) f.push('Descripción');
    if (!p.avisa) f.push('Quién avisa a la familia');
    if (p.asistencia !== 'Sí' && p.asistencia !== 'No') f.push('Asistencia');
    else if (p.asistencia === 'Sí' && !p.quienAsis) f.push('Por parte de quién');
    if (['Sí', 'No', 'Pendiente'].indexOf(p.informe) < 0) f.push('Informe médico');
    return f;
  }

  function limpiar_(q) {
    q = q || {};
    var doc = q.doc && q.doc.datos ? { nombre: corto_(q.doc.nombre, 200), tipo: corto_(q.doc.tipo, 60), datos: String(q.doc.datos) } : null;
    return {
      unidad: corto_(q.unidad, 100), curso: corto_(q.curso, 100), alumno: corto_(q.alumno, 150),
      fecha: corto_(q.fecha, 10), hora: corto_(q.hora, 5), lugar: corto_(q.lugar, 200),
      haciendo: lista_(q.haciendo, HACIENDO), desc: corto_(q.desc, 5000),
      lesion: lista_(q.lesion, LESIONES.concat(['Otras'])), lesionOtra: corto_(q.lesionOtra, 200),
      asistencia: corto_(q.asistencia, 3), quienAsis: corto_(q.quienAsis, 200), hizo: lista_(q.hizo, HIZO),
      avisa: corto_(q.avisa, 200), horaAviso: /^([01]\d|2[0-3]):[0-5]\d$/.test(q.horaAviso) ? q.horaAviso : '',
      informe: corto_(q.informe, 10), testigos: corto_(q.testigos, 1000), desp: corto_(q.desp, 1000), doc: doc
    };
  }

  function guardarDoc_(doc, numero) {
    var ext = TIPOS_DOC[doc.tipo] || (!doc.tipo && /\.(pdf|jpe?g|png)$/i.test(doc.nombre || '') ? RegExp.$1.toLowerCase().replace('jpeg', 'jpg') : '');
    if (!doc.tipo && ext) doc.tipo = ext === 'pdf' ? 'application/pdf' : 'image/' + (ext === 'jpg' ? 'jpeg' : ext);
    if (!ext) throw new Error('El informe tiene que ser un PDF o una foto.');
    if (doc.datos.length > MAX_DOC) throw new Error('El informe pesa más de 8 MB.');
    var nombre = numero.replace('/', '-') + ' informe médico.' + ext;
    var blob = Utilities.newBlob(Utilities.base64Decode(doc.datos), doc.tipo, nombre);
    return DriveApp.getFolderById(prop_('CARPETA_ID')).createFile(blob).getUrl();
  }

  function fila_(p, numero, enlace, correo, ahora) {
    var f = COLS.map(function () { return ''; });
    function pon(c, v) { f[I[c]] = seguro_(v); }
    pon('Nº', numero); pon('Año académico', anioDeFecha_(p.fecha)); pon('Curso', p.curso); pon('Unidad', p.unidad);
    pon('Alumno o alumna', p.alumno); pon('Fecha', fechaEs_(p.fecha)); pon('Hora', p.hora); pon('Lugar', p.lugar);
    pon('Adjuntar documento', enlace); pon(DESC, p.desc);
    LESIONES.forEach(function (l) { if (p.lesion.indexOf(l) >= 0) pon(l, 'Sí'); });
    if (p.lesion.indexOf('Otras') >= 0) pon('Otras', p.lesionOtra || 'Sí');
    pon('Asistencia recibida', p.asistencia); pon('Por parte de quién', p.asistencia === 'Sí' ? p.quienAsis : '');
    pon('Persona que comunica a la familia', p.avisa); pon('Desperfectos', p.desp);
    pon('Qué hacía', p.haciendo.join(', ')); pon('Qué se hizo', p.hizo.join(', ')); pon('Hora del aviso', p.horaAviso);
    pon('Testigos', p.testigos); pon('Informe médico', p.informe); pon('Lo envió', correo);
    pon('Enviado el', fmt_(ahora, 'dd/MM/yyyy HH:mm')); pon('Estado', PENDIENTE);
    return f;
  }

  // Un solo envío: valida, numera, sube el informe si lo hay y añade la fila nueva sin releer la hoja.
  function guardar(parte) {
    var correo = correo_(), p = limpiar_(parte), falta = validar_(p);
    if (falta.length) throw new Error('Falta: ' + falta.join(', ') + '.');
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var ahora = new Date(), anio = fmt_(ahora, 'yyyy'), props = PropertiesService.getScriptProperties();
      var cont = parseInt(props.getProperty('CONT_' + anio) || '0', 10) + 1;
      var numero = anio + '/' + (cont < 100 ? ('00' + cont).slice(-3) : String(cont));
      var enlace = p.doc ? guardarDoc_(p.doc, numero) : '';
      var fila = fila_(p, numero, enlace, correo, ahora);
      libro_().getSheetByName('Partes').appendRow(fila);
      props.setProperty('CONT_' + anio, String(cont));
      return { n: numero, fila: fila.map(function (v) { return v.replace(/^'(?=[=+\-@])/, ''); }) };
    } finally {
      lock.releaseLock();
    }
  }

  function marcar(numero, estado) {
    var libro = libro_(), correo = correo_();
    exigirCoord_(libro, correo);
    if (estado !== PENDIENTE && estado !== GRABADO) throw new Error('Estado no válido.');
    var hoja = libro.getSheetByName('Partes');
    var celda = hoja.getRange(1, 1, hoja.getLastRow(), 1).createTextFinder(String(numero)).matchEntireCell(true).findNext();
    if (!celda) throw new Error('No encuentro el parte ' + numero + '.');
    var grabado = estado === GRABADO, por = grabado ? correo : '', cuando = grabado ? fmt_(new Date(), 'dd/MM/yyyy HH:mm') : '';
    hoja.getRange(celda.getRow(), I['Estado'] + 1, 1, 3).setValues([[estado, por, cuando]]);
    return { estado: estado, grabadoPor: por, grabadoEl: cuando };
  }

  // La ejecuta Claude una vez desde el editor de Apps Script.
  function montar() {
    var props = PropertiesService.getScriptProperties();
    if (props.getProperty('HOJA_ID')) return 'Ya está montada.';
    var libro = SpreadsheetApp.create(NOMBRE_HOJA);
    var partes = libro.getActiveSheet().setName('Partes');
    partes.getRange(1, 1, 1, COLS.length).setValues([COLS]).setFontWeight('bold');
    partes.setFrozenRows(1);
    COLS_TEXTO.forEach(function (c) { partes.getRange(1, I[c] + 1, Math.max(partes.getMaxRows(), 5000), 1).setNumberFormat('@'); });
    libro.insertSheet('Alumnado').getRange(1, 1, 1, 3).setValues([['Unidad', 'Curso (como en Séneca)', 'Alumno o alumna']]).setFontWeight('bold');
    libro.insertSheet('Coordinacion').getRange(1, 1, 3, 1).setValues([['Correo'], [COORDINADORA], [EDITOR]]).setFontWeight('bold');
    var carpeta = DriveApp.createFolder(NOMBRE_CARPETA);
    props.setProperties({ HOJA_ID: libro.getId(), CARPETA_ID: carpeta.getId() });
    var avisos = [];
    [DriveApp.getFileById(libro.getId()), carpeta].forEach(function (x) {
      try { x.setOwner(COORDINADORA); } catch (e) { avisos.push('No se pudo dar la propiedad de «' + x.getName() + '»: ' + e.message); }
    });
    avisos.forEach(function (a) { Logger.log(a); });
    return 'Montada. Hoja: ' + libro.getUrl() + ' · Carpeta: ' + carpeta.getUrl() + (avisos.length ? ' · ' + avisos.join(' · ') : '');
  }

  return { cargar: cargar, guardar: guardar, marcar: marcar, montar: montar, COLS: COLS, anioAcademico: anioAcademico_ };
})();
