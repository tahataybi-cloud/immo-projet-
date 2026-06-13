import { query } from "../db/pool.js";

export const createProperty = async (payload) => {
  const { title, description, price, location, size, type, bedrooms, status, images, agentId } = payload;
  const result = await query(
    `INSERT INTO properties (title, description, price, location, size, type, bedrooms, status, images, agent_id)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
     RETURNING *`,
    [title, description, price, location, size, type, bedrooms, status, images, agentId]
  );
  return result.rows[0];
};

export const updateProperty = async (id, agentId, payload) => {
  const { title, description, price, location, size, type, bedrooms, status, images } = payload;
  const result = await query(
    `UPDATE properties
     SET title=$1, description=$2, price=$3, location=$4, size=$5, type=$6, bedrooms=$7, status=$8, images=$9, updated_at=NOW()
     WHERE id=$10 AND agent_id=$11
     RETURNING *`,
    [title, description, price, location, size, type, bedrooms, status, images, id, agentId]
  );
  return result.rows[0];
};

export const deleteProperty = async (id, agentId) => {
  const result = await query(`DELETE FROM properties WHERE id=$1 AND agent_id=$2 RETURNING id`, [id, agentId]);
  return result.rows[0];
};

export const getPropertyById = async (id) => {
  const result = await query(
    `SELECT p.*, u.name AS agent_name
     FROM properties p
     LEFT JOIN users u ON u.id = p.agent_id
     WHERE p.id = $1`,
    [id]
  );
  return result.rows[0];
};

export const listProperties = async ({ minPrice, maxPrice, location, type, status, agentId }) => {
  const where = [];
  const values = [];

  if (minPrice) {
    values.push(minPrice);
    where.push(`price >= $${values.length}`);
  }
  if (maxPrice) {
    values.push(maxPrice);
    where.push(`price <= $${values.length}`);
  }
  if (location) {
    values.push(`%${location}%`);
    where.push(`location ILIKE $${values.length}`);
  }
  if (type) {
    values.push(type);
    where.push(`type = $${values.length}`);
  }
  if (status) {
    values.push(status);
    where.push(`status = $${values.length}`);
  }
  if (agentId) {
    values.push(agentId);
    where.push(`agent_id = $${values.length}`);
  }

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const result = await query(
    `SELECT * FROM properties ${whereSql} ORDER BY created_at DESC`,
    values
  );
  return result.rows;
};

export const incrementPropertyView = async (propertyId) => {
  await query(`UPDATE properties SET views = views + 1 WHERE id = $1`, [propertyId]);
};
