const { successResponse, errorResponse, validationErrorResponse } = require("../utils/responses");
const callLogService = require("../services/callLogService");

// 🔹 Create new call log
const createCallLog = async (req, res) => {
  try {
    const newLog = await callLogService.createCallLog(req.body);
    successResponse(res, 201, newLog, "Call log created successfully");
  } catch (err) {
    if (err.type === "validation") {
      return validationErrorResponse(res, err.details, "Validation error");
    }
    errorResponse(res, err.status || 500, err.message || "Internal server error");
  }
};

// 🔹 Get call logs by lead
const getCallLogsByLead = async (req, res) => {
  try {
    const logs = await callLogService.getCallLogsByLead(req.params.leadId);
    successResponse(res, 200, logs, "Call logs fetched successfully");
  } catch (err) {
    errorResponse(res, err.status || 500, err.message || "Internal server error");
  }
};

// 🔹 Get all call logs
const getAllCallLogs = async (req, res) => {
  try {
    const logs = await callLogService.getAllCallLogs();
    successResponse(res, 200, logs, "All call logs fetched successfully");
  } catch (err) {
    errorResponse(res, err.status || 500, err.message || "Internal server error");
  }
};
// 🔹 Get call logs by telecaller
const getCallLogsByTelecaller = async (req, res) => {
  try {
    const logs = await callLogService.getCallLogsByTelecaller(req.params.telecallerId);
    successResponse(res, 200, logs, "Telecaller call logs fetched successfully");
  } catch (err) {
    errorResponse(res, err.status || 500, err.message || "Internal server error");
  }
};
module.exports = { createCallLog, getCallLogsByLead, getAllCallLogs,getCallLogsByTelecaller };
