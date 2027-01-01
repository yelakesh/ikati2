---
name: Ikati
description: Tienda de mascotas limpia, con fondo blanco, cobalto para actuar y vídeo en la portada.
colors:
  cobalto: "#1d3fe0"
  tinta: "#0b1033"
  gris: "#4a5273"
  niebla: "#f5f6fa"
  linea: "#e6e8f0"
  lima: "#d7ff3a"
  coral: "#ff4a3d"
typography:
  display: { fontFamily: "Bricolage Grotesque, sans-serif", fontWeight: 700 }
  body: { fontFamily: "Plus Jakarta Sans, system-ui, sans-serif", fontSize: "0.9375rem" }
rounded: { card: "1rem", pill: "100px" }
---

# Ikati: sistema de diseño

## Idea
El protagonismo es de las fotos y el vídeo de mascotas. La interfaz es blanca, pequeña y ordenada.

## Color
- **Cobalto**: botones principales, enlaces, selección y el bloque de cupón.
- **Lima**: solo sobre fotos, vídeo o el código de cupón. No se usa sobre blanco.
- **Coral**: descuentos y avisos. Con texto blanco encima se usa un rojo más oscuro (`#d3281d` en sellos, `#c8231a` en borrados) para llegar a un contraste de 4,5.
- **Tinta**: texto y pie. **Niebla** y **línea**: fondos suaves y bordes.

## Tipografía y tamaños
Bricolage Grotesque para titulares; Plus Jakarta Sans para el resto. Sin mayúsculas en menús ni botones.
Titular de portada y de página grande y apretado (interlineado 1, espaciado hasta -0.035em), sección 22-28px, menú 14px, tarjeta 14px (precio 17px).

## Componentes (`frontend/src/styles/`)
- `custom-bootstrap.scss`: tokens y base. `_tienda.scss`: tienda. `_paneles.scss`: cuenta y admin.
- Botones en pastilla: `ik-btn` (cobalto), `ik-btn-linea`, `ik-btn-lima`.
- Cabecera en tres capas, fija arriba:
  - Cinta en tinta con avisos reales (cupones, servicios, tienda de demostración) que desfilan despacio; se para al pasar el ratón, no se mueve con movimiento reducido y se pliega al bajar por la página.
  - Barra blanca con el buscador como protagonista (píldora gris; al enfocarlo, borde cobalto y halo lima), «Probar como invitado» en lima o, con sesión, inicial del usuario y cesta en píldora cobalto con el contador en lima.
  - Fila de animales con iconos de línea propios (perro, gato, pájaro, conejo) en fichas gris, lima al pasar y cobalto en la sección actual, subrayado cobalto en el activo, Ofertas en píldora coral y Servicios cerca.
- Al pasar por un animal se abre un panel: tarjeta cobalto con la ilustración que asoma desde abajo, tipos de producto en tres columnas con subrayado lima al pasar, y acceso a servicios.
- Menos de 1100px: los animales pasan a fichas deslizables y el menú completo va en cajón. Menos de 768px: el buscador baja a su propia fila y las fichas no se muestran; animales, tipos, Ofertas y Servicios están en el cajón. Abajo hay una barra fija (Inicio, Tienda, Ofertas, Cesta, Cuenta o Entrar) y la cabecera se queda con la marca, el buscador y «Probar». En la ficha, la barra de compra va justo encima.
- `--ik-cabecera` (7rem) es el alto de la cabecera plegada; los elementos fijos se colocan por debajo con ella.
- Tarjeta de producto: foto cuadrada con borde fino, segunda foto al pasar el ratón, sin sombra en reposo.
- Portada: vídeo en bucle sin sonido, con imagen de respaldo y botón de pausa. Es bajo (alrededor de media pantalla) y justo debajo van los recomendados; el selector de animales viene después.

