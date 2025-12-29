const { successResponse, errorResponse, validationErrorResponse }
 = require("../utils/responses");
const { fetchAndSaveLeads, fetchStoredLeads, fetchLeadsByTelecallerId,saveWebhookLead,reassignLeadService } 
= require("../services/indiaMartLeadService");

const fetchLeadsController = async (req, res) => {
  try {
    const result = await fetchAndSaveLeads();
    const fetchTime = new Date().toLocaleString();
    if (result.error) return errorResponse(res, 500, result.error);

    successResponse(res, 200, {
      inserted: result.inserted,
      time: fetchTime,
      window: result.window,
      leads: result.leads
    }, `${result.inserted} leads inserted`);
  } catch (err) {
    errorResponse(res, err.status || 500, err.message || "Internal server error");
  }
};

const getAllLeadsController = async (req, res) => {
  try {
    const data = await fetchStoredLeads();
    successResponse(res, 200, data, "Leads fetched successfully");
  } catch (err) {
    errorResponse(res, err.status || 500, err.message || "Internal server error");
  }
};

const reassignLeadController = async (req, res) => {
  const { uniqueQueryId, telecallerName } = req.body;

  if (!uniqueQueryId || !telecallerName) {
    return validationErrorResponse(res, { uniqueQueryId, telecallerName }, "Missing required fields");
  }

  try {
    const result = await reassignLeadService(uniqueQueryId, telecallerName);
    successResponse(res, 200, result, `Lead reassigned successfully`);
  } catch (err) {
    errorResponse(res, err.status || 500, err.message || "Internal server error");
  }
};

const getLeadsByTelecallerIdController = async (req, res) => {
  const userId = parseInt(req.params.userId, 10);
  if (isNaN(userId)) return validationErrorResponse(res, { userId: "Invalid user ID" }, "Validation error");

  try {
    const leads = await fetchLeadsByTelecallerId(userId);
    successResponse(res, 200, { count: leads.length, leads }, "Leads fetched successfully");
  } catch (err) {
    errorResponse(res, err.status || 500, err.message || "Internal server error");
  }
};

const indiaMartWebhookController = async (req, res) => {
  try {
    console.log("🔎 Raw Webhook Payload:", req.body); // debug log

    const lead = req.body.RESPONSE; // ✅ Extract nested RESPONSE object

    if (!lead || !lead.UNIQUE_QUERY_ID) {
      throw new Error("Invalid payload: Missing RESPONSE or UNIQUE_QUERY_ID");
    }

    const result = await saveWebhookLead(lead);

    if (result.duplicate) {
      console.log("Duplicate lead ignored:", result.leadId);
      return res.status(200).send("SUCCESS");
    }

    console.log("Lead received:", result.leadId);
    res.status(200).send("SUCCESS");
  } catch (err) {
    console.error("Webhook Error:", err);
    res.status(500).send("ERROR");
  }
};



module.exports = { fetchLeadsController, getAllLeadsController, getLeadsByTelecallerIdController,reassignLeadController,indiaMartWebhookController };
