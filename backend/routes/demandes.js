const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const verifyToken = require("../middleware/auth");

/* ======================
   OPERATIONS (PUBLIC)
====================== */
router.get("/operations", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, type FROM operations ORDER BY id ASC"
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ======================
   CREER DEMANDE (CLIENT)
====================== */
router.post("/demandes", verifyToken, async (req, res) => {
  const { operation_id, details } = req.body;
  const client_id = req.user.id;

  if (!operation_id) {
    return res.status(400).json({ msg: "Operation obligatoire" });
  }

  try {
    const newDemande = await pool.query(
      `INSERT INTO demandes (client_id, operation_id, details)
       VALUES ($1,$2,$3)
       RETURNING *`,
      [client_id, operation_id, details || null]
    );

    res.status(201).json(newDemande.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ======================
   LISTE DEMANDES (ADMIN)
====================== */
router.get("/demandes", verifyToken, async (req, res) => {
  if (!req.user.is_admin) {
    return res.status(403).json({ msg: "Accès admin seulement" });
  }

  try {
    const result = await pool.query(
      `SELECT d.id,
              o.type AS operation,
              u.nom AS client,
              d.details
       FROM demandes d
       JOIN users u ON d.client_id = u.id
       JOIN operations o ON d.operation_id = o.id
       ORDER BY d.id DESC`
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
