const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/sequilize');
const User = require('./user.model');

const Friend = sequelize.define('Friend', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  requesterId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    },
    onDelete: 'CASCADE',
    comment: 'User who sent the friend request'
  },
  addresseeId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    },
    onDelete: 'CASCADE',
    comment: 'User who received the friend request'
  },
  status: {
    type: DataTypes.ENUM('pending', 'accepted', 'blocked'),
    defaultValue: 'pending',
    allowNull: false
  },
  requestedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  acceptedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  indexes: [
    {
      unique: true,
      fields: ['requesterId', 'addresseeId'],
      name: 'unique_friend_pair'
    },
    { fields: ['requesterId', 'status'] },
    { fields: ['addresseeId', 'status'] },
    { fields: ['status'] }
  ],
  validate: {
    // Prevent self-friending
    noSelfFriend() {
      if (this.requesterId === this.addresseeId) {
        throw new Error('Cannot send friend request to yourself');
      }
    }
  }
});

// Define associations
Friend.belongsTo(User, { foreignKey: 'requesterId', as: 'requester' });
Friend.belongsTo(User, { foreignKey: 'addresseeId', as: 'addressee' });

module.exports = Friend;

