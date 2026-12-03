# 8 — Los campos del incidente y «Por parte de quién», como en Séneca

**Título llano:** Los campos que faltaban del incidente de trabajo
**Para qué:** que el parte del personal recoja lo que Séneca pide cuando es un incidente, y que el parte del alumnado enseñe «Por parte de quién» como Séneca, para que el robot pueda copiar los partes tal cual.

## Lo que escribió Francisco

Texto de la idea en la cola (3-dic-2026): «Recibo este feedback de Inma, tras una revisión realizada hoy:<br>Faltaría en la parte del trabajador tanto en incidente como en accidente:<br><br>Cuenta de Cotización de la Seguridad Social: tendría que poner el nº<br>Protección de contingencias profesionales: a elegir entre<br>El incidente medidas adoptadas.<br>Mutua colaboradora con la Seguridad Social<br>MUFACE<br>Otra mutua:<br><br>Posibilidad de repetición del incidente: A elegir entre: Baja Media Alta<br><br>¿Ha podido causar un accidente? Si o no<br>¿Se han tomado medidas para evitar su repetición? Si o no<br>Medidas Adoptadas<br><br>En el parte de accidente del alumno, FALTA:<br>Por parte de quién. en asistencia recibida al alumno.»

3-dic-2026, en el diseño: «Piensa que después de todo esto tenemos que montar un robot que cumplimente los partes en Séneca, de modo que tienes que hacer un gran esfuerzo para que los formularios sean un reflejo exacto de lo que en Séneca hay que poner.»

3-dic-2026, a «¿La dejo lista para programar así?»: «Sí».

## Lo que pide Séneca (mirado en Séneca el 3-dic-2026 con la sesión de Inma, sin grabar nada)

Pantalla «Notificación de accidente/incidente de trabajo». Con `Tipo: Incidente` (empieza en Accidente):
- Cambian dos textos: `Fecha del accidente:` pasa a `Fecha del incidente:` y `Descripción detallada del accidente:` pasa a `Descripción detallada del incidente:`.
- Aparecen, entre la fila de la cuenta de cotización y la descripción, en este orden:
  - `Posibilidad de repetición del incidente:` — una opción entre `Baja`, `Media`, `Alta`; empieza en `Baja`.
  - `¿Ha podido causar un accidente?` — casilla de marcar.
  - `¿Se han tomado medidas para evitar su repetición?` — casilla de marcar.
  - `Medidas adoptadas:` — texto largo, siempre disponible (no depende de la casilla).
- Ninguno de los cuatro lleva asterisco (no son obligatorios).
- Con `Accidente` no sale ninguno de los cuatro.
- Lo demás, igual que con Accidente: `Cuenta de Cotización de la Seguridad Social:` (12 caracteres) · `Protección de contingencias profesionales:` (las tres opciones que ya tiene la app) · `Otra mutua:` (en gris con cualquier opción).

Lo que Inma echaba en falta de la cuenta de cotización y la protección ya existe: lo rellena ella en «Partes recibidos» (regla del 3-dic-2026). Su lista de opciones de protección no coincide con Séneca; manda lo visto en Séneca.

Parte del alumnado (ya mirado en la fila 6): casilla `Asistencia recibida`; mientras no se marca, `Por parte de quién:` se ve, pero apagado.

## Lo que entendió Claude (acordado con Francisco el 3-dic-2026)

- **Parte del personal**, al elegir «Incidente»:
  - «Fecha del accidente» pasa a decir «Fecha del incidente», y la descripción, «Descripción detallada del incidente». Con «Accidente», como hoy.
  - Aparecen, justo antes de la descripción y en este orden: «Posibilidad de repetición del incidente» (una opción: Baja / Media / Alta; empieza en Baja), «¿Ha podido causar un accidente?» (casilla), «¿Se han tomado medidas para evitar su repetición?» (casilla) y «Medidas adoptadas» (texto, siempre disponible).
  - Ninguno es obligatorio.
  - Al volver a «Accidente», desaparecen y no se guardan.
  - La pantalla sigue cabiendo sin bajar en un portátil (1366×768), también con «Incidente».
- **Partes recibidos → Personal:** en el detalle de un incidente, esos cuatro datos salen en el orden de Séneca, tras «Otra mutua» y antes de la descripción, con los textos de Séneca. Las casillas se leen «Sí» o «No». En un accidente no salen.
- **Cuenta de Cotización de la Seguridad Social** (en «Partes recibidos»): no deja escribir más de 12 caracteres.
- **Parte del alumnado:** «Por parte de quién» se ve siempre, debajo de «Asistencia recibida». Mientras la asistencia no es «Sí», está en gris y no se puede escribir. Con «Sí», se activa y es obligatorio, como hoy. Al pasar a «No», se vacía.
- Nada más cambia: ni obligatorios, ni la regla de la cuenta de cotización, ni la lista del alumnado.

## Pantalla de prueba

- Sin pantalla: los campos, textos, orden y comportamiento son los de Séneca, escritos arriba.

## Qué NO se hace en esta tarea

- Cambiar «Otra mutua» o las opciones de protección: ya son las de Séneca.
- Que «Tipo» empiece en «Accidente» como en Séneca: no se pidió.
- El robot que pasa los partes a Séneca: fila 3.

## Notas técnicas de Claude

