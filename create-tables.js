/**
 * Script to manually create database tables
 * Run: node create-tables.js
 */
require('dotenv').config();
const { connectSql } = require('./src/config/sequilize');
const { syncModels } = require('./src/models');
const logger = require('./src/utils/logger');

const createTables = async () => {
  try {
    logger.info('Connecting to database...');
    await connectSql();
    
    logger.info('Creating tables...');
    await syncModels(false); // false = don't drop existing tables
    
    logger.info('✅ Tables created successfully!');
    logger.info('Tables created:');
    logger.info('  - Users');
    logger.info('  - SocialAuths');
    logger.info('  - Friends');
    
    process.exit(0);
  } catch (error) {
    logger.error('❌ Error creating tables:', error);
    process.exit(1);
  }
};

createTables();

