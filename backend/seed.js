const { User, Comercio, Producto } = require('./src/models');

async function seed() {
  try {
    // 1. Crear Comercio
    const userComercio = await User.findOne({ where: { email: 'comercio@test.com' } });
    const comercio = await Comercio.create({
      nombre: 'Pizzería Napolitana',
      direccion: 'Av. Siempre Viva 123',
      telefono: '555-0199',
      ubicacion_geografica: { type: 'Point', coordinates: [-77.042793, -12.046374] },
      id_usuario: userComercio.id
    });

    // 2. Crear Productos
    await Producto.create({
      nombre: 'Pizza Margherita',
      descripcion: 'Tomate, mozzarella y albahaca',
      precio: 1200,
      disponible: true,
      id_comercio: comercio.id
    });

    await Producto.create({
      nombre: 'Pizza Pepperoni',
      descripcion: 'La clásica con mucho pepperoni',
      precio: 1500,
      disponible: true,
      id_comercio: comercio.id
    });

    // 3. Crear Cliente
    await User.create({
      nombre: 'Juan Cliente',
      email: 'cliente@test.com',
      password: 'password123',
      rol: 'CLIENTE',
      telefono: '555-1111'
    });

    // 4. Crear Delivery
    await User.create({
      nombre: 'Pedro Delivery',
      email: 'delivery@test.com',
      password: 'password123',
      rol: 'DELIVERY',
      telefono: '555-2222'
    });

    console.log('Seed finalizado con éxito');
    process.exit(0);
  } catch (error) {
    console.error('Error en seed:', error);
    process.exit(1);
  }
}

seed();
