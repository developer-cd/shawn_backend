const User = require('../../models/sql/user.model');

module.exports = {
  create: async (data) => {
    const u = await User.create(data);
    return u.toJSON();
  },
  findByEmail: async (email) => {
    const user = await User.findOne({ where: { email } });
    return user ? user.toJSON() : null;
  },
  findByPhone: async (phone) => {
    const user = await User.findOne({ where: { phone } });
    return user ? user.toJSON() : null;
  },
  findById: async (id) => {
    const user = await User.findByPk(id);
    return user ? user.toJSON() : null;
  },
  findByEmailOrPhone: async (email, phone) => {
    const where = {};
    if (email) where.email = email;
    if (phone) where.phone = phone;
    const user = await User.findOne({ where });
    return user ? user.toJSON() : null;
  },
  update: async (id, data) => {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.update(data);
    return user.toJSON();
  },
  markEmailVerified: async (id) => {
    const u = await User.findByPk(id);
    if (!u) return null;
    u.isEmailVerified = true;
    await u.save();
    return u.toJSON();
  },
  markPhoneVerified: async (id) => {
    const u = await User.findByPk(id);
    if (!u) return null;
    u.isPhoneVerified = true;
    await u.save();
    return u.toJSON();
  },
  updateLastLogin: async (id) => {
    const u = await User.findByPk(id);
    if (!u) return null;
    u.lastLoginAt = new Date();
    await u.save();
    return u.toJSON();
  }
};
