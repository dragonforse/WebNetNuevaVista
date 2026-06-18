# Arquitectura del proyecto

## Stack

- Next.js con App Router para rutas, metadata y performance moderna.
- TypeScript para contratos claros.
- Tailwind CSS para sistema visual consistente.
- Framer Motion para microinteracciones sobrias.
- React Hook Form y Zod para formularios validables.
- Lucide React para iconografia.

## Decisiones clave

- Contenido centralizado en `src/lib/content.ts` para mantener paginas y componentes desacoplados.
- Componentes reutilizables en `src/components`.
- Rutas estaticas para SEO y performance.
- API route `src/app/api/contact/route.ts` con validacion Zod.
- Headers de seguridad definidos en `next.config.mjs`.
- Metadata por pagina usando `generateMetadata`/exports de App Router.
- Schema JSON-LD en layout y paginas relevantes.

## Estructura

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
    calendly-embed.tsx
    contact-form.tsx
    footer.tsx
    header.tsx
    mobile-cta.tsx
    section.tsx
    service-card.tsx
  lib/
    content.ts
    metadata.ts
    schemas.ts
    utils.ts
public/
  images/
```

## Performance

- Imagenes servidas desde `public/images`.
- Rutas estaticas por defecto.
- CSS utility-first con Tailwind.
- Componentes cliente solo donde hay interaccion real.
- Lazy loading natural de embeds y secciones no criticas.

## SEO

- Titles y descriptions por pagina.
- Open Graph y Twitter metadata.
- Canonical base.
- Schema Organization, ProfessionalService, FAQPage y WebSite.
- Semantica HTML5.

## Seguridad

- CSP con origenes permitidos para Calendly.
- `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` y Permissions Policy.
- Validacion estricta de formulario.
- Respuesta API sin exponer detalles internos.

## Deployment

1. Instalar dependencias: `npm install`.
2. Ejecutar desarrollo: `npm run dev`.
3. Validar calidad: `npm run lint` y `npm run build`.
4. Desplegar en Vercel o plataforma compatible con Next.js.

## Variable recomendada

- `NEXT_PUBLIC_CALENDLY_URL`: URL real del Calendly de Optivize Partners.

Si la variable no existe, el proyecto usa una URL placeholder editable para no romper el build.
