const crypto = require('crypto');
const pool = require('../db');

// Compare password with PostgreSQL crypt format
const comparePassword = async (plainPassword, hash) => {
  try {
    // IMPORTANT: Parameter order is CRUCIAL
    const { rows } = await pool.query(
      'SELECT crypt($1, $2) = $2 AS match',
      [plainPassword, hash]
    );
    

    return rows[0].match;
  } catch (err) {
    console.error('Password comparison error:', err);
    return false;
  }
};

// Create password hash using PostgreSQL crypt
const hashPassword = async (password) => {
  const hashQuery = 'SELECT crypt($1, gen_salt(\'bf\', 10)) AS hash';
  const { rows } = await pool.query(hashQuery, [password]);
  return rows[0].hash;
};

// Generate random secure password
const generateSecurePassword = (length = 16) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
  const randomBytes = crypto.randomBytes(length);
  let result = '';
  
  for (let i = 0; i < length; i++) {
    result += chars[randomBytes[i] % chars.length];
  }
  
  return result;
};

module.exports = { 
  comparePassword, 
  hashPassword, 
  generateSecurePassword 
};