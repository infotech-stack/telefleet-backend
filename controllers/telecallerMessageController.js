const { successResponse, errorResponse } = require("../utils/responses");
const {
  addMessage,
  fetchMessages,
  fetchMessagesByTelecaller,
  fetchMessageById,
  deleteMessage,
} = require("../services/telecallerMessageService");

// POST: telecaller sends a message
const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const telecaller_id = req.user.userId;
    const telecaller_name = req.user.username;

    if (!message) {
      return res.status(400).json({ success: false, message: "Message cannot be empty" });
    }

    const data = await addMessage(telecaller_id, telecaller_name, message);
    successResponse(res, 200, data, "Message sent successfully");
  } catch (err) {
    console.error("Controller Error (sendMessage):", err);
    errorResponse(res, err.status || 500, err.message || "Failed to send message");
  }
};

// GET: all messages (admin only)
const getMessages = async (req, res) => {
  try {
    const data = await fetchMessages();
    successResponse(res, 200, data, "Messages retrieved successfully");
  } catch (err) {
    console.error("Controller Error (getMessages):", err);
    errorResponse(res, err.status || 500, err.message || "Failed to fetch messages");
  }
};

// GET: all messages of logged-in telecaller
const getMyMessages = async (req, res) => {
  try {
    const telecaller_id = req.user.userId;
    const data = await fetchMessagesByTelecaller(telecaller_id);
    successResponse(res, 200, data, "Your messages retrieved successfully");
  } catch (err) {
    console.error("Controller Error (getMyMessages):", err);
    errorResponse(res, err.status || 500, err.message || "Failed to fetch your messages");
  }
};

// GET: single message by ID (must belong to telecaller)
const getMessageById = async (req, res) => {
  try {
    const telecaller_id = req.user.userId;
    const messageId = req.params.id;
    const data = await fetchMessageById(messageId, telecaller_id);

    if (!data) {
      return res.status(404).json({ success: false, message: "Message not found or not yours" });
    }

    successResponse(res, 200, data, "Message retrieved successfully");
  } catch (err) {
    console.error("Controller Error (getMessageById):", err);
    errorResponse(res, err.status || 500, err.message || "Failed to fetch message");
  }
};

// DELETE: remove message (must belong to telecaller)
const deleteMyMessage = async (req, res) => {
  try {
    const telecaller_id = req.user.userId;
    const messageId = req.params.id;
    const data = await deleteMessage(messageId, telecaller_id);

    if (!data) {
      return res.status(404).json({ success: false, message: "Message not found or not yours" });
    }

    successResponse(res, 200, data, "Message deleted successfully");
  } catch (err) {
    console.error("Controller Error (deleteMyMessage):", err);
    errorResponse(res, err.status || 500, err.message || "Failed to delete message");
  }
};

module.exports = {
  sendMessage,
  getMessages,
  getMyMessages,
  getMessageById,
  deleteMyMessage,
};
