const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { accessTokenExpiresIn, refreshTokenExpiresIn } = require('../config/jwt');

function generateToken(user, secret, expiresIn) {
  return jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn });
}

async function register(req, res, next) {
  try {
    const { email, password, avatar } = req.body;
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ success: false, message: 'Email already in use' });
    }
    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ email, password: hashed, avatar });
    const accessToken = generateToken(user, process.env.JWT_SECRET, accessTokenExpiresIn);
    const refreshToken = generateToken(user, process.env.JWT_REFRESH_SECRET, refreshTokenExpiresIn);
    res.status(201).json({
      success: true,
      data: {
        user: { id: user.id, email: user.email, role: user.role, avatar: user.avatar },
        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const accessToken = generateToken(user, process.env.JWT_SECRET, accessTokenExpiresIn);
    const refreshToken = generateToken(user, process.env.JWT_REFRESH_SECRET, refreshTokenExpiresIn);
    res.json({
      success: true,
      data: {
        user: { id: user.id, email: user.email, role: user.role, avatar: user.avatar },
        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    next(error);
  }
}

async function refresh(req, res, next) {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ success: false, message: 'Refresh token required' });
    }
    const payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await User.findByPk(payload.id);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid refresh token' });
    }
    const accessToken = generateToken(user, process.env.JWT_SECRET, accessTokenExpiresIn);
    res.json({ success: true, data: { accessToken } });
  } catch (error) {
    next(error);
  }
}

module.exports = { register, login, refresh };
