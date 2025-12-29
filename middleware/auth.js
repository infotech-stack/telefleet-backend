/**
 * middlewares/auth.js
 * Authentication & Authorization Middleware
 */

const jwt = require('jsonwebtoken');
const pool = require('../db');
require('dotenv').config({ path: 'env/.env.development' });
const { errorResponse } = require('../utils/responses'); // <-- For standardized error response

/**
 * =====================
 * Authentication Middleware
 * =====================
 * Verifies JWT, checks if user exists and is active, attaches user info to req.user
 */
const authenticate = async (req, res, next) => {
  try {
    // Extract token from cookie or Bearer token
    const token =
      req.cookies?.token ||
      (req.headers.authorization?.startsWith('Bearer ')
        ? req.headers.authorization.split(' ')[1]
        : null);

    if (!token) {
      return errorResponse(res, 401, 'Authentication required');
    }

    // Verify and decode token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return errorResponse(res, 401, 'Session expired. Please log in again.');
      }
      if (err.name === 'JsonWebTokenError') {
        return errorResponse(res, 401, 'Invalid token');
      }
      throw err; // any other JWT error
    }

    // Check if user still exists and is active in DB
    const { rows } = await pool.query(
      `
      SELECT u.id, u.username, u.is_active, r.name AS role
      FROM users u
      JOIN roles r ON u.role_id = r.id
      WHERE u.id = $1
      `,
      [decoded.userId]
    );

    if (rows.length === 0 || !rows[0].is_active) {
      return errorResponse(res, 401, 'User account not found or inactive');
    }

    // Attach user info to request object
    req.user = {
      userId: rows[0].id,
      username: rows[0].username,
      role: rows[0].role
    };

    next();
  } catch (err) {
    next(err);
  }
};

/**
 * =====================
 * Role-based Authorization Middleware
 * =====================
 * Accepts array of roles that can access the route
 */
const authorize = (roles = []) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return errorResponse(res, 403, 'Forbidden: Insufficient permissions');
    }
    next();
  };
};

/**
 * =====================
 * Quick Authorization Helpers
 * =====================
 */
const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return errorResponse(res, 403, 'Forbidden: Admin access only');
  }
  next();
};

const isSelfOrAdmin = (req, res, next) => {
  if (req.user.role !== 'admin' && req.user.userId !== parseInt(req.params.id, 10)) {
    return errorResponse(res, 403, 'Forbidden: You can only access your own data');
  }
  next();
};

module.exports = { authenticate, authorize, isAdmin, isSelfOrAdmin };
