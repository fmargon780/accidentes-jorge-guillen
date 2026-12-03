# 2 — Parte de personal

**Título llano:** El parte de accidente del personal
**Para qué:** que quien vea un accidente de un trabajador lo cuente en una sola pantalla, y la coordinadora lo tenga ordenado como lo pide Séneca, igual que el de alumnos.

## Lo que escribió Francisco

Texto de la idea en la cola (3-dic-2026): «Parte de accidente o incidente de personal, con los datos de Séneca (proyecto de Claude, «Accidentes - datos que pide Séneca») y lo acordado el 2-dic-2026: quién informa, persona afectada (del colegio o de fuera), fecha, hora, dónde, trabajo habitual, tareas, descripción, testigos y observaciones; cuenta de cotización y mutua las pone la coordinadora».

3-dic-2026, sobre el parte de alguien de fuera del colegio: «No lo tengo claro, elegiría la opción 1 y ya veríamos más adelante» (opción 1: se guarda en la app y no va a Séneca).

3-dic-2026, sobre la lista del personal: «Es posible que la lista de personal la podamos descargar de Séneca en CSV pero es posible que no esté toda la información. Debemos comprobarlo en su momento.»

## Lo que pide Séneca

Del documento de Inma «Notificación de accidente/incidente de trabajo» (su Drive, 30-nov-2026), en este orden: Año académico · Tipo: accidente o incidente · Fecha del accidente · Hora · Cuenta de Cotización de la Seguridad Social · Protección de contingencias profesionales (una de tres: «Instituto Nacional de la Seguridad Social», «Mutua Colaboradora de la Seguridad Social», «Mutualidad General de Funcionarios Civiles del Estado (MUFACE)») · Otra mutua · Descripción detallada del accidente.

## Lo que entendió Claude (acordado con Francisco el 3-dic-2026)

- La pestaña «Accidente de personal» deja de estar en gris. Misma forma que «Accidente de alumno»: una sola pantalla a dos columnas que cabe sin bajar en un portátil (en el móvil, una columna), los mismos botones fijos abajo y el mismo aviso «Falta: …».
- **Columna izquierda, «Persona y accidente»**, en este orden:
  - «¿Es del colegio?» (Sí / No; empieza en Sí).
  - Con Sí: «Persona afectada», lista del personal del colegio (se busca escribiendo); la última opción es «No está en la lista», que abre «Nombre y apellidos».
  - Con No: «Nombre y apellidos» y «Empresa u organismo». Debajo, el aviso «Este parte se guarda en la app, pero no va a Séneca».
  - «Tipo» (una opción: Accidente / Incidente).
  - Fecha (hoy) y Hora (ahora).
  - «Lugar del accidente» (texto, con las mismas sugerencias que el de alumnos).
  - «Trabajo habitual» (texto: «Maestra de Primaria, monitor de comedor…»).
  - «Qué tarea estaba haciendo» (texto).
  - **«Descripción detallada del accidente»** (el texto de Séneca).
- **Columna derecha, «Otros datos»:** «Testigos» y «Observaciones».
- «Quién informa» no se pregunta: queda el correo con el que se ha entrado, como «Lo envió» en el de alumnos.
- Obligatorios: persona afectada (o nombre y apellidos; con No, también empresa u organismo), tipo, fecha, hora, lugar y descripción.
- Al guardar: «Parte AAAA/NNN guardado. La coordinadora ya lo tiene.» y la pantalla queda vacía. La numeración es la misma que la de alumnos (un solo contador para todos los partes del colegio).
- **Partes recibidos** (solo coordinación, como ya está): arriba, dos botones «Alumnado» y «Personal» (empieza en Alumnado, que queda como hoy).
  - En «Personal», a la izquierda: buscador (persona), filtro de estado y la lista (Fecha, Persona, Tipo, Datos de cotización, Estado), con «N partes · M por grabar»; la más reciente arriba. «Datos de cotización» dice «Completos» o «Faltan»; en los de fuera, «—».
  - Al elegir un parte, a la derecha sus datos en el orden de Séneca: Año académico, Persona, Tipo, Fecha, Hora, Cuenta de cotización, Protección de contingencias profesionales, Otra mutua, Descripción detallada del accidente; después Lugar, Trabajo habitual, Tarea, Testigos, Observaciones, Lo envió.
  - En un parte del colegio, la coordinadora rellena ahí «Cuenta de Cotización de la Seguridad Social», «Protección de contingencias profesionales» (las tres opciones de Séneca) y «Otra mutua» (texto, opcional), y pulsa «Guardar datos». La cuenta de cotización sale ya escrita con la última que guardó (en el primer parte, vacía).
  - «Marcar como grabado en Séneca» no se puede pulsar hasta que estén la cuenta de cotización y la protección; al lado, «Antes, rellena la cuenta de cotización y la protección». «Volver a pendiente» como en el de alumnos.
  - En un parte de alguien de fuera: sin esos tres campos y sin botón; su estado es «No va a Séneca».
