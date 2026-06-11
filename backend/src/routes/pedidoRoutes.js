const express = require('express');
const router = express.Router();
const pedidoController = require('../controllers/pedidoController');
const { authMiddleware, checkRole } = require('../middlewares/authMiddleware');

// Crear pedido (solo clientes)
router.post('/', authMiddleware, checkRole(['CLIENTE']), pedidoController.create);

// Listados por rol
router.get('/cliente', authMiddleware, checkRole(['CLIENTE']), pedidoController.getByCliente);
router.get('/comercio', authMiddleware, checkRole(['COMERCIO']), pedidoController.getByComercio);
router.get('/delivery', authMiddleware, checkRole(['DELIVERY']), pedidoController.getByDelivery);

// Gestión de pedidos (detalles y estados)
router.get('/:id', authMiddleware, pedidoController.getById);
router.patch('/:id/status', authMiddleware, pedidoController.updateStatus);
router.post('/assign', authMiddleware, checkRole(['COMERCIO']), pedidoController.assignDelivery); // Mantenemos este por compatibilidad
router.put('/:id/asignar', authMiddleware, checkRole(['COMERCIO']), pedidoController.assignDelivery); // El solicitado por el usuario

// Geolocalización y Deliveries
router.get('/nearest', authMiddleware, checkRole(['COMERCIO']), pedidoController.getNearestDeliveries);
router.get('/delivery-mas-cercano/:idComercio', authMiddleware, pedidoController.getNearestDeliveryToComercio);

module.exports = router;
