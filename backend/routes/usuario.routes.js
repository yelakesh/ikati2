const express = require('express');
const { requireAdmin, requireAuth, requireUser } = require('../auth');
const router = express.Router();

const usuarioController = require('../controllers/usuario.controller');

router.post('/login', usuarioController.loginController);
router.post('/invitado', usuarioController.invitadoController);
router.post('/obtenerPorUsuario', requireAuth, usuarioController.obtenerPorUsuarioController);
router.post('/registrar', usuarioController.registrarController);
router.post('/eliminarPorUsuario', requireAdmin, usuarioController.eliminarPorUsuarioController);
router.post('/modificarPorUsuario', requireAuth, usuarioController.modificarPorUsuarioController);
router.post("/obtenerTodos", requireAdmin, usuarioController.obtenerTodosController);
router.post('/cambiarPass', requireUser, usuarioController.comprobarPassController);
router.post(
  "/obtenerComprasConProductosPorIdUsuario", requireAuth,
  usuarioController.obtenerComprasConProductosPorIdUsuarioController
);
module.exports = router;