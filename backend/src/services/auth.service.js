import bcrypt from "bcryptjs";
import { query } from "../db/pool.js";

export const createUser = async ({ name, email, password, role = "agent" }) => {
  const hashed = await bcrypt.hash(password, 10);
  const result = await query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, role, created_at`,
    [name, email, hashed, role]
  );
  return result.rows[0];
};

export const findUserByEmail = async (email) => {
  const result = await query(`SELECT * FROM users WHERE email = $1`, [email]);
  return result.rows[0];
};

export const findUserById = async (id) => {
  const result = await query(
    `SELECT id, name, email, role, created_at FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0];
};

export const comparePassword = (plain, hash) => bcrypt.compare(plain, hash);