- Estados de un parte de personal: «Pendiente de grabar», «Grabado en Séneca» y «No va a Séneca» (solo los de fuera). El filtro de estado de «Personal» tiene los tres.
- La lista del personal la rellena Inma una vez, a mano, en la pestaña nueva «Personal» de su hoja (una columna: el nombre como sale en Séneca). Si la pestaña está vacía, la lista de «Persona afectada» solo tiene «No está en la lista».
- Rapidez: las cuatro reglas de `CLAUDE.md`, también para el personal.

## Pantalla de prueba

- Sin pantalla: copia la forma de la pantalla de alumnos, aprobada el 3-dic-2026 (`docs/pantallas/1.html`). Lo que verá la usuaria es lo escrito arriba.

## Qué NO se hace en esta tarea

- Traer la lista del personal desde Séneca en CSV: fila 5 (paso de Inma; hay que comprobar si trae todo).
- El robot que pasa los partes a Séneca: fila 3.
- Nada cambia en el parte de alumnos ni en su lista.

## Notas técnicas de Claude

- Ficheros: `apps-script/Servidor.gs`, `web/index.html`, `version.json` (versión menor nueva), `pruebas/`.
- Pestaña nueva `PartesPersonal`, una fila por parte. Columnas, primero en el orden de Séneca: `Nº`, `Año académico`, `Persona afectada`, `Tipo`, `Fecha` (dd/mm/aaaa), `Hora` (hh:mm), `Cuenta de cotización`, `Protección de contingencias profesionales`, `Otra mutua`, `Descripción detallada del accidente`; después: `Del colegio` (Sí/No), `Empresa u organismo`, `Lugar`, `Trabajo habitual`, `Tarea`, `Testigos`, `Observaciones`, `Lo envió`, `Enviado el`, `Estado`, `Grabado por`, `Grabado el`, `Datos completados por`, `Datos completados el`. Columnas de fecha y hora en formato texto, como en `Partes`.
- Pestaña nueva `Personal`: una columna `Nombre (como en Séneca)`.
- `montar()`: si ya está montada, ya no devuelve sin más: crea `PartesPersonal` y `Personal` si faltan (con cabecera y formato) y no toca lo demás. Así sirve para la hoja ya montada y para una nueva.
- `cargar()`: sigue siendo una sola llamada; añade `personal` (los nombres) y, solo a coordinación, `colsPersonal`, `partesPersonal` (solo del curso actual, como `partesDelCurso_`) y `ultimaCuenta` (propiedad del script `ULTIMA_CUENTA`).
- `guardarPersonal(parte)`: un solo envío, misma forma que `guardar`: limpia, valida en el servidor lo mismo que la página, número con el mismo `LockService` y el mismo contador `CONT_<año>`, `appendRow` sin releer. Estado inicial: «Pendiente de grabar» o «No va a Séneca» si `Del colegio` es No.
- `completarPersonal(nº, cuenta, proteccion, otraMutua)`: solo coordinación; solo partes del colegio; `proteccion` tiene que ser una de las tres de Séneca; busca la fila con `TextFinder`, escribe esas tres columnas y `Datos completados por/el` en una sola escritura; guarda `ULTIMA_CUENTA`.
- `marcar`: recibe también de qué lista es el parte (alumnado o personal). En personal, niega «Grabado en Séneca» si faltan cuenta o protección, y niega cualquier cambio en los de «No va a Séneca».
- Seguridad como en la fila 1: correo desde `Session`, coordinación comprobada en el servidor, todo pintado como texto, `seguro_` contra fórmulas.
- Pruebas (nombres inventados): una llamada al abrir y una al guardar el parte de personal; `appendRow` sin `getValues` de `PartesPersonal`; orden de columnas; numeración compartida con alumnos; validación (también la rama de fuera); «No va a Séneca» para los de fuera; `completarPersonal` y `marcar` negados a otra cuenta; «Grabado» negado sin datos de cotización; `montar()` sobre una hoja ya montada añade las dos pestañas sin tocar `Partes`.

