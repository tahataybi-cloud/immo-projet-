import { query } from "../db/pool.js";

export const getDashboardStats = async (agentId) => {
  const [properties, leads, upcomingVisits] = await Promise.all([
    query(`SELECT COUNT(*)::int AS count FROM properties WHERE agent_id = $1`, [agentId]),
    query(
      `SELECT COUNT(*)::int AS count
       FROM leads l
       JOIN properties p ON p.id = l.property_id
       WHERE p.agent_id = $1`,
      [agentId]
    ),
    query(
      `SELECT COUNT(*)::int AS count
       FROM visits v
       JOIN properties p ON p.id = v.property_id
       WHERE p.agent_id = $1 AND v.date >= CURRENT_DATE`,
      [agentId]
    ),
  ]);

  return {
    properties: properties.rows[0].count,
    leads: leads.rows[0].count,
    upcomingVisits: upcomingVisits.rows[0].count,
  };
};

export const getTopViewedProperties = async (agentId) => {
  const result = await query(
    `SELECT id, title, views
     FROM properties
     WHERE agent_id = $1
     ORDER BY views DESC
     LIMIT 5`,
    [agentId]
  );
  return result.rows;
};

export const getMonthlyAnalytics = async (agentId) => {
  const result = await query(
    `SELECT month,
            SUM(leads)::int AS leads,
            SUM(visits)::int AS visits
     FROM (
       SELECT TO_CHAR(l.created_at, 'YYYY-MM') AS month, COUNT(*) AS leads, 0 AS visits
       FROM leads l
       JOIN properties p ON p.id = l.property_id
       WHERE p.agent_id = $1
       GROUP BY TO_CHAR(l.created_at, 'YYYY-MM')

       UNION ALL

       SELECT TO_CHAR(v.created_at, 'YYYY-MM') AS month, 0 AS leads, COUNT(*) AS visits
       FROM visits v
       JOIN properties p ON p.id = v.property_id
       WHERE p.agent_id = $1
       GROUP BY TO_CHAR(v.created_at, 'YYYY-MM')
     ) merged
     GROUP BY month
     ORDER BY month`,
    [agentId]
  );
  return result.rows;
};
