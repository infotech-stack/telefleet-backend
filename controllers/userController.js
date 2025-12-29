const { successResponse, errorResponse, forbiddenResponse, notFoundResponse, validationErrorResponse} 
= require('../utils/responses');
const userService = require('../services/userService');

// ✅ Create user
const createUser = async (req, res, next) => {
  try {
    const newUser = await userService.createUser(req.body);
    successResponse(res, 201, newUser, 'User created successfully');
  } catch (err) {
    if (err.status === 400 && err.details) {
      validationErrorResponse(res, err.details, err.message);
    } else {
      errorResponse(res, err.status || 500, err.message || 'Internal server error');
    }
  }
};

// ✅ Update user
const updateUser = async (req, res, next) => {
  try {
    const updatedUser = await userService.updateUser(req.params.id, req.body);
    successResponse(res, 200, updatedUser, 'User updated successfully');
  } catch (err) {
    if (err.status === 400) {
      err.details 
        ? validationErrorResponse(res, err.details, err.message)
        : errorResponse(res, 400, err.message);
    } else if (err.status === 404) {
      notFoundResponse(res, err.message);
    } else {
      errorResponse(res, err.status || 500, err.message || 'Internal server error');
    }
  }
};

// ✅ Get all users
const getUsers = async (req, res, next) => {
  try {
    const users = await userService.getUsers();
    successResponse(res, 200, users);
  } catch (err) {
    errorResponse(res, err.status || 500, err.message || 'Internal server error');
  }
};

// ✅ Get user by ID (self or admin)
const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (req.user.role !== 'admin' && req.user.userId !== parseInt(id)) {
      return forbiddenResponse(res);
    }

    const user = await userService.getUserById(id);
    successResponse(res, 200, user);
  } catch (err) {
    if (err.status === 404) {
      notFoundResponse(res, err.message);
    } else {
      errorResponse(res, err.status || 500, err.message || 'Internal server error');
    }
  }
};

// ✅ Delete user
const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    await userService.deleteUser(parseInt(id), req.user.userId);
    successResponse(res, 200, null, 'User deleted successfully');
  } catch (err) {
    if (err.status === 400 || err.status === 404) {
      errorResponse(res, err.status, err.message);
    } else {
      errorResponse(res, err.status || 500, err.message || 'Internal server error');
    }
  }
};

module.exports = { 
  createUser, 
  updateUser, 
  getUsers, 
  getUserById, 
  deleteUser 
};