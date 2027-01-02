# Portafolio de Joaquín Contreras

[![Portada del portafolio](public/og.jpg)](https://joaquincontreras.net)

Mi web personal, en español e inglés: **[joaquincontreras.net](https://joaquincontreras.net)**

Soy desarrollador Full Stack y de integración de software industrial. Aquí presento mi trayectoria, mis proyectos y mis notas de estudio.

## Qué incluye

- Trayectoria profesional, formación e idiomas.
- Proyectos con enlace a su código, empezando por [Industrial Lab](https://github.com/JoakinGC/industrial-lab) y [MQTT Platform](https://github.com/JoakinGC/mqtt-platform).
- Escenas 3D interactivas.
- Modo claro y oscuro.
- Formulario de contacto que envía el mensaje por correo, sin servidor propio.

## Tecnologías

| Área | Herramientas |
|---|---|
| Interfaz | Next.js 16, React 19, Tailwind CSS, Sass |
| 3D y animación | Three.js, React Three Fiber, Drei, Framer Motion |
| Idiomas | i18next |
| Contacto | EmailJS |
| Despliegue | Vercel |

## Ejecutarlo en local

Necesitas Node.js 24.

```bash
git clone https://github.com/JoakinGC/portafolio.git
cd portafolio
npm install
npm run dev
```

El formulario de contacto necesita una cuenta de [EmailJS](https://www.emailjs.com/) y un archivo `.env` en la raíz. El resto de la web funciona sin él.

```env
VITE_APP_EMAILJS_SERVICE_ID=
VITE_APP_EMAILJS_TEMPLATE_ID=
VITE_APP_EMAILJS_PUBLIC_KEY=
```

## Estructura

```text
src/
├── app/           Rutas: (es) para español y (en) para inglés
├── components/
│   ├── home/      Secciones de la portada
│   ├── canvas/    Escenas 3D
│   ├── generic/   Navegación, pie de página y tema
│   └── polities/  Páginas legales
├── constants/     Proyectos, experiencia y tecnologías
├── seo.js         Rutas por idioma y metadatos
└── utils/         Textos en español e inglés
```

Todas las páginas se generan como HTML estático al compilar, en español y en inglés (`/en`).

Cada cambio en `main` se publica automáticamente en Vercel.

## Licencia

El código se distribuye con licencia [MIT](LICENSE).
