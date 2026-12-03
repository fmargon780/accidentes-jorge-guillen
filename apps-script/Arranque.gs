/* Arranque de Partes de accidente: es lo ÚNICO que se pega en el proyecto de Apps Script.
   El resto del código lo baja de la rama main de fmargon780/accidentes-jorge-guillen
   (repositorio público, sin clave), lo guarda en caché y vuelve a mirar si hay versión nueva
   como mucho cada 10 minutos. */
var REPO_RAW_ = 'https://raw.githubusercontent.com/fmargon780/accidentes-jorge-guillen/main/';
var SEGUNDOS_REVISION_ = 600;      // 10 minutos
var SEGUNDOS_CODIGO_ = 21600;      // 6 horas (máximo de CacheService)
var TROZO_ = 30000;                // caracteres por trozo de caché (tope de 100 KB por valor)
var memo_ = {};

function doGet() {
  var c = codigo_();
  var html = c.ficheros['web/index.html'].split('__VERSION__').join(c.version);
  return HtmlService.createHtmlOutput(html)
    .setTitle('Partes de accidente')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Lo que llama la página con google.script.run y lo que ejecuta Claude desde el editor.
function cargar() { return servidor_().cargar(); }
function guardar(parte) { return servidor_().guardar(parte); }
function marcar(numero, estado, lista) { return servidor_().marcar(numero, estado, lista); }
function guardarPersonal(parte) { return servidor_().guardarPersonal(parte); }
function completarPersonal(numero, cuenta, proteccion, otraMutua) { return servidor_().completarPersonal(numero, cuenta, proteccion, otraMutua); }
function montar() { return servidor_().montar(); }

// Nunca se llama. Está para que Google pida, al autorizar, los permisos que usa Servidor.gs:
// como ese código se baja y no está pegado aquí, Google no los ve por sí solo.
function permisos_() {
  SpreadsheetApp.create('x');
  DriveApp.createFolder('x').createFile('x', 'x');
  DriveApp.getFileById('x').setOwner('x');
  Session.getActiveUser().getEmail();
}

function servidor_() {
  var c = codigo_();
  if (memo_.version !== c.version) {
    var Servidor;
    eval(c.ficheros['apps-script/Servidor.gs']);
    memo_ = { version: c.version, servidor: Servidor };
  }
  return memo_.servidor;
}

function bajar_(ruta) {
  var r = UrlFetchApp.fetch(REPO_RAW_ + ruta, { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) throw new Error('GitHub contestó ' + r.getResponseCode() + ' para ' + ruta);
  return r.getContentText('UTF-8');
}

function leerCodigo_(cache, version) {
  var n = cache.get('cod_' + version + '_n');
  if (!n) return null;
  var claves = [];
  for (var i = 0; i < +n; i++) claves.push('cod_' + version + '_' + i);
  var trozos = cache.getAll(claves);
  var texto = '';
  for (var j = 0; j < claves.length; j++) {
    if (trozos[claves[j]] == null) return null;
    texto += trozos[claves[j]];
  }
  return { version: version, ficheros: JSON.parse(texto) };
}

function guardarCodigo_(cache, c) {
  var texto = JSON.stringify(c.ficheros), lote = {}, n = 0;
  for (var p = 0; p < texto.length; p += TROZO_) lote['cod_' + c.version + '_' + (n++)] = texto.substr(p, TROZO_);
  lote['cod_' + c.version + '_n'] = String(n);
  cache.putAll(lote, SEGUNDOS_CODIGO_);
}

function codigo_() {
  var cache = CacheService.getScriptCache();
  var version = cache.get('version');
  var c;
  if (version && cache.get('revisado')) {            // revisado hace menos de 10 minutos
    c = leerCodigo_(cache, version);
    if (c) return c;
  }
  try {
    var v = JSON.parse(bajar_('version.json'));
    c = (v.version === version) ? leerCodigo_(cache, version) : null;
    if (!c) {
      c = { version: v.version, ficheros: {} };
      v.ficheros.forEach(function (f) { c.ficheros[f] = bajar_(f); });
      guardarCodigo_(cache, c);
    }
    cache.put('version', c.version, SEGUNDOS_CODIGO_);
    cache.put('revisado', '1', SEGUNDOS_REVISION_);
    return c;
  } catch (e) {
    if (version) { c = leerCodigo_(cache, version); if (c) return c; }   // sin GitHub, la copia que hay
    throw e;
  }
}
