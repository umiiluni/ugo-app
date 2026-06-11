const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');
const { authMiddleware, checkRole } = require('../middlewares/authMiddleware');

// Listar productos de un comercio (público o clientes)
router.get('/comercio/:id_comercio', productoController.getAllByComercio);

// CRUD completo para comercios
router.post('/', authMiddleware, checkRole(['COMERCIO']), productoController.create);
router.put('/:id', authMiddleware, checkRole(['COMERCIO']), productoController.update);
router.delete('/:id', authMiddleware, checkRole(['COMERCIO']), productoController.delete);

module.exports = router;
