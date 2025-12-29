const { successResponse, errorResponse } = require('../utils/responses');
const lutService = require('../services/lutService');

const getAllLookups = async (req, res, next) => {
  try {
    const data = await lutService.fetchLookupTables();
    successResponse(res, 200, data, 'Lookup tables fetched successfully');
  } catch (err) {
    errorResponse(res, err.status || 500, err.message || 'Internal server error');
  }
};

module.exports = { getAllLookups };
