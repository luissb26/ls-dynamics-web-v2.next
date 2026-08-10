# LS Dynamics — Landing Page (Next.js + Tailwind + shadcn/ui)

## Cómo correrlo en tu máquina

1. Instala [Node.js](https://nodejs.org) (versión 18 o superior) si no lo tienes.
2. Abre una terminal dentro de esta carpeta y corre:
   ```bash
   npm install
   ```
3. Levanta el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Estructura del proyecto

```
app/
  layout.tsx        → fuentes, metadata SEO (título, OG, etc.)
  page.tsx           → arma la página uniendo todas las secciones
  globals.css        → colores base, fondo de grilla, animaciones
  api/contacto/      → endpoint de ejemplo que recibe el formulario
components/
  navbar.tsx
  hero.tsx           → titular + panel "en vivo" + formulario
  system-monitor.tsx → el panel animado tipo terminal (elemento distintivo)
  contact-form.tsx   → formulario con validación de RUC (11 dígitos) y celular (9 dígitos)
  transformation.tsx → sección "antes / después"
  case-studies.tsx   → los dos casos de éxito
  pain-points.tsx    → responde más rápido / gasta menos / vende mejor
  process.tsx        → los 4 pasos (diagnóstico → resultados)
  services.tsx        → grid de servicios
  why-us.tsx          → razones + cita principal
  closing-cta.tsx     → cierre que lleva de vuelta al formulario
  footer.tsx
  ui/                 → botones, inputs, cards (estilo shadcn), reutilizables
```

## Conectar el formulario a algo real

Ahora mismo el formulario envía los datos a `/app/api/contacto/route.ts`, que
solo los imprime en la consola del servidor. Antes de publicar, reemplaza el
`// TODO` de ese archivo con una integración real, por ejemplo:

- **Resend** o **SendGrid** para enviarte un correo por cada lead.
- Un webhook de **WhatsApp Business API**.
- Guardar el lead en una hoja de Google Sheets o en un CRM (HubSpot, Airtable).

## Sistema de diseño (por si quieres ajustar colores/tipografía)

Todos los tokens de color están en `tailwind.config.ts`:

- `deep` / `panel` / `panel2` / `line` → fondo y superficies (navy oscuro)
- `signal` (azul-cian) → todo lo relacionado a tecnología/automatización
- `result` (ámbar) → reservado solo para cifras de resultado (95%, 24/7, etc.)
- Tipografías: `font-display` (Space Grotesk, titulares), `font-body` (Inter,
  texto), `font-mono` (JetBrains Mono, etiquetas y datos)

## Desplegar en Netlify o Vercel

- **Vercel** (recomendado para Next.js): conecta el repo de GitHub en
  [vercel.com](https://vercel.com) y despliega con un clic — detecta Next.js
  automáticamente.
- **Netlify**: también soporta Next.js (App Router incluido) usando el plugin
  oficial `@netlify/plugin-nextjs`, que se instala solo al conectar el repo.

## Reemplazar el dominio placeholder

El dominio `https://www.lsdynamics.com/` aparece en `app/layout.tsx`,
`public/robots.txt` y `public/sitemap.xml`. Actualízalo cuando compres el
dominio real en Namecheap.
