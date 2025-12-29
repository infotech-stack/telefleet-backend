const { hashPassword } = require('../utils/crypto');
const { userCreateSchema, userUpdateSchema } = require('../utils/validators');
const userModel = require('../models/userModel');

// 🔹 Create user service
const createUser = async (data) => {
  const { error } = userCreateSchema.validate(data);
  if (error) throw { status: 400, message: 'Validation failed', details: error.details };

  const { username, email, password, role } = data;

  // check duplicate username/email
  const existing = await userModel.findUserByUsername(username);
  if (existing && (existing.username === username || existing.email === email)) {
    throw { status: 400, message: 'Username or email already exists' };
  }

  const passwordHash = await hashPassword(password);
  return await userModel.createUser({ username, email, passwordHash, role });
};

// 🔹 Update user service
const updateUser = async (id, data) => {
  const { error } = userUpdateSchema.validate(data);
  if (error) throw { status: 400, message: 'Validation failed', details: error.details };

  const { username, email, password, role, is_active } = data;

  let passwordHash = null;
  if (password) passwordHash = await hashPassword(password);

  const updateFields = [];
  const values = [];
  let paramIndex = 1;

  if (username) {
    updateFields.push(`username = $${paramIndex++}`);
    values.push(username);
  }
  if (email) {
    updateFields.push(`email = $${paramIndex++}`);
    values.push(email);
  }
  if (passwordHash) {
    updateFields.push(`password_hash = $${paramIndex++}`);
    values.push(passwordHash);
  }
  if (typeof is_active === 'boolean') {
    updateFields.push(`is_active = $${paramIndex++}`);
    values.push(is_active);
  }
  if (role) {
    updateFields.push(`role_id = (SELECT id FROM roles WHERE name = $${paramIndex++})`);
    values.push(role);
  }

  if (updateFields.length === 0) {
    throw { status: 400, message: 'No fields provided to update' };
  }

  values.push(id);
  return await userModel.updateUser(id, updateFields, values);
};

// 🔹 Get all users
const getUsers = async () => await userModel.getAllUsers();

// 🔹 Get user by ID
const getUserById = async (id) => {
  const user = await userModel.findUserById(id);
  if (!user) throw { status: 404, message: 'User not found' };
  return user;
};

// 🔹 Delete user
const deleteUser = async (id, currentUserId) => {
  if (id === currentUserId) {
    throw { status: 400, message: 'Cannot delete your own account' };
  }

  const user = await userModel.findUserById(id);
  if (!user) throw { status: 404, message: 'User not found' };

  await userModel.deleteUser(id);
  return { message: 'User deleted successfully' };
};

module.exports = {
  createUser,
  updateUser,
  getUsers,
  getUserById,
  deleteUser
};
