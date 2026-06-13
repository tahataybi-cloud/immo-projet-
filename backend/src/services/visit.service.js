import { query } from "../db/pool.js";

export const createVisit = async ({ propertyId, clientName, clientEmail, date, time, status = "pending" }) => {
  const result = await query(
    `INSERT INTO visits (property_id, client_name, client_email, date, time, status)
     VALUES ($1,$2,$3,$4,$5,$6)
     RETURNING *`,
    [propertyId, clientName, clientEmail, date, time, status]
  );
  return result.rows[0];
};

export const listVisitsForAgent = async (agentId) => {
  const result = await query(
    `SELECT v.*, p.title AS property_title
     FROM visits v
     JOIN properties p ON p.id = v.property_id
     WHERE p.agent_id = $1
     ORDER BY v.date ASC, v.time ASC`,
    [agentId]
  );
  return result.rows;
};

export const updateVisitStatus = async ({ visitId, agentId, status, date, time }) => {
  const result = await query(
    `UPDATE visits v
     SET status = $1,
         date = COALESCE($2, v.date),
         time = COALESCE($3, v.time),
         updated_at = NOW()
     FROM properties p
     WHERE v.id = $4 AND p.id = v.property_id AND p.agent_id = $5
     RETURNING v.*`,
    [status, date || null, time || null, visitId, agentId]
  );
  return result.rows[0];
};
