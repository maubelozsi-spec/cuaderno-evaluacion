# Instrucciones del proyecto

Cuaderno de evaluación docente (5.º de Primaria, Andalucía). App web
instalable (PWA) publicada en GitHub Pages:
https://maubelozsi-spec.github.io/cuaderno-evaluacion/

Va en su propio repositorio para que se instale como aplicación
independiente: si estuviera dentro de la carpeta de «Aprende y Repasa»,
el navegador la consideraría parte de esa app ya instalada.

## Coste cero: requisito obligatorio

Usa el mismo proyecto de Firebase que Aprende y Repasa
(`aprende-y-repasa-cc321`, plan gratuito Spark, sin facturación).
Las reglas de Firestore (`cuadernoEval/{uid}`) están en el repositorio
`aprende-y-repasa-primaria` (`firestore.rules`): cualquier cambio de
reglas se hace allí y se pega a mano en la consola de Firebase.

- No usar Cloud Functions, Storage, servicios del plan Blaze ni APIs de pago.
- Minimizar lecturas y escrituras: nada de `onSnapshot` innecesarios,
  escrituras agrupadas (`writeBatch`, con espera de 1,5 s).
- `js/firebase-init.js`, `js/auth.js` y `js/firebase-config.js` son
  copias de los de Aprende y Repasa; si cambian allí, copiarlos aquí.

## Publicar

- Sin paso de build. Cada push a `master` publica con
  `.github/workflows/pages.yml`.
- Subir `?v=AAAAMMDD` en `index.html` en cada publicación.
- Subir `CACHE` en `sw.js` si cambia la lista de archivos base.
