// Convierte a bcrypt las contraseñas que sigan en texto plano.
// Se puede ejecutar varias veces: salta las ya hasheadas y las vacías.
// Uso (desde backend/): node scripts/hash-passwords.js
require('dotenv').config();
const db = require('../database');
const { hashPassword } = require('../auth');

const ES_HASH = /^\$2[aby]\$\d{2}\$.{53}$/;

async function migrar(tabla) {
  const { rows } = await db.query(`SELECT id, contrasena FROM ${tabla}`);
  let hasheadas = 0;
  let vacias = 0;

  for (const { id, contrasena } of rows) {
    if (!contrasena) {
      vacias++;
    } else if (!ES_HASH.test(contrasena)) {
      await db.query(`UPDATE ${tabla} SET contrasena=$1 WHERE id=$2`, [await hashPassword(contrasena), id]);
      hasheadas++;
    }
  }
  console.log(`${tabla}: ${hasheadas} hasheadas, ${vacias} vacías (no podrán iniciar sesión)`);
}

async function main() {
  await migrar('usuarios');
  await migrar('administradores');
  await db.end();
}

main().catch((err) => {
  console.error('Error al migrar contraseñas:', err);
  process.exit(1);
});
