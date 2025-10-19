import express from "express";
import pkg from "pg";
const { Pool } = pkg;

const app = express();
app.use(express.json());

const {
  PGHOST = "localhost",
  PGPORT = 5432,
  PGUSER = "app",
  PGPASSWORD = "secret",
  PGDATABASE = "appdb",
  PORT = 3000,
} = process.env;

const pool = new Pool({
  host: PGHOST,
  port: Number(PGPORT),
  user: PGUSER,
  password: PGPASSWORD,
  database: PGDATABASE,
  max: 10,
  idleTimeoutMillis: 30000
});

app.get("/health", async (_req, res) => {
  try {
    const r = await pool.query("SELECT 1 as ok");
    res.json({ status: "ok", db: r.rows[0].ok === 1 });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

app.get("/users-demo/:id", async (req, res) => {
  try {
    const id = req.params.id ?? "";
    const unsafeSql = `SELECT id, name, email, created_at FROM users WHERE id = ${id};`;
    
    const { rows } = await pool.query(unsafeSql);
    if (rows.length === 0) return res.status(404).json({ error: "Not found" });
    res.json(rows);
    
  } catch (err) {
    res.status(500).json({ error: "internal demo error" });
  }
});

app.listen(Number(PORT), () => {
  console.log(`API listening on http://0.0.0.0:${PORT}`);
});