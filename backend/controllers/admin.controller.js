const adminModel = require('../models/admin.model');
const { signToken, textoNoVacio } = require('../auth');
const { campoDuplicado } = require('../errores');



async function loginController(req, res) {
  const objAdmin = req.body
  try {

    const resultado = await adminModel.loginAdmin(objAdmin.usuario, objAdmin.contrasena);

    if (resultado.length === 0) {
      return res.json({ ok: false, mensaje: 'Usuario o contraseña incorrectos', usuario: {} });
    }

    const { id, usuario } = resultado[0];
    const token = signToken({ id, usuario, rol: 'admin' });
    res.json({ ok: true, mensaje: 'Login correcto', usuario: { usuario, rol: 'admin' }, token });
  } catch (err) {
    console.error('Error en login:', err);
    res.status(500).json({ ok: false, mensaje: 'Error del servidor', usuario: {} });
  }
}

async function comprobarPassController(req, res) {
  const objAdmin = req.body;
  if (!textoNoVacio(objAdmin.nueva)) {
    return res.status(400).json({ ok: false, mensaje: 'La nueva contraseña no puede estar vacía', admin: {} });
  }
  try {

    const resultado = await adminModel.comprobarPass(objAdmin.usuario, objAdmin.antigua);

    if (resultado.length === 0) {
      return res.status(401).json({ ok: false, mensaje: 'Usuario o contraseña incorrectos', admin: {} });
    }

    

    
   
    const actualizado = await adminModel.cambiarPass(objAdmin.usuario,objAdmin.nueva)


    if(!actualizado){
        return res.status(401).json({ ok: false, mensaje: 'No se pudo actualizar la contraseña', admin: {} });
    }

    res.json({ ok: true, mensaje: "Contraseña cambiada con éxito", admin: resultado[0] })
  } catch (err) {
    console.error('Error en la busqueda del admin:', err);
    res.status(500).json({ ok: false, mensaje: 'Error del servidor', admin: {} });
  }
}

async function crearAdminController(req, res) {
  const objAdmin = req.body;
  if (!textoNoVacio(objAdmin.usuario) || !textoNoVacio(objAdmin.contrasena)) {
    return res.status(400).json({ ok: false, mensaje: 'Usuario y contraseña son obligatorios', admin: {} });
  }
  try {
    await adminModel.crearAdmin(objAdmin);

    res.json({ ok: true, mensaje: 'Se ha realizado el registro con éxito', admin: {} });

  } catch (err) {
    const dup = campoDuplicado(err);
    if (dup && dup.includes('usuario')) {
      return res.status(409).json({ ok: false, mensaje: 'Admin ya registrado', admin: {} });
    }
    console.error('Error en el registro del admin:', err);
    res.status(500).json({ ok: false, mensaje: 'Error del servidor', admin: {} });
  }

}

async function eliminarAdminController(req, res) {
  const objAdmin = req.body
  try {
    const resultado = await adminModel.eliminarAdmin(objAdmin.usuario);
    if (resultado.length === 0) {
      return res.status(404).json({ ok: true, mensaje: 'Admin no encontrado', admin: {} })
    }

    res.json({ ok: true, mensaje: 'El admin se ha eliminado con éxito', admin: {} })

  } catch (err) {
    console.error('Error al eliminar el admin:', err)
    res.status(500).json({ ok: false, mensaje: 'Error en el servidor', admin: {} })
  }
}



module.exports = { loginController, comprobarPassController, crearAdminController, eliminarAdminController};