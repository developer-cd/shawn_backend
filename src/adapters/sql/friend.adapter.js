const Friend = require('../../models/sql/friend.model');
const { Op } = require('sequelize');

module.exports = {
  create: async (data) => {
    const friend = await Friend.create(data);
    return friend.toJSON();
  },
  findById: async (id) => {
    const friend = await Friend.findByPk(id);
    return friend ? friend.toJSON() : null;
  },
  findByPair: async (userId1, userId2) => {
    const friend = await Friend.findOne({
      where: {
        [Op.or]: [
          { requesterId: userId1, addresseeId: userId2 },
          { requesterId: userId2, addresseeId: userId1 }
        ]
      }
    });
    return friend ? friend.toJSON() : null;
  },
  findPendingRequests: async (userId) => {
    const requests = await Friend.findAll({
      where: {
        addresseeId: userId,
        status: 'pending'
      },
      include: [
        {
          model: require('../../models/sql/user.model'),
          as: 'requester',
          attributes: ['id', 'name', 'email', 'phone', 'avatar']
        }
      ],
      order: [['requestedAt', 'DESC']]
    });
    return requests.map(r => r.toJSON());
  },
  findSentRequests: async (userId) => {
    const requests = await Friend.findAll({
      where: {
        requesterId: userId,
        status: 'pending'
      },
      include: [
        {
          model: require('../../models/sql/user.model'),
          as: 'addressee',
          attributes: ['id', 'name', 'email', 'phone', 'avatar']
        }
      ],
      order: [['requestedAt', 'DESC']]
    });
    return requests.map(r => r.toJSON());
  },
  findFriends: async (userId) => {
    const friends = await Friend.findAll({
      where: {
        status: 'accepted',
        [Op.or]: [
          { requesterId: userId },
          { addresseeId: userId }
        ]
      },
      include: [
        {
          model: require('../../models/sql/user.model'),
          as: 'requester',
          attributes: ['id', 'name', 'email', 'phone', 'avatar', 'bio'],
          where: { id: { [Op.ne]: userId } },
          required: false
        },
        {
          model: require('../../models/sql/user.model'),
          as: 'addressee',
          attributes: ['id', 'name', 'email', 'phone', 'avatar', 'bio'],
          where: { id: { [Op.ne]: userId } },
          required: false
        }
      ]
    });
    return friends.map(f => {
      const friendData = f.toJSON();
      // Return the friend user (not the current user)
      friendData.friend = friendData.requesterId === userId 
        ? friendData.addressee 
        : friendData.requester;
      delete friendData.requester;
      delete friendData.addressee;
      return friendData;
    });
  },
  updateStatus: async (id, status) => {
    const friend = await Friend.findByPk(id);
    if (!friend) return null;
    friend.status = status;
    if (status === 'accepted') {
      friend.acceptedAt = new Date();
    }
    await friend.save();
    return friend.toJSON();
  },
  delete: async (id) => {
    const friend = await Friend.findByPk(id);
    if (!friend) return null;
    await friend.destroy();
    return true;
  },
  deleteByPair: async (userId1, userId2) => {
    const friend = await Friend.findOne({
      where: {
        [Op.or]: [
          { requesterId: userId1, addresseeId: userId2 },
          { requesterId: userId2, addresseeId: userId1 }
        ]
      }
    });
    if (!friend) return null;
    await friend.destroy();
    return true;
  }
};

