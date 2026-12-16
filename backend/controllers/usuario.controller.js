const UsuarioModel = require('../models/usuario.model');
const CarroModel = require("../models/carro.model");
const { USUARIO_INVITADO, reponerStockInvitado } = require("../models/reposicion.model");
const ProductoModel = require('../models/producto.model');
const ProductoController  = require('./productos.controller')
const { campoDuplicado } = require('../errores');
const { signToken, textoNoVacio } = require('../auth')


async function loginController(req, res) {
  const objUsuario = req.body
  try {

    const resultado = await UsuarioModel.login(objUsuario.usuario, objUsuario.contrasena);

    if (resultado.length === 0) {
      return res.json({ ok: false, mensaje: 'Usuario o contraseña incorrectos', usuario: {} });
    }

    const { id, usuario, nombre } = resultado[0];
    const token = signToken({ id, usuario, rol: 'user' });
    res.json({ ok: true, mensaje: 'Login correcto', usuario: { usuario, nombre, rol: 'user' }, token });
  } catch (err) {
    console.error('Error en login:', err);
    res.status(500).json({ ok: false, mensaje: 'Error del servidor', usuario: {} });
  }
}

// Cuenta compartida de demostración: se entra sin contraseña y no se puede editar.

async function invitadoController(req, res) {
  try {
    const invitado = await UsuarioModel.obtenerSesion(USUARIO_INVITADO);
    if (!invitado) {
      return res.status(404).json({ ok: false, mensaje: 'El modo invitado no está disponible', usuario: {} });
    }
    await reponerStockInvitado();
    await CarroModel.vaciarCarroDevolviendoStock(invitado.id);
    const { id, usuario, nombre } = invitado;
    const token = signToken({ id, usuario, rol: 'user' });
    res.json({ ok: true, mensaje: 'Sesión de invitado', usuario: { usuario, nombre, rol: 'user' }, token });
  } catch (err) {
    console.error('Error en el acceso de invitado:', err);
    res.status(500).json({ ok: false, mensaje: 'Error del servidor', usuario: {} });
  }
}

const esInvitado = (req) => req.auth.rol === 'user' && req.auth.usuario === USUARIO_INVITADO;
const SIN_CAMBIOS_INVITADO = { ok: false, mensaje: 'En modo invitado no se guardan cambios', usuario: {} };

async function comprobarPassController(req, res) {
  if (esInvitado(req)) return res.status(403).json(SIN_CAMBIOS_INVITADO);
  const objUsuario = { ...req.body, usuario: req.auth.usuario };
  if (!textoNoVacio(objUsuario.nueva)) {
    return res.status(400).json({ ok: false, mensaje: 'La nueva contraseña no puede estar vacía', usuario: {} });
  }
  try {

    const resultado = await UsuarioModel.comprobarPass(objUsuario.usuario, objUsuario.antigua);

    if (resultado.length === 0) {
      return res.status(401).json({ ok: false, mensaje: 'Usuario o contraseña incorrectos', usuario: {} });
    }

    

    
   
    const actualizado = await UsuarioModel.cambiarPass(objUsuario.usuario,objUsuario.nueva)


    if(!actualizado){
        return res.status(401).json({ ok: false, mensaje: 'No se pudo actualizar la contraseña', usuario: {} });
    }

    res.json({ ok: true, mensaje: "Contraseña cambiada con éxito", usuario: resultado[0] })
  } catch (err) {
    console.error('Error en la busqueda del admin:', err);
    res.status(500).json({ ok: false, mensaje: 'Error del servidor', usuario: {} });
  }
}

async function obtenerPorUsuarioController(req, res) {
  // Un usuario solo ve sus datos; el admin puede consultar cualquiera.
  const objUsuario = { usuario: req.auth.rol === 'admin' ? req.body.usuario : req.auth.usuario };
  try {

    const resultado = await UsuarioModel.obtenerPorUsuario(objUsuario.usuario);

    if (resultado.length === 0) {
      return res.status(401).json({ ok: false, mensaje: 'Usuario no encontrado', usuario: {} });
    }

    res.json({ ok: true, mensaje: "Usuario encontrado", usuario: resultado[0] });
  } catch (err) {
    console.error('Error en la busqueda del usuario:', err);
    res.status(500).json({ ok: false, mensaje: 'Error del servidor', usuario: {} });
  }
}
async function obtenerTodosController(req, res) {
  try {
    const resultado = await UsuarioModel.obtenerTodos();

    if (resultado.length === 0) {
      return res
        .status(401)
        .json({ ok: false, mensaje: "Usuarios no encontrados", usuarios: {} });
    }

    res.json({
      ok: true,
      mensaje: "Usuarios encontrados",
      usuarios: resultado,
    });
  } catch (err) {
    console.error("Error en la busqueda del usuarios:", err);
    res
      .status(500)
      .json({ ok: false, mensaje: "Error del servidor", usuario: {} });
  }
}

