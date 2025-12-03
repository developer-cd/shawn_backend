const SocialAuthAdapter = require('../adapters/sql/socialAuth.adapter');
const UserAdapter = require('../adapters/user.adapter'); // Dynamic adapter
const tokenService = require('./token.service');
const crypto = require('crypto');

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

// Simple encryption/decryption for storing OAuth tokens
const encrypt = (text) => {
  const algorithm = 'aes-256-cbc';
  const key = Buffer.from(process.env.OAUTH_ENCRYPTION_KEY || crypto.randomBytes(32).toString('hex'), 'hex');
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return iv.toString('hex') + ':' + encrypted;
};

const decrypt = (encryptedText) => {
  const algorithm = 'aes-256-cbc';
  const key = Buffer.from(process.env.OAUTH_ENCRYPTION_KEY || crypto.randomBytes(32).toString('hex'), 'hex');
  const parts = encryptedText.split(':');
  const iv = Buffer.from(parts[0], 'hex');
  const encrypted = parts[1];
  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
};

/**
 * Authenticate or register user via social provider
 * @param {Object} params - { provider, providerId, email, name, avatar, accessToken, refreshToken, expiresAt, profileData }
 */
const authenticateSocial = async (params) => {
  const { provider, providerId, email, name, avatar, accessToken, refreshToken, expiresAt, profileData } = params;

  if (!provider || !providerId) {
    throw new Error('Provider and providerId are required');
  }

  // Check if social auth already exists
  let socialAuth = await SocialAuthAdapter.findByProvider(provider, providerId);
  let user;

  if (socialAuth) {
    // Existing social auth - get user
    user = await UserAdapter.findById(socialAuth.userId);
    if (!user) {
      throw new Error('User not found for social auth');
    }

    // Update tokens if provided
    if (accessToken || refreshToken) {
      const updateData = {};
      if (accessToken) updateData.accessToken = encrypt(accessToken);
      if (refreshToken) updateData.refreshToken = encrypt(refreshToken);
      if (expiresAt) updateData.expiresAt = expiresAt;
      if (profileData) updateData.profileData = profileData;
      await SocialAuthAdapter.update(socialAuth.id, updateData);
    }
  } else {
    // New social auth - check if user exists by email
    if (email) {
      user = await UserAdapter.findByEmail(email);
    }

    if (!user) {
      // Create new user
      user = await UserAdapter.create({
        email: email || null,
        name: name || 'User',
        avatar: avatar || null,
        authMethod: 'social',
        isEmailVerified: email ? true : false,
        password: null // No password for social login
      });
    } else {
      // Update user auth method if needed
      if (user.authMethod !== 'social') {
        await UserAdapter.update(user.id, { authMethod: 'social' });
      }
    }

    // Create social auth record
    socialAuth = await SocialAuthAdapter.create({
      userId: user.id,
      provider,
      providerId,
      email: email || null,
      accessToken: accessToken ? encrypt(accessToken) : null,
      refreshToken: refreshToken ? encrypt(refreshToken) : null,
      expiresAt: expiresAt || null,
      profileData: profileData || null
    });
  }

  // Update last login
  await UserAdapter.updateLastLogin(user.id);

  // Generate JWT tokens
  const access = tokenService.signAccessToken({ id: user.id, roles: user.roles });
  const { token: refresh, jti } = await tokenService.signRefreshToken({ id: user.id, roles: user.roles });
  const ttl = parseExpiryToSeconds(process.env.REFRESH_TOKEN_EXPIRES || '30d');
  await tokenService.storeJtiForUser(user.id, jti, ttl);

  // Remove sensitive data
  const userResponse = { ...user };
  delete userResponse.password;

  return { user: userResponse, access, refresh };
};

/**
 * Link additional social provider to existing user
 */
const linkSocialProvider = async (userId, params) => {
  const { provider, providerId, email, accessToken, refreshToken, expiresAt, profileData } = params;

  // Check if this provider is already linked
  const existing = await SocialAuthAdapter.findByUserIdAndProvider(userId, provider);
  if (existing) {
    throw new Error(`Provider ${provider} is already linked to this account`);
  }

  // Check if providerId is already used by another user
  const existingProvider = await SocialAuthAdapter.findByProvider(provider, providerId);
  if (existingProvider && existingProvider.userId !== userId) {
    throw new Error('This social account is already linked to another user');
  }

  const socialAuth = await SocialAuthAdapter.create({
    userId,
    provider,
    providerId,
    email: email || null,
    accessToken: accessToken ? encrypt(accessToken) : null,
    refreshToken: refreshToken ? encrypt(refreshToken) : null,
    expiresAt: expiresAt || null,
    profileData: profileData || null
  });

  return socialAuth;
};

/**
 * Unlink social provider from user
 */
const unlinkSocialProvider = async (userId, provider) => {
  const socialAuth = await SocialAuthAdapter.findByUserIdAndProvider(userId, provider);
  if (!socialAuth) {
    throw new Error(`Provider ${provider} is not linked to this account`);
  }

  // Check if this is the only auth method
  const user = await UserAdapter.findById(userId);
  if (!user) {
    throw new Error('User not found');
  }

  const allSocialAuths = await SocialAuthAdapter.findByUserId(userId);
  const hasPassword = !!user.password;
  const hasEmail = !!user.email;
  const hasPhone = !!user.phone;

  // If no password, email, phone, or other social auths, prevent unlinking
  if (!hasPassword && !hasEmail && !hasPhone && allSocialAuths.length <= 1) {
    throw new Error('Cannot unlink the only authentication method. Please add email, phone, or another social provider first.');
  }

  await SocialAuthAdapter.delete(socialAuth.id);
  return true;
};

module.exports = {
  authenticateSocial,
  linkSocialProvider,
  unlinkSocialProvider,
  encrypt,
  decrypt
};

