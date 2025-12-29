const { successResponse, errorResponse } = require('../utils/responses');
const { getAllRoles } = require('../models/roleModel');

const getRoles = async (req, res, next) => {
  try {
    const roles = await getAllRoles();
    successResponse(res, 200, roles, 'Roles fetched successfully');
  } catch (err) {
    errorResponse(res, err.status || 500, err.message || 'Internal server error');
  }
};

module.exports = { getRoles };
