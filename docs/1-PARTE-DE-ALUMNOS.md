# 1 — Parte de alumnos y lista de la coordinadora

**Título llano:** El parte de accidente de un alumno y la lista de partes de Inma
**Para qué:** que quien vea un accidente lo cuente en una sola pantalla y la coordinadora tenga cada parte ordenado como lo pide Séneca.

## Lo que escribió Francisco

2-dic-2026: «En la carpeta compartida hay un nuevo documento (google docs) donde inma ha puesto todos los datos que necesita pasar a Séneca cuando se produzca un accidente en el centro. Creo que lo ideal sería crear un formulario que pudiera compartir con el profesorado para que aquel que esté presente en el accidente lo cumplimente e Inma pueda tener la información para después crear el parte en Séneca. Supongo que también necesitaríamos un formulario en blanco en pdf por si no hay disponibilidad de red en ese momento. ¿Cómo podemos ayudarle?»

3-dic-2026, cambios de Inma tras ver los formularios de Google:
«- Cambiar datos del accidente por Descripción detallada y circunstanciada de los hechos.
- Se repite el nombre del alumnado
- Falta si hay que añadir documento médico»

3-dic-2026, Francisco: «Me dió la sensación de ser formularios estéticamente muy simples y muy largos hacía abajo. Me tienes acostumbrado a cosas mucho más profesionales. […] quiero que tengas en cuenta que es muy probable que tengamos que construir un robot que escriba (a demanda de Inma) los datos de estos partes en Séneca.»
Y sobre cómo montarla: «He tenido malas experiencias con montar apps del modo que me has descrito. Suelen ser muy lentas […] ¿Podemos evitarnos estos problemas antes de empezar?»

## Lo que entendió Claude (acordado con Francisco el 3-dic-2026)

- Es una app web, no formularios de Google. Pestañas arriba: «Accidente de alumno», «Accidente de personal» (en gris hasta la fila 2) y «Partes recibidos».
- **Accidente de alumno**, una sola pantalla a dos columnas que cabe sin bajar en un portátil (en el móvil, una columna). Campos, en este orden:
  - Columna izquierda: Unidad (lista) → Alumno o alumna (lista de esa unidad); Curso (sale solo de la unidad, como lo escribe Séneca); Fecha (hoy) y Hora (ahora); Lugar del accidente (texto con sugerencias); Qué estaba haciendo (una opción: Recreo, Educación Física, Clase, Entrada o salida, Comedor, Aula matinal); **Descripción detallada y circunstanciada de los hechos**; Tipo de lesión (varias: Contusiones, Quemaduras, Asfixias, Fracturas, Hemorragias, Intoxicaciones, Nasal, Otras → pide cuál).
  - Columna derecha, «Atención y familia»: ¿Recibió asistencia? (Sí/No; con Sí, pide «Por parte de quién»); Qué se hizo en el momento (varias: Primeros auxilios en el colegio, Llamada al 112, Traslado a un centro sanitario, Lo recogió la familia, Volvió a clase); Persona que avisa a la familia; Hora del aviso. «Informe médico»: ¿Hay informe médico? (Sí / No / Pendiente; con Sí aparece «Adjuntar el informe», PDF o foto; con Pendiente, el aviso «Cuando lo tengas, entrégaselo a la coordinadora»). «Otros datos»: Testigos y Desperfectos en objetos del alumno.
  - Obligatorios: unidad, alumno, fecha, hora, lugar, descripción, asistencia (y por parte de quién si es Sí), quién avisa a la familia e informe médico. Si falta algo, abajo sale «Falta: …» y se marcan en rojo; la marca se quita al rellenarlo.
  - Abajo, fijos: «Guardar parte» y «Empezar de nuevo». Al guardar: «Parte AAAA/NNN guardado. La coordinadora ya lo tiene.» y la pantalla queda vacía para otro parte.
  - Arriba a la derecha se ve la cuenta con la que se ha entrado (el correo). Esa cuenta queda como «Lo envió».
