const express = require("express");
const { requireAdmin } = require('../auth');
const router = express.Router();
const multer = require("multer");
const path = require("path");
const marcaController = require("../controllers/marca.controller");
// Las imágenes se guardan en Supabase Storage (ver utils/storage.js)
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

router.post("/obtenerPorId", marcaController.obtenerPorIdController);
router.post(
  "/registrar", requireAdmin,
  upload.array("imagenes"),
  marcaController.registrarController
);
router.post("/eliminarPorId", requireAdmin, marcaController.eliminarPorIdController);
router.post("/modificar", requireAdmin, marcaController.modificarController);
router.post("/obtenerTodas", marcaController.obtenerMarcasController);
router.post("/obtenerFiltroPorAnimal", marcaController.obtenerFiltroPorAnimalController);

module.exports = router;