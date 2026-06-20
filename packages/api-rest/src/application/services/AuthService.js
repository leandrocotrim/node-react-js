/**
 * SRP: AuthService handles only authentication logic.
 * DIP: depends on UserRepository interface, not Prisma.
 */
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { config } = require('../../config');

class AuthService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async register({ name, email, password }) {
    const existing = await this.userRepository.findByEmail(email);
    if (existing) {
      const err = new Error('Email already registered');
      err.code = 'CONFLICT';
      throw err;
    }
    const passwordHash = await bcrypt.hash(password, config.bcrypt.saltRounds);
    const user = await this.userRepository.create({ name, email, passwordHash });
    return this._toPublic(user);
  }

  async login({ email, password }) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      const err = new Error('Invalid credentials');
      err.code = 'UNAUTHORIZED';
      throw err;
    }
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      const err = new Error('Invalid credentials');
      err.code = 'UNAUTHORIZED';
      throw err;
    }
    const token = jwt.sign({ sub: user.id, role: user.role }, config.jwt.secret, { expiresIn: config.jwt.expiresIn });
    return { token, user: this._toPublic(user) };
  }

  verifyToken(token) {
    try {
      return jwt.verify(token, config.jwt.secret);
    } catch {
      const err = new Error('Invalid or expired token');
      err.code = 'UNAUTHORIZED';
      throw err;
    }
  }

  _toPublic(user) {
    const { passwordHash: _pw, ...publicUser } = user;
    return publicUser;
  }
}

module.exports = { AuthService };
