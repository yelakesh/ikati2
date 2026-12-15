// Sube a Supabase Storage las imágenes antiguas guardadas en disco y actualiza la base de datos.
// Uso (desde backend/):  node scripts/migrar-imagenes-storage.js [--dry-run]
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const db = require("../database");
const { subirImagen } = require("../utils/storage");

const dryRun = process.argv.includes("--dry-run");
const TIPOS = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".gif": "image/gif" };

async function migrar(tabla, columna, clave, carpetaDisco, carpetaStorage) {
  const { rows } = await db.query(
    `SELECT ${clave} AS id, ${columna} AS nombre FROM ${tabla} WHERE ${columna} IS NOT NULL AND ${columna} <> '' AND ${columna} NOT LIKE 'http%'`
  );
  console.log(`${tabla}: ${rows.length} imágenes por migrar`);
  for (const fila of rows) {
    const ruta = path.join(__dirname, "..", carpetaDisco, fila.nombre);
    if (!fs.existsSync(ruta)) {
      console.warn(`  falta el archivo ${ruta}, se omite`);
      continue;
    }
    const ext = path.extname(fila.nombre).toLowerCase();
    const file = { buffer: fs.readFileSync(ruta), mimetype: TIPOS[ext] };
    if (!file.mimetype) {
      console.warn(`  formato no soportado: ${fila.nombre}`);
      continue;
    }
    if (dryRun) {
      console.log(`  (simulación) ${fila.nombre}`);
      continue;
    }
    const url = await subirImagen(file, carpetaStorage);
    await db.query(`UPDATE ${tabla} SET ${columna} = $1 WHERE ${clave} = $2`, [url, fila.id]);
    console.log(`  ${fila.nombre} -> ${url}`);
  }
}

(async () => {
  try {
    await migrar("imagenes", "nombre", "id", "imagenesProductos", "productos");
    await migrar("marcas", "imagen", "id_marca", "imagenesMarcas", "marcas");
  } catch (err) {
    console.error("Error en la migración:", err);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
})();
