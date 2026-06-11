const { User } = require('../models');
const jwt = require('jsonwebtoken');

class AuthService {
  async register(data) {
    const { nombre, email, password, rol, telefono } = data;
    const user = await User.create({ nombre, email, password, rol, telefono });
    const token = this.generateToken(user);
    return { user, token };
  }

  async login(email, password) {
    const user = await User.findOne({ where: { email } });
    if (!user || !(await user.validPassword(password))) {
      throw new Error('Credenciales inválidas');
    }
    const token = this.generateToken(user);
    return { user, token };
  }

  generateToken(user) {
    return jwt.sign(
      { id: user.id, rol: user.rol }, 
      process.env.JWT_SECRET, 
      { expiresIn: '24h' }
    );
  }
}

module.exports = new AuthService();
