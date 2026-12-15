---
name: Ikati
description: Tienda de mascotas donde cada producto es una chapa de collar colgada de una correa cobalto.
colors:
  cobalto: "#1d3fe0"
  cobalto-oscuro: "#142ca8"
  tinta: "#0b1033"
  tinta-secundaria: "#4a5273"
  acero: "#e9ecef"
  acero-claro: "#f4f6f9"
  chapa: "#f1f3f6"
  linea: "#d3d9e6"
  lima: "#d7ff3a"
  laton: "#b79b4a"
  coral: "#ff4a3d"
  verde-stock: "#0f9d58"
  fondo: "#eceff4"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.6rem, 5.2vw, 4.4rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.8rem, 3.2vw, 2.4rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  price:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 800
    lineHeight: 1
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.55
  label:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 700
  rotulo:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.02rem"
    fontWeight: 800
    letterSpacing: "0.04em"
rounded:
  input: "11px"
  card: "20px"
  panel: "20px"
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
  button-primary:
    backgroundColor: "{colors.cobalto}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "0.65rem 1.4rem"
  button-primary-hover:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.lima}"
  chapa-producto:
    backgroundColor: "{colors.chapa}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.chapa}"
    padding: "3.2rem 0 0"
  tarjeta-animal:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.card}"
  panel:
    backgroundColor: "#ffffff"
    textColor: "{colors.tinta}"
    rounded: "{rounded.panel}"
    padding: "1.35rem 1.5rem 1.5rem"
  nav-link:
    backgroundColor: "{colors.cobalto}"
    textColor: "#ffffff"
    typography: "{typography.rotulo}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 1.05rem"
  segmentado:
    backgroundColor: "{colors.acero-claro}"
    textColor: "{colors.tinta-secundaria}"
    rounded: "{rounded.pill}"
    padding: "0.25rem"
  segmentado-activo:
    backgroundColor: "{colors.cobalto}"
    textColor: "#ffffff"
  input-field:
    backgroundColor: "#ffffff"
    textColor: "{colors.tinta}"
    rounded: "{rounded.input}"
    padding: "0.6rem 0.85rem"
---

# Design System: Ikati

## Overview
**Creative North Star: "La chapa de collar"**

Ikati es el mostrador donde cada producto cuelga de una correa de nailon cobalto como una chapa grabada: tarjeta de acero claro con agujero de anilla de latón. Todo el sistema sale de ese objeto: campo azul saturado, chapas, una sola grotesca geométrica con pesos muy contrastados y un único color de acción, la lima fluorescente.

Rechaza el catálogo blanco de tarjetas con botón azul de las tiendas genéricas. El color se compromete a escala de página en las superficies de escaparate (cabecera, portada, pie y acceso), con fotografía real de estudio (Pexels) en el selector de animal, las ofertas, el acceso y los servicios. Las zonas de trabajo (carrito, perfil, panel admin) son paneles blancos sobre fondo acero, con tinta marino y cobalto solo para la selección: se leen sin esfuerzo y se comportan como herramientas conocidas.

**Key Characteristics:**
- Cobalto como campo, lima como única llamada a la acción.
- Una sola familia, Plus Jakarta Sans: titulares en 800, texto en 500; mayúsculas solo en rótulos (navegación, botones, chips y titular de portada).
- Cada producto es una chapa: esquinas redondeadas y agujero de anilla.
- Fotografía de animal sobre fondo de color liso, nunca escenas genéricas.
- Movimiento propio en la portada (las chapas se balancean desde la anilla); en las zonas de trabajo, solo transiciones de estado cortas.

## Colors
Paleta de correa y herraje: un azul eléctrico, un marino casi negro, acero frío y una lima fluorescente.

