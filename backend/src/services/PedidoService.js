const { Pedido, DetallePedido, Comercio, PosicionDelivery, User } = require('../models');
const { fn, col, literal } = require('sequelize');

class PedidoService {
  async createPedido(clienteId, data) {
    const { id_comercio, direccion_entrega, ubicacion_destino, items, total } = data;
    
    const pedido = await Pedido.create({
      id_cliente: clienteId,
      id_comercio,
      direccion_entrega,
      ubicacion_destino,
      total,
      estado: 'pendiente'
    });

    for (const item of items) {
      await DetallePedido.create({
        id_pedido: pedido.id,
        id_producto: item.id_producto,
        cantidad: item.cantidad,
        precio_unitario: item.precio_unitario || 0
      });
    }

    return pedido;
  }

  async getPedidoById(id) {
    return await Pedido.findByPk(id, {
      include: [
        { model: Comercio },
        { model: User, as: 'cliente', attributes: ['nombre', 'telefono'] },
        { model: User, as: 'delivery', attributes: ['nombre', 'telefono'] },
        { model: DetallePedido }
      ]
    });
  }

  async updateStatus(id, estado) {
    const pedido = await Pedido.findByPk(id);
    if (!pedido) throw new Error('Pedido no encontrado');
    pedido.estado = estado;
    await pedido.save();
    return pedido;
  }

  async assignDelivery(id, id_delivery) {
    const pedido = await Pedido.findByPk(id);
    if (!pedido) throw new Error('Pedido no encontrado');
    pedido.id_delivery_asignado = id_delivery;
    pedido.estado = 'confirmado';
    await pedido.save();
    return pedido;
  }

  async getNearestDeliveries(lat, lng) {
    return await PosicionDelivery.findAll({
      attributes: {
        include: [
          [
            fn('ST_DistanceSphere', 
              col('ubicacion'), 
              fn('ST_MakePoint', lng, lat)
            ),
            'distancia'
          ]
        ]
      },
      include: [{ model: User, attributes: ['nombre', 'telefono', 'email'] }],
      order: [[literal('distancia'), 'ASC']],
      limit: 10
    });
  }
}

module.exports = new PedidoService();
