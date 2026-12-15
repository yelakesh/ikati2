const express = require('express');
const { requireUser } = require('../auth');
const router = express.Router();

const carroController = require('../controllers/carro.controller');

router.post('/anadiraCarro', requireUser, carroController.anadiraCarroController);
router.post('/eliminarDeCarro', requireUser, carroController.eliminarDeCarroController);
router.post('/obtenerProductosCarritoPorIdUsuario', requireUser, carroController.obtenerProductosCarritoPorIdUsuarioController);
router.post("/completarCompra", requireUser, carroController.completarCompraController);


module.exports = router;