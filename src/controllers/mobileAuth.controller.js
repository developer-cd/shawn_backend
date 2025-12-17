const authService = require('../services/auth.service');
const AppError = require('../utils/AppError');

// Mobile: register normal user (roles optional, default 'user')
const register = async (req, res, next) => {
  try {
    const { email, phone, password, name, authMethod, roles } = req.body;
    const { user, tokens } = await authService.register({
      email,
      phone,
      password,
      name,
      authMethod,
      roles,
    });
    res.status(201).json({
      message: 'Registration successful',
      user,
      tokens,
    });
  } catch (err) {
    next(new AppError(err.message, 400));
  }
};

// Mobile: login (no admin role required)
const login = async (req, res, next) => {
  try {
    const { email, phone, password } = req.body;
    const { user, tokens } = await authService.login({
      email,
      phone,
      password,
      requireAdmin: false,
    });
    res.json({
      message: 'Login successful',
      user,
      tokens,
    });
  } catch (err) {
    next(new AppError(err.message, 400));
  }
};

// Mobile: refresh
const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return next(new AppError('Refresh token is required', 400));
    }
    const { tokens } = await authService.refreshTokens(refreshToken);
    res.json({
      message: 'Token refreshed successfully',
      tokens,
    });
  } catch (err) {
    next(new AppError(err.message, 400));
  }
};

module.exports = {
  register,
  login,
  refresh,
};


