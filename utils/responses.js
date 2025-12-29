/**
 * Standard success response format
 * @param {Object} res - Express response object
 * @param {number} status - HTTP status code
 * @param {Object|Array} data - Response data payload
 * @param {string} [message] - Optional success message
 */
export function successResponse(res, status, data, message = null) {
  const response = { success: true };
  if (message) response.message = message;
  response.data = data;
  return res.status(status).json(response);
}

/**
 * Standard error response format
 * @param {Object} res - Express response object
 * @param {number} status - HTTP status code
 * @param {string} message - Error message
 * @param {Object} [details] - Optional error details
 * @param {string} [code] - Optional error code
 */
export function errorResponse(res, status, message, details = null, code = null) {
  const response = { 
    success: false,
    message 
  };
  if (details) response.details = details;
  if (code) response.code = code;
  return res.status(status).json(response);
}

/**
 * Forbidden access response
 * @param {Object} res - Express response object
 * @param {string} [message] - Optional custom message
 */
export function forbiddenResponse(res, message = 'Forbidden: Access denied') {
  return this.errorResponse(res, 403, message);
}

/**
 * Not found response
 * @param {Object} res - Express response object
 * @param {string} [message] - Optional custom message
 */
export function notFoundResponse(res, message = 'Resource not found') {
  return this.errorResponse(res, 404, message);
}

/**
 * Validation error response
 * @param {Object} res - Express response object
 * @param {Object} details - Validation error details
 * @param {string} [message] - Optional custom message
 */
export function validationErrorResponse(res, details, message = 'Validation failed') {
  return this.errorResponse(res, 400, message, details);
}