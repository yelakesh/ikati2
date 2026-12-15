const express = require('express');
const { requireAdmin } = require('../auth');
const router = express.Router();

const adminController = require('../controllers/admin.controller');
router.post('/crearAdmin', requireAdmin, adminController.crearAdminController);
router.post('/cambiarPass', requireAdmin, adminController.comprobarPassController);
router.post('/eliminarAdmin', requireAdmin, adminController.eliminarAdminController);
router.post('/login', adminController.loginController);



module.exports = router;