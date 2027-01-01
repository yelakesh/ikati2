# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Dueños de mascotas en España (perros, gatos, pájaros, conejos y roedores) que compran comida, accesorios y antiparasitarios online, y buscan servicios cercanos (veterinarios, peluquerías, guarderías). Compran desde móvil y ordenador, a menudo con prisa, y repiten pedidos. Secundario: el personal de la tienda, que gestiona catálogo, marcas, cupones, servicios y usuarios desde un panel de administración. *(Inferido del código; sin confirmar con el usuario.)*

## Product Purpose
Ikati es una tienda online de mascotas: catálogo filtrable por animal y tipo de producto, ofertas con descuento, cupones, carrito, pedidos de prueba sin cobro, historial de pedidos, aviso de reposición de stock, perfil de cliente y un mapa de servicios para mascotas en Madrid. Proyecto de fin de grado del ciclo superior de DAW, ahora en mejora personal. El éxito es una tienda que se vea y se sienta como un producto real y cuidado.

## Positioning
Tienda de mascotas con foco en la experiencia: encontrar el producto adecuado para tu animal rápido, y servicios cercanos en el mismo sitio. *(Inferido; el diferencial real está por confirmar.)*

## Operating Context
- Angular 19 (componentes standalone) con Bootstrap 5, Angular Material, CKEditor, Leaflet; backend Express y PostgreSQL.
- Sin producción: no hay usuarios reales ni datos reales; el contenido de demostración es sintético.
- Imágenes de producto servidas por el backend en `/imagenesProductos` (en las plantillas apuntan a `https://ikati-back.onrender.com`, probablemente inactivo).

## Capabilities and Constraints
- Rutas: inicio con filtros (animal, tipo, ofertas), ficha de producto con variantes, servicios con mapa, registro, login, perfil (datos, dirección, contraseña, pedidos), administración (productos, marcas, animales, tipos, servicios, cupones, usuarios y admins).
- El rediseño no debe cambiar la lógica de los componentes, las rutas, los servicios ni el backend: solo presentación.
- Textos del producto en español.
- Se permite sustituir Bootstrap por estilos propios.

## Brand Commitments
Se mantienen el nombre **Ikati** y el logo actual (`frontend/public/imagenes/logo/ikati-completo.png`). La paleta, la tipografía y el estilo visual están en `DESIGN.md`.

## Evidence on Hand
- 22 productos de ejemplo con imágenes reales en `backend/imagenesProductos/`, marcas con logo en `backend/imagenesMarcas/`, animales (Perros, Gatos, Pájaros, Conejos y Roedores), tipos de producto, servicios con coordenadas en Madrid.
- Ilustraciones propias de los cuatro animales en `frontend/public/imagenes/banner/` y `arte/`, y fotos y vídeo con licencia (`CREDITOS.txt`) y fotos propias en `fotos/`..
- No hay testimonios, cifras de venta ni datos de clientes reales: no inventarlos.

## Product Principles
- Encontrar y comprar en pocos pasos, en móvil y en escritorio.
- El producto y la mascota van delante; la interfaz no compite con las fotos.
- Mismo lenguaje en la tienda, la cuenta y el panel de administración.
- Estados claros: descuento, agotado, avisar stock, carrito vacío y errores con salida.

## Accessibility & Inclusion
Contraste suficiente, foco visible, objetivos táctiles cómodos y respeto a `prefers-reduced-motion`. *(Sin estándar formal confirmado.)*
