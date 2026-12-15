const express = require("express");
const { requireAdmin } = require('../auth');
const router = express.Router();

const tipo_variante = require("../controllers/tipo_variante.controller");

router.post("/obtenerPorId", tipo_variante.obtenerPorIdController);
router.post("/registrar", requireAdmin, tipo_variante.registrarController);
router.post("/eliminarPorId", requireAdmin, tipo_variante.eliminarPorIdController);
router.post("/modificar", requireAdmin, tipo_variante.modificarController);
router.post("/obtenerTodos", tipo_variante.obtenerTodosController);

module.exports = router;
