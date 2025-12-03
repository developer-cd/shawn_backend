const authService = require('../services/auth.service');
const socialAuthService = require('../services/socialAuth.service');

/**
 * Register with email and password
 */
const register = async (req, res, next) => {
  try {
    const { email, phone, password, name, authMethod } = req.body;
    const { user, tokens } = await authService.register({ email, phone, password, name, authMethod });
    res.status(201).json({ 
      message: 'Registration successful',
      user, 
      tokens 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Login with email or phone and password
 */
const login = async (req, res, next) => {
  try {
    const { email, phone, password } = req.body;
    const { user, tokens } = await authService.login({ email, phone, password });
    res.json({ 
      message: 'Login successful',
      user, 
      tokens 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Login with email and password
 */
const loginWithEmail = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { user, tokens } = await authService.loginWithEmail({ email, password });
    res.json({ 
      message: 'Login successful',
      user, 
      tokens 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Login with phone and password
 */
const loginWithPhone = async (req, res, next) => {
  try {
    const { phone, password } = req.body;
    const { user, tokens } = await authService.loginWithPhone({ phone, password });
    res.json({ 
      message: 'Login successful',
      user, 
      tokens 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Refresh access token
 */
const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ message: 'Refresh token is required' });
    }
    const { tokens } = await authService.refreshTokens(refreshToken);
    res.json({ 
      message: 'Token refreshed successfully',
      tokens 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Social login/register
 */
const socialLogin = async (req, res, next) => {
  try {
    const { provider, providerId, email, name, avatar, accessToken, refreshToken, expiresAt, profileData } = req.body;
    const { user, access, refresh } = await socialAuthService.authenticateSocial({
      provider,
      providerId,
      email,
      name,
      avatar,
      accessToken,
      refreshToken,
      expiresAt,
      profileData
    });
    res.json({ 
      message: 'Social login successful',
      user, 
      tokens: { access, refresh } 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Link social provider to existing account
 */
const linkSocialProvider = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { provider, providerId, email, accessToken, refreshToken, expiresAt, profileData } = req.body;
    const socialAuth = await socialAuthService.linkSocialProvider(userId, {
      provider,
      providerId,
      email,
      accessToken,
      refreshToken,
      expiresAt,
      profileData
    });
    res.json({ 
      message: 'Social provider linked successfully',
      socialAuth 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Unlink social provider from account
 */
const unlinkSocialProvider = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { provider } = req.body;
    await socialAuthService.unlinkSocialProvider(userId, provider);
    res.json({ message: 'Social provider unlinked successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  register,
  login,
  loginWithEmail,
  loginWithPhone,
  refresh,
  socialLogin,
  linkSocialProvider,
  unlinkSocialProvider
};
