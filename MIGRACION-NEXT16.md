# Migración a Next.js 16

Estado: **preparado, sin migrar**. La web sigue compilándose con Vite.

## Ya hecho

- React 19, `@react-three/fiber` 9 y `drei` 10, las versiones que necesita Next 16 con App Router.
- `react-dnd` eliminado: no se usaba y era la dependencia con más dudas con React 19.
- Todas las páginas se renderizan en servidor sin tocar `window` ni `document` (`src/entry-server.jsx`).
- El 3D está aislado en `components/canvas/` y solo se carga en el navegador.
- Rutas, idiomas y metadatos en `src/seo.js`, sin React ni router.
- Variables de entorno en un único archivo: `src/config/emailjs.js`.
- Imágenes de las secciones a través de `components/generic/Img.jsx`.

## Equivalencias

| Ahora | En Next 16 |
|---|---|
| `index.html` | `layout.jsx` y `next/font` para Poppins |
| `src/main.jsx`, `src/entry-server.jsx`, `scripts/prerender.mjs` | Se eliminan |
| `getMeta()` y `getJsonLd()` de `src/seo.js` | `generateMetadata()` y un `<script type="application/ld+json">` |
| `sitemap.xml` generado y `public/robots.txt` | `app/sitemap.js` y `app/robots.js` |
| `Routes` en `App.jsx` | Carpetas dentro de `app/` |
| `Link to=` y `useLocation` (Navbar, Footer, NotFound) | `next/link` con `href=` y `usePathname` |
| `lazy()` en `components/canvas/index.jsx` | `dynamic(..., { ssr: false })` en un archivo `"use client"` |
| `Img.jsx` con `<img>` | `next/image` |
| `VITE_APP_EMAILJS_*` | `NEXT_PUBLIC_EMAILJS_*`, también en Vercel |
| `vercel.json` | Se elimina |

Rutas propuestas, para conservar las URL actuales:

```text
app/
├── (es)/layout.jsx          <html lang="es">
├── (es)/page.jsx            /
├── (es)/legal-notice/…      /legal-notice
├── (en)/en/layout.jsx       <html lang="en">
├── (en)/en/page.jsx         /en
└── (en)/en/legal-notice/…   /en/legal-notice
```

## Pasos

1. Rama nueva. Instalar `next@16` y quitar `vite`, `@vitejs/plugin-react` y `react-router-dom`.
2. Crear los dos `layout.jsx`. El estilo global se importa ahí.
3. Añadir `"use client"` a los componentes con hooks, `framer-motion`, `Tilt` o la línea de tiempo.
4. Cambiar enlaces, variables de entorno, 3D e imágenes según la tabla.
5. Comparar con la versión de Vite y cambiar el framework en Vercel.

## Cuidado con

- **i18n:** `utils/i18.jsx` es una instancia global. En servidor puede mezclar idiomas entre páginas; usar `createInstance()` por idioma.
- **Imports de imágenes:** en Next devuelven un objeto, no una URL. `next/image` lo acepta; un `<img src>` normal (logo y menú de la Navbar) necesita `.src`.
- **Fondos de Tailwind:** `hero-pattern` apunta a `/src/assets`. Mover esos archivos a `public/`.
- **Imagen de Pexels** en `constants/index.js`: autorizar el dominio en `images.remotePatterns` o descargarla.
- **`<Html>` de drei:** da error al desmontarse con React 19. Por eso el indicador de carga es HTML normal.
- **404:** con dos layouts raíz, comprobar cómo se sirve la página de error.
- **Node:** mínimo 20.9. El proyecto ya usa 24.
