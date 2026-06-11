const express = require('express');
const router = express.Router();
const { Comercio, Producto } = require('../models');

router.get('/', async (req, res) => {
  try {
    const comercios = await Comercio.findAll();
    res.json(comercios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const comercio = await Comercio.findByPk(req.params.id);
    res.json(comercio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id/productos', async (req, res) => {
  try {
    const productos = await Producto.findAll({ where: { id_comercio: req.params.id } });
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
