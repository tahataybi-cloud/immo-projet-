import { pool } from "./src/db/pool.js";
import { config } from "./src/config/env.js";

async function run() {
    console.log("DB URL from config:", config.databaseUrl);
    try {
        const res = await pool.query("SELECT email, password FROM users");
        console.log("USERS:", res.rows);
    } catch (err) {
        console.error("DB error:", err.message);
    }
    pool.end();
}
run();
