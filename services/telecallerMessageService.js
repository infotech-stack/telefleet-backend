const {
  addMessage: modelAddMessage,
  fetchMessages: modelFetchMessages,
  fetchMessagesByTelecaller: modelFetchMessagesByTelecaller,
  fetchMessageById: modelFetchMessageById,
  deleteMessage: modelDeleteMessage,
} = require("../models/telecallerMessageModel");

// Add message
const addMessage = async (telecallerId, telecallerName, message) => {
  return await modelAddMessage(telecallerId, telecallerName, message);
};

// Fetch all messages (admin/supervisor only)
const fetchMessages = async () => {
  return await modelFetchMessages();
};

// Fetch all messages of a specific telecaller
const fetchMessagesByTelecaller = async (telecallerId) => {
  return await modelFetchMessagesByTelecaller(telecallerId);
};

// Fetch single message by ID (must belong to telecaller)
const fetchMessageById = async (messageId, telecallerId) => {
  return await modelFetchMessageById(messageId, telecallerId);
};

// Delete message (must belong to telecaller)
const deleteMessage = async (messageId, telecallerId) => {
  return await modelDeleteMessage(messageId, telecallerId);
};

module.exports = {
  addMessage,
  fetchMessages,
  fetchMessagesByTelecaller,
  fetchMessageById,
  deleteMessage,
};