- Ficheros: `web/index.html`, `apps-script/Servidor.gs`, `version.json` (versión menor nueva), `pruebas/`. `Arranque.gs` no cambia.
- `PartesPersonal`: cuatro columnas nuevas, añadidas **al final** de las que hay (la hoja ya está montada): `Posibilidad de repetición del incidente` (Baja/Media/Alta o vacío), `Ha podido causar un accidente` («Sí» o vacío, como las casillas de lesiones), `Medidas para evitar su repetición` («Sí» o vacío), `Medidas adoptadas`. Con Tipo «Accidente», las cuatro vacías (también si la página las mandara).
- `montar()`: si `PartesPersonal` existe y le faltan esas cabeceras, las añade al final sin tocar lo demás. `guardarPersonal` escribe por el nombre de cabecera, de modo que funcione con la hoja antigua tras `montar()`; si faltan las cabeceras, las añade antes del `appendRow` (sin releer filas de datos).
- `guardarPersonal`: valida en el servidor que la posibilidad sea una de las tres y limita «Medidas adoptadas» a 4000 caracteres, como los demás textos largos.
- `completarPersonal`: rechaza una cuenta de más de 12 caracteres; el campo de la página lleva `maxlength="12"`.
- Alumnado: `#w-quien` deja de ocultarse; `#quienAsis` pasa a `disabled` mientras la asistencia no es «Sí» y se vacía al quitarla. El servidor sigue sin guardar «Por parte de quién» si la asistencia no es «Sí».
- Rapidez: las cuatro reglas de `CLAUDE.md` siguen igual (una llamada al abrir, una al guardar).
- Pruebas (datos inventados): incidente con los cuatro campos guardados en sus columnas; accidente con las cuatro vacías aunque lleguen; posibilidad inválida rechazada; cuenta de 13 caracteres rechazada; `montar()` sobre la hoja antigua añade las cuatro cabeceras al final; «Por parte de quién» apagado sin asistencia Sí; una llamada al abrir y una al guardar.

## Cómo lo comprueba el segundo revisor

- Personal con «Incidente»: «Fecha del incidente» y «Descripción detallada del incidente»; los cuatro campos con esos textos, en ese orden, antes de la descripción; posibilidad empieza en Baja; casillas de marcar; «Medidas adoptadas» siempre disponible.
- Personal con «Accidente»: textos de hoy y sin los cuatro campos; al cambiar de Incidente a Accidente, desaparecen y no se guardan.
- Ninguno de los cuatro sale en «Falta: …».
- Sin barra para bajar en 1366×768 con «Incidente».
- Detalle de un incidente en «Partes recibidos»: los cuatro datos tras «Otra mutua» y antes de la descripción, con «Sí»/«No»; en un accidente no salen.
- La cuenta de cotización no admite más de 12 caracteres.
- Alumnado: «Por parte de quién» visible siempre, en gris hasta asistencia «Sí»; con «Sí», obligatorio; con «No», vacío.
- Servidor: columnas nuevas al final; accidente sin esos datos; `appendRow` sin releer.

## Qué mirar al terminar

- Claude, con Chrome: ejecutar `montar()` en Apps Script (añade las cuatro columnas a `PartesPersonal`), comprobar en la app los textos y el orden contra lo de arriba, guardar un incidente inventado, verlo en «Partes recibidos», medir abrir y guardar, y borrarlo de la hoja.
- Inma: guardar un incidente de prueba y comparar la pantalla con la de Séneca.

## Revisión y respuestas durante el trabajo

- Segundo revisor (3-dic-2026, pantalla real en 1366×768 con el servidor local simulado; `Servidor.gs` leído y probado con `npm test`, no ejecutado en Google):
  - Personal con «Incidente»: textos, orden, Baja por defecto, casillas, «Medidas adoptadas» siempre disponible → coincide.
  - Personal con «Accidente»: textos de hoy, sin los cuatro, al volver desaparecen y no se guardan → coincide.
  - Ninguno de los cuatro sale en «Falta: …» ni lleva asterisco → coincide.
  - Sin barra en 1366×768 (Accidente, Incidente y alumnado) → coincide.
  - Partes recibidos: los cuatro datos tras «Otra mutua» y antes de la descripción, con Sí/No; en un accidente no salen → coincide.
  - Cuenta de cotización: 12 caracteres en la página y en el servidor → coincide.
  - Alumnado «Por parte de quién»: siempre visible, gris hasta «Sí», obligatorio con «Sí», vacío con «No» → coincide.
  - Servidor: columnas al final, accidente sin esos datos, `montar()` añade solo cabeceras que faltan, un solo `appendRow` → coincide en lo leído; el funcionamiento real en Apps Script no lo ha podido ver.
  - Lo que la app hacía y el texto no pide: había rediseñado Fecha/Hora/Lugar y la descripción también con «Accidente», y gris en todos los campos apagados. Corregido: con «Accidente» la pantalla es idéntica a la de antes (misma altura medida, 629 px); el reajuste de Fecha/Hora/Lugar y de la descripción solo se aplica con «Incidente», para que quepa; el gris solo afecta a «Por parte de quién».
- Claude Code (para Claude): `montar()` hay que ejecutarlo en Apps Script para que la hoja `PartesPersonal` gane las cuatro cabeceras (si no, un incidente las añade solo al guardarse). `Arranque.gs` no cambia. Un valor de cuenta precargado de más de 12 caracteres se rechaza al guardar (la página no lo recorta).
