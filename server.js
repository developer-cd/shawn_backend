// Load environment variables FIRST, before any other imports
require('dotenv').config();

const app = require('./app');
const config = require('./src/config');
const logger = require('./src/utils/logger');
// const connectMongo = require('./src/config/mongoose');
const { connectSql } = require('./src/config/sequilize');

// Log DB_TYPE to verify it's loaded
logger.info(`DB_TYPE environment variable: ${process.env.DB_TYPE || 'NOT SET (defaulting to mongo)'}`);

const start = async () => {
  try {
    // MongoDB connection commented out - using SQL only
    // await connectMongo();
    
    // Try to connect to database (non-blocking)
    await connectSql();
    
    // Start server even if DB connection fails (for development)
    app.listen(config.port, () => {
      logger.info(`Server running on ${config.port}`);
      logger.info(`Environment: ${config.nodeEnv}`);
    });
  } catch (err) {
    logger.error('Failed to start:', err);
    // In development, still try to start server
    if (process.env.NODE_ENV === 'development') {
      logger.warn('Starting server in development mode despite errors...');
      app.listen(config.port, () => {
        logger.info(`Server running on ${config.port} (limited functionality)`);
      });
    } else {
      process.exit(1);
    }
  }
};

start();
