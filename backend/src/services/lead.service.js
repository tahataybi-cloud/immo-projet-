import { query } from "../db/pool.js";

export const createLead = async ({ name, email, phone, message, propertyId }) => {
  const result = await query(
    `INSERT INTO leads (name, email, phone, message, property_id)
     VALUES ($1,$2,$3,$4,$5)
     RETURNING *`,
    [name, email, phone, message, propertyId]
  );
  return result.rows[0];
};

export const listLeadsForAgent = async (agentId) => {
  const result = await query(
    `SELECT l.*, p.title AS property_title
     FROM leads l
     JOIN properties p ON p.id = l.property_id
     WHERE p.agent_id = $1
     ORDER BY l.created_at DESC`,
    [agentId]
  );
  return result.rows;
};
