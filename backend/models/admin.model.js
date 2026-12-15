const db = require('../database');
const { hashPassword, verifyPassword } = require('../auth');

async function loginAdmin(usuario, contrasena) {
  const sql = 'SELECT id, usuario, contrasena FROM administradores WHERE usuario=$1';
  const [fila] = (await db.query(sql, [usuario])).rows;
  if (!fila || !(await verifyPassword(contrasena, fila.contrasena))) return [];
  return [{ id: fila.id, usuario: fila.usuario }];
}

  async function comprobarPass(usuario, antigua) {
    return loginAdmin(usuario, antigua);
  }

  async function eliminarAdmin(usuario) {
    const sql = 'DELETE FROM administradores WHERE usuario=$1';
    const resultados = await db.query(sql, [usuario]);
    return resultados.rows;
  }

  async function cambiarPass(usuario,nueva) {
    const sql = 'UPDATE administradores set contrasena=$1 WHERE usuario=$2';
    const resultados = await db.query(sql, [await hashPassword(nueva), usuario]);
    return resultados.rows;
  }

  async function crearAdmin({usuario, contrasena}) {
    const sql = `INSERT INTO administradores 
      (usuario, contrasena) 
      VALUES ($1, $2)`;
      const resultados = await db.query(sql, [usuario, await hashPassword(contrasena)]);
      return resultados.rows;
  }


module.exports = {
  loginAdmin,
  comprobarPass,
  eliminarAdmin,
  cambiarPass,
  crearAdmin,
};