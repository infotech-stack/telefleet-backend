const pool = require('../db');

// 🔹 Create new user
const createUser = async ({ username, email, passwordHash, role }) => {
  const query = `
    INSERT INTO users (username, email, password_hash, role_id)
    VALUES ($1, $2, $3, (SELECT id FROM roles WHERE name = $4))
    RETURNING id, username, email, role_id, is_active, created_at
  `;
  const { rows } = await pool.query(query, [username, email, passwordHash, role]);
  return rows[0];
};


// 🔹 Update user dynamically
const updateUser = async (id, updateFields, values) => {
  const query = `
    UPDATE users
    SET ${updateFields.join(', ')}, updated_at = NOW()
    WHERE id = $${values.length}
    RETURNING id, username, email, is_active, role_id, created_at
  `;
  const { rows } = await pool.query(query, values);
  return rows[0];
};


// 🔹 Get all users with stats
// 🔹 Get all users with their lead counts
// 🔹 Get all users with stats: assigned leads + completed calls
const getAllUsers = async () => {
  const query = `
    SELECT 
      u.id,
      u.username,
      u.email,
      u.role_id,
      u.is_active,
      u.created_at,
      
      -- Total Assigned Leads
      COALESCE(COUNT(DISTINCT la.unique_query_id), 0) AS total_assigned_leads,
      
      -- Total Completed Calls
      COALESCE(COUNT(DISTINCT cl.id), 0) AS total_completed_calls,
      
      -- Total Pending Calls = Assigned - Completed
      (COALESCE(COUNT(DISTINCT la.unique_query_id), 0) - COALESCE(COUNT(DISTINCT cl.id), 0)) AS total_pending_calls

    FROM users u
    LEFT JOIN lead_assignments la ON u.id = la.user_id
    LEFT JOIN call_logs cl ON cl.telecaller_id = u.id
    
    GROUP BY u.id, u.username, u.email, u.role_id, u.is_active, u.created_at
    ORDER BY u.created_at DESC
  `;

  const { rows } = await pool.query(query);
  return rows;
};



// 🔹 Get user by ID
const findUserById = async (id) => {
  const query = `
    SELECT id, username, email, password_hash, role_id, is_active, created_at
    FROM users
    WHERE id = $1
  `;
  const { rows } = await pool.query(query, [id]);
  return rows[0];
};

// 🔹 Find user by username
const findUserByUsername = async (username) => {
  const query = `
    SELECT u.id, u.username, u.email, u.password_hash, 
           u.is_active, u.role_id, r.name as role
    FROM users u
    JOIN roles r ON u.role_id = r.id
    WHERE u.username = $1
  `;
  const { rows } = await pool.query(query, [username]);
  return rows[0];
};

// 🔹 Delete user
const deleteUser = async (id) => {
 await pool.query(`CALL delete_user_and_redistribute_leads($1)`, [id]);
};

module.exports = {
  createUser,
  updateUser,
  getAllUsers,
  findUserById,
  findUserByUsername,
  deleteUser
};
