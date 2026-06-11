const ProductoService = require('../services/ProductoService');

const productoController = {
  getAllByComercio: async (req, res) => {
    try {
      const productos = await ProductoService.getAllByComercio(req.params.id_comercio);
      res.json(productos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  create: async (req, res) => {
    try {
      const producto = await ProductoService.create(req.body);
      res.status(201).json(producto);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  update: async (req, res) => {
    try {
      const producto = await ProductoService.update(req.params.id, req.body);
      res.json(producto);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  delete: async (req, res) => {
    try {
      await ProductoService.delete(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
};

module.exports = productoController;
