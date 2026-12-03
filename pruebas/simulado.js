/* Servidor simulado SOLO para probar la página en local (datos inventados). No se publica.
   Sustituye a google.script.run y apunta cada llamada en window.__llamadas. */
(function () {
  var coord = new URLSearchParams(location.search).get('coord') !== '0';
  var COLS = ['Nº', 'Año académico', 'Curso', 'Unidad', 'Alumno o alumna', 'Fecha', 'Hora', 'Lugar', 'Adjuntar documento',
    'Descripción detallada y circunstanciada de los hechos', 'Contusiones', 'Quemaduras', 'Asfixias', 'Fracturas', 'Hemorragias',
    'Intoxicaciones', 'Nasal', 'Otras', 'Asistencia recibida', 'Por parte de quién', 'Persona que comunica a la familia',
    'Desperfectos', 'Qué hacía', 'Qué se hizo', 'Hora del aviso', 'Testigos', 'Informe médico', 'Lo envió', 'Enviado el',
    'Estado', 'Grabado por', 'Grabado el'];
  function parte(o) { return COLS.map(function (c) { return o[c] || ''; }); }
  var partes = [
    parte({ 'Nº': '2026/003', 'Año académico': '2026-2027', Curso: '4º de Educ.Prima.', Unidad: '4ºB', 'Alumno o alumna': 'Lucía Rey Campos',
      Fecha: '27/11/2026', Hora: '11:40', Lugar: 'Patio de Primaria', 'Descripción detallada y circunstanciada de los hechos': 'Corriendo tropezó con el bordillo.',
      Contusiones: 'Sí', 'Asistencia recibida': 'Sí', 'Por parte de quién': 'La maestra de guardia', 'Persona que comunica a la familia': 'Tutora',
      'Hora del aviso': '11:55', 'Qué hacía': 'Recreo', 'Qué se hizo': 'Primeros auxilios en el colegio, Volvió a clase', 'Informe médico': 'No',
      'Lo envió': 'carmen.diaz@g.educaand.es', Estado: 'Grabado en Séneca', 'Grabado por': 'inma@g.educaand.es' }),
    parte({ 'Nº': '2026/004', 'Año académico': '2026-2027', Curso: '2º de Educ.Prima.', Unidad: '2ºA', 'Alumno o alumna': 'Hugo Navas Gil',
      Fecha: '01/12/2026', Hora: '10:15', Lugar: 'Gimnasio', 'Adjuntar documento': 'https://drive.google.com/file/d/inventado/view',
      'Descripción detallada y circunstanciada de los hechos': 'Al saltar el plinto apoyó mal la muñeca.', Contusiones: 'Sí', Fracturas: 'Sí',
      'Asistencia recibida': 'Sí', 'Por parte de quién': 'Centro de salud', 'Persona que comunica a la familia': 'Maestro de E. Física',
      'Qué hacía': 'Educación Física', 'Qué se hizo': 'Llamada al 112', 'Informe médico': 'Sí', 'Lo envió': 'pedro.martin@g.educaand.es', Estado: 'Pendiente de grabar' })
  ];
  var datos = {
    boton: new URLSearchParams(location.search).get('boton') === '1' ? 'window.__botonInline=1;' : '',
    correo: coord ? 'inma.inventada@g.educaand.es' : 'ana.lopez@g.educaand.es', coord: coord,
    unidades: [{ u: '3 años A', c: 'Tres Años', a: ['Alba Moreno Gil', 'Bruno Sánchez Vera', 'Carla Ruiz Peña'] },
      { u: '2ºA', c: '2º de Educ.Prima.', a: ['Gema Lara Toro', 'Hugo Navas Gil', 'Irene Pozo Martín'] },
      { u: '4ºB', c: '4º de Educ.Prima.', a: ['Jorge Vidal Mena', 'Lucía Rey Campos', 'Mario Gil Nieto'] }]
  };
  if (coord) { datos.cols = COLS; datos.partes = partes; }
  var COLS_P = ['Nº', 'Año académico', 'Persona afectada', 'Tipo', 'Fecha', 'Hora', 'Cuenta de cotización',
    'Protección de contingencias profesionales', 'Otra mutua', 'Descripción detallada del accidente', 'Del colegio', 'Empresa u organismo', 'Lugar',
    'Trabajo habitual', 'Tarea', 'Testigos', 'Observaciones', 'Lo envió', 'Enviado el', 'Estado', 'Grabado por', 'Grabado el',
    'Datos completados por', 'Datos completados el', 'Posibilidad de repetición del incidente', 'Ha podido causar un accidente',
    'Medidas para evitar su repetición', 'Medidas adoptadas'];
  function parteP(o) { return COLS_P.map(function (c) { return o[c] || ''; }); }
  var PROT0 = 'Mutua Colaboradora de la Seguridad Social';
  var personal = [
    parteP({ 'Nº': '2026/001', 'Año académico': '2026-2027', 'Persona afectada': 'Marta Olmo Rey', Tipo: 'Accidente', Fecha: '25/11/2026', Hora: '09:20',
      'Cuenta de cotización': '41/123456/78', 'Protección de contingencias profesionales': PROT0, 'Descripción detallada del accidente': 'Resbaló en las escaleras.',
      'Del colegio': 'Sí', Lugar: 'Escaleras', 'Trabajo habitual': 'Maestra de Primaria', Tarea: 'Subía a clase', 'Lo envió': 'carmen.diaz@g.educaand.es',
      Estado: 'Pendiente de grabar' }),
    parteP({ 'Nº': '2026/002', 'Año académico': '2026-2027', 'Persona afectada': 'Pablo Ruiz Gil', Tipo: 'Incidente', Fecha: '02/12/2026', Hora: '14:05',
      'Descripción detallada del accidente': 'Se golpeó la cabeza con una puerta abierta.', 'Del colegio': 'Sí', Lugar: 'Pasillo', 'Trabajo habitual': 'Monitor de comedor',
      'Posibilidad de repetición del incidente': 'Media', 'Ha podido causar un accidente': 'Sí', 'Medidas adoptadas': 'Se ha puesto un tope en la puerta.',
      'Lo envió': 'pedro.martin@g.educaand.es', Estado: 'Pendiente de grabar' }),
    parteP({ 'Nº': '2026/006', 'Año académico': '2026-2027', 'Persona afectada': 'Rosa Vega Lino', Tipo: 'Accidente', Fecha: '30/11/2026', Hora: '12:00',
      'Descripción detallada del accidente': 'Torcedura de tobillo en el patio.', 'Del colegio': 'No', 'Empresa u organismo': 'Empresa de catering inventada',
      Lugar: 'Patio de Primaria', 'Lo envió': 'carmen.diaz@g.educaand.es', Estado: 'No va a Séneca' })
  ];
  datos.personal = ['Marta Olmo Rey', 'Pablo Ruiz Gil', 'Sara Lima Cano'];
  if (coord) { datos.colsPersonal = COLS_P; datos.partesPersonal = personal; datos.ultimaCuenta = '41/123456/78'; }
  var siguiente = 7;
  var servidor = {
    cargar: function () { return JSON.parse(JSON.stringify(datos)); },
    guardar: function (p) {
      window.__guardados = (window.__guardados || []).concat([p]);
      if (!p.unidad || !p.alumno) throw new Error('Falta: Unidad.');
      var n = '2026/' + ('00' + siguiente++).slice(-3);
      var f = parte({ 'Nº': n, 'Año académico': '2026-2027', Curso: p.curso, Unidad: p.unidad, 'Alumno o alumna': p.alumno,
        Fecha: p.fecha.split('-').reverse().join('/'), Hora: p.hora, Lugar: p.lugar, 'Descripción detallada y circunstanciada de los hechos': p.desc,
        'Informe médico': p.informe, 'Lo envió': datos.correo, Estado: 'Pendiente de grabar', 'Asistencia recibida': p.asistencia });
      return { n: n, fila: f };
    },
    guardarPersonal: function (p) {
      window.__guardados = (window.__guardados || []).concat([p]);
      if (!p.persona || !p.desc) throw new Error('Falta: Descripción.');
      var n = '2026/' + ('00' + siguiente++).slice(-3);
      return { n: n, fila: parteP({ 'Nº': n, 'Año académico': '2026-2027', 'Persona afectada': p.persona, Tipo: p.tipo, Fecha: p.fecha.split('-').reverse().join('/'),
        Hora: p.hora, 'Descripción detallada del accidente': p.desc, 'Del colegio': p.delColegio, 'Empresa u organismo': p.empresa, Lugar: p.lugar,
        'Lo envió': datos.correo, Estado: p.delColegio === 'No' ? 'No va a Séneca' : 'Pendiente de grabar',
        'Posibilidad de repetición del incidente': p.posibilidad || '', 'Ha podido causar un accidente': p.causar || '',
        'Medidas para evitar su repetición': p.evitar || '', 'Medidas adoptadas': p.medidas || '' }) };
    },
    completarPersonal: function (n, cuenta, prot, otra) { return { cuenta: cuenta, proteccion: prot, otraMutua: otra, por: datos.correo, el: '03/12/2026 12:00' }; },
    marcar: function (n, estado, lista) { return { estado: estado, grabadoPor: datos.correo, grabadoEl: '03/12/2026 12:00' }; }
  };
  window.__llamadas = [];
  function ejecutor(ok, mal) {
    return new Proxy({}, {
      get: function (_, nombre) {
        if (nombre === 'withSuccessHandler') return function (f) { return ejecutor(f, mal); };
        if (nombre === 'withFailureHandler') return function (f) { return ejecutor(ok, f); };
        return function () {
          var args = [].slice.call(arguments);
          window.__llamadas.push(nombre);
          setTimeout(function () {
            try { var r = servidor[nombre].apply(null, args); if (ok) ok(r); }
            catch (e) { if (mal) mal({ message: 'Exception: ' + e.message }); }
          }, 20);
        };
      }
    });
  }
  window.google = { script: { run: ejecutor(null, null) } };
})();
