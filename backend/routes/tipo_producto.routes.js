const express = require("express");
const { requireAdmin } = require('../auth');
const router = express.Router();

const tipo_producto = require("../controllers/tipo_producto.controller");

router.post("/obtenerPorId", tipo_producto.obtenerPorIdController);
router.post("/registrar", requireAdmin, tipo_producto.registrarController);
router.post("/eliminarPorId", requireAdmin, tipo_producto.eliminarPorIdController);
router.post("/modificar", requireAdmin, tipo_producto.modificarController);
router.post("/obtenerTodos", tipo_producto.obtenerTodosController);
router.post("/obtenerPorIdAnimal", tipo_producto.obtenerPorIdAnimalController);
router.post("/obtenerFiltroPorIdAnimal", tipo_producto.obtenerFiltroPorIdAnimalController);

module.exports = router;
