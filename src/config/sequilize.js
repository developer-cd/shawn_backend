const { Sequelize } = require('sequelize');
const { sql } = require('./index');
const logger = require('../utils/logger');

// Use default values if env vars are not set (MySQL defaults)
const sequelize = new Sequelize(
  sql.database || 'appdb',
  sql.username || 'root',
  sql.password || '',
  {
    host: sql.host || 'localhost',
    port: sql.port || 3306,
    dialect: sql.dialect || 'mysql',
    logging: (msg) => {
      // Only log SQL queries in debug mode
      if (process.env.LOG_SQL === 'true') {
        logger.debug(msg);
      }
    },
    // MySQL specific settings
    dialectOptions: {
      charset: 'utf8mb4'
      // Note: collate is set at table level, not connection level
    },
    // Retry connection settings
    retry: {
      max: 3,
      match: [
        /ECONNREFUSED/,
        /ETIMEDOUT/,
        /EHOSTUNREACH/,
        /ENOTFOUND/
      ]
    }
  }
);

const connectSql = async () => {
  try {
    await sequelize.authenticate();
    logger.info('Connected to MySQL DB');
    
    // Auto-sync models in development (create tables if they don't exist)
    if (process.env.NODE_ENV === 'development') {
      try {
        // Import models to ensure they're loaded
        const { syncModels } = require('../models');
        await syncModels(false); // false = don't force drop existing tables
        logger.info('Database tables synced successfully');
      } catch (syncError) {
        logger.error('Error syncing models:', syncError.message);
        if (syncError.stack) {
          logger.error('Stack trace:', syncError.stack);
        }
        // Don't throw - continue even if sync fails
      }
    }
  } catch (err) {
    logger.warn('Failed to connect to MySQL DB:', err.message);
    logger.warn('Server will continue without database connection');
    // Don't throw - allow server to start without DB for development
    // throw err;
  }
};

module.exports = { sequelize, connectSql };
