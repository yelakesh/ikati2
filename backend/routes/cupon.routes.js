const express = require('express');
const { requireAdmin, requireAuth } = require('../auth');
const router = express.Router();

const cuponesController = require('../controllers/cupones.controller');

router.post('/nuevoCupon', requireAdmin, cuponesController.nuevoCuponController);
router.post('/modificarPorCodigo', requireAdmin, cuponesController.modificarPorCodigoController);
router.post('/obtenerPorCodigo', requireAdmin, cuponesController.obtenerPorCodigoController);
router.post("/obtenerTodos", requireAdmin, cuponesController.obtenerTodosController);
router.post('/eliminarPorCodigo', requireAdmin, cuponesController.eliminarPorCodigoController);
router.post('/aplicarCupon', requireAuth, cuponesController.aplicarCuponController);

module.exports = router;