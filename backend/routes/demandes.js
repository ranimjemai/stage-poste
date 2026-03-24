const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const verifyToken = require("../middleware/auth");

/* OPERATIONS */
router.get("/operations", async (req, res) => {
  const result = await pool.query("SELECT id,type FROM operations");
  res.json(result.rows);
});

/* CREER DEMANDE */
router.post("/demandes", verifyToken, async (req, res) => {
  const { operation_id, details } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO demandes
       (client_id,operation_id,details,status,date_demande)
       VALUES ($1,$2,$3,'NOUVELLE',NOW())
       RETURNING *`,
      [req.user.id, operation_id, details]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
