# Diseno UX/UI

## Principios

- Premium sin exceso: composicion sobria, espaciado amplio y detalles precisos.
- Decision-first: cada seccion debe ayudar a entender, confiar o actuar.
- Mobile-first: CTAs visibles, secciones escaneables y formularios cortos.
- Accesible: contraste alto, foco visible, labels reales y estructura semantica.
- Conversion-focused: Calendly visible sin interrumpir la lectura.

## Wireframe narrativo de Home

1. Header con navegacion clara y CTA.
2. Hero con promesa, descripcion concreta, dos CTAs y panel visual de metricas.
3. Barra de credibilidad con anos, idiomas, foco global y especialidades.
4. Bloque "Where growth gets stuck" con problemas reconocibles.
5. Servicios core con resultado esperado por servicio.
6. Metodologia compacta en cinco pasos.
7. Industrias/personas servidas.
8. Seccion de liderazgo con Claudia Perez.
9. Casos anonimizados con resultados cualitativos.
10. FAQ preview.
11. CTA final fuerte.

## Componentes

### Header

- Logo textual.
- Links: Services, Industries, Methodology, Case Studies, About, FAQ.
- CTA: Schedule consultation.
- Menu movil con panel claro y CTA destacado.

### Buttons

- Primary: fondo teal, texto blanco.
- Secondary: borde ink, texto ink.
- Dark: fondo ink en secciones claras.
- Icono de flecha para acciones de navegacion.

### Cards

- Radio maximo 8px.
- Borde sutil `#d9dfdd`.
- Hover con elevacion pequena y borde teal.
- Contenido orientado a problema, solucion y resultado.

### Forms

- Labels visibles.
- Inputs con borde claro y foco teal.
- Mensajes de error especificos.
- Boton bloqueado durante envio.

### Sections

- Alternar fondos white, ivory y ink.
- Max width de contenido: 1180px.
- Grids responsivos de 1, 2 y 3 columnas.
- Espaciado vertical amplio en desktop y compacto en mobile.

## Estados responsive

- Mobile: header compacto, CTA sticky inferior, cards en una columna.
- Tablet: grids de dos columnas, hero vertical.
- Desktop: hero en dos columnas, navegacion completa.
- Ultrawide: contenido centrado con ancho maximo estable.

## Accesibilidad

- `skip to content`.
- Foco visible en links, botones e inputs.
- Contraste AA o superior.
- Headings jerarquicos.
- Textos de enlace descriptivos.
- Formularios con `aria-describedby` para errores.

## Calendly UX

- Header CTA a `/schedule`.
- CTA inline despues de servicios y metodologia.
- Sticky mobile CTA.
- Pagina `/schedule` con expectativas claras antes del embed.
- Fallback a enlace externo si el embed no carga.
