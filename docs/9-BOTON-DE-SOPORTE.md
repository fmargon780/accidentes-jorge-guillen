# 9 — El botón de soporte

**Título llano:** El botón de soporte, igual que en las demás apps
**Para qué:** que quien use la app pueda avisar de un fallo o proponer una mejora, y que el aviso
llegue a esta cola.

## Lo que escribió Francisco
Tener el botón de soporte igual que el resto de apps

## Lo que entendió Claude (acordado con Francisco el 3-dic-2026)
- Es el botón «Soporte» común de todas las apps (`fmargon780/soporte-apps`), no uno propio.
- Sale abajo a la derecha, en todas las pestañas.
- No pregunta el correo: la app ya sabe quién ha entrado.
- Cada aviso llega a esta cola como idea nueva, y Francisco la ve en el Centro de mando.
- El número de versión, que hoy está abajo a la derecha, pasa abajo a la izquierda para que el
  botón no lo tape.

## Pantalla de prueba
- Tarea pequeña: sin pantalla de prueba.

## Qué NO se hace en esta tarea
- Que el buzón acepte los avisos de esta app: fila 40 de `fmargon780/soporte-apps`. Si aún no está
  hecha, el botón no sale (el buzón devuelve un código que no hace nada); no es un fallo de esta fila.

## Notas técnicas de Claude
- Cómo se usa el botón: `docs/02-BOTON-UNICO.md` de `fmargon780/soporte-apps`, apartado 2. Se lee,
  no se escribe allí.
- En `web/index.html`, antes de cargar el botón, `window.SOPORTE_APP` con:
  - `repo: 'fmargon780/accidentes-jorge-guillen'`;
  - `version`: la de la app;
  - `pantalla`: el nombre de la pestaña abierta («Accidente de alumno», «Accidente de personal»,
    «Partes recibidos»); nunca nombres de alumnado ni de personal;
  - `persona`: `{ correo }` con el correo que ya trae `cargar()` (`D.correo`); si aún no ha llegado,
    nada.
  - Sin `contexto`: lo que hay en pantalla son datos de menores.
- Carga con `<script async src="https://script.google.com/macros/s/AKfycbz2LFRh…/exec?boton=1&repo=fmargon780/accidentes-jorge-guillen">`
  (la dirección pública completa del buzón está en `docs/CONTEXTO-CORTO.md` de `fmargon780/soporte-apps`,
  apartado 1). Así lo hacen las demás apps; mira cómo lo carga Dieta familiar o Mis actas si dudas.
- Rapidez (`CLAUDE.md`): el botón se carga aparte y sin esperar (`async`); no añade ninguna llamada a
  `google.script.run` ni retrasa `cargar()`. La prueba que cuenta llamadas al servidor sigue igual.
- `#ver`: de `right:10px` a `left:10px`.
- `Arranque.gs` no cambia. Sube `version.json`.

## Cómo lo comprueba el segundo revisor
- Tarea pequeña: sin segundo revisor.
- Pruebas: la página lleva `SOPORTE_APP` con el repositorio exacto y el `<script async>` del buzón con
  `repo=fmargon780/accidentes-jorge-guillen`; `pantalla()` devuelve uno de los tres nombres de pestaña;
  sigue habiendo una sola llamada al abrir y una al guardar.

## Qué mirar al terminar
- Claude, con Chrome en la cuenta del instituto: el botón «Soporte» sale abajo a la derecha en las
  tres pestañas y no tapa nada; la versión se ve abajo a la izquierda.
- Claude: al abrir la ventana no pide correo; envía un aviso de prueba («Propongo una mejora», texto
  «Prueba del botón, se puede borrar») y mira que llega como idea nueva a esta cola. Después la quita.
- Claude: abrir y guardar siguen por debajo de 3 y 2 segundos.

## Revisión y respuestas durante el trabajo
- Tarea pequeña, sin segundo revisor: comparado por la sesión con la instrucción.
- Es el botón común, no uno propio (`soporte-apps`): coincide. Se carga con `<script async>` del buzón con `repo=fmargon780/accidentes-jorge-guillen`.
- Sale abajo a la derecha en todas las pestañas, y no pregunta el correo (`persona()` da `D.correo`): coincide en el código; no lo he podido ver en pantalla (Claude Code no entra en la app publicada).
- Cada aviso llega a esta cola: depende del buzón (fila 40 de `soporte-apps`, HECHA); no lo he podido ver.
- `pantalla()` da «Accidente de alumno», «Accidente de personal» o «Partes recibidos» según la pestaña; sin `contexto`, así que no viaja ningún dato de menores: coincide (probado en navegador).
- La versión pasa de `right:10px` a `left:10px`: coincide.
- Rapidez: sigue habiendo una sola llamada al abrir y una al guardar; el botón no añade `google.script.run`: coincide (pruebas).
- No lo he podido ver: tiempos reales, botón en pantalla, aviso de prueba. Para Claude con Chrome (ver «Qué mirar al terminar»).
- No ha hecho nada que el texto no pida.

### Retomada (3-dic-2026, v1.4.1): «No aparece el botón en esta app. Tampoco en la bd alumnado»
- Primer arreglo de este fallo. En local el botón sale con el script real del buzón (Chromium); el fallo es del entorno de Google. Causa probable (sin poder verla en la app publicada): con la sesión del instituto abierta, Google manda la dirección pública del buzón a la «del dominio» y no devuelve el script (lo mismo que la fila 7 de `soporte-apps`); por eso falla también en BD Alumnado.
- Arreglo: `cargar()` trae ahora `boton`, el código del botón bajado por el servidor sin cuenta (`UrlFetchApp`, caché 1 hora, `''` si falla), y la página lo pone con un `<script>` en línea. Sigue siendo una sola llamada al abrir; si no llega código, se pide por dirección como antes. Lo que ve la usuaria es lo mismo. `Arranque.gs` no cambia.
- Pruebas: 57 en verde (código del botón, caché, fallos que no rompen `cargar`, navegador con y sin código).
- No lo he podido ver: el botón en la app publicada (Claude Code no entra) ni los tiempos. Para Claude con Chrome: botón en las tres pestañas; si sigue sin salir, mirar la consola de la página publicada.
