const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const PosicionDelivery = sequelize.define('PosicionDelivery', {
  id_delivery: {
    type: DataTypes.UUID,
    primaryKey: true,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  ubicacion: {
    type: DataTypes.GEOMETRY('POINT', 4326),
    allowNull: false
  },
  ultima_actualizacion: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  timestamps: false,
  tableName: 'posiciones_delivery'
});

module.exports = PosicionDelivery;
