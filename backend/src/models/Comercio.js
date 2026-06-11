const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Comercio = sequelize.define('Comercio', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  id_usuario: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  direccion: {
    type: DataTypes.STRING,
    allowNull: false
  },
  ubicacion_geografica: {
    type: DataTypes.GEOMETRY('POINT', 4326),
    allowNull: false
  },
  telefono: {
    type: DataTypes.STRING,
    allowNull: true
  }
});

module.exports = Comercio;
