const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Pedido = sequelize.define('Pedido', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  id_cliente: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  id_comercio: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'Comercios',
      key: 'id'
    }
  },
  id_delivery_asignado: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  estado: {
    type: DataTypes.ENUM('pendiente', 'confirmado', 'en preparación', 'en camino', 'entregado'),
    defaultValue: 'pendiente'
  },
  direccion_entrega: {
    type: DataTypes.STRING,
    allowNull: false
  },
  ubicacion_destino: {
    type: DataTypes.GEOMETRY('POINT', 4326),
    allowNull: false
  },
  total: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  }
});

module.exports = Pedido;
