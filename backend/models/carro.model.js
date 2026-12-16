const db = require('../database');

async function anadiraCarro({ id_usuario, id_variante, cantidad }) {
  // Para PostgreSQL se usa ON CONFLICT en vez de ON DUPLICATE KEY UPDATE
  const sql = `
    INSERT INTO carro (id_usuario, id_variante, cantidad)
    VALUES ($1, $2, $3)
    ON CONFLICT (id_usuario, id_variante)
    DO UPDATE SET cantidad = carro.cantidad + EXCLUDED.cantidad
    RETURNING *;
  `;
  const resultados = await db.query(sql, [id_usuario, id_variante, cantidad]);
  return resultados.rows;
}

async function eliminarDeCarroPorIdVariante(id_usuario, id_variante) {
  const sql = 'DELETE FROM carro WHERE id_usuario=$1 AND id_variante=$2 RETURNING *';
  const resultados = await db.query(sql, [id_usuario, id_variante]);
  return resultados.rows;
}

// Vacía la cesta y devuelve al stock lo que tenía reservado.
async function vaciarCarroDevolviendoStock(id_usuario) {
  const sql = `
    WITH borradas AS (
      DELETE FROM carro WHERE id_usuario = $1 RETURNING id_variante, cantidad
    )
    UPDATE variantes v SET stock = v.stock + b.cantidad
    FROM borradas b WHERE v.id = b.id_variante
  `;
  await db.query(sql, [id_usuario]);
}

async function restarStockVariante(objVariante) {
  const sql = `UPDATE variantes SET stock = stock - $1 WHERE id = $2 RETURNING *`;
  const resultados = await db.query(sql, [
    objVariante.cantidad,
    objVariante.id_variante,
  ]);
  return resultados.rows;
}

async function sumarStockVariante(objVariante) {
  const sql = `UPDATE variantes SET stock = stock + $1 WHERE id = $2 RETURNING *`;
  const resultados = await db.query(sql, [
    objVariante.cantidad,
    objVariante.id,
  ]);
  return resultados.rows;
}

async function obtenerVariantesCarritoPorIdUsuario(id_usuario) {
  const sql = `SELECT * FROM carro WHERE id_usuario=$1`;
  const resultados = await db.query(sql, [id_usuario]);
  return resultados.rows;
}

async function insertarCompra(objCompra) {
  const sql = `
    INSERT INTO compra (id_usuario, fecha, id_cupon, importe)
    VALUES ($1, $2, $3, $4)
    RETURNING id;
  `;
  const resultados = await db.query(sql, [
    objCompra.idUsuario,
    new Date(),
    objCompra.idCupon,
    objCompra.importe,
  ]);
  return resultados.rows[0].id; // ya no es insertId
}

async function insertarCompra_producto(idCompra, variante) {
  const sql = `
    INSERT INTO compra_producto (id_compra, id_variante, cantidad, descuento, precio)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *;
  `;
  const resultados = await db.query(sql, [
    idCompra,
    variante.id,
    variante.cantidad,
    0,
    variante.precio,
  ]);
  return resultados.rows[0];
}

async function eliminarDeCarroPorIdUsuario(idUsuario) {
  const sql = `DELETE FROM carro WHERE id_usuario=$1 RETURNING *`;
  const resultado = await db.query(sql, [idUsuario]);
  return resultado.rows;
}

// Líneas del carrito con el precio y el descuento reales de la base de datos.
async function obtenerLineasCompra(id_usuario) {
  const sql = `
    SELECT c.id_variante, c.cantidad, v.precio, p.descuento
    FROM carro c
    JOIN variantes v ON v.id = c.id_variante
    JOIN productos p ON p.id_producto = v.id_producto
    WHERE c.id_usuario = $1`;
  const resultados = await db.query(sql, [id_usuario]);
  return resultados.rows;
}

// Guarda la compra, sus líneas y vacía el carrito en una sola transacción.
async function guardarCompra({ id_usuario, id_cupon, importe, lineas }) {
  const client = await db.connect();
  try {
    await client.query('BEGIN');

    const cabecera = await client.query(
      `INSERT INTO compra (id_usuario, fecha, id_cupon, importe)
       VALUES ($1, $2, $3, $4) RETURNING id`,
      [id_usuario, new Date(), id_cupon, importe]
    );
    const idCompra = cabecera.rows[0].id;

    for (const l of lineas) {
      await client.query(
        `INSERT INTO compra_producto (id_compra, id_variante, cantidad, descuento, precio)
         VALUES ($1, $2, $3, $4, $5)`,
        [idCompra, l.id_variante, l.cantidad, 0, l.precio]
      );
    }

    await client.query('DELETE FROM carro WHERE id_usuario = $1', [id_usuario]);
    await client.query('COMMIT');
    return idCompra;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

module.exports = {
  vaciarCarroDevolviendoStock,
  obtenerLineasCompra,
  guardarCompra,
  anadiraCarro,
  obtenerVariantesCarritoPorIdUsuario,
  restarStockVariante,
  sumarStockVariante,
  eliminarDeCarroPorIdVariante,
  insertarCompra,
  insertarCompra_producto,
  eliminarDeCarroPorIdUsuario,
};
