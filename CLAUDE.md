# Partes de accidente — CEIP Jorge Guillén

**Lo primero, antes de leer nada más:** pon al día las reglas comunes con esta orden, desde la raíz
del repositorio:

    curl -fsSL https://raw.githubusercontent.com/fmargon780/metodo-reglas/main/METODO-COMUN.md -o /tmp/METODO-COMUN.md && grep -q '^# Reglas comunes para Claude Code' /tmp/METODO-COMUN.md && cp /tmp/METODO-COMUN.md docs/METODO-COMUN.md

Después lee y sigue `docs/METODO-COMUN.md`: son las reglas comunes a todas las apps y mandan en todo
lo que no sea propio de esta app. Si la orden falla, sigue con la copia que ya hay y dilo en la nota
de la fila.

Lo de abajo son **solo** las reglas propias de esta app.

## Dónde y cómo se publica

- Plataforma: Google Apps Script publicado como aplicación web, en la cuenta
  `fmargon780@g.educaand.es`. Se ejecuta como esa cuenta; acceso: «cualquiera de la organización»
  (solo cuentas g.educaand.es).
- Los datos viven en una hoja de cálculo y una carpeta de Drive **propiedad de la coordinadora**
  (`mmarzay138@g.educaand.es`), con `fmargon780@g.educaand.es` como editor. Nunca se guardan datos
  del alumnado en este repositorio ni en ficheros de Francisco.
- El proyecto de Apps Script solo lleva pegado `apps-script/Arranque.gs`; el resto del código lo baja
  de la rama `main` de este repositorio (público, sin clave), como `Actualizador.gs` de
  `fmargon780/bd-alumnado-ies`. Lo que baje se guarda en caché y se vuelve a mirar como mucho cada
  10 minutos.
- Dirección publicada: la pone Claude en `docs/CONTEXTO-CORTO.md` cuando monte el proyecto.
- Cómo se publica: subir a `main`. El montaje inicial y cualquier cambio de `Arranque.gs` los hace
  Claude desde el chat con la extensión de Chrome (Claude Code no entra en Apps Script).
- Cómo se comprueba: `git show origin/main:version.json` tiene la versión nueva, cada fichero de su
  lista existe en `origin/main` y `npm test` está en verde sobre ese commit. La página enseña su
  versión abajo a la derecha.

## Rapidez (obligatorio en cada fila, decidido por Francisco el 3-dic-2026)

1. Al abrir, la página pide al servidor **una sola vez** todo lo que necesita (unidades, alumnado,
   partes del curso). Mientras se rellena no se llama al servidor.
2. Al guardar, **un solo envío**, que añade solo la fila nueva (`appendRow`), sin releer la hoja.
3. La lista de la coordinadora solo lee los partes del curso actual.
4. Meta: abrir en menos de 3 segundos y guardar en menos de 2. Las pruebas comprueban que el código
   cumple 1 a 3 (número de llamadas al servidor por pantalla). Los tiempos reales los mide Claude
   con Chrome después de publicar.

## Pruebas propias

- Solo lo tocado: `node --test --test-name-pattern="<palabra>" pruebas/`.
- Pasada completa: `npm test`.

## Ramas

Se sube directamente a `main`, sin peticiones de cambios.
