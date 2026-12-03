# Contexto corto — Partes de accidente

Se lee siempre. Se actualiza sustituyendo la línea vieja, nunca añadiendo otra debajo.
Si algo deja de ser verdad, se borra. Máximo 160 líneas y 20 KB.

Última actualización: 3-dic-2026 (fila 2).

## 1. Lo básico

- Dirección publicada: todavía no hay. Código de las filas 1 y 2 ya en `main` (v1.1.0); falta que Claude monte el proyecto de Apps Script desde el chat (pegar `apps-script/Arranque.gs` —versión de la fila 2—, publicar, ejecutar `montar()`, que crea también `PartesPersonal` y `Personal`) y apunte aquí la dirección.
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

## 4. Reglas de código que no se pueden olvidar

- Rapidez: las cuatro reglas de `CLAUDE.md`.
- Datos de menores: nada de nombres reales en el repositorio, en pruebas ni en ejemplos.

## 5. Descartado. No volver a proponerlo

- Formularios de Google como herramienta final: no permiten una pantalla ancha ni guardar con los
  valores exactos de Séneca (3-dic-2026).
- Página en GitHub Pages con datos en Google: la lista del alumnado necesitaría otro sistema de
  entrada y la cuenta del instituto no permite Google Cloud (3-dic-2026).

## 6. Qué falta

1. Montar el proyecto de Apps Script, medir tiempos y apuntar la dirección (Claude, desde el chat).
2. Que Inma escriba la lista del personal en la pestaña «Personal» (o fila 5).
3. Fila 3: robot que pasa los partes a Séneca.

Las reglas del negocio están en `docs/REGLAS-NEGOCIO.md`. Cómo se trabaja, en `docs/METODO-COMUN.md`.
