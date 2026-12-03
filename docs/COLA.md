# Cola de Partes de accidente

Cómo se escribe una fila, qué estados hay y cómo se trabaja esta cola: `docs/METODO-COMUN.md`
(apartado 7) y `CLAUDE.md`.

## La línea para lanzar

    Repositorio fmargon780/accidentes-jorge-guillen. Lee CLAUDE.md y docs/METODO-COMUN.md y haz la fila N de docs/COLA.md. Tienes mi autorización para arrancar un servidor local para el revisor, solo en local y solo para eso.

## La cola

| Nº | Instrucción | Estado | Notas |
|---|---|---|---|
| 1 | [docs/1-PARTE-DE-ALUMNOS.md](1-PARTE-DE-ALUMNOS.md) | HECHA (3-dic-2026 05:55) | «El parte de accidente de un alumno y la lista de partes de Inma» · para qué: que quien vea un accidente lo cuente en una sola pantalla y la coordinadora lo tenga ordenado como lo pide Séneca · Código en `main` v1.0.1, 23 pruebas en verde, segundo revisor hecho (ver instrucción). Falta que Claude monte Apps Script desde el chat y mida tiempos (no se pudo desde Claude Code) · La persona escribió tras el final: «¿Tú puedes poner la dirección de la app en el centro de mando?» (todavía no hay dirección: se crea al montar Apps Script desde el chat) |
| 2 | [docs/2-PARTE-DE-PERSONAL.md](2-PARTE-DE-PERSONAL.md) | HECHA (3-dic-2026 06:16) | «El parte de accidente del personal» · para qué: que quien vea un accidente de un trabajador lo cuente en una sola pantalla y la coordinadora lo tenga ordenado como lo pide Séneca · Código en `main` v1.1.0, 40 pruebas en verde, segundo revisor hecho (ver instrucción). Reglas comunes al día: sin cambios. Falta que Claude, al montar Apps Script desde el chat, pegue `Arranque.gs` nuevo (expone `guardarPersonal` y `completarPersonal`) y ejecute `montar()`; tiempos reales sin medir · No se pudo ejecutar comprueba-cola.js (el sistema lo negó); filas revisadas a mano: 4 casillas y ninguna perdida |
| 3 | Robot que, cuando Inma lo pida, escribe en Séneca los partes de la app | IDEA (3-dic-2026) | «El robot que pasa los partes a Séneca» · para qué: que Inma no copie a mano cada parte. Necesita la fila 1 |
| 4 | Conseguir de Séneca la lista del alumnado por unidad (unidad, curso, nombre) para la pestaña Alumnado de la hoja | IDEA (3-dic-2026 · paso de Inma) | te pido: sacar de Séneca, con el perfil de Inma, la lista del alumnado por unidad en CSV; si su perfil no deja, pedírsela al equipo directivo |
| 5 | Traer de Séneca la lista del personal del colegio en CSV para la pestaña Personal de la hoja, y comprobar que trae todos los nombres | IDEA (3-dic-2026 · paso de Inma) | te pido: mirar si Séneca deja sacar con el perfil de Inma la lista del personal en CSV y si salen todos; mientras, Inma la escribe a mano |
| 6 | [docs/6-IGUAL-QUE-SENECA.md](6-IGUAL-QUE-SENECA.md) | HECHA (3-dic-2026 08:25) | «Que los partes digan lo mismo que las pantallas de Séneca» · para qué: que lo que rellena el profesorado se pueda copiar a Séneca tal cual, campo por campo · Código en `main` v1.2.0, 43 pruebas en verde, segundo revisor hecho (ver instrucción). Reglas comunes al día: sin cambios. La app publicada no se pudo mirar desde Claude Code: Claude la mira con Chrome (textos, orden, lesiones solo con Sí) y mide tiempos · La persona escribió tras el final: «Abro los dos enlaces de la app que me da el Centro de Mando y no puedo entrar por ninguno.» |
| 7 | Fallo (de la fila 6): la persona no puede entrar en la app por ninguno de los dos enlaces que le da el Centro de mando; hay que ver qué enlaces se le dan y por qué no abren (¿cuenta que no es g.educaand.es, permiso de la implementación, dirección?) | EN DISEÑO (3-dic-2026) | La persona escribió: «Abro los dos enlaces de la app que me da el Centro de Mando y no puedo entrar por ninguno.» · Claude Code no entra en Apps Script ni en la app publicada: lo mira Claude desde el chat · en conversación desde 3-dic-2026 10:42 |