async function registrarController(req, res) {
  const objUsuario = req.body;
  if (!textoNoVacio(objUsuario.usuario) || !textoNoVacio(objUsuario.contrasena)) {
    return res.status(400).json({ ok: false, mensaje: "Usuario y contraseña son obligatorios", usuario: {} });
  }
  try {
    await UsuarioModel.registrar(objUsuario);

    res.json({
      ok: true,
      mensaje: "Se ha realizado el registro con éxito",
      usuario: {},
    });
  } catch (err) {
    const dup = campoDuplicado(err);
    if (dup) {
      if (dup.includes("email")) {
        return res
          .status(409)
          .json({ ok: false, mensaje: "Email ya registrado", usuario: {} });
      }
      if (dup.includes("usuario")) {
        return res
          .status(409)
          .json({ ok: false, mensaje: "Usuario ya registrado", usuario: {} });
      }
      if (dup.includes("telefono")) {
        return res
          .status(409)
          .json({ ok: false, mensaje: "Teléfono ya registrado", usuario: {} });
      }
    }
    console.error("Error en el registro del usuario:", err);
    res
      .status(500)
      .json({ ok: false, mensaje: "Error del servidor", usuario: {} });
  }
}

async function eliminarPorUsuarioController(req, res) {
  const objUsuario = req.body;
  try {
    const resultado = await UsuarioModel.eliminarPorUsuario(objUsuario.usuario);
    if (resultado.length === 0) {
      return res
        .status(404)
        .json({ ok: true, mensaje: "Usuario no encontrado", usuario: {} });
    }

    res.json({
      ok: true,
      mensaje: "El usuario se ha eliminado con éxito",
      usuario: {},
    });
  } catch (err) {
    console.error("Error al eliminar el usuario:", err);
    res
      .status(500)
      .json({ ok: false, mensaje: "Error en el servidor", usuario: {} });
  }
}

async function modificarPorUsuarioController(req, res) {
  if (esInvitado(req)) return res.status(403).json(SIN_CAMBIOS_INVITADO);
  // Un usuario solo se modifica a sí mismo y cambia la contraseña con /cambiarPass.
  const objUsuario =
    req.auth.rol === 'admin'
      ? req.body
      : { ...req.body, usuario: req.auth.usuario, contrasena: null };
  try {
    const resultado = await UsuarioModel.modificarPorUsuario(objUsuario);
    if (resultado.length === 0) {
      return res
        .status(404)
        .json({ ok: false, mensaje: "Usuario no encontrado", usuario: {} });
    }
    res.json({
      ok: true,
      mensaje: "Se ha realizado la modificación con éxito",
      usuario: {},
    });
  } catch (err) {
    const dup = campoDuplicado(err);
    if (dup && dup.includes("email")) {
      return res
        .status(409)
        .json({ ok: false, mensaje: "Email ya registrado", usuario: {} });
    }
    if (dup && dup.includes("telefono")) {
      return res
        .status(409)
        .json({ ok: false, mensaje: "Teléfono ya registrado", usuario: {} });
    }
    console.error("Error en la modificación del usuario:", err);
    res
      .status(500)
      .json({ ok: false, mensaje: "Error del servidor", usuario: {} });
  }
}

async function obtenerComprasConProductosPorIdUsuarioController(req, res) {
  const id_usuario = req.auth.rol === 'admin' ? req.body.idUsuario : req.auth.id;
  const resultado = [];

  try {
    const compras = await UsuarioModel.obtenerComprasPorIdUsuario(id_usuario);
    
    for (let i = 0; i < compras.length; i++) {
      const compra = compras[i];
      const variantesRaw = await UsuarioModel.obtenerVariantesPorIdCompra(
        compra.id
      );

      const variantes = await Promise.all(
        variantesRaw.map(async (v) => {
          const variante = (
            await ProductoModel.obtenerVariantePorIdVariante(v.id_variante)
          )[0];
          return {
            id: variante.id,
            id_producto: variante.id_producto,
            precio: variante.precio,
            stock: variante.stock,
            id_variacion: variante.id_variacion,
            valor_variacion: variante.valor_variacion,
            cantidad: v.cantidad,
          };
        })
      );

      const productos = [];

      for (let variante of variantes) {
        const existente = productos.find(
          (p) => p.producto.producto.id_producto === variante.id_producto
        );
        if (existente) {
          existente.variantes.push(variante);
        } else {
          let producto = (
            await ProductoModel.obtenerProductoPorId(variante.id_producto)
          )[0];
          producto = (await ProductoController.obtenerDatosProducto(producto))
            .datos;

          productos.push({
            producto: producto,
            variantes: [variante],
          });
        }
      }

      const compraConProductos = {
        ...compra,
        productos: productos,
      };

      resultado.push({
        compra: compraConProductos,
      });
    }

    res.json({
      ok: true,
      mensaje: "Compras con productos obtenidas correctamente",
      resultado: resultado,
    });
  } catch (error) {
    console.error("Error al obtener las compras con productos:", error);
    res.status(500).json({
      ok: false,
      mensaje: "Error del servidor",
      resultado: [],
    });
  }
}

module.exports = {
  invitadoController,
  loginController,
  obtenerPorUsuarioController,
  registrarController,
  eliminarPorUsuarioController,
  modificarPorUsuarioController,
  obtenerTodosController,
  comprobarPassController,
  obtenerComprasConProductosPorIdUsuarioController,
};