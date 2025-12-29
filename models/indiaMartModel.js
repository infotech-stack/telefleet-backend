// models/indiamartLead.model.js
import pool from "../db.js";

// Insert new lead
export const insertLead = async (lead) => {
  const query = `
    INSERT INTO indiamart_leads (
      unique_query_id, query_type, query_time, sender_name, sender_mobile, sender_email,
      subject, sender_company, sender_address, sender_city, sender_state, sender_pincode,
      sender_country_iso, sender_mobile_alt, sender_phone, sender_phone_alt, sender_email_alt,
      query_product_name, query_message, query_mcat_name, call_duration, receiver_mobile, receiver_catalog
    )
    VALUES (
      $1,$2,$3,$4,$5,$6,
      $7,$8,$9,$10,$11,$12,
      $13,$14,$15,$16,$17,
      $18,$19,$20,$21,$22,$23
    )
    ON CONFLICT (unique_query_id) DO NOTHING
  `;

  // Clean query_time
  const safeTime =
    lead.QUERY_TIME && lead.QUERY_TIME.trim() !== "" ? lead.QUERY_TIME : null;

  const values = [
    lead.UNIQUE_QUERY_ID,
    lead.QUERY_TYPE || null,
    safeTime,
    lead.SENDER_NAME || null,
    lead.SENDER_MOBILE || null,
    lead.SENDER_EMAIL || null,
    lead.SUBJECT || null,
    lead.SENDER_COMPANY || null,
    lead.SENDER_ADDRESS || null,
    lead.SENDER_CITY || null,
    lead.SENDER_STATE || null,
    lead.SENDER_PINCODE || null,
    lead.SENDER_COUNTRY_ISO || null,
    lead.SENDER_MOBILE_ALT || null,
    lead.SENDER_PHONE || null,
    lead.SENDER_PHONE_ALT || null,
    lead.SENDER_EMAIL_ALT || null,
    lead.QUERY_PRODUCT_NAME || null,
    lead.QUERY_MESSAGE || null,
    lead.QUERY_MCAT_NAME || null,
    lead.CALL_DURATION || null,
    lead.RECEIVER_MOBILE || null,
    lead.RECEIVER_CATALOG || null,
  ];

  return pool.query(query, values);
};

// Get all leads with latest assignment
export const getAllLeads = async () => {
  const query = `SELECT public.get_all_leads_with_counts() AS result;`;
  const result = await pool.query(query);

  // function already returns a JSONB, so parse it
  return result.rows[0].result;
};

export const reassignLead = async (uniqueQueryId, telecallerName) => {
  const query = `
    SELECT public.reassign_lead_by_name($1, $2);
  `;
  const result = await pool.query(query, [uniqueQueryId, telecallerName]);
  return result.rows[0];
};

// Get leads for a specific telecaller
export const getLeadsByTelecallerId = async (userId) => {
  const query = `SELECT public.get_leads_with_counts_by_user($1) AS result;`;
  const { rows } = await pool.query(query, [userId]);

  // Cast JSONB result into your TS interface
  return rows[0].result ;
};
