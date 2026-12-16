// Los pedidos de la cuenta de invitado son de prueba: pasadas 2 horas, el stock
// que reservaron (cesta) o compraron vuelve a estar disponible.
const db = require("../database");

const USUARIO_INVITADO = "invitado";
const HORAS = 2;

// Cada sentencia marca o borra las filas y suma su stock a la vez, así que
// ejecutarla dos veces (o desde dos procesos) no repone dos veces.
const SQL_COMPRAS = `
  WITH caducadas AS (
    UPDATE compra c SET stock_repuesto = true
    FROM usuarios u
    WHERE c.id_usuario = u.id AND u.usuario = $1
      AND NOT c.stock_repuesto AND c.creada_en < now() - make_interval(hours => $2)
    RETURNING c.id
  ), devueltas AS (
    SELECT cp.id_variante, SUM(cp.cantidad) AS cantidad
    FROM compra_producto cp JOIN caducadas ON caducadas.id = cp.id_compra
    GROUP BY cp.id_variante
  )
  UPDATE variantes v SET stock = v.stock + d.cantidad
  FROM devueltas d WHERE v.id = d.id_variante`;

const SQL_CESTA = `
  WITH borradas AS (
    DELETE FROM carro c USING usuarios u
    WHERE c.id_usuario = u.id AND u.usuario = $1
      AND c.creado_en < now() - make_interval(hours => $2)
    RETURNING c.id_variante, c.cantidad
  )
  UPDATE variantes v SET stock = v.stock + b.cantidad
  FROM borradas b WHERE v.id = b.id_variante`;

async function reponerStockInvitado() {
  await db.query(SQL_COMPRAS, [USUARIO_INVITADO, HORAS]);
  await db.query(SQL_CESTA, [USUARIO_INVITADO, HORAS]);
}

// Se comprueba al arrancar y cada 10 minutos.
function programarReposicion() {
  const ejecutar = () =>
    reponerStockInvitado().catch((err) =>
      console.error("Error al reponer el stock de invitado:", err)
    );
  ejecutar();
  setInterval(ejecutar, 10 * 60 * 1000).unref();
}

module.exports = { USUARIO_INVITADO, reponerStockInvitado, programarReposicion };
