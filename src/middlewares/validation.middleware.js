/**
 * Validation middleware for request validation
 * Can be extended with Joi or express-validator
 */

const validateRegister = (req, res, next) => {
  const { email, phone, password, name } = req.body;

  // At least email or phone must be provided
  if (!email && !phone) {
    return res.status(400).json({ 
      message: 'Email or phone is required' 
    });
  }

  // Email validation
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ 
      message: 'Invalid email format' 
    });
  }

  // Phone validation (E.164 format)
  if (phone && !/^\+?[1-9]\d{1,14}$/.test(phone)) {
    return res.status(400).json({ 
      message: 'Invalid phone format. Use E.164 format (e.g., +1234567890)' 
    });
  }

  // Password validation (if provided)
  if (password && password.length < 6) {
    return res.status(400).json({ 
      message: 'Password must be at least 6 characters' 
    });
  }

  // Name validation
  if (!name || name.trim().length < 2) {
    return res.status(400).json({ 
      message: 'Name must be at least 2 characters' 
    });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { email, phone, password } = req.body;

  if (!email && !phone) {
    return res.status(400).json({ 
      message: 'Email or phone is required' 
    });
  }

  if (!password) {
    return res.status(400).json({ 
      message: 'Password is required' 
    });
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ 
      message: 'Invalid email format' 
    });
  }

  if (phone && !/^\+?[1-9]\d{1,14}$/.test(phone)) {
    return res.status(400).json({ 
      message: 'Invalid phone format' 
    });
  }

  next();
};

const validateSocialLogin = (req, res, next) => {
  const { provider, providerId } = req.body;

  if (!provider) {
    return res.status(400).json({ 
      message: 'Provider is required' 
    });
  }

  if (!['google', 'facebook', 'apple', 'twitter'].includes(provider)) {
    return res.status(400).json({ 
      message: 'Invalid provider. Must be one of: google, facebook, apple, twitter' 
    });
  }

  if (!providerId) {
    return res.status(400).json({ 
      message: 'Provider ID is required' 
    });
  }

  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateSocialLogin
};

