# Arquitectura Next.js

## Objetivo

Construir la base tecnica del rediseño de Optivize Partners con Next.js, TypeScript y Tailwind, alineada con la estrategia aprobada: consultoria premium, claridad operacional, retencion, subscripciones, confianza y conversion hacia Calendly.

## Stack

- Next.js App Router.
- TypeScript estricto.
- Tailwind CSS con tokens de marca.
- React Hook Form y Zod para formularios.
- Lucide React para iconografia lineal.
- Metadata API de Next.js para SEO.
- JSON-LD para schema estructurado.

## Rutas

- `/`: Home comercial y narrativa principal.
- `/services`: Servicios agrupados por problema y resultado.
- `/industries`: Sectores y tipos de equipo.
- `/methodology`: Proceso consultivo.
- `/case-studies`: Casos anonimizados.
- `/about`: Liderazgo y posicionamiento.
- `/faq`: Preguntas frecuentes con schema.
- `/contact`: Formulario de lead.
- `/schedule`: Calendly y preparacion de llamada.
- `/api/contact`: Endpoint validado para contacto.

## Estructura de carpetas

```text
src/
  app/
    api/contact/route.ts
    about/page.tsx
    case-studies/page.tsx
    contact/page.tsx
    faq/page.tsx
    industries/page.tsx
    methodology/page.tsx
    schedule/page.tsx
    services/page.tsx
    globals.css
    layout.tsx
    page.tsx
  components/
    button-link.tsx
    calendly-embed.tsx
    case-study-grid.tsx
    consultation-prep.tsx
    contact-form.tsx
    contact-options.tsx
    cta-section.tsx
    faq-list.tsx
    footer.tsx
    header.tsx
    industry-grid.tsx
    leadership-profile.tsx
    logo.tsx
    methodology-timeline.tsx
    metric-strip.tsx
    mobile-cta.tsx
    page-hero.tsx
    section.tsx
    service-card.tsx
    services-grid.tsx
    trust-signal-grid.tsx
    index.ts
  lib/
    content.ts
    metadata.ts
    schemas.ts
    utils.ts
```

## Capas

### `app`

Contiene rutas, metadata por pagina, layout global, estilos globales y API routes. Cada pagina consume contenido y componentes reutilizables sin duplicar logica visual.

### `components`

Contiene piezas de interfaz reutilizables:

- Navegacion y footer.
- Hero por pagina.
- Secciones editoriales.
- Cards de servicios.
- Grids de servicios, industrias, confianza y casos.
- Timeline de metodologia.
- Perfil de liderazgo.
- CTA global.
- Formulario de contacto.
- Embed de Calendly.
- CTA sticky mobile.

### `lib`

Contiene configuracion y datos compartidos:

- `content.ts`: contenido estructurado de servicios, industrias, metodologia, casos, FAQ y datos del sitio.
- `metadata.ts`: helper de metadata por pagina.
- `schemas.ts`: schema.org para SEO.
- `utils.ts`: utilidades de clases Tailwind.

## Sistema visual

Los tokens de marca se configuran en `tailwind.config.ts`:

- `ink`: autoridad y fondos premium.
- `ivory`: base editorial.
- `white`: lectura y formularios.
- `slate`: texto secundario.
- `mist`: bordes y separadores.
- `teal`: CTA principal.
- `copper`: acentos editoriales.

La UI usa radios sobrios, bordes finos, alto contraste, espacio amplio y secciones con jerarquia editorial.

## Conversion

La arquitectura prioriza conversion mediante:

- CTA principal en header.
- CTA sticky en mobile.
- CTA final reutilizable.
- Pagina dedicada `/schedule`.
- Calendly embed con fallback a enlace externo.
- Formulario breve en `/contact`.
- Copy orientado a consulta de 30 minutos.

## SEO

Incluye:

- Metadata global.
- Metadata especifica por ruta.
- Canonicals.
- Open Graph.
- Twitter cards.
- Schema Organization, WebSite, ProfessionalService y FAQPage.
- Estructura semantica con headings por pagina.

## Seguridad

Incluye:

- Headers de seguridad en `next.config.mjs`.
- CSP compatible con Calendly.
- Validacion Zod en cliente y servidor.
- API route que no expone detalles internos.
- No hay secretos en cliente.

## Variables

`NEXT_PUBLIC_CALENDLY_URL`

Permite definir la URL real de Calendly sin cambiar codigo. Si no existe, el sitio usa un fallback editable.

## Scripts

- `npm run dev`: servidor local.
- `npm run build`: build de produccion.
- `npm run start`: servir build.
- `npm run lint`: analisis ESLint.
- `npm run typecheck`: validacion TypeScript.
