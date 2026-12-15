const express = require("express");
const { requireAdmin } = require('../auth');
const router = express.Router();

const tipo_filtro = require("../controllers/tipo_filtro.controller");

router.post("/obtenerPorId", tipo_filtro.obtenerPorIdController);
router.post("/registrar", requireAdmin, tipo_filtro.registrarController);
router.post("/eliminarPorId", requireAdmin, tipo_filtro.eliminarPorIdController);
router.post("/modificar", requireAdmin, tipo_filtro.modificarController);
router.post("/obtenerTodos", tipo_filtro.obtenerTodosController);

module.exports = router;