## Cómo lo comprueba el segundo revisor

- La pestaña «Accidente de personal» se puede abrir; tiene los campos, opciones y textos de arriba, en ese orden y en dos columnas; en 1366×768 no hay barra para bajar.
- «¿Es del colegio?» Sí enseña la lista (con «No está en la lista», que abre «Nombre y apellidos»); No enseña nombre, empresa y el aviso de que no va a Séneca.
- Guardar vacío da «Falta: …» con los obligatorios de cada rama; guardar bien hace una sola llamada, deja el mensaje con el número y limpia la pantalla.
- En «Partes recibidos», «Alumnado» sigue igual que hoy; «Personal» tiene buscador, filtro con los tres estados, contador, lista con sus columnas y detalle en el orden de Séneca.
- La cuenta de cotización sale con la última guardada; «Marcar como grabado» no se puede pulsar sin cuenta y protección; un parte de fuera no tiene esos campos ni botón.
- En el servidor: columnas de `PartesPersonal` en el orden de arriba; `appendRow` sin releer; coordinación comprobada en `completarPersonal` y `marcar`; contador compartido.

## Qué mirar al terminar

- Claude, con Chrome: ejecutar `montar()` (si la hoja ya existe, añade las dos pestañas), guardar un parte inventado de personal, rellenar sus datos, marcarlo, medir abrir y guardar, y borrarlo de la hoja.
- Francisco: abrir el parte de personal en el móvil y ver que se lee bien.
- Inma: escribir la lista del personal en la pestaña «Personal» de su hoja, guardar un parte inventado y rellenar sus datos de cotización en «Partes recibidos».

## Revisión y respuestas durante el trabajo

- Segundo revisor (3-dic-2026, ayudante que no vio cómo se programó; navegador contra el servidor simulado en local, 1366×768 y 390×800; `npm test` 40 en verde):
  - Pestaña, orden y dos columnas, sin barra para bajar (también con «No está en la lista» y con No): coincide.
  - Rama Sí (lista, «No está en la lista» abre «Nombre y apellidos») y rama No (nombre, empresa, aviso): coincide.
  - «Quién informa» no se pregunta; «Lo envió» es el correo: coincide. Obligatorios y «Falta: …» de cada rama: coincide.
  - Guardar: mensaje con número y pantalla vacía (vuelve a Sí): coincide. Contador compartido con alumnos: no lo he podido ver en real; por código y prueba, sí.
  - Partes recibidos: Alumnado queda como antes; Personal con buscador, filtro de tres estados, contador, columnas y detalle en el orden de Séneca: coincide.
  - Cuenta con la última guardada, «Marcar» bloqueado sin cuenta y protección, parte de fuera sin esos campos ni botón: coincide.
  - Servidor de Apps Script real (tiempos, `montar()`, contador): no lo he podido ver; juzgado por código y pruebas.
  - Matiz: «Persona afectada» es una lista desplegable (se salta por la primera letra), igual que «Alumno» en alumnos.
  - La app hace sin que el texto lo pida: en el detalle de un parte de fuera enseña también «Empresa u organismo» (si no, ese dato recogido no se vería); guarda «Del colegio» y quién y cuándo completó los datos (de las notas técnicas).
  - Riesgo menor visto: `completarPersonal` y `marcar` no usan bloqueo (dos coordinadoras a la vez podrían pisarse); no se cambia.
- Claude Code: en `completarPersonal` los tres datos y «Datos completados por/el» se escriben en dos `setValues` (no en uno): las columnas no son contiguas y reescribir la fila entera podría convertir en fórmula un texto con `'`.
- Claude Code: `marcar` recibe un tercer parámetro `lista` (`'personal'`); para eso `apps-script/Arranque.gs` expone `guardarPersonal`, `completarPersonal` y `marcar(numero, estado, lista)`. **Hay que volver a pegar `Arranque.gs` en Apps Script y ejecutar `montar()` una vez** (añade las pestañas `PartesPersonal` y `Personal`); el proyecto todavía no está montado, así que se hace al montarlo (Claude, desde el chat).
- Claude Code: versión 1.1.0, 40 pruebas en verde. Servidor local para el revisor: `node pruebas/servir.js` (solo 127.0.0.1).
