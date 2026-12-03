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
    correo: coord ? 'inma.inventada@g.educaand.es' : 'ana.lopez@g.educaand.es', coord: coord,
    unidades: [{ u: '3 años A', c: 'Tres Años', a: ['Alba Moreno Gil', 'Bruno Sánchez Vera', 'Carla Ruiz Peña'] },
      { u: '2ºA', c: '2º de Educ.Prima.', a: ['Gema Lara Toro', 'Hugo Navas Gil', 'Irene Pozo Martín'] },
      { u: '4ºB', c: '4º de Educ.Prima.', a: ['Jorge Vidal Mena', 'Lucía Rey Campos', 'Mario Gil Nieto'] }]
  };
  if (coord) { datos.cols = COLS; datos.partes = partes; }
  var siguiente = 5;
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
    marcar: function (n, estado) { return { estado: estado, grabadoPor: datos.correo, grabadoEl: '03/12/2026 12:00' }; }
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
