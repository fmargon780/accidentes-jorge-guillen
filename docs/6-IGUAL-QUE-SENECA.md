# 6 — Los partes, con los textos y el orden de Séneca

**Título llano:** Que los partes digan lo mismo que las pantallas de Séneca
**Para qué:** que lo que rellena el profesorado se pueda copiar a Séneca tal cual, campo por campo, sin que Inma (o el robot) tenga que traducir nada.

## Lo que escribió Francisco

3-dic-2026: «Ahora que has montado el parte de accidentes del alumnado y de los empleados, te pido dos cosas: 1º) Que hagas un repaso profundo de como son las pantallas en Séneca para estos dos tipos de parte para que los de nuestra app sean idénticos en texto y comportamiento. 2º) Tener el enlace para ver como ha quedado»

3-dic-2026, a la pregunta de si las lesiones se preguntan solo con informe médico (como en Séneca) o siempre: «1» (solo con informe médico).

## Lo que pide Séneca (mirado en Séneca el 3-dic-2026, sin grabar nada)

`*` = obligatorio en Séneca.

**«Comunicación de accidente del alumnado en el ámbito educativo»**, en este orden:
- Bloque «Datos de la persona accidentada»: `Año académico:`* · `Curso:`* · `Unidad:`* (depende del curso) · `Alumno/a:`* (depende de la unidad).
- Bloque «Datos del accidente»: `Fecha del accidente:`* · `Hora:` · `Lugar del accidente:`* · `Adjuntar documento:` (un fichero, no depende de ninguna casilla) · `Descripción detallada y circunstanciada de los hechos:`*.
- Casilla `Informe médico`. Mientras no se marca, están apagadas las casillas `Contusiones`, `Quemaduras`, `Asfixias`, `Fracturas`, `Hemorragias`, `Intoxicaciones`, `Nasal` y el texto `Otras:`.
- Casilla `Asistencia recibida`. Mientras no se marca, está apagado `Por parte de quién:`.
- `Persona que hace la comunicación a los familiares:`.
- Bloque «Observaciones»: `Hacer constar si se han producido desperfectos en elementos de uso habitual del alumno o alumna (gafas, audífonos, muletas, otras prótesis, etc.):`.
- Los textos largos admiten 4000 caracteres.

**«Notificación de accidente/incidente de trabajo»** (personal), una sola fila de campos y **ningún campo para la persona afectada**:
- `Año académico:`* · `Tipo:` (`Accidente` / `Incidente`, empieza en Accidente) · `Fecha del accidente:`* · `Hora:`*.
- `Cuenta de Cotización de la Seguridad Social:` (12 caracteres) · `Protección de contingencias profesionales:` (las tres opciones que ya tiene la app) · `Otra mutua:` (200; sale apagado y no se encendió con ninguna de las tres opciones: no se sabe qué lo enciende) · `Descripción detallada del accidente:`.

## Lo que entendió Claude (acordado con Francisco el 3-dic-2026)

El enlace (parte 2 de lo que pidió) ya está: la app se montó el 3-dic-2026 y su dirección está en `docs/CONTEXTO-CORTO.md`. Esta tarea es solo la parte 1.

**Parte de alumnado.** Sigue siendo una sola pantalla a dos columnas que cabe sin bajar en un portátil. Cambia esto:
- «Fecha» pasa a llamarse «Fecha del accidente».
- «Adjuntar documento» (PDF o foto) va entre «Lugar del accidente» y la descripción, y se puede usar siempre, haya o no informe médico. Desaparece «Adjuntar el informe» de dentro de «Informe médico».
- Después de la descripción, en este orden, como en Séneca:
  - «¿Hay informe médico?» sigue con Sí / No / Pendiente y sigue siendo obligatorio. Con Pendiente sigue el aviso «Cuando lo tengas, entrégaselo a la coordinadora».
  - Las lesiones (Contusiones, Quemaduras, Asfixias, Fracturas, Hemorragias, Intoxicaciones, Nasal y «Otras», que pide cuál) **solo aparecen con Sí**. Con No o Pendiente no se ven ni se guardan. Desaparece el título «Tipo de lesión» a la vista de todos.
  - «¿Recibió asistencia?» pasa a llamarse «Asistencia recibida» (Sí / No, obligatorio); con Sí pide «Por parte de quién», como hoy.
  - «Persona que avisa a la familia» pasa a llamarse «Persona que hace la comunicación a los familiares» (sigue obligatorio).
  - «Desperfectos en objetos del alumno» pasa a llevar el texto de Séneca: «Hacer constar si se han producido desperfectos en elementos de uso habitual del alumno o alumna (gafas, audífonos, muletas, otras prótesis, etc.)».
