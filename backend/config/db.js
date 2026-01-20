const { Pool } = require("pg"); // ✅ هذا السطر كان ناقص

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "poste_tn",
  password: "14667826", // ⚠️ string
  port: 5432,
});

pool.connect()
  .then(() => console.log("✅ PostgreSQL connecté"))
  .catch(err => console.error("❌ Erreur PostgreSQL:", err));

module.exports = pool;
