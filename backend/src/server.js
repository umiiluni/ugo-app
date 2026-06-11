const http = require('http');
const socketIo = require('socket.io');
const app = require('./app');
const sequelize = require('./config/database');
const setupDeliverySockets = require('./sockets/deliverySocket');

const PORT = process.env.PORT || 3000;
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Pasar io a los controladores si es necesario
app.set('io', io);

// Setup Sockets
setupDeliverySockets(io);

// Sync Database and Start Server
sequelize.sync({ force: false }).then(() => {
  console.log('Conexión a la base de datos establecida y sincronizada');
  server.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
  });
}).catch(err => {
  console.error('No se pudo conectar a la base de datos:', err);
});
