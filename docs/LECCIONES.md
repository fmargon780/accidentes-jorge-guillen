# Lecciones de Partes de accidente

Errores ya conocidos en esta app y qué hacer en su lugar. Claude Code lo lee al empezar.
Máximo 60 líneas. Si una lección deja de ser cierta, se corrige o se borra.

| Qué falló | Por qué, en una frase | Qué hacer en su lugar | Fecha |
|---|---|---|---|
| El botón de Soporte no salía en una app de Apps Script con sesión del instituto | Google manda la dirección pública del buzón a la «del dominio» y el `<script src>` no recibe el código | Que `cargar()` lo traiga bajado por el servidor (`boton_()` en `Servidor.gs`) y la página lo ponga en línea | 3-dic-2026 |
| `node --test … pruebas/` daba «Cannot find module» | En Node 22 una carpeta se busca como fichero | Dejar `pruebas/index.js` que carga los `*.test.js`; `npm test` usa `pruebas/*.test.js` | 3-dic-2026 |