### Primary
- **Cobalto de collar** (#1d3fe0): campo de la portada, barra de navegación, pie, acceso, botones principales y estado seleccionado en controles segmentados.
- **Lima fluorescente** (#d7ff3a): botón de acción, ofertas, precios destacados, sección activa del menú admin y avatar de la cuenta.

### Neutral
- **Tinta marino** (#0b1033): barra de marca, texto, menú lateral del panel admin y chips de marca.
- **Tinta secundaria** (#4a5273): texto de apoyo, ayudas de formulario y etiquetas de datos.
- **Acero** (#e9ecef), **Acero claro** (#f4f6f9) y **Fondo** (#eceff4): fondos de página, filas de lista y controles segmentados.
- **Chapa** (#f1f3f6): relleno plano de las chapas de producto.
- **Línea** (#d3d9e6): bordes de campos y separadores dentro de paneles.
- **Latón** (#b79b4a): solo el aro del agujero de anilla.
- **Coral** (#ff4a3d): descuentos, avisos de poco stock y acciones destructivas.

### Named Rules
**The Una Sola Acción Rule.** La lima es el color de la acción y de lo urgente; nunca se usa como adorno.
**The Texto Claro Sobre Cobalto Rule.** Sobre cobalto el texto es acero o #dfe5ff; sobre lima y acero, tinta marino. Nunca texto cobalto sobre fondo cobalto.

## Typography
**Display / Body / Label:** Plus Jakarta Sans (variable 200 a 800, servida desde `public/fonts`), con system-ui como reserva. Una sola familia: el contraste sale del peso (800 frente a 500) y del tamaño, no de mezclar tipos.

### Hierarchy
- **Display** (800, 2.6 a 4.4rem, 0.98, mayúsculas): titular de portada, con la palabra clave en lima.
- **Headline** (800, h1 2.4 a 3.8rem, h2 1.8 a 2.4rem, 1): títulos de página y de sección, en minúsculas.
- **Title** (800, 1.1 a 1.35rem): cabeceras de panel, de sección del admin y de bloque de formulario.
- **Price** (800, 1.7rem en chapa, 2.8rem en ficha, 1): precios, con cifras tabulares en listas de pedidos.
- **Body** (500, 1rem, 1.55, 65-75ch): descripciones y formularios.
- **Label** (700, 0.88rem): etiquetas de campo; en datos de solo lectura, 0.78rem en mayúsculas con 0.06em de espaciado.
- **Rótulo** (800, 1.02rem, 0.04em, mayúsculas): navegación, botones y chips.

## Layout
Contenedor Bootstrap (máx. 1320px). Productos en rejilla de 4 columnas en escritorio, 3 en tableta y 2 en móvil (con tarjeta compacta por debajo de 576px). Selector de animal en 4 tarjetas apaisadas 3:2 (2 columnas por debajo de 992px, 4:3 en móvil). La portada es una cuadrícula de dos columnas (titular y chapas colgantes) que pasa a una sola por debajo de 992px. Panel admin: menú lateral de 15rem más zona de trabajo; por debajo de 992px el menú se convierte en una tira horizontal desplazable. Mi cuenta: 5/7 columnas (datos y pedidos). Ritmo vertical de 3 a 4.5rem entre bloques en escaparate y de 1 a 1.75rem dentro de paneles.

## Elevation & Depth
Profundidad suave y con desplazamiento: chapas, tarjetas y paneles flotan con una sombra amplia y difusa sobre el fondo acero; dentro de un panel no hay sombras, solo tonos (acero claro) y líneas de 1px. Nunca sombras duras.

**Shadow Vocabulary:** `0 18px 28px -10px rgba(11,16,51,.4)` en chapas; `0 16px 30px -22px rgba(11,16,51,.45)` en paneles; `0 16px 26px -18px rgba(11,16,51,.55)` en tarjetas de animal; `0 14px 24px -10px rgba(11,16,51,.6)` en botones lima.

## Shapes
Radios generosos: pastilla (100px) en botones, chips, buscador y controles segmentados; 20px en tarjetas y paneles; chapa 26px arriba y 18px abajo; 11px en campos; 14px en filas de lista y miniaturas. En escaparate, líneas discontinuas de 2px (tinta al 20%) separan secciones como la costura de una correa; en zonas de trabajo, líneas continuas de 1px color línea.

## Components
### Buttons
Pastilla de rótulo en mayúsculas. **Lima** (acción principal en portada): fondo lima, texto tinta, sombra suave; al pasar el ratón se eleva y pasa a blanco. **Cesta** (comprar, crear cuenta): cobalto con texto lima, tamaño fluido para caber en móvil. **Primario** (guardar en formularios): cobalto, pasa a tinta con texto lima. **Peligro**: coral. Botones de icono (quitar) en cuadrado de 44px. Foco: contorno de 3px (lima sobre oscuro, cobalto sobre claro).

### Chapa de producto
Tarjeta plana #f1f3f6 con agujero de anilla (cobalto con aro de latón) arriba, foto sobre blanco, chip de marca, nombre en 600, valoración con cinco estrellas rellenas en cobalto según la nota (más la cifra "3.9/5") y precio grande. Al pasar el ratón gira 1.2° y sube; en móvil solo sube.

### Tarjeta de animal
Foto de estudio a sangre con radio 20px y una pastilla blanca abajo a la izquierda con el nombre y un círculo cobalto con flecha que pasa a lima al pasar el ratón. Sin agujero de anilla. Al pasar el ratón sube 4px y la foto se amplía un 5%.

### Navigation
Barra de marca tinta (logo y wordmark lima) y barra de navegación cobalto con enlaces en pastilla; Ofertas en lima. Saludo de cuenta en pastilla con avatar lima, en una línea. Menús desplegables en acero claro con elemento activo cobalto.

### Paneles y control segmentado (zonas de trabajo)
Panel blanco de radio 20px con cabecera (icono cobalto y título 800) y acción secundaria en pastilla acero claro. Las acciones de un mismo objeto (Añadir, Modificar, Eliminar) o los estados binarios (Activo, Inactivo) son un control segmentado en pastilla acero claro con la opción elegida en cobalto (coral si es Eliminar). Las listas repetibles (variantes, filtros) son filas acero claro con un botón de quitar; se añaden con un botón de borde discontinuo cobalto. En formularios largos el botón de guardar queda fijo al pie del panel.

### Inputs
Campo blanco con borde de 2px color línea, radio 11px, foco cobalto con halo azul de 4px. Los autocompletados de Angular Material se igualan a este campo (sin subrayado ni relleno gris). Etiquetas en 700 encima del campo, nunca en una tabla a la izquierda.

## Do's and Don'ts
### Do:
- **Do** usar cobalto (#1d3fe0) como campo de página y lima (#d7ff3a) solo para la acción principal.
- **Do** mostrar cada producto como una chapa con agujero de anilla.
- **Do** usar Plus Jakarta Sans en todo; mayúsculas solo en rótulos y en el titular de portada.
- **Do** usar fotografía real de animal sobre fondo liso (Pexels), anotada en `CREDITOS.txt`.
- **Do** maquetar formularios en rejilla con etiqueta encima, que pasen a una columna en móvil.
- **Do** mantener las sombras amplias y difusas.

### Don't:
- **Don't** poner texto gris sobre cobalto ni texto cobalto sobre cobalto.
- **Don't** usar sombras duras con desplazamiento sin desenfoque.
- **Don't** usar tablas para maquetar formularios.
- **Don't** meter tarjetas dentro de tarjetas; dentro de un panel, filas tonales.
- **Don't** añadir etiquetas pequeñas encima de los titulares.
- **Don't** inventar datos comerciales (envíos, cifras, reseñas) que el producto no tenga.
