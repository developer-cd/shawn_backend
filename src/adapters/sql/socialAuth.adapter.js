const SocialAuth = require('../../models/sql/socialAuth.model');

module.exports = {
  create: async (data) => {
    const sa = await SocialAuth.create(data);
    return sa.toJSON();
  },
  findByProvider: async (provider, providerId) => {
    const sa = await SocialAuth.findOne({ 
      where: { provider, providerId } 
    });
    return sa ? sa.toJSON() : null;
  },
  findByUserId: async (userId) => {
    const socialAuths = await SocialAuth.findAll({ 
      where: { userId } 
    });
    return socialAuths.map(sa => sa.toJSON());
  },
  findByUserIdAndProvider: async (userId, provider) => {
    const sa = await SocialAuth.findOne({ 
      where: { userId, provider } 
    });
    return sa ? sa.toJSON() : null;
  },
  update: async (id, data) => {
    const sa = await SocialAuth.findByPk(id);
    if (!sa) return null;
    await sa.update(data);
    return sa.toJSON();
  },
  delete: async (id) => {
    const sa = await SocialAuth.findByPk(id);
    if (!sa) return null;
    await sa.destroy();
    return true;
  }
};

