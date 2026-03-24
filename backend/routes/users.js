const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* REGISTER */
router.post("/register", async (req, res) => {
  const { nom, email, password } = req.body;

  try {
    const hashed = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO users (nom,email,password,is_admin) VALUES ($1,$2,$3,false)",
      [nom, email, hashed]
    );

    res.json({ msg: "Inscription réussie" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* LOGIN */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (result.rows.length === 0)
      return res.status(400).json({ msg: "Utilisateur introuvable" });

    const user = result.rows[0];
    const ok = await bcrypt.compare(password, user.password);

    if (!ok)
      return res.status(400).json({ msg: "Mot de passe incorrect" });

    const token = jwt.sign(
      { id: user.id, is_admin: user.is_admin },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
