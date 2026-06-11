class NotificationService {
  constructor(io) {
    this.io = io;
  }

  notifyComercio(idUsuarioComercio, event, data) {
    if (this.io) {
      this.io.to(idUsuarioComercio).emit(event, data);
    }
  }

  notifyDelivery(idDelivery, event, data) {
    if (this.io) {
      this.io.to(idDelivery).emit(event, data);
    }
  }

  notifyCliente(idCliente, event, data) {
    if (this.io) {
      this.io.to(idCliente).emit(event, data);
    }
  }

  notifyStatusUpdate(involucrados, data) {
    if (this.io) {
      involucrados.forEach(id => {
        this.io.to(id).emit('status-update', data);
      });
    }
  }
}

module.exports = NotificationService;
