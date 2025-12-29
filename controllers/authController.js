const { loginSchema } = require('../utils/validators');
const { loginUser } = require('../services/authService');
const {
  successResponse,
  errorResponse,
  validationErrorResponse,
  unauthorizedResponse
} = require('../utils/responses');

const login = async (req, res) => {
  try {
    // Input validation
    const { error } = loginSchema.validate(req.body);
    if (error) {
      return validationErrorResponse(res, error.details, 'Validation failed');
    }

    const { username, password } = req.body;
    const result = await loginUser(username, password);

    if (result.error) {
      return unauthorizedResponse(res, result.error);
    }

    // Set secure HTTP-only cookie
    res.cookie('token', result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: parseInt(process.env.JWT_COOKIE_EXPIRES) || 3600000
    });

    successResponse(res, 200, {
      user: {
        id: result.user.id,
        username: result.user.username,
        email: result.user.email,
        role: result.user.role,
        role_id: result.user.role_id
      },
      token: result.token
    }, 'Login successful');
  } catch (err) {
    console.error('Login error:', err);
    errorResponse(
      res, 
      500, 
      'Internal server error',
      process.env.NODE_ENV === 'development' ? err.message : undefined,
      'AUTH_LOGIN_ERROR'
    );
  }
};

const logout = (req, res) => {
  res.clearCookie('token');
  successResponse(res, 200, null, 'Logged out successfully');
};

module.exports = { login, logout };