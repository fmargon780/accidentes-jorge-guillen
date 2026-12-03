# Cola de Partes de accidente

Cómo se escribe una fila, qué estados hay y cómo se trabaja esta cola: `docs/METODO-COMUN.md`
(apartado 7) y `CLAUDE.md`.

## La línea para lanzar

    Repositorio fmargon780/accidentes-jorge-guillen. Lee CLAUDE.md y docs/METODO-COMUN.md y haz la fila N de docs/COLA.md. Tienes mi autorización para arrancar un servidor local para el revisor, solo en local y solo para eso.

## La cola

| Nº | Instrucción | Estado | Notas |
|---|---|---|---|
| 1 | [docs/1-PARTE-DE-ALUMNOS.md](1-PARTE-DE-ALUMNOS.md) | HECHA (3-dic-2026 05:55) | «El parte de accidente de un alumno y la lista de partes de Inma» · para qué: que quien vea un accidente lo cuente en una sola pantalla y la coordinadora lo tenga ordenado como lo pide Séneca · Código en `main` v1.0.1, 23 pruebas en verde, segundo revisor hecho (ver instrucción). Falta que Claude monte Apps Script desde el chat y mida tiempos (no se pudo desde Claude Code) · La persona escribió tras el final: «¿Tú puedes poner la dirección de la app en el centro de mando?» (todavía no hay dirección: se crea al montar Apps Script desde el chat) |
| 2 | Parte de accidente o incidente de personal, con los datos de Séneca (proyecto de Claude, «Accidentes - datos que pide Séneca») y lo acordado el 2-dic-2026: quién informa, persona afectada (del colegio o de fuera), fecha, hora, dónde, trabajo habitual, tareas, descripción, testigos y observaciones; cuenta de cotización y mutua las pone la coordinadora | EN DISEÑO (3-dic-2026) | «El parte de accidente del personal» · para qué: lo mismo que la fila 1, para trabajadores. Necesita la fila 1 |
| 3 | Robot que, cuando Inma lo pida, escribe en Séneca los partes de la app | IDEA (3-dic-2026) | «El robot que pasa los partes a Séneca» · para qué: que Inma no copie a mano cada parte. Necesita la fila 1 |
| 4 | Conseguir de Séneca la lista del alumnado por unidad (unidad, curso, nombre) para la pestaña Alumnado de la hoja | IDEA (3-dic-2026 · paso de Inma) | te pido: sacar de Séneca, con el perfil de Inma, la lista del alumnado por unidad en CSV; si su perfil no deja, pedírsela al equipo directivo |
| 5 | Traer de Séneca la lista del personal del colegio en CSV para la pestaña Personal de la hoja, y comprobar que trae todos los nombres | IDEA (3-dic-2026 · paso de Inma) | te pido: mirar si Séneca deja sacar con el perfil de Inma la lista del personal en CSV y si salen todos; mientras, Inma la escribe a mano |
