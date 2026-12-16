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
- **Coral**: descuentos y avisos.
- **Tinta**: texto y pie. **Niebla** y **línea**: fondos suaves y bordes.

## Tipografía y tamaños
Bricolage Grotesque para titulares; Plus Jakarta Sans para el resto. Sin mayúsculas en menús ni botones.
Titular de portada 32-48px, sección 22-28px, menú 14px, tarjeta 14px (precio 17px).

## Componentes (`frontend/src/styles/`)
- `custom-bootstrap.scss`: tokens y base. `_tienda.scss`: tienda. `_paneles.scss`: cuenta y admin.
- Botones en pastilla: `ik-btn` (cobalto), `ik-btn-linea`, `ik-btn-lima`.
- Cabecera blanca de 64px; en pantallas de menos de 1100px, menú en cajón.
- Tarjeta de producto: foto cuadrada con borde fino, segunda foto al pasar el ratón, sin sombra en reposo.
- Portada: vídeo en bucle sin sonido, con imagen de respaldo y botón de pausa.

## Franja de animal (`components/banner-animal`)
Franja de borde a borde bajo la cabecera en las páginas de cada animal: fondo cobalto oscuro con `imagenes/banner/fondo.svg`, el animal en ilustración de cuatro azules (`imagenes/banner/*.webp`, sacada de las fotos de `animales/`), título, marcas disponibles y cupón. Debajo, pestañas por tipo de producto.

`components/banner-listado` usa la misma franja en Ofertas (coral, `banner/*-coral.webp`) y en la búsqueda (cobalto, con buscador), con pestañas para filtrar por animal.

## Servicios
Portada con plano ilustrado (`banner/plano.svg`) y buscador por código postal; tres bloques de color que filtran (veterinaria rojo, peluquería azul, guardería verde, los mismos de los pines) y lista junto al mapa, ordenada por distancia.

## Logo
En `frontend/public/imagenes/logo/`, recortado de la lámina de marca: isotipo y nombre (cabecera),
completo (acceso), completo claro (pie) y favicons sobre fondo oscuro. El lema solo se usa a partir de
unos 56px de alto.

## Movimiento
Entrada del titular, carrusel de marcas, cambio de foto y apertura de cajones. Todo se desactiva con
`prefers-reduced-motion`.

## Pendiente (fase 2)
Rediseñar cuenta y administración: hoy heredan color y tipografía, pero conservan su maquetación.

## Fotos y vídeo
Créditos en `frontend/public/imagenes/CREDITOS.txt`.
