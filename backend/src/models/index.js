const User = require('./User');
const Comercio = require('./Comercio');
const Producto = require('./Producto');
const Pedido = require('./Pedido');
const DetallePedido = require('./DetallePedido');
const PosicionDelivery = require('./PosicionDelivery');

// User - Comercio
User.hasOne(Comercio, { foreignKey: 'id_usuario' });
Comercio.belongsTo(User, { foreignKey: 'id_usuario' });

// Comercio - Producto
Comercio.hasMany(Producto, { foreignKey: 'id_comercio' });
Producto.belongsTo(Comercio, { foreignKey: 'id_comercio' });

// Pedido associations
User.hasMany(Pedido, { as: 'pedidos_cliente', foreignKey: 'id_cliente' });
Pedido.belongsTo(User, { as: 'cliente', foreignKey: 'id_cliente' });

Comercio.hasMany(Pedido, { foreignKey: 'id_comercio' });
Pedido.belongsTo(Comercio, { foreignKey: 'id_comercio' });

User.hasMany(Pedido, { as: 'pedidos_delivery', foreignKey: 'id_delivery_asignado' });
Pedido.belongsTo(User, { as: 'delivery', foreignKey: 'id_delivery_asignado' });

// Pedido - DetallePedido
Pedido.hasMany(DetallePedido, { foreignKey: 'id_pedido' });
DetallePedido.belongsTo(Pedido, { foreignKey: 'id_pedido' });

DetallePedido.belongsTo(Producto, { foreignKey: 'id_producto' });

// Delivery - Posicion
User.hasOne(PosicionDelivery, { foreignKey: 'id_delivery' });
PosicionDelivery.belongsTo(User, { foreignKey: 'id_delivery' });

module.exports = {
  User,
  Comercio,
  Producto,
  Pedido,
  DetallePedido,
  PosicionDelivery
};
