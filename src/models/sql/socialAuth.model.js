const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/sequilize');
const User = require('./user.model');

const SocialAuth = sequelize.define('SocialAuth', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  provider: {
    type: DataTypes.ENUM('google', 'facebook', 'apple', 'twitter'),
    allowNull: false
  },
  providerId: {
    type: DataTypes.STRING,
    allowNull: false,
    comment: 'Unique ID from the OAuth provider'
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      isEmail: true
    }
  },
  accessToken: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: 'Encrypted OAuth access token'
  },
  refreshToken: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: 'Encrypted OAuth refresh token'
  },
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  profileData: {
    type: DataTypes.JSON,
    allowNull: true,
    comment: 'Additional profile data from provider'
  }
}, {
  indexes: [
    { 
      unique: true, 
      fields: ['provider', 'providerId'],
      name: 'unique_provider_providerId'
    },
    { fields: ['userId'] }
  ]
});

// Define associations
SocialAuth.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(SocialAuth, { foreignKey: 'userId', as: 'socialAuths' });

module.exports = SocialAuth;