- Lo que Séneca no pide queda aparte, al final, en un bloque «Otros datos»: «Qué estaba haciendo», «Qué se hizo en el momento», «Hora del aviso» y «Testigos», con sus opciones de hoy.
- Los obligatorios no cambian (los de hoy, que son los de Séneca y alguno más).
- En «Partes recibidos», el detalle de un parte de alumnado usa esos mismos textos y ese orden.

**Parte de personal.** Solo cambia «Fecha» por «Fecha del accidente». Lo demás ya coincide.

## Pantalla de prueba

- Sin pantalla: son textos y orden sobre la pantalla ya aprobada (`docs/pantallas/1.html`). Lo que verá la usuaria es lo escrito arriba.

## Qué NO se hace en esta tarea

- El parte de personal no pierde la persona afectada ni sus otros datos, aunque Séneca no los pida.
- No se quitan obligatorios ni se cambia la regla de la cuenta de cotización.
- No se copia el aspecto de Séneca (una columna, casillas): solo textos, orden y cuándo aparecen las lesiones.
- «Otra mutua» se queda como está.
- El robot: fila 3.

## Notas técnicas de Claude

- Ficheros: `web/index.html`, `apps-script/Servidor.gs`, `version.json` (versión menor nueva), `pruebas/`. `Arranque.gs` no se toca (si se tocara, habría que pegarlo otra vez).
- Las columnas de la hoja `Partes` no cambian de nombre ni de orden (ya están como Séneca). No hay datos reales todavía.
- Servidor: con `informe` distinto de «Sí», `lesion` y `lesionOtra` se guardan vacíos aunque lleguen. El documento se acepta con cualquier valor de `informe`.
- Página: al cambiar «¿Hay informe médico?» a No o Pendiente, las lesiones marcadas se desmarcan y se ocultan.
- El nombre del fichero que se guarda en Drive pasa de «informe médico» a «documento».
- Sigue siendo una llamada al abrir y una al guardar.

## Cómo lo comprueba el segundo revisor

- Cada texto de «Lo que entendió Claude» está tal cual en la pantalla de alumnado, en ese orden; en 1366×768 no hay barra para bajar.
- «Adjuntar documento» está entre el lugar y la descripción y se ve con Sí, No y Pendiente.
- Las lesiones no se ven al abrir; aparecen con Sí; con No o Pendiente desaparecen y, si había alguna marcada, no se guarda.
- «Otros datos» va al final con los cuatro campos que Séneca no pide.
- El parte de personal dice «Fecha del accidente» y no cambia nada más.
- El detalle en «Partes recibidos» usa los textos nuevos.
- En el servidor: sin informe «Sí» no se guardan lesiones; el documento se guarda con cualquier valor.

## Qué mirar al terminar

- Claude, con Chrome, en la app publicada: los textos y el orden contra esta instrucción; que las lesiones solo salen con Sí; que «Adjuntar documento» está siempre.

## Revisión y respuestas durante el trabajo

- Segundo revisor (3-dic-2026, visto en local con datos inventados, 1366×768): coincide el orden y los textos del parte de alumnado; sin barra para bajar con y sin lesiones; «Adjuntar documento» siempre visible entre el lugar y la descripción; lesiones solo con informe Sí (con No o Pendiente se ocultan y no se guardan); «Otros datos» al final con los cuatro campos; obligatorios sin cambios; personal solo cambia «Fecha del accidente»; servidor: sin informe Sí no hay lesiones, el documento se guarda con cualquier valor; 43 pruebas en verde.
- No coincidía y se corrigió: tres textos del detalle de «Partes recibidos» abreviados («Desperfectos», «Qué se hizo», «Informe médico»); ahora llevan los mismos textos que el formulario.
- Lo que hace la app sin que el texto lo pida: título «Lesiones» sobre las casillas cuando salen; se quita la ayuda «Súbelo aquí…» (ya no hay documento solo con Sí); `main` baja de 12/80 a 10/70 de relleno para que quepa sin bajar (afecta a todas las pantallas, sin cambio visible); «Testigos» y «Hora del aviso» comparten fila. Se dejan porque son consecuencia directa de lo pedido.
- No lo he podido ver: la app publicada (Claude Code no entra en Apps Script ni en Chrome). Falta que Claude pegue nada: `Arranque.gs` no cambia, el código nuevo lo baja de `main` en 10 minutos como mucho. Tiempos reales sin medir.
