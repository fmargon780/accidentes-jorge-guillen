// Para que `node --test --test-name-pattern="<palabra>" pruebas/` (orden de CLAUDE.md) funcione en Node 22,
// donde una carpeta sin index.js da «Cannot find module». `npm test` usa el patrón pruebas/*.test.js.
require('fs').readdirSync(__dirname).filter(f => f.endsWith('.test.js')).sort().forEach(f => require('./' + f));
