# ELCANTADRAFT

Web para organizar drafts de clubes pro no oficiales de EA FC. Los jugadores se apuntan con su ID de EA y su posición, y 2, 4 u 8 capitanes eligen libremente por rondas en serpiente.

Se publica como artifact de Claude (página + archivos). Los datos (apuntados, estado del draft, partidos, sanciones, historial y visitas) viven en la base de datos del artifact, no en este repositorio.

## Archivos

- `index.html`: la página (estilos y estructura).
- `app.js`: toda la lógica: draft, cuadro de partidos, ranking, panel del organizador, pizarra 3D y analítica.
- `*.webp`, `favicon.png`, `escudo-180.png`: logo y fotos.
- `thumb.jpg`: miniatura para compartir el enlace (1200×630).
- `tools/thumb.js`: regenera `thumb.jpg` a partir de `tools/logo.png` y `grada.webp` (necesita Node y Playwright): `node tools/thumb.js`.

## Probar en local

Abre `index.html` en el navegador. Sin la base de datos de Claude entra en modo prueba, con datos de ejemplo que se pierden al recargar.
