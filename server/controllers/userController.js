const { User } = require('../models');
const { sendResponse } = require('../utils/response');

async function getProfile(req, res, next) {
  try {
    const user = await User.findByPk(req.user.id, { attributes: ['id', 'email', 'avatar', 'role', 'createdAt'] });
    sendResponse(res, user);
  } catch (error) {
    next(error);
  }
}

async function updateProfile(req, res, next) {
  try {
    const user = await User.findByPk(req.user.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    await user.update({ avatar: req.body.avatar || user.avatar });
    sendResponse(res, { id: user.id, email: user.email, avatar: user.avatar, role: user.role }, 'Profile updated');
  } catch (error) {
    next(error);
  }
}

module.exports = { getProfile, updateProfile };
