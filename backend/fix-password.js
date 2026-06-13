import { pool } from "./src/db/pool.js";
import bcrypt from "bcryptjs";

async function fix() {
    try {
        const hash = await bcrypt.hash("Password123!", 10);
        console.log("New hash:", hash);
        const res = await pool.query(
            "UPDATE users SET password = $1 WHERE email = 'agent@demo.com' RETURNING *",
            [hash]
        );
        console.log("Updated user:", res.rows[0].email, res.rows[0].password);
    } catch (err) {
        console.error("DB error:", err);
    }
    pool.end();
}
fix();