- Si un alumno no está en la lista de su unidad, la última opción de la lista es «No está en la lista», que abre un campo para escribir el nombre.
- **Partes recibidos** (solo la ven la coordinadora y Francisco; al resto ni siquiera le sale la pestaña): a la izquierda, buscador (alumno o unidad), filtro de estado y la lista (Fecha, Alumno o alumna, Unidad, Lesión, Informe, Estado), con «N partes · M por grabar»; la más reciente arriba. Al elegir un parte, a la derecha salen sus datos en el orden de Séneca (Año académico, Curso, Unidad, Alumno/a, Fecha, Hora, Lugar, Qué hacía, Descripción, Lesión, Asistencia, Qué se hizo, Avisa a la familia, Informe médico con enlace al documento si lo hay, Testigos, Desperfectos, Lo envió) y el botón «Marcar como grabado en Séneca» / «Volver a pendiente».
- Estados de un parte: «Pendiente de grabar» y «Grabado en Séneca».
- Rapidez: las cuatro reglas de `CLAUDE.md`.

## Pantalla de prueba

- Aprobada el 3-dic-2026: `docs/pantallas/1.html` · https://claude.ai/artifact/3LZocMbJhPGrTDwQ37Z3qC
- Diferencias que mandan sobre la pantalla: arriba a la derecha sale el correo (no el nombre); «No está en la lista» en la lista de alumnos; «Partes recibidos» solo para la coordinadora y Francisco.

## Qué NO se hace en esta tarea

- El parte de personal: fila 2.
- El robot que pasa los partes a Séneca: fila 3.
- Cómo llega la lista del alumnado desde Séneca: fila 4 (paso de Inma). Mientras, la hoja «Alumnado» se rellena a mano.
- El modelo en papel ya existe (carpeta de Inma); no se toca.

## Notas técnicas de Claude

- Estructura: `apps-script/Arranque.gs` (lo único que se pega en Apps Script), `apps-script/Servidor.gs` (doGet, cargar, guardar, marcar, montar), `web/index.html` (una sola página: HTML, estilos y script), `version.json` (`version` y lista `ficheros`), `pruebas/` con `node --test`, `package.json` con `npm test`.
- Arranque: como `Actualizador.gs` de `fmargon780/bd-alumnado-ies`, pero el repositorio es público (sin clave). Baja `version.json`; si la versión cambió, baja los ficheros y los guarda en `CacheService` (troceados si pasan de 100 KB) con la versión; mira la versión como mucho cada 10 minutos. `doGet` sirve `web/index.html` con `HtmlService`.
- `montar()`: la ejecuta Claude una vez desde el chat. Crea la hoja «Partes de accidente - datos» (pestañas `Partes`, `Alumnado` y `Coordinacion`) y la carpeta «Partes de accidente - informes médicos», da la propiedad de las dos a `mmarzay138@g.educaand.es` (Francisco queda de editor) y guarda sus id en las propiedades del script. Si `setOwner` falla, deja el error en el registro y sigue.
- Pestaña `Alumnado`: columnas `Unidad`, `Curso (como en Séneca)`, `Alumno o alumna`. Pestaña `Coordinacion`: una columna `Correo`, con `mmarzay138@g.educaand.es` y `fmargon780@g.educaand.es`.
- Pestaña `Partes`, una fila por parte, columnas en el orden de la pantalla de Séneca: `Nº`, `Año académico` (de septiembre a agosto, según la fecha), `Curso`, `Unidad`, `Alumno o alumna`, `Fecha` (dd/mm/aaaa), `Hora` (hh:mm), `Lugar`, `Adjuntar documento` (enlace o vacío), `Descripción`, `Contusiones`, `Quemaduras`, `Asfixias`, `Fracturas`, `Hemorragias`, `Intoxicaciones`, `Nasal` (cada una «Sí» o vacío, como las casillas de Séneca), `Otras`, `Asistencia recibida` (Sí/No), `Por parte de quién`, `Persona que comunica a la familia`, `Desperfectos`; después lo que no está en Séneca: `Qué hacía`, `Qué se hizo`, `Hora del aviso`, `Testigos`, `Informe médico` (Sí/No/Pendiente), `Lo envió`, `Enviado el`, `Estado`, `Grabado por`, `Grabado el`. Los textos de Séneca, tal cual: «Descripción detallada y circunstanciada de los hechos», tipos de lesión y nombres de curso (`3º de Educ.Prima.`, `Tres Años`…).
- `cargar()`: una sola llamada al abrir. Devuelve correo, si es coordinación, unidades con su curso y alumnado; y, solo a coordinación, los partes del curso actual (filtrando por `Año académico`).
- `guardar(parte)`: una sola llamada. Con documento adjunto, el fichero va en esa misma llamada (base64), se crea en la carpeta de informes y su enlace va a `Adjuntar documento`. Número `AAAA/NNN` con `LockService` y el contador en las propiedades del script (no se relee la hoja). Se valida en el servidor lo mismo que en la página. Escribe con `appendRow`.
- `marcar(nº, estado)`: solo coordinación; busca la fila por `Nº` con `TextFinder` y cambia `Estado`, `Grabado por`, `Grabado el`.
- Seguridad: el correo sale de `Session.getActiveUser().getEmail()` en el servidor, nunca de la página. `cargar` y `marcar` comprueban coordinación en el servidor. Todo lo que viene de la hoja se pinta como texto (`textContent` o escapado).
- Pruebas: con `Servidor.gs` cargado en `vm` y servicios de Google simulados: número de llamadas al servidor (una al abrir, una al guardar), `appendRow` sin `getValues` de `Partes` al guardar, orden de columnas, año académico, validación, coordinación negada a otra cuenta. Nombres inventados.

