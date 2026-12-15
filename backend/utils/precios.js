// Cálculo del importe de una compra en el servidor.
// Replica la lógica que muestra el frontend (carrito y ficha de producto) para que
// el importe guardado sea el mismo que ve el usuario, pero usando solo datos de la base de datos.
// Los importes se trabajan en céntimos (enteros) para evitar errores de coma flotante al sumar.

const MINIMO_CUPON_FIJO_CENTIMOS = 5000; // el frontend exige 50 € de compra para cupones fijos

function aCentimos(euros) {
  return Math.round(parseFloat(euros) * 100);
}

// Precio unitario con el descuento del producto (productos.descuento, en %).
// Misma fórmula que card-productocesta.asignarPrecio().
function precioUnitarioEuros(precio, descuentoPorcentaje) {
  const p = parseFloat(precio);
  const d = parseFloat(descuentoPorcentaje) || 0;
  if (d === 0) return p;
  const resultado = p - p * (d / 100);
  return Math.floor(resultado * 100) / 100;
}

// lineas: [{ precio, descuento, cantidad }] tal como salen de la base de datos.
function subtotalCentimos(lineas) {
  return lineas.reduce(
    (total, l) => total + aCentimos(precioUnitarioEuros(l.precio, l.descuento)) * parseInt(l.cantidad, 10),
    0
  );
}

// Devuelve el importe en céntimos tras el cupón, o null si el cupón no es aplicable.
// hoy: fecha local 'YYYY-MM-DD'. Los cupones caducan después de su fecha (ese día sigue vigente).
function importeConCupon(subtotal, cupon, hoy) {
  if (!cupon) return null;
  if (Number(cupon.activo) !== 1) return null;
  if (!cupon.fecha_expiracion || String(cupon.fecha_expiracion) < hoy) return null;

  const d = parseFloat(cupon.descuento);
  if (!(d > 0)) return null;

  if (cupon.tipo_descuento === 'porcentaje') {
    return Math.floor(subtotal - subtotal * (d / 100));
  }
  if (cupon.tipo_descuento === 'fijo') {
    if (subtotal < MINIMO_CUPON_FIJO_CENTIMOS) return null;
    return Math.max(0, subtotal - aCentimos(d));
  }
  return null;
}

function fechaHoyLocal(fecha = new Date()) {
  const y = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, '0');
  const d = String(fecha.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

module.exports = {
  precioUnitarioEuros,
  subtotalCentimos,
  importeConCupon,
  fechaHoyLocal,
};
