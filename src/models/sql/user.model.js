const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/sequilize');

const User = sequelize.define('User', {
  id: { 
    type: DataTypes.UUID, 
    defaultValue: DataTypes.UUIDV4, 
    primaryKey: true 
  },
  email: { 
    type: DataTypes.STRING, 
    unique: true, 
    allowNull: true, // Can be null if using phone/social only
    validate: {
      isEmail: true
    }
  },
  phone: { 
    type: DataTypes.STRING, 
    unique: true, 
    allowNull: true, // Can be null if using email/social only
    validate: {
      is: /^\+?[1-9]\d{1,14}$/ // E.164 format
    }
  },
  password: { 
    type: DataTypes.STRING, 
    allowNull: true // Can be null for social login users
  },
  name: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  avatar: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  bio: { 
    type: DataTypes.TEXT, 
    allowNull: true 
  },
  roles: { 
    type: DataTypes.JSON, 
    defaultValue: ['user'] 
  },
  isEmailVerified: { 
    type: DataTypes.BOOLEAN, 
    defaultValue: false 
  },
  isPhoneVerified: { 
    type: DataTypes.BOOLEAN, 
    defaultValue: false 
  },
  authMethod: {
    type: DataTypes.ENUM('email', 'phone', 'social'),
    defaultValue: 'email'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  lastLoginAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  indexes: [
    { fields: ['email'] },
    { fields: ['phone'] },
    { fields: ['authMethod'] }
  ],
  validate: {
    // At least one of email, phone, or social auth must be present
    hasAuthMethod() {
      if (!this.email && !this.phone && !this.password) {
        throw new Error('User must have at least email, phone, or social authentication');
      }
    }
  }
});

module.exports = User;
