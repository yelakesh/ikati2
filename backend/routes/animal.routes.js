const express = require("express");
const { requireAdmin } = require('../auth');
const router = express.Router();

const animalController = require("../controllers/animal.controller");

router.post("/obtenerPorId", animalController.obtenerPorIdController);
router.post("/registrar", requireAdmin, animalController.registrarController);
router.post("/eliminarPorId", requireAdmin, animalController.eliminarPorIdController);
router.post("/modificarAnimal", requireAdmin, animalController.modificarAnimalController);
router.post("/obtenerAnimales", animalController.obtenerAnimalesController);

module.exports = router;
