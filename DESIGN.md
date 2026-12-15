---
name: Ikati
description: Tienda de mascotas donde cada producto es una chapa de collar colgada de una correa cobalto.
colors:
  cobalto: "#1d3fe0"
  cobalto-oscuro: "#142ca8"
  tinta: "#0b1033"
  acero: "#e9ecef"
  acero-claro: "#f4f6f9"
  chapa: "#f1f3f6"
  lima: "#d7ff3a"
  laton: "#b79b4a"
  coral: "#ff4a3d"
  verde-stock: "#0f9d58"
  fondo: "#eceff4"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(4rem, 11vw, 9.5rem)"
    fontWeight: 900
    lineHeight: 0.84
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
  title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.03em"
  price:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "2.1rem"
    fontWeight: 900
    lineHeight: 1
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 700
rounded:
  input: "12px"
  card: "20px"
  chapa: "26px 26px 18px 18px"
  pill: "100px"
spacing:
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "3rem"
components:
  button-lima:
    backgroundColor: "{colors.lima}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 2.2rem"
  button-lima-hover:
    backgroundColor: "#ffffff"
  button-cesta:
    backgroundColor: "{colors.cobalto}"
    textColor: "{colors.lima}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 2.2rem"
  chapa-producto:
    backgroundColor: "{colors.chapa}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.chapa}"
    padding: "3.2rem 0 0"
  nav-link:
    backgroundColor: "{colors.cobalto}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "0.45rem 1.05rem"
  input-field:
    backgroundColor: "#ffffff"
    textColor: "{colors.tinta}"
    rounded: "{rounded.input}"
    padding: "0.6rem 0.95rem"
---

# Design System: Ikati

## Overview
**Creative North Star: "La chapa de collar"**

Ikati es el mostrador donde cada producto cuelga de una correa de nailon cobalto como una chapa grabada: tarjeta de acero claro con agujero de anilla de latón. Todo el sistema sale de ese objeto: campo azul saturado, chapas, tipografía condensada de rótulo y un único color de acción, la lima fluorescente.

Rechaza el catálogo blanco de tarjetas con botón azul de las tiendas genéricas. El color se compromete a escala de página (cobalto en cabecera de navegación, portada, pie y acceso) y las zonas de trabajo (carrito, perfil, panel admin) usan acero claro con tinta marino para leerse sin esfuerzo.

**Key Characteristics:**
- Cobalto como campo, lima como única llamada a la acción.
- Titulares condensados en mayúsculas; texto corrido en grotesca humanista.
- Cada producto es una chapa: esquinas redondeadas y agujero de anilla.
- Movimiento propio: las chapas de la portada se balancean desde la anilla.

## Colors
Paleta de correa y herraje: un azul eléctrico, un marino casi negro, acero frío y una lima fluorescente.

### Primary
- **Cobalto de collar** (#1d3fe0): campo de la portada, barra de navegación, pie, acceso y botones principales.
- **Lima fluorescente** (#d7ff3a): botón de acción, ofertas, precios destacados y estados activos sobre tinta.

### Neutral
- **Tinta marino** (#0b1033): barra de marca, texto, menú del panel admin y chips de marca.
- **Acero** (#e9ecef) y **Acero claro** (#f4f6f9): fondos de página y tarjetas.
- **Chapa** (#f1f3f6): relleno plano de las chapas de producto.
- **Latón** (#b79b4a): solo el aro del agujero de anilla.
- **Coral** (#ff4a3d): descuentos, avisos de poco stock y acciones destructivas.

### Named Rules
**The Una Sola Acción Rule.** La lima es el color de la acción y de lo urgente; nunca se usa como adorno.
**The Texto Claro Sobre Cobalto Rule.** Sobre cobalto el texto es acero o #dfe5ff; sobre lima y acero, tinta marino.

## Typography
**Display / Headline / Title:** Big Shoulders Display (con Arial Narrow como reserva), pesos 800 y 900, siempre en mayúsculas. **Body / Label:** Hanken Grotesk, pesos 400 a 700.

### Hierarchy
- **Display** (900, 4 a 9.5rem, 0.84): titular de portada.
- **Headline** (800, 2.2 a 3.4rem, 1): títulos de sección y de página.
- **Title** (800, 1.35rem, 1): cabeceras de tarjeta y de filtro.
- **Price** (900, 2.1rem, 1): precios en chapas y en la cesta, con cifras tabulares.
- **Body** (400, 1rem, 1.55, 65-75ch): descripciones y formularios.
- **Label** (700, 0.9rem): etiquetas de campo.

## Layout
Contenedor Bootstrap (máx. 1320px) con rejillas de 4 columnas para productos, 2 para animales en móvil y una barra lateral de 19rem en el panel admin. La portada es una cuadrícula de dos columnas (titular y chapas colgantes) que pasa a una sola en pantallas menores de 992px. Ritmo vertical de 3 a 4.5rem entre bloques.

## Elevation & Depth
Profundidad suave y con desplazamiento: las chapas y tarjetas flotan con una sombra amplia y difusa; no hay sombras duras.

**Shadow Vocabulary:** `0 18px 28px -10px rgba(11,16,51,.4)` en chapas; `0 14px 24px -14px rgba(11,16,51,.35)` en tarjetas; `0 14px 24px -10px rgba(11,16,51,.6)` en botones lima.

## Shapes
Radios generosos: pastilla (100px) en botones, chips y buscador; 20px en tarjetas; chapa 26px arriba y 18px abajo; 12px en campos. Líneas discontinuas de 2px (tinta al 20%) separan secciones, como la costura de una correa.

## Components
### Buttons
Pastilla de rótulo en mayúsculas. **Lima** (acción principal en portada): fondo lima, texto tinta, sombra suave, al pasar el ratón se eleva y pasa a blanco. **Cesta** (comprar): cobalto con texto lima. Secundarios en tinta; peligro en coral. Foco: contorno lima de 3px con halo tinta.

### Chapa de producto
Tarjeta plana #f1f3f6 con agujero de anilla (cobalto con aro de latón) arriba, foto sobre blanco, chip de marca en tinta con texto lima, nombre en Hanken, huellas de valoración y precio grande. Al pasar el ratón gira 1.2° y sube.

### Navigation
Barra de marca tinta (logo con mezcla "screen" y wordmark lima) y barra de navegación cobalto con enlaces en pastilla; Ofertas en lima. Menús desplegables en acero claro con elemento activo cobalto.

### Inputs
Campo blanco de 2px de borde tinta al 25%, radio 12px y foco cobalto con halo azul. Etiquetas en 700.

## Do's and Don'ts
### Do:
- **Do** usar cobalto (#1d3fe0) como campo de página y lima (#d7ff3a) solo para la acción principal.
- **Do** mostrar cada producto como una chapa con agujero de anilla.
- **Do** componer titulares en Big Shoulders Display en mayúsculas.
- **Do** mantener las sombras amplias y difusas.

### Don't:
- **Don't** poner texto gris sobre cobalto.
- **Don't** usar sombras duras con desplazamiento sin desenfoque.
- **Don't** añadir etiquetas pequeñas encima de los titulares.
- **Don't** inventar datos comerciales (envíos, cifras, reseñas) que el producto no tenga.
