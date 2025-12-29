const pool = require("../db"); // pg Pool instance

// Utility: Convert HH:MM:SS -> Postgres interval string
const toInterval = (duration) => {
  if (!duration) return null;
  const [h, m, s] = duration.split(":").map(Number);
  return `${h || 0} hours ${m || 0} minutes ${s || 0} seconds`;
};

const createCallLog = async ({ 
  leadId, 
  telecallerId, 
  callStatusId, 
  leadOutcomeId, 
  callDuration, 
  notes 
}) => {
  const query = `
    INSERT INTO call_logs 
      (lead_id, telecaller_id, call_status_id, lead_outcome_id, call_duration, notes) 
    VALUES ($1, $2, $3, $4, $5::interval, $6)
    RETURNING *;
  `;
  const values = [
    leadId, 
    telecallerId, 
    callStatusId, 
    leadOutcomeId || null, 
    toInterval(callDuration), 
    notes || null
  ];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

const getCallLogsByLead = async (leadId) => {
  const query = `
    SELECT cl.*, cs.name AS call_status, lo.name AS lead_outcome
    FROM call_logs cl
    LEFT JOIN call_statuses cs ON cs.id = cl.call_status_id
    LEFT JOIN lead_outcomes lo ON lo.id = cl.lead_outcome_id
    WHERE cl.lead_id = $1
    ORDER BY cl.call_time DESC;
  `;
  const { rows } = await pool.query(query, [leadId]);
  return rows;
};

const getAllCallLogsQuery = async () => {
  const query = `
    SELECT 
      cl.id,
      cl.call_time,
      cl.call_duration,
      cl.notes,
      
      -- Telecaller
      u.username AS telecaller_name,
      
      -- Lead details (from indiamart_leads)
      l.sender_name,
      l.sender_mobile,
      l.sender_address,
      l.query_mcat_name AS category,
      
      -- Status / Outcome
      cs.name AS call_status,
      lo.name AS lead_outcome

    FROM call_logs cl
    INNER JOIN indiamart_leads l ON l.id = cl.lead_id
    INNER JOIN users u ON u.id = cl.telecaller_id
    LEFT JOIN call_statuses cs ON cs.id = cl.call_status_id
    LEFT JOIN lead_outcomes lo ON lo.id = cl.lead_outcome_id
    ORDER BY cl.call_time DESC;
  `;

  const { rows } = await pool.query(query);
  return rows;
};

const getCallLogTotals = async () => {
  const query = `
    SELECT
      COUNT(*) AS total_calls,
      COUNT(*) FILTER (WHERE cs.name = 'completed') AS completed_calls,
      COUNT(*) FILTER (WHERE cs.name != 'completed') AS not_picked,
      COUNT(*) FILTER (WHERE lo.name = 'interested') AS interested_leads
    FROM call_logs cl
    LEFT JOIN call_statuses cs ON cs.id = cl.call_status_id
    LEFT JOIN lead_outcomes lo ON lo.id = cl.lead_outcome_id;
  `;
  const { rows } = await pool.query(query);
  return rows[0];
};


// ✅ New combined function
const getAllCallLogs = async () => {
  const logs = await getAllCallLogsQuery();
  const totals = await getCallLogTotals();
  return { logs, totals };
};

const getCallLogsByTelecallerID = async (telecallerId) => {
  const query = `
    SELECT 
      cl.id,
      cl.call_time,
      cl.call_duration,
      cl.notes,
      
      -- Lead details
      l.sender_name,
      l.sender_mobile,
      
      -- Call status (picked / not picked / completed)
      cs.name AS call_status,
      
      -- Lead outcome (interested / not interested etc.)
      lo.name AS lead_outcome
      
    FROM call_logs cl
    INNER JOIN indiamart_leads l ON l.id = cl.lead_id
    LEFT JOIN call_statuses cs ON cs.id = cl.call_status_id
    LEFT JOIN lead_outcomes lo ON lo.id = cl.lead_outcome_id
    WHERE cl.telecaller_id = $1
    ORDER BY cl.call_time DESC;
  `;

  const { rows } = await pool.query(query, [telecallerId]);
  return rows;
};
const getCallLogTotalsByTelecaller = async (telecallerId) => {
  const query = `
    SELECT
      COUNT(*) AS total_calls,
      COUNT(*) FILTER (WHERE cs.name = 'completed') AS completed_calls,
      COUNT(*) FILTER (WHERE cs.name != 'completed') AS not_picked,
      COUNT(*) FILTER (WHERE lo.name = 'interested') AS interested_leads
    FROM call_logs cl
    LEFT JOIN call_statuses cs ON cs.id = cl.call_status_id
    LEFT JOIN lead_outcomes lo ON lo.id = cl.lead_outcome_id
    WHERE cl.telecaller_id = $1;
  `;
  const { rows } = await pool.query(query, [telecallerId]);
  return rows[0];
};

const getCallLogsByTelecaller = async (telecallerId) => {
  const logs = await getCallLogsByTelecallerID(telecallerId);
  const totals = await getCallLogTotalsByTelecaller(telecallerId);
  return { logs, totals };
};


module.exports = { createCallLog, getCallLogsByLead ,getAllCallLogs,getCallLogsByTelecaller};
