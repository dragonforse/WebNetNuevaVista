# Componentes

## Base

- `ButtonLink`: boton/enlace reutilizable con variantes primaria, secundaria y clara.
- `Logo`: wordmark de Optivize Partners reutilizable en navegacion.
- `Section`: wrapper editorial para secciones con eyebrow, titulo y descripcion.
- `PageHero`: hero de pagina con CTAs y visual opcional tipo dashboard.

## Navegacion y conversion

- `Header`: navegacion responsive con CTA principal a Calendly.
- `Footer`: navegacion secundaria, contacto y cierre institucional.
- `MobileCta`: CTA sticky para mobile.
- `CTASection`: bloque de conversion final reutilizable.

## Contenido comercial

- `MetricStrip`: fila de metricas de credibilidad.
- `TrustSignalGrid`: grid de senales de confianza y capacidades.
- `ServicesGrid`: grid de servicios con limite opcional.
- `ServiceCard`: card individual de servicio.
- `IndustryGrid`: grid de industrias/segmentos.
- `MethodologyTimeline`: timeline de metodologia en modo completo o compacto.
- `CaseStudyGrid`: grid de casos anonimizados en modo resumido o detallado.
- `FAQList`: lista semantica de preguntas frecuentes.
- `LeadershipProfile`: bloque de liderazgo para Claudia Perez.

## Contacto y scheduling

- `ContactForm`: formulario validado con React Hook Form y Zod.
- `ContactOptions`: alternativas de email y scheduling.
- `CalendlyEmbed`: iframe de Calendly con fallback a enlace externo.
- `ConsultationPrep`: bloque de preparacion para la llamada.

## Barrel export

`src/components/index.ts` exporta todos los componentes principales para facilitar imports futuros.

## Criterios de diseño

- Radios maximo 8px.
- Bordes sobrios y sombras discretas.
- CTAs con verbos claros.
- Estados de foco accesibles.
- Componentes pensados para mobile-first.
- Sin textos visibles que expliquen la interfaz; cada bloque comunica valor comercial.
