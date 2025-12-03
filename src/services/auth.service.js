const bcrypt = require('bcryptjs');
const UserAdapter = require('../adapters/user.adapter');
const tokenService = require('./token.service');

const SALT_ROUNDS = 10;

const parseExpiryToSeconds = (exp) => {
  const m = exp.match(/^(\d+)([smhd])$/);
  if (!m) return 30 * 24 * 3600;
  const val = parseInt(m[1], 10);
  const unit = m[2];
  switch (unit) {
    case 's': return val;
    case 'm': return val * 60;
    case 'h': return val * 3600;
    case 'd': return val * 86400;
    default: return val;
  }
};

/**
 * Register user with email and password
 */
const register = async ({ email, phone, password, name, authMethod = 'email' }) => {
  // Validate that at least email or phone is provided
  if (!email && !phone) {
    throw new Error('Email or phone is required');
  }

  // Validate password is provided for email/phone auth
  if (authMethod !== 'social' && !password) {
    throw new Error('Password is required');
  }

  // Check if user already exists
  if (email) {
    const existingEmail = await UserAdapter.findByEmail(email);
    if (existingEmail) {
      throw new Error('User with this email already exists');
    }
  }

  if (phone) {
    const existingPhone = await UserAdapter.findByPhone(phone);
    if (existingPhone) {
      throw new Error('User with this phone already exists');
    }
  }

  const hashed = password ? await bcrypt.hash(password, SALT_ROUNDS) : null;
  
  const user = await UserAdapter.create({
    email: email || null,
    phone: phone || null,
    password: hashed,
    name: name || 'User',
    roles: ['user'],
    authMethod,
    isEmailVerified: false,
    isPhoneVerified: false
  });

  // Remove password from response
  const userResponse = { ...user };
  delete userResponse.password;

  const access = tokenService.signAccessToken({ id: user.id, roles: user.roles });
  const { token: refresh, jti } = await tokenService.signRefreshToken({ id: user.id, roles: user.roles });
  const ttl = parseExpiryToSeconds(process.env.REFRESH_TOKEN_EXPIRES || '30d');
  await tokenService.storeJtiForUser(user.id, jti, ttl);

  // Update last login
  await UserAdapter.updateLastLogin(user.id);

  return { 
    user: userResponse, 
    tokens: { access, refresh } 
  };
};

/**
 * Login with email and password
 */
const loginWithEmail = async ({ email, password }) => {
  if (!email || !password) {
    throw new Error('Email and password are required');
  }

  const user = await UserAdapter.findByEmail(email);
  if (!user) {
    throw new Error('Invalid credentials');
  }

  if (!user.password) {
    throw new Error('Password not set. Please use social login or reset password.');
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    throw new Error('Invalid credentials');
  }

  if (!user.isActive) {
    throw new Error('Account is deactivated');
  }

  // Remove password from response
  const userResponse = { ...user };
  delete userResponse.password;

  const access = tokenService.signAccessToken({ id: user.id, roles: user.roles });
  const { token: refresh, jti } = await tokenService.signRefreshToken({ id: user.id, roles: user.roles });
  const ttl = parseExpiryToSeconds(process.env.REFRESH_TOKEN_EXPIRES || '30d');
  await tokenService.storeJtiForUser(user.id, jti, ttl);

  // Update last login
  await UserAdapter.updateLastLogin(user.id);

  return { 
    user: userResponse, 
    tokens: { access, refresh } 
  };
};

/**
 * Login with phone and password
 */
const loginWithPhone = async ({ phone, password }) => {
  if (!phone || !password) {
    throw new Error('Phone and password are required');
  }

  const user = await UserAdapter.findByPhone(phone);
  if (!user) {
    throw new Error('Invalid credentials');
  }

  if (!user.password) {
    throw new Error('Password not set. Please use social login or reset password.');
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    throw new Error('Invalid credentials');
  }

  if (!user.isActive) {
    throw new Error('Account is deactivated');
  }

  // Remove password from response
  const userResponse = { ...user };
  delete userResponse.password;

  const access = tokenService.signAccessToken({ id: user.id, roles: user.roles });
  const { token: refresh, jti } = await tokenService.signRefreshToken({ id: user.id, roles: user.roles });
  const ttl = parseExpiryToSeconds(process.env.REFRESH_TOKEN_EXPIRES || '30d');
  await tokenService.storeJtiForUser(user.id, jti, ttl);

  // Update last login
  await UserAdapter.updateLastLogin(user.id);

  return { 
    user: userResponse, 
    tokens: { access, refresh } 
  };
};

/**
 * Generic login - tries email first, then phone
 */
const login = async ({ email, phone, password }) => {
  if (email) {
    return loginWithEmail({ email, password });
  } else if (phone) {
    return loginWithPhone({ phone, password });
  } else {
    throw new Error('Email or phone is required');
  }
};

/**
 * Refresh access token using refresh token
 */
const refreshTokens = async (currentRefreshToken) => {
  if (!currentRefreshToken) {
    throw new Error('Refresh token is required');
  }

  const { payload, jti } = await tokenService.verifyRefreshToken(currentRefreshToken);
  const userId = payload.id;

  // Verify user still exists and is active
  const user = await UserAdapter.findById(userId);
  if (!user) {
    throw new Error('User not found');
  }
  if (!user.isActive) {
    throw new Error('Account is deactivated');
  }

  // Revoke old token
  await tokenService.revokeRefreshToken(jti);

  // Issue new tokens
  const access = tokenService.signAccessToken({ id: userId, roles: user.roles });
  const { token: newRefresh, jti: newJti } = await tokenService.signRefreshToken({ id: userId, roles: user.roles });
  const ttl = parseExpiryToSeconds(process.env.REFRESH_TOKEN_EXPIRES || '30d');
  await tokenService.storeJtiForUser(userId, newJti, ttl);

  return { 
    tokens: { access, refresh: newRefresh } 
  };
};

module.exports = {
  register,
  login,
  loginWithEmail,
  loginWithPhone,
  refreshTokens
};
