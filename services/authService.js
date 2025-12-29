const jwt = require('jsonwebtoken');
const { comparePassword } = require('../utils/crypto');
const { findUserByUsername } = require('../models/userModel');

const loginUser = async (username, password) => {
  const user = await findUserByUsername(username);

  if (!user) return { error: 'Invalid credentials' };
  if (!user.is_active) return { error: 'Account deactivated. Please contact admin.' };

  const isValid = await comparePassword(password, user.password_hash);
  if (!isValid) return { error: 'Invalid credentials' };

  // Create JWT
  const token = jwt.sign(
    { userId: user.id, username: user.username, role: user.role, role_id: user.role_id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
  );

  return { user, token };
};

module.exports = { loginUser };
