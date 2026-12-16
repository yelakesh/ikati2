import * as L from 'leaflet';

export const TIPOS_SERVICIO = [
  { id: 1, nombre: 'Veterinaria', plural: 'Veterinarias', icono: 'bi-heart-pulse-fill', texto: 'Consultas, vacunas y urgencias' },
  { id: 2, nombre: 'Peluquería', plural: 'Peluquerías', icono: 'bi-scissors', texto: 'Baño, corte y cuidado del pelo' },
  { id: 3, nombre: 'Guardería', plural: 'Guarderías', icono: 'bi-house-heart-fill', texto: 'Estancias cuando no estás en casa' },
];

export const ICONOS_SERVICIO: Record<number, L.DivIcon> = Object.fromEntries(
  TIPOS_SERVICIO.map((t) => [
    t.id,
    L.divIcon({
      className: 'ik-pin-caja',
      html: `<span class="ik-pin ik-tipo-${t.id}"><i class="bi ${t.icono}"></i></span>`,
      iconSize: [34, 42],
      iconAnchor: [17, 42],
      popupAnchor: [0, -38],
    }),
  ])
);
