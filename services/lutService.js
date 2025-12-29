// services/lutService.js
const lutModel = require('../models/lutModel');

const fetchLookupTables = async () => {
  const [roles, leadStatuses, callStatuses, leadOutcomes] = await Promise.all([
    lutModel.getAllRoles(),
    lutModel.getLeadStatuses(),
    lutModel.getCallStatuses(),
    lutModel.getLeadOutcomes(),
  ]);

  return {
    roles,
    leadStatuses,
    callStatuses,
    leadOutcomes,
  };
};

module.exports = {
  fetchLookupTables,
};
