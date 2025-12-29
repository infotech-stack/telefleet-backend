const CallLogModel = require("../models/callLogModel");

// 🔹 Create Call Log
const createCallLog = async (data) => {
  const { leadId, telecallerId, callStatusId, leadOutcomeId, callDuration, notes } = data;

  if (!leadId || !telecallerId || !callStatusId) {
    const error = new Error("leadId, telecallerId, and callStatusId are required");
    error.type = "validation";
    error.details = { fields: "leadId, telecallerId, callStatusId" };
    throw error;
  }

  if (callDuration && callDuration < 0) {
    const error = new Error("callDuration must be positive");
    error.type = "validation";
    error.details = { fields: "callDuration" };
    throw error;
  }

  return await CallLogModel.createCallLog({
    leadId,
    telecallerId,
    callStatusId,
    leadOutcomeId,
    callDuration,
    notes,
  });
};

// 🔹 Get Call Logs by Lead
const getCallLogsByLead = async (leadId) => {
  if (!leadId) {
    const error = new Error("leadId is required");
    error.type = "validation";
    error.details = { fields: "leadId" };
    throw error;
  }

  return await CallLogModel.getCallLogsByLead(leadId);
};

// 🔹 Get All Call Logs
const getAllCallLogs = async () => {
  return await CallLogModel.getAllCallLogs();
};

// 🔹 Get Call Logs by Telecaller
const getCallLogsByTelecaller = async (telecallerId) => {
  if (!telecallerId) {
    const error = new Error("telecallerId is required");
    error.type = "validation";
    error.details = { fields: "telecallerId" };
    throw error;
  }
  return await CallLogModel.getCallLogsByTelecaller(telecallerId);
};

module.exports = {
  createCallLog,
  getCallLogsByLead,
  getAllCallLogs,
  getCallLogsByTelecaller
};
