# Contexto corto — Partes de accidente

Se lee siempre. Se actualiza sustituyendo la línea vieja, nunca añadiendo otra debajo.
Si algo deja de ser verdad, se borra. Máximo 160 líneas y 20 KB.

Última actualización: 3-dic-2026 (fila 9, v1.4.1).

## 1. Lo básico

- Dirección publicada: https://script.google.com/a/macros/g.educaand.es/s/AKfycbzufOSog6RZ8-axadVRUsHNxNkZwPv5Do7-akoZWwus_Zf8RKTMtcDaShLXMlPoRHUsGQ/exec (solo cuentas g.educaand.es).
- Editor del código (no es un enlace para usar la app; el Centro de mando lee solo «Dirección publicada»): proyecto de Apps Script «Partes de accidente - CEIP Jorge Guillén»: https://script.google.com/home/projects/14QTG6R4qAch15a6IeFLW6NTkpXmQytsm8T0McM6cxakaNN7RHui5Xe5w/edit · montada el 3-dic-2026: `montar()` ejecutado (hoja y carpeta creadas) e implementación en la versión 2. Si cambia `Arranque.gs`: pegarlo, y Implementar → Gestionar implementaciones → lápiz → Versión nueva. `permisos_()` de `Arranque.gs` existe para que Google pida los permisos de hoja y Drive; si el servidor usa un servicio nuevo de Google, hay que nombrarlo ahí y Francisco tiene que autorizar otra vez.
- Repositorio: `fmargon780/accidentes-jorge-guillen`, rama `main`, público (solo código).
- Para quién es: el profesorado del CEIP Jorge Guillén (comunica un accidente) y la coordinadora
  del Plan de Autoprotección, Inma (`mmarzay138@g.educaand.es`), que lo pasa a Séneca.
- Copia de prueba: no.

## 2. Qué es y qué no es

Quien está presente en un accidente rellena un parte en una sola pantalla. La coordinadora ve la
lista de partes, cada uno en el orden de la pantalla de Séneca, y marca cuál ha grabado ya.
No sustituye a Séneca: el parte oficial se graba allí. Más adelante, un robot copiará los partes
a Séneca (fila 3), por eso los datos se guardan con los mismos valores que usa Séneca.

## 3. Qué está hecho

- 2-dic-2026: dos formularios de Google (alumnos y personal) en la carpeta de Inma
  `https://drive.google.com/drive/folders/1j9nEO5PZBFDWjAauq7kFmz1oV1RcwQ1O`. Quedan de reserva
  hasta que la app funcione; no se tocan.
- Los campos que pide Séneca, mirados en Séneca el 2-dic-2026: proyecto de Claude «Plan de
  Autoprotección CEIP Jorge Guillén», documento «Accidentes - datos que pide Séneca» (copiados en
  `docs/1-PARTE-DE-ALUMNOS.md`).

- 3-dic-2026: fila 1 programada: `web/index.html`, `apps-script/Servidor.gs` (`cargar`, `guardar`, `marcar`, `montar`), `apps-script/Arranque.gs`, `version.json`, pruebas en `pruebas/` (`npm test`). Para ver la página en local: `node pruebas/servir.js` (servidor simulado, datos inventados).

- 3-dic-2026: fila 2 programada: pestaña «Accidente de personal» y «Personal» en Partes recibidos. Servidor: `guardarPersonal`, `completarPersonal`, `marcar(n, estado, 'personal')`; pestañas `PartesPersonal` y `Personal` (la lista del personal la escribe Inma a mano hasta la fila 5). Un solo contador de números para alumnos y personal. Los de fuera del colegio quedan «No va a Séneca». `cargar()` sigue siendo una sola llamada.

- 3-dic-2026: fila 6 (v1.2.0): el parte de alumnado usa los textos y el orden de Séneca; «Adjuntar documento» siempre; las lesiones solo salen y se guardan con informe médico Sí; «Otros datos» al final. `Arranque.gs` no cambia.

- 3-dic-2026: fila 8 (v1.3.0): parte de personal con «Incidente» lleva posibilidad de repetición, ¿pudo causar un accidente?, ¿medidas?, medidas adoptadas (4 columnas nuevas al final de `PartesPersonal`; `montar()` las añade); se ven en Partes recibidos; cuenta de cotización máx. 12; «Por parte de quién» siempre visible (gris hasta asistencia Sí). `Arranque.gs` no cambia.

- 3-dic-2026: fila 9 (v1.4.0): botón «Soporte» común de `soporte-apps` abajo a la derecha (`window.SOPORTE_APP` + `<script async>` del buzón en `web/index.html`; `pantalla()` = nombre de la pestaña, `persona()` = `D.correo`, sin `contexto`); la versión pasa abajo a la izquierda. `Arranque.gs` no cambia.

- 3-dic-2026: fila 9 retomada (v1.4.1): el botón no salía en la app publicada; ahora `cargar()` trae `boton` (código del botón bajado por el servidor, caché 1 hora) y la página lo pone en línea; si no llega, pide el script por dirección. Pendiente de ver con Chrome.

## 4. Reglas de código que no se pueden olvidar

- Rapidez: las cuatro reglas de `CLAUDE.md`.
- Datos de menores: nada de nombres reales en el repositorio, en pruebas ni en ejemplos.

## 5. Descartado. No volver a proponerlo

- Formularios de Google como herramienta final: no permiten una pantalla ancha ni guardar con los
  valores exactos de Séneca (3-dic-2026).
- Página en GitHub Pages con datos en Google: la lista del alumnado necesitaría otro sistema de
  entrada y la cuenta del instituto no permite Google Cloud (3-dic-2026).

## 6. Qué falta

1. Ejecutar `montar()` (cabeceras de la fila 8) y medir tiempos y guardar un parte de prueba (no se pudo el 3-dic-2026: la pestaña «Alumnado» está vacía). En el Drive de fmargon780@g.educaand.es quedó una hoja vacía de más, «Partes de accidente - datos», de un intento fallido de `montar()`: la buena es la de `HOJA_ID`.
2. Que Inma escriba la lista del personal en la pestaña «Personal» (o fila 5).
3. Fila 3: robot que pasa los partes a Séneca.

Las reglas del negocio están en `docs/REGLAS-NEGOCIO.md`. Cómo se trabaja, en `docs/METODO-COMUN.md`.
