# Los retos de Iñigo

Web de retos de matemáticas para Iñigo, con Luna. Se publica en Netlify desde este repositorio.

- `public/` — la página (lo que ve Iñigo) y `papa.html` (panel en vivo, en `/papa`).
- `netlify/functions/` — guardan la actividad (Netlify Blobs) y la entregan al panel.

## Publicar
1. Sube esta carpeta a un repositorio de GitHub.
2. En Netlify: proyecto **retos-inigo** → Project configuration → Build & deploy → Link repository → elige el repositorio. No hace falta comando de build.
3. Cada vez que cambie algo en GitHub, Netlify publica solo.

## PIN de papás
El panel usa el PIN `4827`. Para cambiarlo sin tocar código: en Netlify → Environment variables → agrega `PAPA_PIN` con el nuevo PIN y vuelve a publicar.
