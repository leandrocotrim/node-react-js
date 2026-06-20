/**
 * SRP: AuthController handles only HTTP concerns (parse req → call service → respond).
 * No business logic lives here.
 */
const { AuthService } = require('../../../application/services/AuthService');
const { UserRepository } = require('../../../domain/repositories/UserRepository');
const { logger } = require('../../../infrastructure/logging/logger');

const authService = new AuthService(new UserRepository());

const register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);
    logger.info({ userId: user.id }, 'User registered');
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const result = await authService.login(req.body);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

const me = async (req, res, next) => {
  try {
    const repo = new UserRepository();
    const user = await repo.findById(req.user.sub);
    if (!user) {
      const err = new Error('User not found');
      err.code = 'NOT_FOUND';
      throw err;
    }
    const { passwordHash: _pw, ...publicUser } = user;
    res.status(200).json(publicUser);
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, me };
