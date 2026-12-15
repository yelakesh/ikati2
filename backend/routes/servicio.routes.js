const express = require('express');
const { requireAdmin } = require('../auth');
const router = express.Router();

const servicioController = require('../controllers/servicio.controller');

router.post('/nuevoServicio', requireAdmin, servicioController.nuevoServicioController);
router.post('/modificarPorNombre', requireAdmin, servicioController.modificarPorNombreController);
router.post('/obtenerPorNombre', requireAdmin, servicioController.obtenerPorNombreController);
router.post('/eliminarPorNombre', requireAdmin, servicioController.eliminarPorNombreController);
router.post('/obtenerTodos', servicioController.obtenerTodosController);



module.exports = router;