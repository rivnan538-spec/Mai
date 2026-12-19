# Mai — Técnicos para tu hogar

Página web de Mai (Puebla): catálogo de oficios con precios aproximados,
buscador de servicios y cotización que termina en WhatsApp.
Sin registro para el cliente. HTML/CSS/JS sin dependencias.

**Link público (al activar GitHub Pages):**
https://rivnan538-spec.github.io/Mai/

## Cómo subirlo a GitHub

1. Crea un repositorio **público** llamado exactamente `Mai`
   (GitHub Pages gratis requiere repo público).
2. Sube **todo el contenido de esta carpeta** a la raíz del repo
   (que `index.html` quede en la raíz, no dentro de otra carpeta).
3. En el repo ve a **Settings → Pages**.
4. En "Build and deployment" elige **Deploy from a branch**,
   rama `main`, carpeta `/ (root)`. Guarda.
5. Espera 1–2 minutos y abre https://rivnan538-spec.github.io/Mai/

## Cómo actualizar precios y servicios

Edita **`js/catalogo.js`** directamente en GitHub (botón del lápiz):

- Cada servicio tiene `nombre`, `precio` y `nota`.
- Los precios siempre como aproximado: `"alrededor de $X"` o
  `"alrededor de $X–$Y"`. Nunca precio fijo.
- Guarda con **Commit changes** y la página se actualiza sola
  en 1–2 minutos.

## Cómo agregar técnicos y fotos

1. Sube la foto del técnico a la carpeta `assets/`
   (ej. `assets/tecnico-juan.jpg`).
2. En `js/catalogo.js`, en la lista `TECNICOS`, copia un bloque
   y cambia `nombre`, `oficio` (el id del oficio, ej. `"plomeria"`),
   `zona`, `descripcion` y `foto: "assets/tecnico-juan.jpg"`.
3. Si `foto` queda `""`, se muestra un espacio en blanco elegante
   con la inicial del nombre.

## Cómo probar en tu computadora

```bash
cd mai-github
python3 -m http.server 8000
```

Abre http://localhost:8000 en el navegador.

## Notas de funcionamiento

- La cotización abre WhatsApp (2212526337) con la solicitud escrita.
  La foto del problema **no viaja en el enlace**: el cliente la
  selecciona en la página para verla y la adjunta en el chat.
- El pago no está integrado en la página: tras confirmar la
  cotización, Mai envía un link de pago seguro por WhatsApp.
- No hay datos bancarios ni contraseñas en esta página.
