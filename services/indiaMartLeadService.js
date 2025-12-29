const cron = require("node-cron");
const { insertLead, getAllLeads, getLeadsByTelecallerId,reassignLead } = require("../models/indiaMartModel");

// Convert Date to IndiaMART API format YYYY-MM-DD HH:MM:SS in IST
function formatIST(date) {
  if (!(date instanceof Date) || isNaN(date)) {
    throw new Error("Invalid date passed to formatIST()");
  }
  const istDate = new Date(date.getTime() + (5.5 * 60 * 60 * 1000));
  const yyyy = istDate.getUTCFullYear();
  const mm = String(istDate.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(istDate.getUTCDate()).padStart(2, "0");
  const hh = String(istDate.getUTCHours()).padStart(2, "0");
  const min = String(istDate.getUTCMinutes()).padStart(2, "0");
  const ss = String(istDate.getUTCSeconds()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
}

// Fetch & Save Leads
async function fetchAndSaveLeads(startDate, endDate) {
  const start = startDate || new Date(new Date().setHours(0, 0, 0, 0));
  const end = endDate || new Date();
  const apiUrl = "https://mapi.indiamart.com/wservce/crm/crmListing/v2/";

  try {
    const response = await fetch(
      `${apiUrl}?glusr_crm_key=${process.env.INDIAMART_KEY}` +
      `&start_time=${formatIST(start)}` +
      `&end_time=${formatIST(end)}` +
      `&limit=100&start=0`
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const leads = data.RESPONSE || [];

    let insertedCount = 0;
    for (let lead of leads) {
      try {
        await insertLead(lead);
        insertedCount++;
      } catch (err) {
        if (err.code !== "23505") throw err; // skip duplicates
      }
    }

    console.log(
      `✅ Fetched ${leads.length}, Inserted ${insertedCount} | Window: ${formatIST(start)} → ${formatIST(end)}`
    );

    return {
      fetched: leads.length,
      inserted: insertedCount,
      leads,
      window: { start: formatIST(start), end: formatIST(end) }
    };
  } catch (err) {
    console.error("❌ Fetch Error:", err.message);
    return { fetched: 0, inserted: 0, leads: [], error: err.message };
  }
}

/* ===============================
   CRON JOBS
================================= */

// ⏳ Every hour: fetch current day's leads
cron.schedule("0 * * * *", async () => {
  console.log("⏳ CRON TRIGGERED: Hourly IndiaMART fetch...");
  try {
    await fetchAndSaveLeads();
  } catch (err) {
    console.error("❌ CRON ERROR (hourly):", err.message);
  }
});

// 🌙 At midnight: fetch yesterday's leads
cron.schedule("0 0 * * *", async () => {
  console.log("🌙 CRON TRIGGERED: Fetching yesterday's leads...");
  try {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const start = new Date(yesterday.setHours(0, 0, 0, 0));
    const end = new Date(yesterday.setHours(23, 59, 59, 999));

    await fetchAndSaveLeads(start, end);
    console.log(`🌙 Completed yesterday fetch: ${formatIST(start)} → ${formatIST(end)}`);
  } catch (err) {
    console.error("❌ CRON ERROR (yesterday):", err.message);
  }
});

/* ===============================
   EXPORT HELPERS
================================= */
const fetchStoredLeads = async () => getAllLeads();
const fetchLeadsByTelecallerId = async (userId) => getLeadsByTelecallerId(userId);
const reassignLeadService = async (uniqueQueryId, telecallerName) => {
  if (!uniqueQueryId || !telecallerName) {
    throw new Error("Missing uniqueQueryId or telecallerName");
  }

  try {
    await reassignLead(uniqueQueryId, telecallerName);
    return { success: true, message: `Lead ${uniqueQueryId} reassigned to ${telecallerName}` };
  } catch (err) {
    throw new Error(err.message || "Failed to reassign lead");
  }
};

// ✅ Store a single webhook lead service
const saveWebhookLead = async (lead) => {
  let uniqueId = lead.UNIQUE_QUERY_ID;

  // 🔹 Normalize UNIQUE_QUERY_ID if it comes as "[51 48 52...]"
  if (uniqueId && typeof uniqueId === "string" && /^\[.*\]$/.test(uniqueId)) {
    uniqueId = uniqueId
      .replace(/[\[\]]/g, "") // remove square brackets
      .trim()
      .split(/\s+/) // split by spaces
      .map((num) => String.fromCharCode(Number(num))) // convert ASCII → char
      .join(""); // join into string
  }

  if (!uniqueId) {
    throw new Error("Invalid payload: Missing UNIQUE_QUERY_ID");
  }

  // ✅ Replace with normalized value
  lead.UNIQUE_QUERY_ID = uniqueId;

  try {
    await insertLead(lead);
    return { success: true, leadId: uniqueId };
  } catch (err) {
    if (err.code === "23505") {
      // duplicate key (Postgres unique constraint)
      return { success: false, duplicate: true, leadId: uniqueId };
    }
    throw err;
  }
};


module.exports = { fetchAndSaveLeads, fetchStoredLeads, fetchLeadsByTelecallerId,saveWebhookLead,reassignLeadService  };
