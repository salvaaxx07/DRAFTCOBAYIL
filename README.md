# ANORMALESDRAFT

Web para organizar drafts de clubes pro no oficiales de EA FC. Los jugadores se apuntan con su ID de EA y su posición, y 2, 4 u 8 capitanes eligen libremente por rondas en serpiente.

Los datos (apuntados, estado del draft, partidos, sanciones, historial y visitas) viven en una base de datos de Google Firebase (Firestore), no en este repositorio. Cualquiera con el enlace puede apuntarse; solo el organizador puede editar.

## Archivos

- `index.html`: la página (estilos y estructura).
- `app.js`: toda la lógica: draft, cuadro de partidos, ranking, panel del organizador, pizarra 3D y analítica.
- `firebase-config.js`: los datos de tu proyecto de Firebase. No son secretos: identifican el proyecto, y la seguridad la ponen las reglas.
- `firestore.rules`: reglas de seguridad de la base de datos. Hay que pegarlas en la consola de Firebase.
- `*.webp`, `favicon.png`, `escudo-180.png`: logo y fotos.
- `thumb.jpg`: miniatura para compartir el enlace (1200×630).
- `tools/thumb.js`: regenera `thumb.jpg` a partir de `tools/logo.png` y `grada.webp` (necesita Node y Playwright): `node tools/thumb.js`.

## Puesta en marcha (una sola vez)

1. **Crea el proyecto.** En https://console.firebase.google.com pulsa "Crear un proyecto", ponle de nombre `elcantadraft` y desactiva Google Analytics. Es gratis (plan Spark).
2. **Registra la web.** En la portada del proyecto pulsa el icono `</>` (Web), ponle un apodo y pulsa "Registrar app". Te enseña un bloque `const firebaseConfig = { ... }`. Copia esos valores dentro de `firebase-config.js`.
3. **Activa los inicios de sesión.** Ve a Compilación > Authentication > Comenzar > Método de acceso y activa **Anónimo** y **Google**.
4. **Crea la base de datos.** Ve a Compilación > Firestore Database > Crear base de datos, elige la ubicación `eur3 (Europe)` y "modo de producción". En la pestaña **Reglas**, borra lo que haya, pega el contenido de `firestore.rules` y pulsa "Publicar".
5. **Publica la web** (elige una opción):
   - *GitHub Pages*: el repositorio tiene que ser público, salvo que tengas GitHub Pro. Ve a Settings > Pages, elige la rama `main` y la carpeta `/ (root)`, y guarda. La web queda en `https://salvaaxx07.github.io/ELCANTADRAFT/`.
   - *Netlify*: funciona con el repositorio privado. En https://app.netlify.com pulsa "Add new site > Import from Git" y elige este repositorio. No hace falta comando de build.
6. **Autoriza el dominio.** En Authentication > Configuración > Dominios autorizados, añade el dominio de la web (`salvaaxx07.github.io` o el de Netlify).
7. **Hazte organizador.** Abre la web, pulsa "Entrar como organizador" en el pie de página y entra con tu cuenta de Google. Aparecerá tu código. En Firestore Database > Datos, pulsa "Iniciar colección", llámala `admins`, usa tu código como "ID del documento", añade un campo `ok` de tipo boolean con valor `true` y guarda. Recarga la web: ya verás el Panel.

## Probar en local

Sirve la carpeta con cualquier servidor (por ejemplo `python3 -m http.server`) y abre la web. Si `firebase-config.js` está vacío, entra en modo prueba, con datos de ejemplo que se pierden al recargar.
