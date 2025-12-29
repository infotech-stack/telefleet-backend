const pool = require("../db");

// Create new message
const addMessage = async (telecallerId, telecallerName, message) => {
  const query = `
    INSERT INTO public.telecaller_messages (telecaller_id, telecaller_name, message)
    VALUES ($1, $2, $3)
    RETURNING *;
  `;
  const values = [telecallerId, telecallerName, message];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

// Get all messages (admin/supervisor only)
const fetchMessages = async () => {
  const query = `
    SELECT tm.id, tm.telecaller_id, tm.telecaller_name, tm.message, tm.created_at
    FROM public.telecaller_messages tm
    ORDER BY tm.created_at DESC;
  `;
  const { rows } = await pool.query(query);
  return rows;
};

// Get messages by telecaller ID (for self)
const fetchMessagesByTelecaller = async (telecallerId) => {
  const query = `
    SELECT tm.id, tm.telecaller_id, tm.telecaller_name, tm.message, tm.created_at
    FROM public.telecaller_messages tm
    WHERE tm.telecaller_id = $1
    ORDER BY tm.created_at DESC;
  `;
  const { rows } = await pool.query(query, [telecallerId]);
  return rows;
};

// Get specific message (by ID + telecaller for security)
const fetchMessageById = async (messageId, telecallerId) => {
  const query = `
    SELECT tm.id, tm.telecaller_id, tm.telecaller_name, tm.message, tm.created_at
    FROM public.telecaller_messages tm
    WHERE tm.id = $1 AND tm.telecaller_id = $2;
  `;
  const { rows } = await pool.query(query, [messageId, telecallerId]);
  return rows[0];
};

// Delete specific message (only by owner)
const deleteMessage = async (messageId, telecallerId) => {
  const query = `
    DELETE FROM public.telecaller_messages
    WHERE id = $1 AND telecaller_id = $2
    RETURNING *;
  `;
  const { rows } = await pool.query(query, [messageId, telecallerId]);
  return rows[0];
};

module.exports = {
  addMessage,
  fetchMessages,
  fetchMessagesByTelecaller,
  fetchMessageById,
  deleteMessage,
};
