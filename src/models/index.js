/**
 * Initialize all Sequelize models and associations
 */
const { sequelize } = require('../config/sequilize');
const logger = require('../utils/logger');

// Import models (associations are already defined in model files)
const User = require('./sql/user.model');
const SocialAuth = require('./sql/socialAuth.model');
const Friend = require('./sql/friend.model');

// Note: Associations are already defined in individual model files
// Don't redefine them here to avoid duplicate alias errors

/**
 * Sync database models (use with caution in production)
 * In production, use migrations instead
 * @param {boolean} force - If true, drops all tables and recreates them
 */
const syncModels = async (force = false) => {
  try {
    // Sync all models (create tables if they don't exist)
    await sequelize.sync({ 
      force, // If true, drops tables and recreates
      alter: false // If true, alters tables to match models (use carefully)
    });
    logger.info('Database models synced successfully');
    return true;
  } catch (error) {
    logger.error('Error syncing models:', error.message);
    if (error.stack) {
      logger.error('Stack trace:', error.stack);
    }
    throw error;
  }
};

module.exports = {
  sequelize,
  User,
  SocialAuth,
  Friend,
  syncModels
};
