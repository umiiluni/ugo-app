const PedidoService = require('../services/PedidoService');
const NotificationService = require('../services/NotificationService');
const { Comercio, User, DetallePedido, Producto, Pedido } = require('../models');

const pedidoController = {
  create: async (req, res) => {
    try {
      const pedido = await PedidoService.createPedido(req.user.id, req.body);
      const notificationService = new NotificationService(req.app.get('io'));
      
      const comercio = await Comercio.findByPk(req.body.id_comercio);
      if (comercio) {
        notificationService.notifyComercio(comercio.id_usuario, 'nuevo-pedido', pedido);
      }

      res.status(201).json(pedido);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  getByCliente: async (req, res) => {
    try {
      const pedidos = await Pedido.findAll({
        where: { id_cliente: req.user.id },
        include: [
          { model: Comercio, attributes: ['nombre', 'direccion'] },
          { model: User, as: 'delivery', attributes: ['nombre', 'telefono'] }
        ],
        order: [['createdAt', 'DESC']]
      });
      res.json(pedidos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getByComercio: async (req, res) => {
    try {
      const comercio = await Comercio.findOne({ where: { id_usuario: req.user.id } });
      if (!comercio) return res.status(404).json({ error: 'Comercio no encontrado' });

      const pedidos = await Pedido.findAll({
        where: { id_comercio: comercio.id },
        include: [
          { model: User, as: 'cliente', attributes: ['nombre', 'telefono'] },
          { model: User, as: 'delivery', attributes: ['nombre', 'telefono'] },
          { model: DetallePedido, include: [Producto] }
        ],
        order: [['createdAt', 'DESC']]
      });
      res.json(pedidos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getByDelivery: async (req, res) => {
    try {
      const pedidos = await Pedido.findAll({
        where: { id_delivery_asignado: req.user.id },
        include: [
          { model: Comercio },
          { model: User, as: 'cliente', attributes: ['nombre', 'telefono'] }
        ],
        order: [['createdAt', 'DESC']]
      });
      res.json(pedidos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getNearestDeliveries: async (req, res) => {
    try {
      const { lat, lng } = req.query;
      const nearest = await PedidoService.getNearestDeliveries(lat, lng);
      res.json(nearest);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getNearestDeliveryToComercio: async (req, res) => {
    try {
      const { idComercio } = req.params;
      const comercio = await Comercio.findByPk(idComercio);
      if (!comercio) return res.status(404).json({ error: 'Comercio no encontrado' });

      const lng = comercio.ubicacion_geografica.coordinates[0];
      const lat = comercio.ubicacion_geografica.coordinates[1];
      const nearest = await PedidoService.getNearestDeliveries(lat, lng);
      res.json(nearest[0] || null);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  assignDelivery: async (req, res) => {
    try {
      const { id } = req.params;
      const { id_delivery } = req.body;
      const pedido = await PedidoService.assignDelivery(id, id_delivery);
      
      const notificationService = new NotificationService(req.app.get('io'));
      notificationService.notifyDelivery(id_delivery, 'pedido-asignado', pedido);

      res.json(pedido);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  updateStatus: async (req, res) => {
    try {
      const { id } = req.params;
      const { estado } = req.body;
      const pedido = await PedidoService.updateStatus(id, estado);
      
      const notificationService = new NotificationService(req.app.get('io'));
      const comercio = await Comercio.findByPk(pedido.id_comercio);
      
      const involucrados = [pedido.id_cliente];
      if (comercio) involucrados.push(comercio.id_usuario);
      
      notificationService.notifyStatusUpdate(involucrados, { pedidoId: id, status: estado });

      res.json(pedido);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  getById: async (req, res) => {
    try {
      const pedido = await PedidoService.getPedidoById(req.params.id);
      if (!pedido) return res.status(404).json({ error: 'Pedido no encontrado' });
      res.json(pedido);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = pedidoController;
