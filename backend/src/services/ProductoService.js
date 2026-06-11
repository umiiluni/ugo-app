const { Producto } = require('../models');

class ProductoService {
  async getAllByComercio(id_comercio) {
    return await Producto.findAll({ where: { id_comercio } });
  }

  async create(data) {
    return await Producto.create(data);
  }

  async update(id, data) {
    const producto = await Producto.findByPk(id);
    if (!producto) throw new Error('Producto no encontrado');
    return await producto.update(data);
  }

  async delete(id) {
    const producto = await Producto.findByPk(id);
    if (!producto) throw new Error('Producto no encontrado');
    return await producto.destroy();
  }
}

module.exports = new ProductoService();