## Cómo lo comprueba el segundo revisor

- La página (servida en local con `cargar` simulado) enseña las tres pestañas; «Partes recibidos» no sale para una cuenta que no es de coordinación.
- Elegir unidad rellena el curso y la lista de alumnos; «No está en la lista» abre el campo de nombre.
- Cada campo, opción y aviso de la lista de arriba está, con esos textos y en ese orden; en 1366×768 no hay barra para bajar.
- Guardar vacío da «Falta: …» con los obligatorios; con asistencia Sí exige «Por parte de quién»; con informe Sí aparece el adjunto; con Pendiente, el aviso.
- Guardar hace una sola llamada al servidor, deja el mensaje con el número y limpia la pantalla.
- En «Partes recibidos», buscador, filtro, contador, detalle en orden de Séneca y el botón de estado funcionan.
- En el servidor: columnas de `Partes` en el orden de arriba; `appendRow` sin releer la hoja; coordinación comprobada en `cargar` y `marcar`.

## Qué mirar al terminar

- Claude, con Chrome: monta el proyecto (pegar `Arranque.gs`, publicar, ejecutar `montar()`), apunta la dirección en `docs/CONTEXTO-CORTO.md`, mide abrir y guardar, guarda un parte inventado y lo borra de la hoja.
- Francisco: abrir la dirección en el móvil y ver que se lee bien.
- Inma: rellenar un parte inventado y verlo en «Partes recibidos».

## Revisión y respuestas durante el trabajo

- Segundo revisor (3-dic-2026, sin haber visto cómo se programó; página en local con servidor simulado, 1366×768 y 390 de ancho; `npm test` 22/22):
  - Pestañas, campos, opciones, textos y orden de las dos columnas, obligatorios, «Falta: …» con marca roja, botones fijos, mensaje de guardado y pantalla vacía, correo arriba, «No está en la lista»: coincide.
  - «Partes recibidos» solo para coordinación (sin pestaña ni con #partes), buscador, filtro, lista más reciente arriba, detalle en orden de Séneca, botón de estado: coincide.
  - Rapidez: una llamada al abrir y una al guardar; `appendRow` sin releer; lista solo del curso actual: coincide.
  - Columnas de `Partes`, coordinación y correo comprobados en el servidor, sin XSS ni fórmulas: coincide.
  - No coincidía y está corregido (versión 1.0.1): la tabla de «Partes recibidos» desbordaba en el móvil (ahora se desplaza dentro de su tarjeta); «1 partes» (ahora «1 parte»); informe sin tipo de archivo en algunos móviles se rechazaba (ahora se acepta por la extensión); número de parte desde el 1000 (ya no repite); `ALLOWALL` quitado de `Arranque.gs`; formato de texto de fechas en 5000 filas; campo de texto de la descripción más bajo para que quepa mejor en 1366×768.
  - Lo que hace la app y el texto no pide (se deja, pequeño): textos de ejemplo en los campos, ayuda «Súbelo aquí…» con informe Sí, tope de 8 MB, versión abajo a la derecha (la pide `CLAUDE.md`), el parte nuevo entra en la lista de coordinación sin recargar.
  - Se deja como está: «M por grabar» cuenta todos los pendientes aunque haya filtro (se entiende como total del curso).
  - No lo he podido ver: Apps Script de verdad (tiempos de 3 y 2 s, `setOwner`, `TextFinder` real, pestañas dentro del iframe, fecha y hora en español), el formulario abierto del todo en 1366×768 (con todo desplegado hay que bajar un poco). Lo mira Claude con Chrome al montar.
