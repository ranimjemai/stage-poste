const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const jwt = require("jsonwebtoken");
const verifyToken = require("../middleware/auth");

/* LOGIN ADMIN */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query(
      "SELECT * FROM admin WHERE email=$1 AND password=$2",
      [email, password]
    );

    if (result.rows.length === 0)
      return res.status(401).json({ msg: "Email ou mot de passe incorrect" });

    const admin = result.rows[0];

    const token = jwt.sign(
      { id: admin.id, is_admin: true },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ msg: "Erreur serveur" });
  }
});

/* LISTE DEMANDES */
router.get("/demandes", verifyToken, async (req, res) => {
  if (!req.user.is_admin)
    return res.status(403).json({ msg: "Accès admin seulement" });

  const result = await pool.query(`
    SELECT d.id,u.nom AS client,o.type AS operation,d.details,d.status
    FROM demandes d
    JOIN users u ON u.id=d.client_id
    JOIN operations o ON o.id=d.operation_id
    ORDER BY d.date_demande DESC
  `);

  res.json(result.rows);
});

/* UPDATE STATUS */
router.put("/demandes/:id", verifyToken, async (req, res) => {
  const { status } = req.body;

  const result = await pool.query(
    "UPDATE demandes SET status=$1 WHERE id=$2 RETURNING *",
    [status, req.params.id]
  );

  res.json(result.rows[0]);
});

module.exports = router;