## Franja de animal (`components/banner-animal`)
Franja de borde a borde bajo la cabecera en las páginas de cada animal: fondo cobalto oscuro con `imagenes/banner/fondo.svg`, el animal en ilustración de cuatro azules (`imagenes/banner/*.webp`; perro y gato salen de `fotos/originales/perro4.jpg` y `gato1.jpg`, conejo y pájaro de las fotos de `animales/`), título y marcas disponibles. Debajo, pestañas por tipo de producto.

`components/banner-listado` usa la misma franja en Ofertas (coral, `banner/*-coral.webp`) y en la búsqueda (cobalto, con buscador), con pestañas para filtrar por animal.

## Servicios
Portada con plano ilustrado (`banner/plano.svg`) y buscador por código postal; barra blanca de filtros que monta sobre el borde de la portada (Todos, Veterinarias, Peluquerías, Guarderías, con su recuento; el filtro activo en tinta). Cada tipo lleva una ficha pequeña de su color, el mismo de los pines (veterinaria rojo, peluquería azul, guardería verde); en móvil la ficha pasa a ser un punto y se ocultan los recuentos. Lista junto al mapa, ordenada por distancia.

## Logo
En `frontend/public/imagenes/logo/`, recortado de la lámina de marca: isotipo y nombre (cabecera),
completo (acceso), completo claro (pie) y favicons sobre fondo oscuro. El lema solo se usa a partir de
unos 56px de alto.

## Avisos y estados
- Los mensajes al usuario salen en avisos emergentes (`services/aviso.service.ts`, MatSnackBar en tinta con el botón en lima), nunca con `alert()`.
- Precios en formato español (`6,99 €`), con el locale `es` registrado en `app.config.ts`.
- Página 404 propia y ficha de «producto no disponible», con salida a la tienda y a ofertas.
- Cesta vacía con acceso a ofertas; resumen con subtotal, cupón (con opción de quitarlo) y total.
- Foco visible al navegar con teclado (contorno cobalto; lima sobre fondos oscuros).

- Carga con esqueletos, error con botón de reintento y «sin resultados» con salida.
- Antes de eliminar algo, `services/confirmar.service.ts` abre un diálogo propio con el foco en «Cancelar».

## Recomendados (`components/escaparate`)
Páginas completas de cinco productos, uno destacado y cuatro en fila, sin ninguno cortado. Botones redondos en cobalto junto al título; en móvil también se desliza con el dedo. Las tres formas de la tarjeta (`tarjeta`, `grande`, `fila`) salen de `card-producto`.

## Pelaje (`components/pelaje`)
Canvas 2D que dibuja al animal con miles de pelos cortos a partir de `imagenes/banner/*.webp`. Se peina con el puntero y, al cambiar de animal, los pelos se reordenan. Solo usa los cuatro azules de la marca. Se dibuja en la portada, dentro de una tarjeta de unos 23rem de alto, y en la página 404.
- 15.000 pelos en escritorio y 8.000 en móvil; se detiene en reposo y fuera de pantalla.
- Con movimiento reducido o sin canvas se ve la ilustración fija.
- `imagenes/arte/*.webp` son retratos con el mismo trazo para estados vacíos.

## Movimiento
- Un momento fuerte por pantalla; el resto, respuestas de 150 a 300 ms con `--ik-ease`.
- Portada: entrada del titular y de la página de recomendados. Catálogo: las tarjetas se recolocan al filtrar (GSAP Flip). Ficha: la foto de la tarjeta pasa a ser la de la ficha (View Transitions). Cesta: el producto vuela a la cesta y hay huellas al completar el pedido. Servicios: el recorrido del plano se dibuja al entrar.
- GSAP se carga en diferido desde `utils/movimiento.ts`; `[ikAparecer]` da entrada a los bloques al bajar.
- Los efectos al pasar el ratón van dentro de `@media (hover: hover)`. Todo se desactiva con `prefers-reduced-motion`.

## Cuenta y administración
Mismos bordes finos, radio de 1rem y titulares que la tienda, sin ilustraciones ni animaciones de entrada.

## Fotos y vídeo
Créditos en `frontend/public/imagenes/CREDITOS.txt`.
