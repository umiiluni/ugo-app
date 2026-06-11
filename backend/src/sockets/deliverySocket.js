const { PosicionDelivery, Pedido, Comercio } = require('../models');

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('Usuario conectado:', socket.id);

    // Unirse a una sala basada en el ID de usuario (para notificaciones directas)
    socket.on('join', (userId) => {
      socket.join(userId);
      console.log(`Usuario ${userId} se unió a su sala personal`);
    });

    // Evento: update-location (Delivery envía ubicación)
    socket.on('update-location', async (data) => {
      const { id_delivery, lat, lng, id_pedido } = data;
      
      try {
        // Actualizar en DB
        await PosicionDelivery.upsert({
          id_delivery,
          ubicacion: { type: 'Point', coordinates: [lng, lat] },
          ultima_actualizacion: new Date()
        });

        // Evento: delivery-location (Backend emite a los interesados)
        if (id_pedido) {
          const pedido = await Pedido.findByPk(id_pedido);
          if (pedido) {
            // Notificar al cliente
            io.to(pedido.id_cliente).emit('delivery-location', { lat, lng, id_pedido });
            
            // Notificar al comercio
            const comercio = await Comercio.findByPk(pedido.id_comercio);
            if (comercio) {
              io.to(comercio.id_usuario).emit('delivery-location', { lat, lng, id_pedido, id_delivery });
            }
          }
        }

        // Broadcast global para el mapa de todos los deliveries (opcional, útil para el comercio)
        io.emit('all-deliveries-location', { id_delivery, lat, lng });
        
      } catch (error) {
        console.error('Error actualizando ubicación via socket:', error);
      }
    });

    // Suscribirse a un pedido (mantenemos compatibilidad)
    socket.on('track-order', (id_pedido) => {
      socket.join(`pedido_${id_pedido}`);
    });

    socket.on('disconnect', () => {
      console.log('Usuario desconectado');
    });
  });
};
