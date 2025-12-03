// basic factory: choose adapter based on env DB_TYPE
// Make sure dotenv is loaded first
require('dotenv').config();

const DB_TYPE = process.env.DB_TYPE || 'mongo'; // or 'sql'

// Log which adapter is being used (for debugging)
if (process.env.NODE_ENV === 'development') {
  console.log(`[User Adapter] Using ${DB_TYPE} adapter (DB_TYPE=${process.env.DB_TYPE || 'NOT SET'})`);
}

if (DB_TYPE === 'sql') {
  module.exports = require('./sql/user.adapter');
} else {
  module.exports = require('./mongo/user.adapter');
}
