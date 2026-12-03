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
- (las apunta Claude Code, para Claude: qué ha hecho, qué no ha podido ver y sus dudas)
